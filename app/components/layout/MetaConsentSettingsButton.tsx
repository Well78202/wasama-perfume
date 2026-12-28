"use client";

import { openMetaConsentSettings } from "@/lib/meta-pixel";

import type { Locale } from "@/lib/translations";

export default function MetaConsentSettingsButton({ locale }: { locale: Locale }) {
  return (
    <button
      type="button"
      onClick={openMetaConsentSettings}
      className="mt-5 text-sm font-bold text-[#a66d36] underline underline-offset-4"
    >
      {locale === "ar" ? "إعدادات ملفات التتبع" : "Tracking preferences"}
    </button>
  );
}
