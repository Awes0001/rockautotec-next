/**
 * SEO audit rules for rockautotec.com pages. Pure (HTML string in, findings out), used by
 * scripts/seo-audit.mts and unit-tested. The rules mirror the site's own content rules: one H1,
 * self-canonical www URL, title ≤ 60 characters, description 120–160 characters, valid JSON-LD,
 * no thin pages, no duplicate titles or descriptions, every sitemap page linked from another page.
 */
import { nearDuplicates } from "./text-similarity.ts";

export type PageData = {
  url: string;
  status: number;
  redirectedTo?: string;
  title: string;
  description: string;
  canonical: string;
  robots: string;
  h1: string[];
  h2Count: number;
  internalLinks: string[];
  jsonLdValid: boolean;
  jsonLdTypes: string[];
  words: number;
  mainText: string;
};

export type Finding = { url: string; severity: "error" | "warning" | "info"; rule: string; detail: string };

const decode = (s: string) =>
  s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ");
const strip = (s: string) => decode(s.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const attr = (tag: string, name: string) => decode(tag.match(new RegExp(`${name}="([^"]*)"`, "i"))?.[1] ?? "");

export function extractPage(url: string, status: number, html: string, origin: string, redirectedTo?: string): PageData {
  const head = html.split(/<\/head>/i)[0] ?? "";
  const metaTag = (name: string) => head.match(new RegExp(`<meta[^>]+name="${name}"[^>]*>`, "i"))?.[0] ?? "";
  const canonicalTag = head.match(/<link[^>]+rel="canonical"[^>]*>/i)?.[0] ?? "";
  const body = html.slice(head.length);
  const main = body.match(/<main[\s\S]*?<\/main>/i)?.[0] ?? body;
  const mainText = strip(main.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " "));
  const h1 = [...body.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => strip(m[1]));
  const links = new Set<string>();
  for (const m of body.matchAll(/<a[^>]+href="([^"]+)"/gi)) {
    const href = decode(m[1]);
    let path: string | null = null;
    if (href.startsWith("/") && !href.startsWith("//")) path = href;
    else if (href.startsWith(origin)) path = href.slice(origin.length) || "/";
    if (path) links.add(path.split("#")[0].split("?")[0] || "/");
  }
  let jsonLdValid = true;
  const jsonLdTypes: string[] = [];
  for (const m of html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const data = JSON.parse(m[1]);
      const items = Array.isArray(data) ? data : data["@graph"] ?? [data];
      for (const it of items) if (it && it["@type"]) jsonLdTypes.push(String(it["@type"]));
    } catch {
      jsonLdValid = false;
    }
  }
  return {
    url,
    status,
    redirectedTo,
    title: strip(head.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? ""),
    description: attr(metaTag("description"), "content"),
    canonical: attr(canonicalTag, "href"),
    robots: attr(metaTag("robots"), "content"),
    h1,
    h2Count: (body.match(/<h2[\s>]/gi) ?? []).length,
    internalLinks: [...links],
    jsonLdValid,
    jsonLdTypes,
    words: mainText ? mainText.split(" ").length : 0,
    mainText,
  };
}

const norm = (u: string) => u.replace(/\/+$/, "") || "/";

export function auditPage(p: PageData, expectedUrl = p.url): Finding[] {
  const f: Finding[] = [];
  const add = (severity: Finding["severity"], rule: string, detail: string) => f.push({ url: p.url, severity, rule, detail });
  if (p.status !== 200) add("error", "status", `HTTP ${p.status}`);
  if (p.redirectedTo) add("error", "redirect", `Sitemap URL redirects to ${p.redirectedTo}`);
  if (/noindex/i.test(p.robots)) add("error", "noindex", "Page in the sitemap is noindex");
  if (!p.canonical) add("error", "canonical-missing", "No canonical link");
  else if (norm(p.canonical) !== norm(expectedUrl)) add("error", "canonical-mismatch", `Canonical is ${p.canonical}`);
  if (p.h1.length !== 1) add("error", "h1-count", `${p.h1.length} H1 headings`);
  if (!p.title) add("error", "title-missing", "No <title>");
  else if (p.title.length > 60) add("warning", "title-length", `Title is ${p.title.length} characters (Google shows about 60)`);
  if (!p.description) add("error", "description-missing", "No meta description");
  else if (p.description.length < 120 || p.description.length > 160) add("warning", "description-length", `Description is ${p.description.length} characters (target 120–160)`);
  if (!p.jsonLdValid) add("error", "json-ld", "A JSON-LD block does not parse");
  if (p.words < 200) add("warning", "thin", `Only ${p.words} words in <main>`);
  if (p.h2Count === 0 && p.words >= 200) add("info", "no-h2", "Long page without H2 sections");
  return f;
}

export type SiteAudit = {
  findings: Finding[];
  duplicateTitles: { title: string; urls: string[] }[];
  duplicateDescriptions: { description: string; urls: string[] }[];
  nearDuplicatePages: { a: string; b: string; score: number }[];
  orphans: string[];
  brokenLinks: { link: string; status: number; from: string[] }[];
};

export function auditSite(pages: PageData[], linkStatus: Record<string, number>, origin: string): SiteAudit {
  const findings = pages.flatMap((p) => auditPage(p));
  const group = (key: (p: PageData) => string) => {
    const m = new Map<string, string[]>();
    for (const p of pages) {
      const k = key(p);
      if (k) m.set(k, [...(m.get(k) ?? []), p.url]);
    }
    return [...m.entries()].filter(([, urls]) => urls.length > 1);
  };
  const linkedFrom = new Map<string, string[]>();
  for (const p of pages) for (const l of p.internalLinks) linkedFrom.set(norm(l), [...(linkedFrom.get(norm(l)) ?? []), p.url]);
  const orphans = pages
    .map((p) => norm(p.url.replace(origin, "") || "/"))
    .filter((path) => path !== "/" && !(linkedFrom.get(path) ?? []).some((from) => norm(from.replace(origin, "") || "/") !== path));
  const brokenLinks = Object.entries(linkStatus)
    .filter(([, s]) => s >= 400 || s === 0)
    .map(([link, status]) => ({ link, status, from: (linkedFrom.get(norm(link)) ?? []).slice(0, 3) }));
  return {
    findings,
    duplicateTitles: group((p) => p.title).map(([title, urls]) => ({ title, urls })),
    duplicateDescriptions: group((p) => p.description).map(([description, urls]) => ({ description, urls })),
    nearDuplicatePages: nearDuplicates(pages.map((p) => ({ id: p.url, text: p.mainText })), 0.8),
    orphans: orphans.map((path) => origin + path),
    brokenLinks,
  };
}

/** Search Console rows (exported CSV) → queries a page already ranks for but not on page one. */
export function strikingDistance(rows: { query: string; page: string; impressions: number; position: number }[], minImpressions = 10) {
  return rows
    .filter((r) => r.position > 8 && r.position <= 30 && r.impressions >= minImpressions && !/rock ?auto(?!tec)/i.test(r.query))
    .sort((a, b) => b.impressions - a.impressions);
}
