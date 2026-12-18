
import { Loader2 } from "lucide-react";

import type { Locale } from "@/lib/translations";

type CheckoutLoadingProps = {
  locale: Locale;
};

export default function CheckoutLoading({
  locale,
}: CheckoutLoadingProps) {
  const isArabic = locale === "ar";

  return (
    <main
      className="min-h-[60vh] bg-[#fffaf3] px-5 py-24 text-center"
      aria-busy="true"
    >
      <Loader2
        size={28}
        className="mx-auto animate-spin text-[#a66d36]"
        aria-hidden="true"
      />

      <p className="mt-4 text-sm text-[#33291f]">
        {isArabic
          ? "جاري تجهيز الطلب..."
          : "Preparing checkout..."}
      </p>
    </main>
  );
}
