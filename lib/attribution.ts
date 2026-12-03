/**
 * Quote-request attribution: how the visitor reached the site (organic search, paid ad, referral,
 * direct) and the first page they landed on. It is kept in the browser while they look around and is
 * sent with the request form, then stored on the request's `source` so staff and reports can see
 * which pages bring in quote requests.
 *
 * No personal data: only a page path (query string and fragment removed, private paths redacted),
 * the referring site's host name, UTM tags and whether an ad click ID was present (not the ID).
 *
 * Pure module (no "@/" imports) so tests can import it directly.
 */

export const ATTRIBUTION_STORAGE_KEY = "rat_attribution";
/** A visit ends after 30 minutes without a page view, matching common analytics practice. */
export const VISIT_TIMEOUT_MS = 30 * 60 * 1000;

export interface VisitAttribution {
  /** First page of the visit, path only. */
  landing: string;
  /** External referring host, "" when none (typed URL, bookmark, app, or referrer withheld). */
  referrerHost: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  /** An ad click ID (gclid, gbraid, wbraid, msclkid) was on the landing URL. */
  paidClick: boolean;
}

export interface StoredVisit extends VisitAttribution {
  /** Last page view, ms since epoch. */
  seenAt: number;
}

/**
 * Attribution is not recorded (and any stored entry is removed) when the browser sends the Global
 * Privacy Control signal. Only an explicit `true` counts; a missing value means no signal.
 */
export function attributionAllowed(nav: { globalPrivacyControl?: unknown } | undefined): boolean {
  return nav?.globalPrivacyControl !== true;
}

/**
 * Whether the browser's attribution entry should be cleared after a quote request: only when the
 * server confirmed it (HTTP 2xx and `success: true`). Failed, rejected or unreadable responses keep
 * it, so a retry still carries the attribution. The copy already stored with the request is never
 * affected by this.
 */
export function shouldClearAfterSubmit(httpOk: boolean, body: unknown): boolean {
  return httpOk && typeof body === "object" && body !== null && (body as { success?: unknown }).success === true;
}

const PRIVATE_PREFIXES = ["/quote/", "/admin"];

const SEARCH_ENGINES: [RegExp, string][] = [
  [/(^|\.)google\.[a-z.]+$/, "google"],
  [/(^|\.)bing\.com$/, "bing"],
  [/(^|\.)duckduckgo\.com$/, "duckduckgo"],
  [/(^|\.)yahoo\.com$/, "yahoo"],
  [/(^|\.)ecosia\.org$/, "ecosia"],
  [/(^|\.)search\.brave\.com$/, "brave"],
  [/(^|\.)yandex\.[a-z.]+$/, "yandex"],
  [/(^|\.)baidu\.com$/, "baidu"],
];

const PAID_MEDIUMS = /^(cpc|ppc|paid|paidsearch|paid_search|paid-search|sem|display|cpm|paid_social|paidsocial)$/i;
const CLICK_IDS = ["gclid", "gbraid", "wbraid", "msclkid"];

/** Our own hosts: a referrer from these is an internal page, not a traffic source. */
function isOwnHost(host: string, ownHost: string): boolean {
  const strip = (h: string) => h.replace(/^www\./, "");
  return strip(host) === strip(ownHost) || host === "localhost";
}

/** A page path safe to store: path only, private pages redacted, limited characters and length. */
export function safePath(value: unknown): string {
  if (typeof value !== "string" || !value.startsWith("/")) return "";
  let path = value.split(/[?#]/)[0];
  for (const prefix of PRIVATE_PREFIXES) {
    if (path === prefix.replace(/\/$/, "") || path.startsWith(prefix)) return `${prefix.replace(/\/$/, "")}/(private)`;
  }
  path = path.replace(/[^A-Za-z0-9/_.%~-]/g, "");
  return path.slice(0, 120) || "/";
}

/** A host name safe to store, or "". */
export function safeHost(value: unknown): string {
  if (typeof value !== "string") return "";
  const host = value.trim().toLowerCase();
  return /^[a-z0-9.-]{1,100}$/.test(host) ? host : "";
}

/** A UTM value safe to store: letters, digits and a few separators, at most 60 characters. */
export function safeToken(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.trim().replace(/[^A-Za-z0-9_.+-]/g, "-").replace(/-+/g, "-").slice(0, 60);
}

/** Attribution for a full page load, from its URL and document.referrer. */
export function captureVisit(href: string, referrer: string): VisitAttribution {
  const url = new URL(href);
  let referrerHost = "";
  if (referrer) {
    try {
      const host = safeHost(new URL(referrer).hostname);
      if (host && !isOwnHost(host, url.hostname)) referrerHost = host;
    } catch {
      // Unparseable referrer: treat as none.
    }
  }
  const q = url.searchParams;
  return {
    landing: safePath(url.pathname),
    referrerHost,
    utmSource: safeToken(q.get("utm_source") ?? ""),
    utmMedium: safeToken(q.get("utm_medium") ?? ""),
    utmCampaign: safeToken(q.get("utm_campaign") ?? ""),
    paidClick: CLICK_IDS.some((id) => q.has(id)),
  };
}

/** Whether this page load carries its own traffic source (it then starts a new visit). */
export function hasSource(a: VisitAttribution): boolean {
  return Boolean(a.referrerHost || a.utmSource || a.utmMedium || a.paidClick);
}

/**
 * The visit to keep after a full page load: a load with its own source (search engine, ad, link from
 * another site, UTM tags) always starts a new visit; otherwise the stored visit continues if it's
 * recent, and a new "direct" visit starts if it isn't.
 */
export function nextVisit(stored: StoredVisit | null, current: VisitAttribution, now: number): StoredVisit {
  if (stored && !hasSource(current) && now - stored.seenAt < VISIT_TIMEOUT_MS) return { ...stored, seenAt: now };
  return { ...current, seenAt: now };
}

/** Rebuild attribution from untrusted input (sessionStorage or a request body). Null when unusable. */
export function sanitizeAttribution(value: unknown): VisitAttribution | null {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  const v = value as Record<string, unknown>;
  const landing = safePath(v.landing);
  if (!landing) return null;
  return {
    landing,
    referrerHost: safeHost(v.referrerHost),
    utmSource: safeToken(v.utmSource),
    utmMedium: safeToken(v.utmMedium),
    utmCampaign: safeToken(v.utmCampaign),
    paidClick: v.paidClick === true,
  };
}

function searchEngine(host: string): string | undefined {
  return SEARCH_ENGINES.find(([re]) => re.test(host))?.[1];
}

/**
 * Traffic channel, e.g. "organic:google", "paid:google", "referral:example.com", "campaign:newsletter/email"
 * or "direct". Ad clicks and paid UTM mediums count as paid even when the referrer is a search engine.
 */
export function channelOf(a: VisitAttribution): string {
  const engine = a.referrerHost ? searchEngine(a.referrerHost) : undefined;
  if (a.paidClick || PAID_MEDIUMS.test(a.utmMedium)) return `paid:${a.utmSource || engine || a.referrerHost || "unknown"}`;
  if (a.utmSource || a.utmMedium) return `campaign:${a.utmSource || "unknown"}/${a.utmMedium || "unknown"}`;
  if (engine) return `organic:${engine}`;
  if (a.referrerHost) return `referral:${a.referrerHost}`;
  return "direct";
}

/**
 * Upper bound for formatAttribution(). The sanitizers already limit it (longest possible is 333:
 * a 130-character campaign channel, a 120-character landing path and a 60-character campaign);
 * this cap is a second guard. quote_requests.source is Postgres `text`, which has no length limit.
 */
export const ATTRIBUTION_MAX_LENGTH = 340;

/** One-line summary stored with the request, e.g. "organic:google · landing /category/brakes/brake-pads". */
export function formatAttribution(a: VisitAttribution): string {
  const parts = [channelOf(a), `landing ${a.landing}`];
  if (a.utmCampaign) parts.push(`campaign ${a.utmCampaign}`);
  return parts.join(" · ").slice(0, ATTRIBUTION_MAX_LENGTH);
}

const SOURCE_SEPARATOR = " · ";

/**
 * The value stored in quote_requests.source: the form, then the traffic source when known,
 * e.g. "web:availability-form · organic:google · landing /category/brakes/brake-pads".
 * Without attribution it is exactly the form source, as before; with it, it still starts with the
 * form source, so prefix matches (`like 'web:availability-form%'`) cover old and new rows.
 */
export function requestSourceLabel(source: string, attribution?: string): string {
  return attribution ? `${source}${SOURCE_SEPARATOR}${attribution}` : source;
}

/**
 * Splits a stored quote_requests.source for display: the form ("availability-form") and the traffic
 * source, or null for rows stored before attribution existed (and requests without it).
 */
export function splitRequestSource(stored: string): { form: string; attribution: string | null } {
  const at = stored.indexOf(SOURCE_SEPARATOR);
  const form = (at === -1 ? stored : stored.slice(0, at)).replace(/^web:/, "");
  const attribution = at === -1 ? null : stored.slice(at + SOURCE_SEPARATOR.length) || null;
  return { form, attribution };
}
