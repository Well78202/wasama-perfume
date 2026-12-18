ALTER TABLE "Product"
ADD COLUMN "weight" INTEGER,
ADD COLUMN "length" INTEGER,
ADD COLUMN "width" INTEGER,
ADD COLUMN "height" INTEGER,
ADD COLUMN "bostaProductId" TEXT,
ADD COLUMN "bostaSyncedAt" TIMESTAMP(3),
ADD COLUMN "bostaSyncError" TEXT;

CREATE UNIQUE INDEX "Product_bostaProductId_key" ON "Product"("bostaProductId");
