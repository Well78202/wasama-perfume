
"use client";

import { Banknote, ShieldCheck, Truck } from "lucide-react";

import type {
  CheckoutPaymentMethod,
} from "@/lib/checkout/checkout.types";

import { CHECKOUT_STYLES } from "@/lib/checkout/checkout.constants";

type PaymentMethodProps = {
  locale: "ar" | "en";
  paymentMethod: CheckoutPaymentMethod;
  onMethodChange: (method: CheckoutPaymentMethod) => void;
};

export default function PaymentMethod({
  locale,
  paymentMethod,
  onMethodChange,
}: PaymentMethodProps) {
  const ar = locale === "ar";

  return (
    <section
      className={CHECKOUT_STYLES.card}
      aria-labelledby="payment-heading"
    >
      <div className="mb-5 flex items-center gap-3">
        <Banknote size={22} className="text-[#a66d36]" />

        <h2
          id="payment-heading"
          className="text-xl font-extrabold"
        >
          {ar ? "طريقة الدفع" : "Payment Method"}
        </h2>
      </div>

      <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#a66d36] bg-[#fffaf3] p-4">
        <input
          type="radio"
          name="paymentMethod"
          value="CASH_ON_DELIVERY"
          checked={paymentMethod === "CASH_ON_DELIVERY"}
          onChange={() => onMethodChange("CASH_ON_DELIVERY")}
          className="accent-[#a66d36]"
        />

        <div className="flex-1">
          <p className="font-bold text-[#171411]">
            {ar ? "الدفع عند الاستلام" : "Cash on Delivery"}
          </p>

          <p className="mt-1 text-xs text-neutral-500">
            {ar
              ? "ادفع قيمة الطلب والشحن نقدًا عند استلام شحنتك."
              : "Pay for your order and shipping when your package arrives."}
          </p>
        </div>

        <Banknote size={24} className="text-[#a66d36]" />
      </label>

      <div className="mt-5 rounded-xl border border-[#ead7bb] bg-[#fffaf3] p-4">
        <div className="flex items-start gap-3">
          <Truck
            size={20}
            className="mt-1 shrink-0 text-[#a66d36]"
          />

          <div>
            <p className="font-bold text-[#171411]">
              {ar ? "تأكيد الطلب والشحن" : "Order Confirmation"}
            </p>

            <p className="mt-2 text-sm leading-7 text-neutral-600">
              {ar
                ? "سنتواصل معك لتأكيد بيانات الطلب قبل تجهيزه وإرساله مع شركة بوسطة."
                : "We will contact you to confirm your order details before preparing and shipping it with Bosta."}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-start gap-3 text-sm leading-7 text-neutral-600">
        <ShieldCheck
          size={20}
          className="mt-1 shrink-0 text-[#a66d36]"
        />

        <p>
          {ar
            ? "لن يُطلب منك تحويل أي مبالغ مقدمًا. ادفع الإجمالي الموضح في ملخص الطلب عند الاستلام."
            : "No advance payment is required. Pay the displayed order total when you receive your package."}
        </p>
      </div>
    </section>
  );
}
