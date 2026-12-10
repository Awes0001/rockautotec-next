/**
 * GA4 events for measuring leads (quote requests, messages, calls) by landing page and channel.
 *
 * - Events go only to the GA4 property (`send_to`), never to the Google Ads tag, so the existing
 *   Ads call conversion in components/call-tracker.tsx is unaffected.
 * - No personal data: no names, emails, phone numbers, VINs, request references or form text.
 * - A no-op where gtag isn't loaded (private quote links and the staff dashboard; see
 *   components/analytics.tsx) and if tracking fails, so it can never block a form or a call.
 *
 * In GA4, mark `generate_lead` as a key event (see docs/seo/measurement-plan.md).
 */
export const GA4_ID = "G-QMTF5JVRYW";

/** Google Tag Manager container requested by the Google Ads team (December 10, 2026). */
export const GTM_ID = "GTM-TRVCP2XP";

/** Microsoft Clarity project (heatmaps and session recordings), created December 6, 2026. */
export const CLARITY_ID = "zouart642s";

export type LeadForm = "quote_request" | "contact" | "fleet";

type GtagFn = (...args: unknown[]) => void;

export function sendGa4Event(name: string, params: Record<string, string | number | boolean> = {}): void {
  try {
    const gtag = (globalThis as unknown as { gtag?: GtagFn }).gtag;
    if (typeof gtag === "function") gtag("event", name, { ...params, send_to: GA4_ID });
  } catch {
    // Measurement must never break the page.
  }
}

/** A quote request or message was accepted by the server. */
export function trackLead(form: LeadForm, extra: Record<string, string | boolean> = {}): void {
  sendGa4Event("generate_lead", { form_name: form, ...extra });
}

/** True for links that open the quote form: "#check-availability", "/#check-availability" or "/?…#check-availability". */
export function isQuoteLink(href: string | null): boolean {
  if (!href) return false;
  return /^(\/(\?[^#]*)?)?#check-availability$/.test(href);
}

/** Where on the site a link sits, without query strings (which can carry vehicle details). */
export function pageGroup(pathname: string): string {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 0) return "home";
  if (parts[0] === "category") return parts.length >= 3 ? "part_type" : "category";
  return parts[0];
}
