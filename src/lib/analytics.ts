export type WhatsAppClickSource =
  | "header"
  | "hero"
  | "process"
  | "faq"
  | "final_cta"
  | "floating_button"
  | "mobile_sticky"
  | "content";

type EventPayload = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Sends to GA4 via window.gtag when @next/third-parties has loaded it
 * (only happens when NEXT_PUBLIC_GA_MEASUREMENT_ID is set). Fails silently
 * otherwise so this is always safe to call. Never pass PII (name, email,
 * phone, message content) in the payload.
 */
export function trackEvent(eventName: string, payload?: EventPayload): void {
  if (process.env.NODE_ENV === "development") {
    console.debug("[trackEvent]", eventName, payload);
  }

  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", eventName, payload);
  }
}
