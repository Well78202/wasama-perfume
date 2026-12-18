
"use client";

import { LockKeyhole } from "lucide-react";

import { CHECKOUT_STYLES } from "@/lib/checkout/checkout.constants";

type PrivacyConsentProps = {
  locale: "ar" | "en";
  accepted: boolean;
  onAcceptedChange: (accepted: boolean) => void;
};

export default function PrivacyConsent({
  locale,
  accepted,
  onAcceptedChange,
}: PrivacyConsentProps) {
  const ar = locale === "ar";

  return (
    <section
      className={CHECKOUT_STYLES.card}
      aria-labelledby="privacy-heading"
    >
      <div className="mb-3 flex items-center gap-3">
        <LockKeyhole
          size={21}
          className="text-[#a66d36]"
        />

        <h2
          id="privacy-heading"
          className="text-lg font-extrabold"
        >
          {ar
            ? "الخصوصية ومراجعة البيانات"
            : "Privacy and review"}
        </h2>
      </div>

      <p className="mb-4 text-sm leading-7 text-neutral-600">
        {ar
          ? "هنستخدم الاسم ورقم الهاتف والعنوان لمعالجة الطلب والتواصل بشأن التوصيل. الدفع بيتم خارج الموقع، ومش بنطلب بيانات بطاقة بنكية أو كلمة مرور."
          : "We use your name, phone number and address to process your order and arrange delivery. Payment happens outside the website; we do not request card details or passwords."}
      </p>

      <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#e7d9c8] bg-[#fffaf3] p-4 text-sm leading-7">
        <input
          type="checkbox"
          required
          checked={accepted}
          onChange={(event) =>
            onAcceptedChange(event.target.checked)
          }
          className="mt-1.5 h-4 w-4 shrink-0 accent-[#a66d36]"
        />

        <span>
          {ar
            ? "راجعت بيانات التوصيل والإجمالي، وفاهم إن الطلب هيتسجل في انتظار دفع المبلغ كاملًا ومراجعته قبل التأكيد."
            : "I have reviewed my delivery details and total, and understand that my order will await full payment and verification before confirmation."}
        </span>
      </label>
    </section>
  );
}
