/**
 * Catalog assistant: writes review-only drafts (title, meta description, description, FAQs) for every
 * owner-confirmed brand × part-type line, with a duplicate-content check, to reports/.
 *
 *   node scripts/catalog-drafts.mts [--ai]
 *
 * --ai  Asks the configured model (lib/ai/config.ts) to reword each description using only the
 *       draft's source facts. Needs AI_CATALOG_DRAFTS=on and AI_API_KEY/NVIDIA_API_KEY. A rewording
 *       that fails the guardrails is dropped and the template draft is kept.
 *
 * Nothing is published: the owner reviews the report, and any accepted copy is added to the site in
 * a normal pull request with tests.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { VERIFIED_BRAND_PART_TYPES } from "../lib/verified-listings.ts";
import { MANUFACTURER_NAMES } from "../lib/catalog-meta.ts";
import { draftAll, type DraftInput } from "../lib/catalog-drafts.ts";
import { readAiFlags, readLlmConfig } from "../lib/ai/config.ts";
import { chat } from "../lib/ai/llm.ts";
import { passesGuardrails } from "../lib/ai/guardrails.ts";
import { similarity } from "../lib/text-similarity.ts";

// lib/catalog.ts can't be imported by plain Node (extensionless imports), so read its templates.
const catalogSource = readFileSync(new URL("../lib/catalog.ts", import.meta.url), "utf8");
const categoryOf = new Map([...catalogSource.matchAll(/\{ category: "([^"]+)",\s*partType: "([^"]+)"/g)].map((m) => [m[2], m[1]]));

const inputs: DraftInput[] = [...VERIFIED_BRAND_PART_TYPES].map((key) => {
  const [brand, partType] = key.split(" > ");
  return { brand, partType, category: categoryOf.get(partType) ?? "Parts", manufacturer: (MANUFACTURER_NAMES as Record<string, string>)[brand] ?? brand };
});
const { drafts, duplicates } = draftAll(inputs);

let aiNote = "AI rewording not requested.";
if (process.argv.includes("--ai")) {
  const config = readLlmConfig(process.env);
  if (!readAiFlags(process.env).catalogDrafts || !config.usable) {
    aiNote = `AI rewording skipped: ${!readAiFlags(process.env).catalogDrafts ? "AI_CATALOG_DRAFTS is not on" : !config.usable ? config.reason : ""}`;
  } else {
    let used = 0;
    for (const d of drafts) {
      const facts = `${d.sourceFacts.join(". ")}. ${d.description.join(" ")}`;
      const r = await chat(config, [
        { role: "system", content: "Reword the product copy for a US auto parts sourcing website in 2 short paragraphs. Use only the FACTS. Do not add specifications, part numbers, fitment claims, prices, stock, delivery times, guarantees or quality claims. Keep the trademark sentence unchanged." },
        { role: "user", content: `FACTS: ${facts}` },
      ], { maxTokens: 300 });
      if (r.ok && passesGuardrails(r.text, facts + " 17")) {
        (d as typeof d & { aiDescription?: string }).aiDescription = r.text;
        used++;
      }
    }
    aiNote = `AI rewording kept for ${used} of ${drafts.length} drafts (model ${config.model}); the rest failed checks or errored.`;
  }
}

const date = new Date().toISOString().slice(0, 10);
mkdirSync("reports", { recursive: true });
writeFileSync(`reports/catalog-drafts-${date}.json`, JSON.stringify({ date, aiNote, duplicates, drafts }, null, 2));
const avgSim = drafts.length > 1 ? similarity(drafts[0].description.join(" "), drafts[1].description.join(" ")) : 0;
console.log(`Drafts: ${drafts.length} (all status draft-needs-review)`);
console.log(`Guardrail issues: ${drafts.reduce((s, d) => s + d.checks.guardrailIssues.length, 0)}`);
console.log(`Near-duplicate draft pairs (≥ 50% similar): ${duplicates.length}; example similarity ${avgSim.toFixed(2)}`);
console.log(aiNote);
console.log(`Report: reports/catalog-drafts-${date}.json`);
