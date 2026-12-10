/**
 * Support assistant engine: deterministic and grounded. Every sentence it returns is either a fixed,
 * reviewed reply below or a sentence copied from a page already published on rockautotec.com
 * (lib/support/knowledge.ts), with a link to that page. It never states a price, stock level,
 * delivery date or a fitment promise, and it hands uncertain or order-specific questions to a person.
 *
 * Pure and synchronous (no network), so it is unit-tested and costs nothing to run. An optional
 * LLM rephrasing step lives in the route handler and falls back to this answer on any doubt.
 */
import { MAKES } from "../makes.ts";
import { PART_TYPE_PAGES } from "../part-type-content.ts";
import { buildKnowledge, CONTACT, type KnowledgeDoc } from "./knowledge.ts";

export type Vehicle = { year?: string; make?: string; model?: string; engine?: string; trim?: string };
export type Intent =
  | "card-number" | "fitment" | "price" | "availability" | "delivery" | "order-status" | "human" | "greeting" | "answer" | "unknown";

export type AssistantReply = {
  intent: Intent;
  text: string;
  sources: { title: string; url: string }[];
  actions: { label: string; href: string }[];
  /** True when a person should take over (fitment, order-specific, or no verified answer). */
  escalate: boolean;
  vehicle: Vehicle;
  /** Vehicle details still useful for a quote. */
  missing: ("year" | "make" | "model" | "trim" | "engine" | "VIN")[];
  /** Passage text the answer came from (used to check any LLM rephrasing). */
  grounding: string;
};

// ---------- text helpers ----------
const STOP = new Set(
  "a an and any are as at be but by can could do does for from get got have how i if in into is it its just know long me my need of on or our please should so take tell than that the their them then there these they this to want was we what when where which who why will with would you your".split(" "),
);
export function tokens(s: string): string[] {
  return (s.toLowerCase().match(/[a-z0-9]+(?:-[a-z0-9]+)*/g) ?? [])
    .map((t) => (t.length > 4 && t.endsWith("s") && !t.endsWith("ss") ? t.slice(0, -1) : t))
    .filter((t) => t.length > 1 && !STOP.has(t));
}

// ---------- retrieval (BM25 over titles + text) ----------
type Indexed = { doc: KnowledgeDoc; tf: Map<string, number>; len: number };
let INDEX: { docs: Indexed[]; df: Map<string, number>; domain: Set<string>; avg: number } | null = null;

function index() {
  if (INDEX) return INDEX;
  const docs = buildKnowledge().map((doc) => {
    const toks = [...tokens(doc.title), ...tokens(doc.title), ...tokens(doc.text)];
    const tf = new Map<string, number>();
    for (const t of toks) tf.set(t, (tf.get(t) ?? 0) + 1);
    return { doc, tf, len: toks.length };
  });
  const df = new Map<string, number>();
  for (const d of docs) for (const t of d.tf.keys()) df.set(t, (df.get(t) ?? 0) + 1);
  // Words that show a question is about cars, parts or our policies: page titles, policy wording, a few basics.
  const domain = new Set([
    ...docs.flatMap((d) => tokens(d.doc.title)),
    ...docs.filter((d) => d.doc.kind === "policy").flatMap((d) => tokens(d.doc.text)),
    ...tokens("car truck suv vehicle part parts engine noise sound leak repair replace replacement oem aftermarket vin order shipping return refund warranty fitment quote"),
  ]);
  INDEX = { docs, df, domain, avg: docs.reduce((s, d) => s + d.len, 0) / docs.length };
  return INDEX;
}

/** A word found in only a handful of pages (idf at or above this) is specific enough to match alone. */
const RARE_IDF = 2.8;

export function search(query: string, limit = 3): { doc: KnowledgeDoc; score: number }[] {
  const { docs, df, domain, avg } = index();
  const q = [...new Set(tokens(query))];
  // Off-topic questions get no match at all rather than a loosely related page.
  if (q.length === 0 || !q.some((t) => domain.has(t))) return [];
  const N = docs.length;
  const scored = docs.map(({ doc, tf, len }) => {
    let score = 0;
    let matched = 0;
    let rareMatch = false;
    for (const t of q) {
      const f = tf.get(t);
      if (!f) continue;
      matched++;
      const idf = Math.log(1 + (N - (df.get(t) ?? 0) + 0.5) / ((df.get(t) ?? 0) + 0.5));
      if (idf >= RARE_IDF) rareMatch = true;
      score += idf * ((f * 2.2) / (f + 1.2 * (0.25 + 0.75 * (len / avg))));
    }
    // A match on one word of a longer question is not an answer ("meaning of life" vs a battery life FAQ).
    // A single matching word counts only if it is rare across the site (e.g. "refund", "restocking").
    if (matched < Math.min(2, q.length) && !rareMatch) return { doc, score: 0 };
    // A make's FAQ answers questions about that make; without the make named it ranks lower.
    if (doc.kind === "make-faq") {
      const makeSlug = doc.url.split("/").pop() ?? "";
      if (!q.some((t) => makeSlug.includes(t))) score *= 0.6;
    }
    // Normalise by query length so short and long questions use the same threshold.
    return { doc, score: score / q.length };
  });
  return scored.filter((s) => s.score > 0).sort((a, b) => b.score - a.score).slice(0, limit);
}

/**
 * The passage of up to `max` consecutive sentences that shares the most words with the question.
 * Consecutive, so the answer reads as it does on the page.
 */
export function bestSentences(doc: KnowledgeDoc, query: string, max = 3): string {
  const q = new Set(tokens(query));
  const sentences = doc.text.split(/(?<=[.!?])\s+/).filter((s) => s.split(/\s+/).length >= 4);
  const hits = sentences.map((s) => tokens(s).filter((t) => q.has(t)).length);
  let best = 0, bestScore = -1;
  for (let i = 0; i < sentences.length; i++) {
    const score = hits.slice(i, i + max).reduce((a, b) => a + b, 0) + hits[i] * 0.5; // prefer a window that starts on a hit
    if (score > bestScore) { best = i; bestScore = score; }
  }
  const out: string[] = [];
  for (const s of sentences.slice(best, best + max)) {
    if ([...out, s].join(" ").length > 650) break;
    out.push(s);
  }
  return out.join(" ");
}

// ---------- vehicle details ----------
const MAKE_ALIASES: Record<string, string> = { chevy: "Chevrolet", vw: "Volkswagen", mercedes: "Mercedes-Benz", benz: "Mercedes-Benz", merc: "Mercedes-Benz" };

export function extractVehicle(message: string, known: Vehicle = {}): Vehicle {
  const v: Vehicle = { ...known };
  const lower = ` ${message.toLowerCase()} `;
  const year = message.match(/\b(19[5-9]\d|20[0-3]\d)\b/);
  if (year) v.year = year[1];
  let make = MAKES.find((m) => lower.includes(` ${m.name.toLowerCase()} `) || lower.includes(` ${m.name.toLowerCase()},`));
  if (!make) {
    const alias = Object.keys(MAKE_ALIASES).find((a) => lower.includes(` ${a} `));
    if (alias) make = MAKES.find((m) => m.name === MAKE_ALIASES[alias]);
  }
  if (make) v.make = make.name;
  const makeData = MAKES.find((m) => m.name === v.make);
  if (makeData) {
    const model = [...makeData.models]
      .sort((a, b) => b.length - a.length)
      .find((mod) => new RegExp(`(^|[^a-z0-9])${mod.toLowerCase().replace(/[-]/g, "[- ]?")}([^a-z0-9]|$)`).test(lower));
    if (model) v.model = model;
  }
  const engine = message.match(/\b(\d\.\d)\s?-?\s?l(iter|itre)?\b|\b(v6|v8|v10|v12|i4|i6|hemi|ecoboost|turbo diesel|diesel|hybrid)\b/i);
  if (engine) v.engine = engine[1] ? `${engine[1]}L` : engine[0].toUpperCase();
  return v;
}

function missingDetails(v: Vehicle): AssistantReply["missing"] {
  const m: AssistantReply["missing"] = [];
  if (!v.year) m.push("year");
  if (!v.make) m.push("make");
  if (!v.model) m.push("model");
  if (!v.trim) m.push("trim");
  if (!v.engine) m.push("engine");
  m.push("VIN");
  return m;
}

export function detectPartType(message: string): string | undefined {
  const lower = message.toLowerCase();
  const page = PART_TYPE_PAGES.find((p) => lower.includes(p.partType.toLowerCase()) || lower.includes(p.partType.toLowerCase().replace(/s$/, "")));
  return page?.partType;
}

function quoteLink(part: string | undefined, v: Vehicle): string {
  const p = new URLSearchParams();
  if (part) p.set("part", part);
  if (v.year) p.set("year", v.year);
  if (v.make) p.set("make", v.make);
  if (v.model) p.set("model", v.model);
  const q = p.toString();
  return q ? `/?${q}#check-availability` : "/#check-availability";
}

// ---------- intents ----------
const CARD = /(?:\d[ -]?){13,19}/;
/** Policy questions are answered from the policy pages, even when they mention orders or shipping. */
const POLICY_WORDS = /\b(refunds?|returns?|returning|warrant(y|ies)|cancel(led|ling|lation)?|restocking|rma|damaged|wrong part|exchange)\b/i;

const INTENTS: [Intent, RegExp][] = [
  ["human", /\b(human|person|agent|someone|representative|call me|speak to|talk to)\b/i],
  ["order-status", /\b(my order|order status|order number|track(ing)?|where is my|shipped yet)\b/i],
  ["fitment", /\b(fit|fits|fitment|compatible|compatibility|will (it|this) work|right part for|work (on|with) my)\b/i],
  ["price", /\b(price|cost|how much|cheap|expensive|quote me|discount|\$)/i],
  ["availability", /\b(in stock|stock|available|availability|do you (have|carry|sell))\b/i],
  ["delivery", /\b(deliver|delivery|arrive|ship(ping)?|how long|when will|eta)\b/i],
  ["greeting", /^\s*(hi|hello|hey|good (morning|afternoon|evening))\b[\s!.?]*$/i],
];

function luhn(d: string): boolean {
  let sum = 0;
  for (let i = 0; i < d.length; i++) {
    let n = Number(d[d.length - 1 - i]);
    if (i % 2 === 1) { n *= 2; if (n > 9) n -= 9; }
    sum += n;
  }
  return sum % 10 === 0;
}
function hasCardNumber(text: string): boolean {
  const m = text.match(new RegExp(CARD.source, "g")) ?? [];
  return m.some((c) => { const d = c.replace(/\D/g, ""); return d.length >= 13 && d.length <= 19 && luhn(d); });
}

export function detectIntent(message: string): Intent {
  if (hasCardNumber(message)) return "card-number";
  if (POLICY_WORDS.test(message) && !/\b(fit|fits|fitment|compatible)\b/i.test(message)) return "answer";
  for (const [intent, re] of INTENTS) if (re.test(message)) return intent;
  return "answer";
}

/** Below this BM25 score per query term, a match is too weak to show as an answer. */
export const MIN_SCORE = 0.9;

const CALL = { label: `Call ${CONTACT.phone}`, href: CONTACT.phoneTel };

export function answer(message: string, known: Vehicle = {}): AssistantReply {
  const text = message.trim().slice(0, 500);
  const intent = detectIntent(text);
  const vehicle = extractVehicle(text, known);
  const part = detectPartType(text);
  const quote = { label: part ? `Request a ${part.toLowerCase().replace(/s$/, "")} quote` : "Request a quote", href: quoteLink(part, vehicle) };
  const base = { vehicle, missing: missingDetails(vehicle), sources: [] as AssistantReply["sources"], grounding: "" };
  const doc = (id: string) => buildKnowledge().find((d) => d.id === id)!;

  switch (intent) {
    case "card-number":
      return { ...base, intent, escalate: true, actions: [CALL], vehicle: {}, missing: [],
        text: "For your security, please don't share card numbers here. We never take card details by chat, message or email. Call us and a specialist will explain how payment works for your order." };
    case "greeting":
      return { ...base, intent, escalate: false, actions: [quote, CALL],
        text: "Hi! I can answer questions about ordering, fitment checks, shipping, returns and warranty, and point you to our parts guides. For a specific part, tell me the part and your vehicle's year, make and model." };
    case "human":
      return { ...base, intent, escalate: true, actions: [CALL, { label: "Email us", href: `mailto:${CONTACT.email}` }, quote],
        text: `A parts specialist can help. Call ${CONTACT.phone} or email ${CONTACT.email}, or send a quote request and we'll get back to you.` };
    case "order-status": {
      const d = doc("order-status");
      return { ...base, intent, escalate: true, sources: [{ title: d.title, url: d.url }], actions: [{ label: "Check order status", href: "/orders" }, CALL], grounding: d.text,
        text: `${d.text} I can't see individual orders here, so for anything about a specific order please call ${CONTACT.phone}.` };
    }
    case "fitment": {
      const d = doc("fitment");
      const have = [vehicle.year, vehicle.make, vehicle.model, vehicle.engine].filter(Boolean).join(" ");
      const need = base.missing.filter((m) => m !== "VIN");
      return { ...base, intent, escalate: true, sources: [{ title: d.title, url: d.url }], actions: [quote, CALL], grounding: d.text,
        text: `I can't confirm fitment here: a specialist checks every part against your vehicle before quoting, ideally using the 17-character VIN.${have ? ` I've noted: ${have}.` : ""} ${need.length ? `Please also include the ${need.join(", ")} and ` : "Please include "}the VIN in your quote request. If we quote a part for the details and VIN you give us and it doesn't fit, our Fitment Guarantee applies.` };
    }
    case "price":
    case "availability": {
      const d = doc("how-quotes-work");
      return { ...base, intent, escalate: true, sources: [{ title: d.title, url: d.url }], actions: [quote, CALL], grounding: d.text,
        text: `We don't publish prices or stock levels: parts are sourced from our supplier network for each request, so price and availability are confirmed in your itemized quotation before you pay anything. Send the part and your vehicle details${part ? ` for the ${part.toLowerCase()}` : ""} and a specialist will check them.` };
    }
    case "delivery": {
      const d = doc("shipping");
      return { ...base, intent, escalate: false, sources: [{ title: d.title, url: d.url }], actions: [quote, CALL], grounding: d.text,
        text: `${bestSentences(d, text + " processing timeline estimate quotation", 3)} I can't give a delivery date here; your quotation states the estimate for your order.` };
    }
    default: {
      const hits = search(text);
      const top = hits[0];
      if (!top || top.score < MIN_SCORE) {
        return { ...base, intent: "unknown", escalate: true, actions: [quote, CALL],
          text: `I don't have a verified answer to that on our site. A parts specialist can help: call ${CONTACT.phone} or send a quote request with the part and your vehicle details.` };
      }
      const snippet = bestSentences(top.doc, text, 3);
      const sources = hits.filter((h) => h.score >= Math.max(MIN_SCORE, top.score * 0.6)).slice(0, 2).map((h) => ({ title: h.doc.title, url: h.doc.url }));
      return { ...base, intent: "answer", escalate: false, sources, actions: [quote, CALL], grounding: top.doc.text, text: snippet };
    }
  }
}
