"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  ensureMetaPixel,
  META_CONSENT_KEY,
  setMetaConsent,
  trackMetaEvent,
} from "@/lib/meta-pixel";

type Consent = "granted" | "denied" | null;

export default function MetaPixelManager() {
  const pathname = usePathname();
  const [consent, setConsent] = useState<Consent>(null);
  const [promptOpen, setPromptOpen] = useState(false);
  const lastPageRef = useRef<string | null>(null);

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(META_CONSENT_KEY);
    } catch {
      // A storage failure keeps tracking disabled and asks again next visit.
    }

    setConsent(saved === "granted" || saved === "denied" ? saved : null);
    setPromptOpen(saved !== "granted" && saved !== "denied");

    const syncConsent = () => {
      let next: string | null = null;
      try {
        next = window.localStorage.getItem(META_CONSENT_KEY);
      } catch {
        next = null;
      }

      setConsent(next === "granted" || next === "denied" ? next : null);
    };
    const openSettings = () => setPromptOpen(true);

    window.addEventListener("storage", syncConsent);
    window.addEventListener("wasama-meta-consent-changed", syncConsent);
    window.addEventListener("wasama-meta-consent-settings", openSettings);

    return () => {
      window.removeEventListener("storage", syncConsent);
      window.removeEventListener("wasama-meta-consent-changed", syncConsent);
      window.removeEventListener("wasama-meta-consent-settings", openSettings);
    };
  }, []);

  useEffect(() => {
    if (consent !== "granted") {
      lastPageRef.current = null;
      return;
    }

    if (pathname.startsWith("/admin")) return;

    ensureMetaPixel();
    if (lastPageRef.current === pathname) return;

    lastPageRef.current = pathname;
    trackMetaEvent("PageView", { page_path: pathname });
  }, [consent, pathname]);

  function chooseConsent(granted: boolean) {
    setMetaConsent(granted);
    setConsent(granted ? "granted" : "denied");
    setPromptOpen(false);
  }

  if (!promptOpen) return null;

  const isArabic = !pathname.startsWith("/en");

  return (
    <aside
      aria-label={isArabic ? "إعدادات الخصوصية" : "Privacy settings"}
      className="fixed inset-x-3 bottom-3 z-[2147483646] mx-auto max-w-xl rounded-2xl border border-[#e7d9c8] bg-white p-4 shadow-2xl sm:inset-x-auto sm:bottom-5 sm:start-5 sm:p-5"
    >
      <p className="text-sm font-bold text-[#171411]">
        {isArabic ? "اختيارات ملفات التتبع" : "Tracking preferences"}
      </p>
      <p className="mt-2 text-xs leading-6 text-neutral-600">
        {isArabic
          ? "نستخدم Meta Pixel لقياس الزيارات وتحسين الإعلانات. لن يعمل إلا بعد موافقتك، ويمكنك تغيير اختيارك من صفحة الخصوصية."
          : "We use Meta Pixel to measure visits and improve advertising. It runs only with your consent. You can change your choice from the privacy page."}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => chooseConsent(true)}
          className="min-h-10 rounded-lg bg-[#171411] px-4 text-xs font-bold text-white"
        >
          {isArabic ? "السماح بالتتبع" : "Allow tracking"}
        </button>
        <button
          type="button"
          onClick={() => chooseConsent(false)}
          className="min-h-10 rounded-lg border border-[#e7d9c8] px-4 text-xs font-bold text-[#171411]"
        >
          {isArabic ? "رفض" : "Reject"}
        </button>
      </div>
    </aside>
  );
}
