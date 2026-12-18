-- Persist the Bosta shipment identifiers and use the current checkout defaults.
ALTER TABLE "Order"
    ADD COLUMN "bostaShipmentId" TEXT,
    ADD COLUMN "bostaTrackingNumber" TEXT,
    ADD COLUMN "bostaTrackingUrl" TEXT,
    ADD COLUMN "bostaShipmentStatus" TEXT,
    ADD COLUMN "bostaCreatedAt" TIMESTAMP(3),
    ADD COLUMN "bostaLastSyncedAt" TIMESTAMP(3),
    ADD COLUMN "bostaError" TEXT;

ALTER TABLE "Order"
    ALTER COLUMN "paymentMethod" SET DEFAULT 'CASH_ON_DELIVERY',
    ALTER COLUMN "status" SET DEFAULT 'PENDING_CONFIRMATION';

CREATE UNIQUE INDEX "Order_bostaShipmentId_key" ON "Order"("bostaShipmentId");
CREATE INDEX "Order_phone_idx" ON "Order"("phone");
CREATE INDEX "Order_bostaTrackingNumber_idx" ON "Order"("bostaTrackingNumber");
CREATE INDEX "Order_bostaShipmentStatus_idx" ON "Order"("bostaShipmentStatus");
CREATE INDEX "Order_refundStatus_idx" ON "Order"("refundStatus");
CREATE INDEX "OrderItem_productId_idx" ON "OrderItem"("productId");
CREATE INDEX "ShippingRate_isActive_idx" ON "ShippingRate"("isActive");
