"use client";

import { useEffect } from "react";
import { isQuoteLink, pageGroup, sendGa4Event } from "@/lib/analytics-events";

/**
 * GA4 click events for the two lead paths: phone links and links to the quote form.
 * Separate from components/call-tracker.tsx, which sends the Google Ads call conversion and is
 * unchanged. Only the page type and path are sent, never query strings or personal data.
 */
/** Ignore a repeat of the same event within this window (double taps), like call-tracker.tsx does. */
const DEDUPE_WINDOW_MS = 1000;

export default function EngagementTracker() {
  useEffect(() => {
    const lastSent: Record<string, number> = {};
    function send(name: string, params: Record<string, string>) {
      const now = Date.now();
      if (now - (lastSent[name] ?? 0) < DEDUPE_WINDOW_MS) return;
      lastSent[name] = now;
      sendGa4Event(name, params);
    }
    function handleClick(event: MouseEvent) {
      try {
        const link = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
        if (!link) return;
        const href = link.getAttribute("href");
        const page_type = pageGroup(window.location.pathname);
        const page_path = window.location.pathname;
        if (href?.toLowerCase().startsWith("tel:")) send("phone_call_click", { page_type, page_path });
        else if (isQuoteLink(href)) send("quote_cta_click", { page_type, page_path });
      } catch {
        // Measurement must never block navigation or a call.
      }
    }
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);
  return null;
}
