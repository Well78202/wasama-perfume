
"use client";

import { ClipboardCheck, ShieldCheck, Loader2 } from "lucide-react";

import type { CheckoutRow } from "@/lib/checkout/checkout.types";

import { formatEGP } from "@/lib/checkout-config";

import type { Locale } from "@/lib/translations";

import { CHECKOUT_STYLES } from "@/lib/checkout/checkout.constants";

type OrderSummaryProps = {
  locale: Locale;
  rows: CheckoutRow[];
  subtotal: number;
  shipping: number;
  total: number;
  hasShippingRate: boolean;
  cartValid: boolean;
  accepted: boolean;
  submitting: boolean;
  canSubmit: boolean;
};

export default function OrderSummary({
  locale,
  rows,
  subtotal,
  shipping,
  total,
  hasShippingRate,
  cartValid,
  accepted,
  submitting,
  canSubmit,
}: OrderSummaryProps) {
  const ar = locale === "ar";

  return (
    <aside className="self-start rounded-2xl border border-[#e7d9c8] bg-white p-5 shadow-sm sm:p-6 lg:sticky lg:top-6">
      <h2 className="mb-6 text-xl font-extrabold">
        {ar ? "ملخص الطلب" : "Order summary"}
      </h2>

      <div className="space-y-4">
        {rows.map((row) => (
          <div
            key={row.slug}
            className="flex justify-between gap-3 text-sm"
          >
            <span className="min-w-0 flex-1">
              {row.product
                ? ar
                  ? row.product.nameAr
                  : row.product.nameEn
                : row.slug}

              <span className="ms-1 text-neutral-500">
                × {row.quantity}
              </span>
            </span>

            <strong className="shrink-0">
              {formatEGP(
                (row.product?.price ?? 0) * row.quantity,
                locale,
              )}
            </strong>
          </div>
        ))}
      </div>

      <div className="my-5 border-t border-[#eadfce]" />

      <div className="space-y-4 text-sm">
        <div className="flex justify-between gap-3">
          <span>{ar ? "المنتجات" : "Subtotal"}</span>

          <strong>{formatEGP(subtotal, locale)}</strong>
        </div>

        <div className="flex justify-between gap-3">
          <span>{ar ? "الشحن" : "Shipping"}</span>

          <strong>
            {hasShippingRate
              ? formatEGP(shipping, locale)
              : ar
                ? "اختر المحافظة"
                : "Select governorate"}
          </strong>
        </div>
      </div>

      <div className="my-5 border-t border-[#eadfce]" />

      <div className="flex items-center justify-between gap-3">
        <strong>
          {ar
            ? "الإجمالي شامل الشحن"
            : "Total incl. shipping"}
        </strong>

        <span className="text-xl font-extrabold text-[#a66d36]">
          {hasShippingRate
            ? formatEGP(total, locale)
            : "—"}
        </span>
      </div>

      {!cartValid && (
        <p className="mt-4 text-xs leading-6 text-red-600">
          {ar
            ? "بعض المنتجات لم تعد متاحة، أو الكمية غير صالحة (من 1 إلى 99). راجع السلة."
            : "Some products are unavailable, or a quantity is invalid (1–99). Review your cart."}
        </p>
      )}

      <div className="mt-5 flex items-start gap-2 rounded-xl bg-[#fffaf3] p-3 text-xs leading-6 text-neutral-600">
        <ShieldCheck
          size={18}
          className="mt-1 shrink-0 text-[#a66d36]"
        />

        <span>
          {ar
            ? "الأسعار والشحن بيتراجعوا على السيرفر عند تسجيل الطلب. الطلب لا يعني تأكيد الدفع أو الشحن."
            : "Prices and shipping are checked by the server when the order is created. An order does not mean payment or shipping is confirmed."}
        </span>
      </div>

      <button
        type="submit"
        disabled={!canSubmit}
        className={`${CHECKOUT_STYLES.button} mt-6 w-full`}
      >
        {submitting ? (
          <Loader2 size={18} className="animate-spin" />
        ) : (
          <ClipboardCheck size={18} />
        )}

        {submitting
          ? ar
            ? "جاري تسجيل الطلب..."
            : "Creating order..."
          : ar
            ? "تسجيل الطلب والمتابعة للدفع"
            : "Create order and proceed to payment"}
      </button>

      {!accepted && (
        <p className="mt-2 text-center text-xs text-neutral-500">
          {ar
            ? "وافق على مراجعة البيانات لتفعيل الزر"
            : "Accept the review statement to continue"}
        </p>
      )}

      <p className="mt-3 text-center text-xs leading-6 text-neutral-500">
        {ar
          ? "الزر يسجّل طلبًا بانتظار الدفع؛ مش بيخصم أي مبلغ تلقائيًا."
          : "This creates a pending order; no money is charged automatically."}
      </p>
    </aside>
  );
}
