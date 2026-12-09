"use client";

type Params = Record<string, string | number | boolean | null>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/**
 * Sends an event to GA4 if it is configured (NEXT_PUBLIC_GA4_ID). GA4 loads lazily, so events fired
 * before it loads are queued in dataLayer and sent once it arrives. Never throws.
 */
export function trackEvent(name: "generate_lead" | "click_to_call" | (string & {}), params: Params = {}) {
  try {
    if (!process.env.NEXT_PUBLIC_GA4_ID) return;
    if (window.gtag) window.gtag("event", name, params);
    else (window.dataLayer ||= []).push(["event", name, params]);
  } catch {}
}
