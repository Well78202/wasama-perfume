import "server-only";

import { prisma } from "@/lib/prisma";
import { postMetaPurchaseEvent } from "@/lib/meta-capi-request";
import {
  processMetaPurchaseOutbox as processCore,
  processMetaPurchaseOutboxBatch as processBatchCore,
  type MetaOutboxDependencies,
} from "@/lib/meta-capi-outbox-core";

function dependencies(): MetaOutboxDependencies {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://wasamaperfume-eg.store";

  return {
    db: prisma,
    send: (event) => postMetaPurchaseEvent(event),
    enabled: process.env.NODE_ENV === "production",
    eventSourceUrl: new URL("/checkout", siteUrl).toString(),
  };
}

export function processMetaPurchaseOutbox(outboxId: string) {
  return processCore(outboxId, dependencies());
}

export function processMetaPurchaseOutboxBatch(options?: { retryFailed?: boolean }) {
  return processBatchCore(dependencies(), options);
}
