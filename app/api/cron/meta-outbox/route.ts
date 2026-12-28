import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { processMetaPurchaseOutboxBatch } from "@/lib/meta-capi-outbox";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function isAuthorized(request: Request): boolean {
  const expected = process.env.META_OUTBOX_CRON_SECRET;
  const provided = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!expected || !provided) return false;

  const expectedBytes = Buffer.from(expected);
  const providedBytes = Buffer.from(provided);
  return expectedBytes.length === providedBytes.length && timingSafeEqual(expectedBytes, providedBytes);
}

async function handle(request: Request) {
  if (!process.env.META_OUTBOX_CRON_SECRET) {
    return NextResponse.json({ error: "Outbox worker is not configured" }, { status: 503 });
  }

  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let retryFailed = new URL(request.url).searchParams.get("retryFailed") === "1";
  if (request.method === "POST") {
    try {
      const body = (await request.json()) as { retryFailed?: unknown };
      retryFailed = body.retryFailed === true;
    } catch {
      // An empty POST body runs the normal scheduled batch.
    }
  }

  try {
    const result = await processMetaPurchaseOutboxBatch({ retryFailed });
    return NextResponse.json(result, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "Outbox processing failed" }, { status: 500 });
  }
}

export function GET(request: Request) {
  return handle(request);
}

export function POST(request: Request) {
  return handle(request);
}
