"use client";

import { Banknote, Smartphone, Landmark } from "lucide-react";

import type {
  CheckoutPaymentMethod,
  PublicPaymentSettings,
} from "@/lib/checkout/checkout.types";
import { getAvailablePaymentMethods } from "@/lib/checkout/checkout.validation";
import { CHECKOUT_STYLES } from "@/lib/checkout/checkout.constants";

type PaymentMethodProps = {
  locale: "ar" | "en";
  paymentMethod: CheckoutPaymentMethod;
  settings: PublicPaymentSettings;
  onMethodChange: (method: CheckoutPaymentMethod) => void;
};

const METHOD_DETAILS: Record<CheckoutPaymentMethod, { en: string; ar: string }> = {
  CASH_ON_DELIVERY: { en: "Cash on delivery", ar: "الدفع عند الاستلام" },
  VODAFONE_CASH: { en: "Vodafone Cash", ar: "فودافون كاش" },
  INSTAPAY: { en: "InstaPay", ar: "إنستا باي" },
};

export default function PaymentMethod({
  locale,
  paymentMethod,
  settings,
  onMethodChange,
}: PaymentMethodProps) {
  const ar = locale === "ar";
  const methods = getAvailablePaymentMethods(settings);
  const paymentDestination =
    paymentMethod === "VODAFONE_CASH"
      ? settings.vodafoneCashNumber
      : paymentMethod === "INSTAPAY"
        ? settings.instapayAddress
        : "";

  return (
    <section className={CHECKOUT_STYLES.card} aria-labelledby="payment-heading">
      <div className="mb-5 flex items-center gap-3">
        <Banknote size={22} className="text-[#a66d36]" />
        <h2 id="payment-heading" className="text-xl font-extrabold">
          {ar ? "طريقة الدفع" : "Payment method"}
        </h2>
      </div>

      <div className="grid gap-3">
        {methods.map((method) => {
          const MethodIcon =
            method === "INSTAPAY"
              ? Landmark
              : method === "VODAFONE_CASH"
                ? Smartphone
                : Banknote;

          return (
            <label
              key={method}
              className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 ${
                paymentMethod === method
                  ? "border-[#a66d36] bg-[#fffaf3]"
                  : "border-[#e7d9c8] bg-white"
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value={method}
                checked={paymentMethod === method}
                onChange={() => onMethodChange(method)}
                className="accent-[#a66d36]"
              />
              <span className="flex-1 font-bold text-[#171411]">
                {ar ? METHOD_DETAILS[method].ar : METHOD_DETAILS[method].en}
              </span>
              <MethodIcon size={22} className="text-[#a66d36]" />
            </label>
          );
        })}
      </div>

      {paymentMethod === "CASH_ON_DELIVERY" ? (
        <p className="mt-4 rounded-xl bg-[#fffaf3] p-4 text-sm leading-7 text-neutral-600">
          {ar
            ? "ادفع إجمالي الطلب شامل الشحن عند استلامه."
            : "Pay the order total, including shipping, when you receive it."}
        </p>
      ) : (
        <div className="mt-4 rounded-xl border border-[#ead7bb] bg-[#fffaf3] p-4">
          <p className="text-sm font-bold text-[#33291f]">
            {ar ? "حوّل إلى" : "Transfer to"}
          </p>
          <p dir="ltr" className="mt-2 break-all text-lg font-bold text-[#171411]">
            {paymentDestination}
          </p>
          <p className="mt-3 text-sm leading-7 text-neutral-600">
            {settings.paymentInstructions ||
              (ar
                ? "حوّل إجمالي الطلب شامل الشحن، ثم أرسل صورة التحويل عبر واتساب لتأكيد الدفع."
                : "Transfer the full order total including shipping, then send the transfer receipt through WhatsApp to confirm payment.")}
          </p>
        </div>
      )}
    </section>
  );
}
