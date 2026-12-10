/**
 * Checks that AI-written text makes no claim Elite Enterprizes cannot back up. Used on every model output
 * (support answers, catalog drafts, SEO suggestions); text that fails is discarded, never shown or
 * saved as a draft. Pure, unit-tested.
 *
 * What counts as unsupported:
 * - prices or money amounts, stock/inventory claims, delivery-date or shipping-speed promises;
 * - fitment or compatibility promises ("will fit", "guaranteed fit", "fits all");
 * - part-number-like codes and numbers (years, sizes, counts) that do not appear in the source text;
 * - claims of being an authorized dealer/distributor, "OEM supplier", or invented reviews/ratings.
 */
export type GuardrailIssue = { kind: string; match: string };

const RULES: { kind: string; re: RegExp }[] = [
  { kind: "price", re: /\$\s?\d|\b\d+(\.\d+)?\s?(usd|dollars?)\b|\b(cheap(est)?|lowest price|best price|discount|on sale|free shipping)\b/i },
  { kind: "stock", re: /\b(in stock|out of stock|available now|ready to ship|we (have|stock|carry) (it|this|them)|inventory)\b/i },
  { kind: "delivery", re: /\b(same[- ]day|next[- ]day|overnight|ships? (today|tomorrow|within)|deliver(ed|y)? (by|in|within)|arrives? (by|in|within)|\d+\s?(business )?days?)\b/i },
  { kind: "fitment", re: /\b(will fit|guaranteed? (to )?fit|fits all|perfect fit|direct fit for all|compatible with (all|every|your))\b/i },
  { kind: "guarantee", re: /\bguarantee[sd]?\b/i },
  { kind: "authority", re: /\b(authori[sz]ed (dealer|reseller|distributor|retailer)|official (dealer|partner|supplier|distributor)|oem supplier|certified mechanic|ase[- ]certified)\b/i },
  { kind: "social-proof", re: /\b(\d(\.\d)?[- ]?stars?|top[- ]rated|best[- ]selling|customers love|thousands of (customers|reviews))\b/i },
];

/** Codes such as 12345-ABC-000, BKR6E, FL-500S, 0986AB1234: letters and digits mixed, 5+ chars. */
const PART_NUMBER_RE = /\b(?=[A-Z0-9-]*\d)(?=[A-Z0-9-]*[A-Z])[A-Z0-9][A-Z0-9-]{4,}\b/g;
const NUMBER_RE = /\b\d+(?:[.,]\d+)?\b/g;

export function findUnsupportedClaims(text: string, sourceText = ""): GuardrailIssue[] {
  const issues: GuardrailIssue[] = [];
  const sourceLower = sourceText.toLowerCase();
  for (const { kind, re } of RULES) {
    const m = text.match(re);
    // A phrase quoted from our own source text (e.g. the "Fitment Guarantee" policy name) is allowed.
    if (m && !sourceLower.includes(m[0].toLowerCase())) issues.push({ kind, match: m[0] });
  }
  const source = sourceText.toUpperCase();
  for (const code of text.toUpperCase().match(PART_NUMBER_RE) ?? []) {
    if (!source.includes(code)) issues.push({ kind: "part-number", match: code });
  }
  const sourceNumbers = new Set(sourceText.match(NUMBER_RE) ?? []);
  for (const n of text.match(NUMBER_RE) ?? []) {
    if (!sourceNumbers.has(n)) issues.push({ kind: "number", match: n });
  }
  return issues;
}

export function passesGuardrails(text: string, sourceText = ""): boolean {
  return findUnsupportedClaims(text, sourceText).length === 0;
}
