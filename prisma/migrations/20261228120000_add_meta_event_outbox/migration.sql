-- CreateEnum
CREATE TYPE "MetaEventStatus" AS ENUM ('PENDING', 'PROCESSING', 'SENT', 'FAILED');

-- Store only the customer's explicit marketing choice and the web user agent
-- required by Meta for a consented website event. Existing orders default to no consent.
ALTER TABLE "Order"
    ADD COLUMN "metaMarketingConsent" BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN "metaClientUserAgent" VARCHAR(512);

-- CreateTable
CREATE TABLE "MetaEventOutbox" (
    "id" TEXT NOT NULL,
    "orderId" TEXT NOT NULL,
    "eventId" TEXT NOT NULL,
    "eventName" TEXT NOT NULL,
    "status" "MetaEventStatus" NOT NULL DEFAULT 'PENDING',
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "nextAttemptAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "processedAt" TIMESTAMP(3),
    "lastError" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MetaEventOutbox_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "MetaEventOutbox_eventId_key" ON "MetaEventOutbox"("eventId");
CREATE UNIQUE INDEX "MetaEventOutbox_orderId_eventName_key" ON "MetaEventOutbox"("orderId", "eventName");
CREATE INDEX "MetaEventOutbox_status_nextAttemptAt_idx" ON "MetaEventOutbox"("status", "nextAttemptAt");
CREATE INDEX "MetaEventOutbox_status_updatedAt_idx" ON "MetaEventOutbox"("status", "updatedAt");

-- AddForeignKey
ALTER TABLE "MetaEventOutbox"
    ADD CONSTRAINT "MetaEventOutbox_orderId_fkey"
    FOREIGN KEY ("orderId") REFERENCES "Order"("id") ON DELETE CASCADE ON UPDATE CASCADE;
