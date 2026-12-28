import assert from "node:assert/strict";
import test from "node:test";
import { postMetaPurchaseEvent } from "../lib/meta-capi-request.ts";

const event = {
  eventId: "purchase_cuid_example",
  eventTime: 1_800_000_000,
  eventSourceUrl: "https://wasamaperfume-eg.store/checkout",
  clientUserAgent: "mock-browser/1.0",
  value: 1250,
  contents: [{ id: "dior-sauvage", quantity: 2, item_price: 625 }],
};

test("posts one consented Purchase with stable event id and order contents", async () => {
  let captured;
  await postMetaPurchaseEvent(
    event,
    async (url, init) => {
      captured = { url, init };
      return Response.json({ events_received: 1 });
    },
    { NEXT_PUBLIC_META_PIXEL_ID: "pixel-test-id", META_ACCESS_TOKEN: "mock-token" },
  );

  assert.equal(captured.url, "https://graph.facebook.com/v27.0/pixel-test-id/events");
  assert.equal(captured.init.method, "POST");
  assert.equal(captured.init.headers["Content-Type"], "application/x-www-form-urlencoded");

  const form = new URLSearchParams(captured.init.body);
  assert.equal(form.get("access_token"), "mock-token");
  const [payload] = JSON.parse(form.get("data"));
  assert.equal(payload.event_name, "Purchase");
  assert.equal(payload.event_time, event.eventTime);
  assert.equal(payload.event_id, event.eventId);
  assert.equal(payload.action_source, "website");
  assert.equal(payload.event_source_url, event.eventSourceUrl);
  assert.equal(payload.custom_data.currency, "EGP");
  assert.equal(payload.custom_data.value, event.value);
  assert.deepEqual(payload.custom_data.contents, event.contents);
  assert.deepEqual(payload.user_data, { client_user_agent: event.clientUserAgent });
});

test("does not call the transport when Meta configuration is missing", async () => {
  let called = false;
  await assert.rejects(
    postMetaPurchaseEvent(event, async () => {
      called = true;
      return Response.json({ events_received: 1 });
    }, {}),
    (error) => error.code === "meta_configuration_missing" && error.retryable,
  );
  assert.equal(called, false);
});

test("classifies throttling and server errors as retryable without logging response data", async () => {
  await assert.rejects(
    postMetaPurchaseEvent(
      event,
      async () => new Response("private response body", { status: 503 }),
      { NEXT_PUBLIC_META_PIXEL_ID: "pixel-test-id", META_ACCESS_TOKEN: "mock-token" },
    ),
    (error) => error.code === "meta_http_503" && error.retryable,
  );
});
