"use client";

export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "";
export const META_CONSENT_KEY = "wasama-meta-marketing-consent";

type MetaEventData = Record<string, unknown>;
type MetaPixelFunction = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[][];
  push?: (...args: unknown[]) => void;
  loaded?: boolean;
  version?: string;
};

declare global {
  interface Window {
    fbq?: MetaPixelFunction;
    _fbq?: MetaPixelFunction;
    __wasamaMetaPixelInitialized?: boolean;
    __wasamaMetaPixelScriptAdded?: boolean;
  }
}

export function hasMetaConsent(): boolean {
  if (typeof window === "undefined") return false;

  try {
    return window.localStorage.getItem(META_CONSENT_KEY) === "granted";
  } catch {
    return false;
  }
}

export function setMetaConsent(granted: boolean): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(META_CONSENT_KEY, granted ? "granted" : "denied");
  } catch {
    // Tracking stays disabled if consent cannot be saved.
  }

  if (!granted && window.fbq) {
    window.fbq("consent", "revoke");
  }

  window.dispatchEvent(new Event("wasama-meta-consent-changed"));
}

export function openMetaConsentSettings(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("wasama-meta-consent-settings"));
  }
}

export function ensureMetaPixel(): void {
  if (typeof window === "undefined" || !META_PIXEL_ID || !hasMetaConsent()) return;

  if (!window.fbq) {
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod(...args);
      else (fbq.queue ??= []).push(args);
    } as MetaPixelFunction;

    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.queue = [];
    window.fbq = fbq;
    window._fbq = fbq;
  }

  if (!window.__wasamaMetaPixelInitialized) {
    window.fbq("set", "autoConfig", false, META_PIXEL_ID);
    window.fbq("init", META_PIXEL_ID);
    window.__wasamaMetaPixelInitialized = true;
  }

  window.fbq("consent", "grant");

  if (!window.__wasamaMetaPixelScriptAdded) {
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
    window.__wasamaMetaPixelScriptAdded = true;
  }
}

export function createMetaEventId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function trackMetaEvent(
  eventName: string,
  data: MetaEventData = {},
  eventId = createMetaEventId(),
): string | null {
  if (!META_PIXEL_ID || !hasMetaConsent()) return null;

  ensureMetaPixel();
  window.fbq?.("track", eventName, data, { eventID: eventId });
  return eventId;
}

export function trackMetaEventOnce(
  storageKey: string,
  eventName: string,
  data: MetaEventData,
  eventId: string,
): boolean {
  if (!hasMetaConsent()) return false;

  try {
    if (window.localStorage.getItem(storageKey)) return false;
    window.localStorage.setItem(storageKey, eventId);
  } catch {
    // Without persistent storage, do not risk sending a duplicate event.
    return false;
  }

  return trackMetaEvent(eventName, data, eventId) !== null;
}
