/**
 * SEO audit assistant. Reads the live (or preview/local) sitemap, checks every page against
 * lib/seo-audit.ts, checks every internal link, and writes a Markdown + JSON report to reports/.
 *
 *   node scripts/seo-audit.mts [baseUrl] [--gsc queries.csv] [--ai]
 *
 * --gsc  Search Console export (columns: query,page,clicks,impressions,position) → adds
 *        "striking distance" queries (positions 9–30) per page.
 * --ai   Asks the configured model (lib/ai/config.ts) for draft title/description ideas for pages
 *        with findings. Needs AI_SEO_ASSISTANT=on and AI_API_KEY/NVIDIA_API_KEY. Suggestions that fail
 *        the guardrails are dropped; the rest are labelled DRAFT and are never applied automatically.
 *
 * Read-only: it changes nothing on the website.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { auditSite, extractPage, strikingDistance, type PageData } from "../lib/seo-audit.ts";
import { readAiFlags, readLlmConfig } from "../lib/ai/config.ts";
import { chat } from "../lib/ai/llm.ts";
import { passesGuardrails } from "../lib/ai/guardrails.ts";

const args = process.argv.slice(2);
const base = (args.find((a) => !a.startsWith("--") && /^https?:/.test(a)) ?? "http://localhost:3000").replace(/\/+$/, "");
const gscPath = args.includes("--gsc") ? args[args.indexOf("--gsc") + 1] : undefined;
const useAi = args.includes("--ai");
const SITE_ORIGIN = "https://www.rockautotec.com";

async function get(url: string): Promise<{ status: number; text: string; finalUrl: string }> {
  try {
    const res = await fetch(url, { redirect: "follow", headers: { "User-Agent": "RockAutoTec-SEO-Audit/1.0" } });
    return { status: res.status, text: await res.text(), finalUrl: res.url };
  } catch {
    return { status: 0, text: "", finalUrl: url };
  }
}

async function pool<T, R>(items: T[], n: number, fn: (t: T) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(items.length);
  let i = 0;
  await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k]); } }));
  return out;
}

const sitemap = await get(`${base}/sitemap.xml`);
if (sitemap.status !== 200) {
  console.error(`Could not read ${base}/sitemap.xml (HTTP ${sitemap.status}).`);
  process.exit(1);
}
// Sitemap URLs are absolute production URLs; fetch them from `base` but report them as listed.
const listed = [...sitemap.text.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const pages: PageData[] = await pool(listed, 6, async (u) => {
  const path = u.replace(SITE_ORIGIN, "") || "/";
  const r = await get(base + path);
  const redirected = r.finalUrl.replace(base, "") !== path && r.finalUrl.replace(base, "") !== path + "/" ? r.finalUrl : undefined;
  return extractPage(u, r.status, r.text, SITE_ORIGIN, redirected);
});
const links = [...new Set(pages.flatMap((p) => p.internalLinks))].filter((l) => !/^\/(api|_next)\//.test(l));
const statuses = await pool(links, 8, async (l) => (await get(base + l)).status);
const linkStatus = Object.fromEntries(links.map((l, i) => [l, statuses[i]]));
const site = auditSite(pages, linkStatus, SITE_ORIGIN);

let gscSection = "";
if (gscPath) {
  const [header, ...lines] = readFileSync(gscPath, "utf8").trim().split(/\r?\n/);
  const cols = header.toLowerCase().split(",");
  const rows = lines.map((l) => {
    const c = l.split(",");
    const v = (k: string) => c[cols.indexOf(k)] ?? "";
    return { query: v("query"), page: v("page"), impressions: Number(v("impressions")), position: Number(v("position")) };
  });
  const sd = strikingDistance(rows);
  gscSection = `\n## Search Console: queries on positions 9–30\n\n| Query | Page | Impressions | Position |\n| --- | --- | --- | --- |\n${sd.slice(0, 40).map((r) => `| ${r.query} | ${r.page} | ${r.impressions} | ${r.position.toFixed(1)} |`).join("\n")}\n`;
}

let aiSection = "";
if (useAi) {
  const flags = readAiFlags(process.env);
  const config = readLlmConfig(process.env);
  if (!flags.seoAssistant || !config.usable) {
    aiSection = `\n## AI suggestions\n\nSkipped: ${!flags.seoAssistant ? "AI_SEO_ASSISTANT is not on" : !config.usable ? config.reason : ""}\n`;
  } else {
    const targets = pages.filter((p) => site.findings.some((f) => f.url === p.url && /title|description|thin/.test(f.rule))).slice(0, 15);
    const lines: string[] = [];
    for (const p of targets) {
      const r = await chat(config, [
        { role: "system", content: "You write SEO titles and meta descriptions for RockAutoTec, a US auto parts sourcing company that quotes parts by VIN. Use only facts in PAGE TEXT. No prices, stock, delivery times, guarantees or brand claims. Reply as two lines: TITLE: (max 55 characters) and DESCRIPTION: (120-155 characters)." },
        { role: "user", content: `URL: ${p.url}\nCURRENT TITLE: ${p.title}\nCURRENT DESCRIPTION: ${p.description}\nPAGE TEXT: ${p.mainText.slice(0, 3000)}` },
      ], { maxTokens: 160, timeoutMs: 20000 });
      if (!r.ok) { lines.push(`| ${p.url} | (model error: ${r.error}) | |`); continue; }
      const t = r.text.match(/TITLE:\s*(.+)/i)?.[1]?.trim() ?? "";
      const d = r.text.match(/DESCRIPTION:\s*(.+)/i)?.[1]?.trim() ?? "";
      const ok = t && d && t.length <= 60 && d.length >= 110 && d.length <= 165 && passesGuardrails(`${t} ${d}`, p.mainText + " " + p.title);
      lines.push(ok ? `| ${p.url} | DRAFT: ${t} | DRAFT: ${d} |` : `| ${p.url} | (rejected by checks) | |`);
    }
    aiSection = `\n## AI suggestions (drafts for review, model ${config.model})\n\n| Page | Title | Description |\n| --- | --- | --- |\n${lines.join("\n")}\n`;
  }
}

const date = new Date().toISOString().slice(0, 10);
const errors = site.findings.filter((f) => f.severity === "error");
const warnings = site.findings.filter((f) => f.severity === "warning");
const md = `# SEO audit — ${base} — ${date}

- Sitemap URLs: ${listed.length}
- Internal links checked: ${links.length}
- Errors: ${errors.length} · Warnings: ${warnings.length}
- Broken internal links: ${site.brokenLinks.length}
- Orphan pages (no link from another page): ${site.orphans.length}
- Duplicate titles: ${site.duplicateTitles.length} · Duplicate descriptions: ${site.duplicateDescriptions.length}
- Near-duplicate page text (≥ 80% similar): ${site.nearDuplicatePages.length}

## Findings

| Severity | Page | Rule | Detail |
| --- | --- | --- | --- |
${site.findings.map((f) => `| ${f.severity} | ${f.url.replace(SITE_ORIGIN, "")} | ${f.rule} | ${f.detail} |`).join("\n") || "| – | – | – | none |"}

## Broken internal links

${site.brokenLinks.map((b) => `- ${b.link} → ${b.status} (from ${b.from.join(", ")})`).join("\n") || "None."}

## Orphan pages

${site.orphans.join("\n") || "None."}

## Near-duplicate pages

${site.nearDuplicatePages.map((d) => `- ${d.a} ↔ ${d.b}: ${d.score}`).join("\n") || "None."}
${gscSection}${aiSection}`;

mkdirSync("reports", { recursive: true });
writeFileSync(`reports/seo-audit-${date}.md`, md);
writeFileSync(`reports/seo-audit-${date}.json`, JSON.stringify({ base, date, pages: pages.map((p) => ({ ...p, mainText: undefined })), ...site }, null, 2));
console.log(md.split("\n## Findings")[0]);
console.log(`\nReport: reports/seo-audit-${date}.md`);
process.exit(errors.length + site.brokenLinks.length > 0 ? 2 : 0);
