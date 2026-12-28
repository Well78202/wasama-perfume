"use client";

import { useEffect, useRef } from "react";
import { hasMetaConsent, trackMetaEvent } from "@/lib/meta-pixel";

export default function ProductViewContent({
  productId,
  value,
}: {
  productId: string;
  value: number;
}) {
  const lastProductId = useRef<string | null>(null);

  useEffect(() => {
    const sendViewContent = () => {
      if (!hasMetaConsent() || lastProductId.current === productId) return;
      lastProductId.current = productId;
      trackMetaEvent("ViewContent", {
        content_type: "product",
        content_ids: [productId],
        value,
        currency: "EGP",
      });
    };

    sendViewContent();
    window.addEventListener("wasama-meta-consent-changed", sendViewContent);
    return () => window.removeEventListener("wasama-meta-consent-changed", sendViewContent);
  }, [productId, value]);

  return null;
}
