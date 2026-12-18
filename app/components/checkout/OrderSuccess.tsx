"use client";

import Link from "next/link";
import { Banknote, CheckCircle2, ClipboardCheck, ExternalLink, Landmark, Smartphone, Truck } from "lucide-react";

import { formatEGP } from "@/lib/checkout-config";
import type { Locale } from "@/lib/translations";
import type { CreatedOrder } from "@/lib/checkout/checkout.types";

type OrderSuccessProps = {
  locale: Locale;
  order: CreatedOrder;
};

export default function OrderSuccess({ locale, order }: OrderSuccessProps) {
  const ar = locale === "ar";
  const prefix = ar ? "" : "/en";
  const paymentLabel = {
    CASH_ON_DELIVERY: ar ? "الدفع عند الاستلام" : "Cash on delivery",
    VODAFONE_CASH: ar ? "فودافون كاش" : "Vodafone Cash",
    INSTAPAY: ar ? "إنستا باي" : "InstaPay",
  }[order.paymentMethod];
  const PaymentIcon =
    order.paymentMethod === "VODAFONE_CASH"
      ? Smartphone
      : order.paymentMethod === "INSTAPAY"
        ? Landmark
        : order.paymentMethod === "CASH_ON_DELIVERY"
          ? Truck
          : Banknote;

  return (
    <main className="min-h-[70vh] bg-[#fffaf3] px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-xl rounded-3xl border border-[#e7d9c8] bg-white p-6 text-center shadow-sm sm:p-10">
        <CheckCircle2 size={58} className="mx-auto mb-5 text-[#a66d36]" aria-hidden="true" />
        <h1 className="text-2xl font-extrabold text-[#171411]">
          {ar ? "تم تسجيل طلبك بنجاح!" : "Your order has been placed successfully!"}
        </h1>
        <p className="mt-3 text-sm leading-7 text-neutral-600">
          {ar
            ? "شكرًا لثقتك في وسامة برفيوم. سنتواصل معك لتأكيد بيانات التوصيل قبل تجهيز طلبك وشحنه."
            : "Thank you for shopping with Wasama Perfume. We will contact you to confirm your delivery details before processing and shipping."}
        </p>

        <div className="my-7 rounded-2xl bg-[#fffaf3] p-5">
          <ClipboardCheck size={25} className="mx-auto mb-3 text-[#a66d36]" aria-hidden="true" />
          <p className="text-xs text-neutral-500">{ar ? "رقم الطلب" : "Order number"}</p>
          <p className="mt-1 break-all text-xl font-extrabold tracking-wide text-[#171411]">{order.orderNumber}</p>
          <div className="my-5 border-t border-[#e7d9c8]" />
          <p className="text-xs text-neutral-500">{ar ? "الإجمالي شامل الشحن" : "Total including shipping"}</p>
          <p className="mt-1 text-2xl font-extrabold text-[#a66d36]">{formatEGP(order.total, locale)}</p>

          <div className="mt-5 rounded-xl border border-[#e7d9c8] bg-white p-4 text-start">
            <div className="flex items-center gap-2">
              <PaymentIcon size={20} className="shrink-0 text-[#a66d36]" aria-hidden="true" />
              <p className="text-sm font-bold text-[#171411]">{paymentLabel}</p>
            </div>
            {order.paymentDestination && (
              <>
                <p className="mt-3 text-xs text-neutral-500">{ar ? "حوّل إلى" : "Transfer to"}</p>
                <p dir="ltr" className="mt-1 break-all font-bold text-[#171411]">{order.paymentDestination}</p>
                <p className="mt-3 text-xs leading-6 text-neutral-600">
                  {order.paymentInstructions ||
                    (ar
                      ? "حوّل إجمالي الطلب شامل الشحن، ثم أرسل صورة التحويل عبر واتساب لتأكيد الدفع."
                      : "Transfer the order total including shipping, then send the receipt through WhatsApp to confirm payment.")}
                </p>
              </>
            )}
          </div>
        </div>

        <a href={order.whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex min-h-13 items-center justify-center gap-2 rounded-xl bg-[#171411] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#a66d36]">
          <ExternalLink size={18} />
          {ar ? "إرسال التأكيد عبر واتساب" : "Confirm order via WhatsApp"}
        </a>
        <p className="mt-4 text-xs leading-6 text-neutral-500">
          {ar
            ? "لو اخترت التحويل، أرسل صورة الإيصال عبر واتساب حتى نراجع الدفع."
            : "If you paid by transfer, send the receipt through WhatsApp so we can verify it."}
        </p>
        <Link href={prefix || "/"} className="mt-7 inline-block text-sm font-semibold text-[#a66d36] underline">
          {ar ? "العودة للرئيسية" : "Back to home"}
        </Link>
      </div>
    </main>
  );
}
