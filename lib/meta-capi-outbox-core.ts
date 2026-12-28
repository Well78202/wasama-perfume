import type { Prisma, PrismaClient } from "@prisma/client";
import type { MetaCapiRequestError, MetaPurchaseEvent } from "./meta-capi-request";

const PROCESSING_LEASE_MS = 5 * 60 * 1000;
const MAX_ATTEMPTS = 8;
const MAX_RETRY_DELAY_MS = 60 * 60 * 1000;

type OutboxDatabase = Pick<PrismaClient, "metaEventOutbox">;
type OutboxTransaction = Pick<Prisma.TransactionClient, "metaEventOutbox">;

function isMetaCapiRequestError(error: unknown): error is MetaCapiRequestError {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    typeof error.code === "string" &&
    "retryable" in error &&
    typeof error.retryable === "boolean"
  );
}

export type MetaOutboxDependencies = {
  db: OutboxDatabase;
  send: (event: MetaPurchaseEvent) => Promise<void>;
  enabled: boolean;
  eventSourceUrl: string;
  now?: () => Date;
};

export async function enqueueMetaPurchaseAfterConfirmation(
  tx: OutboxTransaction,
  input: {
    orderId: string;
    previousStatus: string;
    marketingConsent: boolean;
  },
): Promise<string | null> {
  if (input.previousStatus !== "PENDING_CONFIRMATION" || !input.marketingConsent) {
    return null;
  }

  const outbox = await tx.metaEventOutbox.upsert({
    where: {
      orderId_eventName: {
        orderId: input.orderId,
        eventName: "Purchase",
      },
    },
    create: {
      orderId: input.orderId,
      eventId: `purchase_${input.orderId}`,
      eventName: "Purchase",
    },
    update: {},
    select: { id: true },
  });

  return outbox.id;
}

export async function processMetaPurchaseOutbox(
  outboxId: string,
  dependencies: MetaOutboxDependencies,
) {
  if (!dependencies.enabled) return "skipped" as const;

  const now = dependencies.now?.() ?? new Date();
  const staleBefore = new Date(now.getTime() - PROCESSING_LEASE_MS);
  const claimed = await dependencies.db.metaEventOutbox.updateMany({
    where: {
      id: outboxId,
      OR: [
        { status: "PENDING", nextAttemptAt: { lte: now } },
        { status: "PROCESSING", updatedAt: { lte: staleBefore } },
      ],
    },
    data: {
      status: "PROCESSING",
      attempts: { increment: 1 },
    },
  });

  if (claimed.count !== 1) return "not-claimed" as const;

  const outbox = await dependencies.db.metaEventOutbox.findUnique({
    where: { id: outboxId },
    include: {
      order: {
        select: {
          total: true,
          metaMarketingConsent: true,
          metaClientUserAgent: true,
          items: {
            select: {
              productSlug: true,
              quantity: true,
              unitPrice: true,
            },
          },
        },
      },
    },
  });

  if (!outbox || outbox.status !== "PROCESSING") return "not-found" as const;

  try {
    if (!outbox.order.metaMarketingConsent || !outbox.order.metaClientUserAgent) {
      throw Object.assign(new Error("Meta consent or event context is missing"), {
        code: "meta_consent_or_context_missing",
        retryable: false,
      });
    }

    await dependencies.send({
      eventId: outbox.eventId,
      eventTime: Math.floor(outbox.createdAt.getTime() / 1000),
      eventSourceUrl: dependencies.eventSourceUrl,
      clientUserAgent: outbox.order.metaClientUserAgent,
      value: Number(outbox.order.total),
      contents: outbox.order.items.map((item) => ({
        id: item.productSlug,
        quantity: item.quantity,
        item_price: Number(item.unitPrice),
      })),
    });
  } catch (error) {
    const attempts = outbox.attempts;
    const isRequestError = isMetaCapiRequestError(error);
    const retryable = !isRequestError || error.retryable;
    const delayMs = Math.min(
      MAX_RETRY_DELAY_MS,
      15_000 * 2 ** Math.max(0, attempts - 1),
    );
    const shouldRetry = retryable && attempts < MAX_ATTEMPTS;

    await dependencies.db.metaEventOutbox.updateMany({
      where: { id: outbox.id, status: "PROCESSING" },
      data: {
        status: shouldRetry ? "PENDING" : "FAILED",
        nextAttemptAt: shouldRetry ? new Date(now.getTime() + delayMs) : now,
        lastError: isRequestError ? error.code : "meta_delivery_error",
      },
    });

    return shouldRetry ? "retry-scheduled" as const : "failed" as const;
  }

  await dependencies.db.metaEventOutbox.updateMany({
    where: { id: outbox.id, status: "PROCESSING" },
    data: {
      status: "SENT",
      processedAt: dependencies.now?.() ?? new Date(),
      lastError: null,
    },
  });

  return "sent" as const;
}

export async function processMetaPurchaseOutboxBatch(
  dependencies: MetaOutboxDependencies,
  options?: { retryFailed?: boolean },
) {
  if (!dependencies.enabled) {
    return { processed: 0, sent: 0, skipped: true };
  }

  if (options?.retryFailed) {
    await dependencies.db.metaEventOutbox.updateMany({
      where: { status: "FAILED" },
      data: {
        status: "PENDING",
        attempts: 0,
        nextAttemptAt: dependencies.now?.() ?? new Date(),
        lastError: null,
      },
    });
  }

  const now = dependencies.now?.() ?? new Date();
  const staleBefore = new Date(now.getTime() - PROCESSING_LEASE_MS);
  const pending = await dependencies.db.metaEventOutbox.findMany({
    where: {
      OR: [
        { status: "PENDING", nextAttemptAt: { lte: now } },
        { status: "PROCESSING", updatedAt: { lte: staleBefore } },
      ],
    },
    orderBy: [{ nextAttemptAt: "asc" }, { createdAt: "asc" }],
    take: 25,
    select: { id: true },
  });

  const results = await Promise.all(
    pending.map(({ id }) => processMetaPurchaseOutbox(id, dependencies)),
  );

  return {
    processed: results.filter((result) => result === "sent" || result === "retry-scheduled" || result === "failed").length,
    sent: results.filter((result) => result === "sent").length,
    skipped: false,
  };
}
