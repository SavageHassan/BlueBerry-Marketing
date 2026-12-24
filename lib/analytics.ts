type Event = "audit_start" | "audit_step_complete" | "audit_submit" | "newsletter_signup" | "cta_click";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** Does nothing when NEXT_PUBLIC_GA_ID is not set. Never pass personal data here. */
export function track(event: Event, params: Record<string, string | number> = {}) {
  window.gtag?.("event", event, params);
}
