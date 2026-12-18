-- Add the checkout values while keeping legacy enum labels used by older orders.
ALTER TYPE "PaymentMethod" ADD VALUE IF NOT EXISTS 'CASH_ON_DELIVERY';
ALTER TYPE "OrderStatus" ADD VALUE IF NOT EXISTS 'PENDING_CONFIRMATION';
ALTER TYPE "OrderStatus" ADD VALUE IF NOT EXISTS 'RETURNED';
