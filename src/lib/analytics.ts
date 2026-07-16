/**
 * Analytics — privacy-friendly event tracking layer.
 * Stores events in localStorage (no external service, no cookies).
 * Enabled/disabled via siteConfig.enableAnalytics.
 * Events: button clicks, form interactions, command palette, copy-link, share, theme toggle.
 *
 * Usage:
 *   import { track } from "@/lib/analytics";
 *   track("cta_click", { label: "start_project", section: "hero" });
 */

export type AnalyticsEvent = {
  id: string;
  type: string;
  timestamp: number;
  page: string;
  data?: Record<string, unknown>;
};

const STORAGE_KEY = "arya-analytics-events";
const MAX_EVENTS = 200; // cap to avoid unbounded growth

/**
 * Track an analytics event. No-op if analytics is disabled or localStorage unavailable.
 * Privacy-friendly: no PII, no external requests, stored locally only.
 */
export function track(type: string, data?: Record<string, unknown>): void {
  try {
    // Check if analytics is enabled (client-side only)
    if (typeof window === "undefined") return;
    const enabled = (window as unknown as { __aryaAnalyticsEnabled?: boolean }).__aryaAnalyticsEnabled;
    if (!enabled) return;

    const events = getEvents();
    const event: AnalyticsEvent = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      type,
      timestamp: Date.now(),
      page: window.location.pathname,
      data,
    };
    events.push(event);
    // Cap storage
    if (events.length > MAX_EVENTS) {
      events.splice(0, events.length - MAX_EVENTS);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
  } catch {
    /* localStorage unavailable or quota — ignore */
  }
}

/**
 * Get all stored analytics events (for debugging / export).
 */
export function getEvents(): AnalyticsEvent[] {
  try {
    if (typeof window === "undefined") return [];
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AnalyticsEvent[]) : [];
  } catch {
    return [];
  }
}

/**
 * Clear all stored analytics events.
 */
export function clearEvents(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

/**
 * Set analytics enabled state (called by CookieConsent).
 */
export function setAnalyticsEnabled(enabled: boolean): void {
  try {
    if (typeof window === "undefined") return;
    (window as unknown as { __aryaAnalyticsEnabled?: boolean }).__aryaAnalyticsEnabled = enabled;
    localStorage.setItem("arya-analytics-consent", enabled ? "granted" : "denied");
  } catch {
    /* ignore */
  }
}

/**
 * Get stored consent state ("granted" | "denied" | null).
 */
export function getConsentState(): "granted" | "denied" | null {
  try {
    if (typeof window === "undefined") return null;
    const state = localStorage.getItem("arya-analytics-consent");
    return state as "granted" | "denied" | null;
  } catch {
    return null;
  }
}
