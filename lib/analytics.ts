/**
 * Typed, client-safe analytics helper.
 *
 * All GA4-standard ecommerce events are pushed to the GTM dataLayer in ZAR.
 * Every event also carries a unique `event_id` (and `transaction_id` for
 * purchases) so Meta can deduplicate browser pixel events against the
 * server-side Conversions API (CAPI).
 */

import { sendCompleteRegistrationCapi } from "@/src/lib/meta-pixel";

export type AnalyticsEventName =
  | "view_item"
  | "begin_checkout"
  | "purchase"
  | "generate_lead"
  | "list_item";

export const ANALYTICS_CURRENCY = "ZAR" as const;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

/** Unique id shared between the browser pixel and Meta CAPI for deduplication. */
export function generateEventId(): string {
  if (typeof window !== "undefined" && typeof window.crypto?.randomUUID === "function") {
    return window.crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (char) => {
    const random = (Math.random() * 16) | 0;
    const value = char === "x" ? random : (random & 0x3) | 0x8;
    return value.toString(16);
  });
}

/**
 * Push an event to the GTM dataLayer.
 *
 * - Safe to call server-side (no-op).
 * - Safe to call before GTM has loaded (events are queued and replayed).
 * - Clears a stale `ecommerce` object before pushing a new ecommerce event,
 *   as required by GA4.
 */
export function pushToDataLayer(event: string, payload: Record<string, unknown> = {}): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  if ("ecommerce" in payload) {
    window.dataLayer.push({ ecommerce: null });
  }
  window.dataLayer.push({ event, ...payload });
}

export interface AnalyticsItem {
  item_id: string;
  item_name: string;
  item_category?: string;
  item_brand?: string;
  item_type?: string;
  price?: number;
  quantity?: number;
}

function sumItems(items: AnalyticsItem[]): number {
  return items.reduce((sum, item) => sum + (item.price ?? 0) * (item.quantity ?? 1), 0);
}

function pushEcommerce(
  eventName: AnalyticsEventName,
  items: AnalyticsItem[],
  value: number,
  extra: Record<string, unknown> = {}
): void {
  pushToDataLayer(eventName, {
    ecommerce: {
      currency: ANALYTICS_CURRENCY,
      value,
      items,
      ...extra,
    },
    event_id: generateEventId(),
  });
}

/** Fire when a visitor views an equipment listing. */
export function trackViewItem(item: AnalyticsItem): void {
  pushEcommerce("view_item", [item], item.price ?? 0);
}

/** Fire when an owner successfully lists an item. */
export function trackListItem(item: AnalyticsItem): void {
  pushEcommerce("list_item", [item], item.price ?? 0);
}

/** Fire when a user starts the payment flow. */
export function trackBeginCheckout(items: AnalyticsItem[], value?: number): void {
  pushEcommerce("begin_checkout", items, value ?? sumItems(items));
}

/** Fire when a rental/sale is completed. `transactionId` deduplicates in GA4 & Meta. */
export function trackPurchase(
  transactionId: string,
  items: AnalyticsItem[],
  value?: number
): void {
  const total = value ?? sumItems(items);
  pushToDataLayer("purchase", {
    ecommerce: {
      currency: ANALYTICS_CURRENCY,
      value: total,
      transaction_id: transactionId,
      items,
    },
    transaction_id: transactionId,
    event_id: generateEventId(),
  });
}

/**
 * Fire when a visitor completes onboarding (sign-up). Also mirrors a
 * CompleteRegistration conversion to Meta CAPI with the same `event_id`.
 */
export function trackGenerateLead(email?: string): void {
  const eventId = generateEventId();
  pushToDataLayer("generate_lead", {
    value: 0,
    currency: ANALYTICS_CURRENCY,
    lead_type: "signup",
    event_id: eventId,
  });
  if (email) {
    void sendCompleteRegistrationCapi(email, eventId);
  }
}
