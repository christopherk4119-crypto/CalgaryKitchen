"use client";

import { track as vercelTrack } from "@vercel/analytics";

type Params = Record<string, string | number | boolean | null>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** Sends an event to GA4 (if configured) and Vercel Analytics. Never throws. */
export function trackEvent(name: "generate_lead" | "click_to_call" | (string & {}), params: Params = {}) {
  try {
    window.gtag?.("event", name, params);
  } catch {}
  try {
    vercelTrack(name, params);
  } catch {}
}
