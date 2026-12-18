
import {
  MapPin,
  Banknote,
  PackageCheck,
} from "lucide-react";

import type { Locale } from "@/lib/translations";

type CheckoutStepsProps = {
  locale: Locale;
};

const STEPS = [
  {
    icon: MapPin,
    arTitle: "1. بيانات التوصيل",
    enTitle: "1. Delivery details",
    arText: "أدخل بياناتك وعنوان الاستلام",
    enText: "Enter your contact and delivery details",
  },
  {
    icon: Banknote,
    arTitle: "2. الدفع عند الاستلام",
    enTitle: "2. Cash on delivery",
    arText: "ادفع قيمة الطلب والشحن عند الاستلام",
    enText: "Pay for your order and shipping upon delivery",
  },
  {
    icon: PackageCheck,
    arTitle: "3. تأكيد وتجهيز الطلب",
    enTitle: "3. Order confirmation",
    arText: "نتواصل معك لتأكيد الطلب قبل الشحن",
    enText: "We contact you to confirm before shipping",
  },
] as const;

export default function CheckoutSteps({
  locale,
}: CheckoutStepsProps) {
  const ar = locale === "ar";

  return (
    <section
      aria-label={ar ? "خطوات إتمام الطلب" : "Checkout steps"}
      className="mb-7 grid gap-3 sm:grid-cols-3"
    >
      {STEPS.map((step) => {
        const Icon = step.icon;

        return (
          <div
            key={step.enTitle}
            className="flex items-start gap-3 rounded-2xl border border-[#e7d9c8] bg-white p-4"
          >
            <Icon
              size={21}
              className="mt-0.5 shrink-0 text-[#a66d36]"
              aria-hidden="true"
            />

            <div>
              <p className="text-sm font-bold text-[#171411]">
                {ar ? step.arTitle : step.enTitle}
              </p>

              <p className="mt-1 text-xs leading-6 text-neutral-500">
                {ar ? step.arText : step.enText}
              </p>
            </div>
          </div>
        );
      })}
    </section>
  );
}
