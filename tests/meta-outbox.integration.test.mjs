import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import test from "node:test";
import {
  enqueueMetaPurchaseAfterConfirmation,
  processMetaPurchaseOutbox,
  processMetaPurchaseOutboxBatch,
} from "../lib/meta-capi-outbox-core.ts";
import { MetaCapiRequestError } from "../lib/meta-capi-request.ts";

const testDatabaseUrl = process.env.META_TEST_DATABASE_URL;
let localTestDatabase = false;

if (testDatabaseUrl) {
  const hostname = new URL(testDatabaseUrl).hostname.replace(/^\[|\]$/g, "");
  localTestDatabase = ["localhost", "127.0.0.1", "::1"].includes(hostname);
  if (!localTestDatabase) {
    throw new Error("META_TEST_DATABASE_URL must point to a local loopback PostgreSQL server; remote databases are blocked.");
  }
  process.env.DATABASE_URL = testDatabaseUrl;
}

test(
  "PostgreSQL Outbox: confirmation, consent, concurrency, retry and repeated cron",
  { skip: !localTestDatabase ? "Set META_TEST_DATABASE_URL to a migrated local PostgreSQL test database." : false },
  async (t) => {
    const { PrismaClient } = await import("@prisma/client");
    const prisma = new PrismaClient();
    const orderIds = [];
    await prisma.$connect();

    t.after(async () => {
      if (orderIds.length) await prisma.order.deleteMany({ where: { id: { in: orderIds } } });
      await prisma.$disconnect();
    });

    async function createTestOrder({ consent = true } = {}) {
      const suffix = randomUUID().replaceAll("-", "").slice(0, 12).toUpperCase();
      const order = await prisma.order.create({
        data: {
          orderNumber: `WS-IT-${suffix}`,
          customerName: "Meta Outbox Integration Test",
          phone: "01000000000",
          governorate: "Test",
          city: "Test district",
          address: "Local integration test address",
          subtotal: 1200,
          shippingFee: 50,
          total: 1250,
          metaMarketingConsent: consent,
          metaClientUserAgent: consent ? "Meta-Outbox-Test/1.0" : null,
          items: {
            create: {
              productId: `test-${suffix}`,
              productSlug: "test-product",
              productName: "Test product",
              quantity: 2,
              unitPrice: 600,
              total: 1200,
            },
          },
        },
      });
      orderIds.push(order.id);
      return order;
    }

    const dependencies = (send) => ({
      db: prisma,
      send,
      enabled: true,
      eventSourceUrl: "https://wasamaperfume-eg.store/checkout",
    });

    await t.test("only a consented PENDING_CONFIRMATION transition creates one stable Purchase row", async () => {
      const order = await createTestOrder();
      const outboxId = await prisma.$transaction(async (tx) => {
        const before = await tx.order.findUniqueOrThrow({
          where: { id: order.id },
          select: { status: true, metaMarketingConsent: true },
        });
        await tx.order.update({ where: { id: order.id }, data: { status: "CONFIRMED" } });
        return enqueueMetaPurchaseAfterConfirmation(tx, {
          orderId: order.id,
          previousStatus: before.status,
          marketingConsent: before.metaMarketingConsent,
        });
      });

      assert.ok(outboxId);
      const outbox = await prisma.metaEventOutbox.findUniqueOrThrow({ where: { id: outboxId } });
      assert.equal(outbox.eventName, "Purchase");
      assert.equal(outbox.eventId, `purchase_${order.id}`);

      const secondEnqueue = await prisma.$transaction((tx) =>
        enqueueMetaPurchaseAfterConfirmation(tx, {
          orderId: order.id,
          previousStatus: "CONFIRMED",
          marketingConsent: true,
        }),
      );
      assert.equal(secondEnqueue, null);
      assert.equal(await prisma.metaEventOutbox.count({ where: { orderId: order.id } }), 1);
    });

    await t.test("two processors cannot claim or send the same due row concurrently", async () => {
      const order = await createTestOrder();
      const outbox = await prisma.metaEventOutbox.create({
        data: { orderId: order.id, eventId: `purchase_${order.id}`, eventName: "Purchase" },
      });
      let sendCount = 0;
      const send = async () => {
        sendCount += 1;
        await new Promise((resolve) => setTimeout(resolve, 50));
      };

      const results = await Promise.all([
        processMetaPurchaseOutbox(outbox.id, dependencies(send)),
        processMetaPurchaseOutbox(outbox.id, dependencies(send)),
      ]);

      assert.equal(sendCount, 1);
      assert.equal(results.filter((result) => result === "sent").length, 1);
      assert.equal(await prisma.metaEventOutbox.count({ where: { id: outbox.id, status: "SENT", attempts: 1 } }), 1);
    });

    await t.test("a timeout after mock acceptance retries with the same event id", async () => {
      const order = await createTestOrder();
      const outbox = await prisma.metaEventOutbox.create({
        data: { orderId: order.id, eventId: `purchase_${order.id}`, eventName: "Purchase" },
      });
      const receivedIds = [];
      let calls = 0;
      const send = async (event) => {
        receivedIds.push(event.eventId);
        calls += 1;
        if (calls === 1) throw new MetaCapiRequestError("mock_timeout_after_accept", true);
      };

      assert.equal(await processMetaPurchaseOutbox(outbox.id, dependencies(send)), "retry-scheduled");
      await prisma.metaEventOutbox.update({ where: { id: outbox.id }, data: { nextAttemptAt: new Date(0) } });
      assert.equal(await processMetaPurchaseOutbox(outbox.id, dependencies(send)), "sent");

      assert.deepEqual(receivedIds, [outbox.eventId, outbox.eventId]);
      assert.equal(await prisma.metaEventOutbox.count({ where: { id: outbox.id, status: "SENT", attempts: 2 } }), 1);
    });

    await t.test("repeated cron runs do not resend SENT rows; rejected consent does not enqueue", async () => {
      const rejectedOrder = await createTestOrder({ consent: false });
      const rejectedOutboxId = await prisma.$transaction((tx) =>
        enqueueMetaPurchaseAfterConfirmation(tx, {
          orderId: rejectedOrder.id,
          previousStatus: "PENDING_CONFIRMATION",
          marketingConsent: false,
        }),
      );
      assert.equal(rejectedOutboxId, null);

      let sendCount = 0;
      const deps = dependencies(async () => { sendCount += 1; });
      await processMetaPurchaseOutboxBatch(deps);
      await processMetaPurchaseOutboxBatch(deps);
      assert.equal(sendCount, 0);
    });
  },
);
