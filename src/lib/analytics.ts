export type WhatsAppClickSource =
  | "header"
  | "hero"
  | "process"
  | "faq"
  | "final_cta"
  | "floating_button";

type EventPayload = Record<string, string | number | boolean | undefined>;

/**
 * No-op today. Kept as the single entry point for click tracking so a real
 * analytics provider can be wired in later without touching call sites.
 */
export function trackEvent(eventName: string, payload?: EventPayload): void {
  if (process.env.NODE_ENV === "development") {
    console.debug("[trackEvent]", eventName, payload);
  }
}
