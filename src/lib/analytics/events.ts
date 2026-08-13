import { useConsentStore } from "@/stores/consent-store";

/**
 * Decoupled event layer. Nothing here calls a real analytics vendor —
 * `dispatch()` is the single seam to wire GA4/Segment/etc. later. Events
 * only fire once the user has accepted the cookie banner, and free-text
 * advisor conversation content is never sent through this layer (see
 * `lib/advisor` — only slugs/labels are tracked).
 */
export type AnalyticsEvent =
  | { name: "view_product"; slug: string }
  | { name: "add_to_cart"; slug: string; quantity: number }
  | { name: "begin_checkout"; itemCount: number; total: number }
  | { name: "purchase_demo"; itemCount: number; total: number }
  | { name: "advisor_start" }
  | { name: "advisor_complete"; primarySlug: string; secondarySlug?: string }
  | { name: "advisor_recommendation_view"; slug: string }
  | { name: "discovery_set_view" };

type EventPayload<T extends AnalyticsEvent["name"]> = Omit<
  Extract<AnalyticsEvent, { name: T }>,
  "name"
>;

declare global {
  interface Window {
    __malaPielEvents?: AnalyticsEvent[];
  }
}

export function trackEvent<T extends AnalyticsEvent["name"]>(
  name: T,
  payload?: EventPayload<T>,
) {
  if (typeof window === "undefined") return;
  const consent = useConsentStore.getState().analytics;
  if (consent !== true) return;

  const event = { name, ...(payload ?? {}) } as AnalyticsEvent;
  window.__malaPielEvents = window.__malaPielEvents ?? [];
  window.__malaPielEvents.push(event);

  if (process.env.NODE_ENV !== "production") {
    console.debug("[analytics]", event);
  }

  // Real vendor wiring goes here, e.g.:
  // window.gtag?.("event", name, payload);
}
