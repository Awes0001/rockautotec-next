"use client";

import { useEffect } from "react";
import { isQuoteLink, pageGroup, sendGa4Event } from "@/lib/analytics-events";

/**
 * GA4 click events for the two lead paths: phone links and links to the quote form.
 * Separate from components/call-tracker.tsx, which sends the Google Ads call conversion and is
 * unchanged. Only the page type and path are sent, never query strings or personal data.
 */
export default function EngagementTracker() {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      try {
        const link = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
        if (!link) return;
        const href = link.getAttribute("href");
        const page_type = pageGroup(window.location.pathname);
        const page_path = window.location.pathname;
        if (href?.toLowerCase().startsWith("tel:")) sendGa4Event("phone_call_click", { page_type, page_path });
        else if (isQuoteLink(href)) sendGa4Event("quote_cta_click", { page_type, page_path });
      } catch {
        // Measurement must never block navigation or a call.
      }
    }
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);
  return null;
}
