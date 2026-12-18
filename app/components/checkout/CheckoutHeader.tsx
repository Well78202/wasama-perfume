
import {
  LockKeyhole,
} from "lucide-react";

import type { Locale } from "@/lib/translations";

type CheckoutHeaderProps = {
  locale: Locale;
};

export default function CheckoutHeader({
  locale,
}: CheckoutHeaderProps) {
  const ar = locale === "ar";

  return (
    <header className="mb-9">
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#e7d9c8] bg-white px-4 py-2 text-xs font-semibold text-[#80603e]">
        <LockKeyhole size={15} aria-hidden="true" />

        {ar
          ? "إتمام الطلب بوضوح وخصوصية"
          : "Clear, privacy-conscious checkout"}
      </div>

      <h1 className="text-3xl font-extrabold text-[#171411] sm:text-4xl">
        {ar ? "إتمام الطلب" : "Checkout"}
      </h1>

      <p className="mt-3 text-sm leading-7 text-neutral-600">
        {ar
          ? "أدخل بيانات التوصيل، راجع الإجمالي شامل الشحن، وسجّل الطلب وهنأكد معاك الطلب. لا يوجد دفع تلقائي على الموقع."
          : "Enter delivery details, review the full total, and create your order. No automatic charge occurs here."}
      </p>
    </header>
  );
}
