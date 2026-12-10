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
  | "card-number" | "vin" | "vehicle" | "supplier" | "location" | "diagnosis" | "service" | "quote-time" | "payment" | "fitment" | "price" | "availability" | "delivery" | "order-status" | "human" | "greeting" | "answer" | "unknown";

export type AssistantReply = {
  intent: Intent;
  text: string;
  sources: { title: string; url: string }[];
  actions: { label: string; href: string }[];
  /** True when a person should take over (fitment, order-specific, or no verified answer). */
  escalate: boolean;
  vehicle: Vehicle;
  /** Part type the conversation is about (kept by the widget for the next question). */
  part?: string;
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

export function search(query: string, limit = 3, kind?: KnowledgeDoc["kind"]): { doc: KnowledgeDoc; score: number }[] {
  const { docs, df, domain, avg } = index();
  const q = [...new Set(tokens(query))];
  // Off-topic questions get no match at all rather than a loosely related page.
  if (q.length === 0 || !q.some((t) => domain.has(t))) return [];
  const N = docs.length;
  const scored = docs.filter((d) => !kind || d.doc.kind === kind).map(({ doc, tf, len }) => {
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
    if (matched === 0 || (!kind && matched < Math.min(2, q.length) && !rareMatch)) return { doc, score: 0 };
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
  // Punctuation becomes spaces so "my Ford?" and "(Ford)" still match; hyphens stay for model names.
  const lower = ` ${message.toLowerCase().replace(/[^a-z0-9\- ]/g, " ").replace(/\s+/g, " ")} `;
  const year = message.match(/\b(19[5-9]\d|20[0-3]\d)\b/);
  if (year) v.year = year[1];
  let make = MAKES.find((m) => lower.includes(` ${m.name.toLowerCase()} `) || lower.includes(` ${m.name.toLowerCase()},`));
  if (!make) {
    const alias = Object.keys(MAKE_ALIASES).find((a) => lower.includes(` ${a} `));
    if (alias) make = MAKES.find((m) => m.name === MAKE_ALIASES[alias]);
  }
  if (make) v.make = make.name;
  const modelRe = (mod: string) => new RegExp(`(^|[^a-z0-9])${mod.toLowerCase().replace(/[-]/g, "[- ]?")}([^a-z0-9]|$)`);
  // Model names that are also everyday words ("will it fit", "edge", "escape") count only when written
  // with a capital letter or right after the make ("Honda Fit", "ford edge").
  const plainWordOk = (mod: string, makeName?: string) =>
    !AMBIGUOUS_MODELS.has(mod.toLowerCase()) ||
    new RegExp(`\\b${mod}\\b`).test(message) ||
    (!!makeName && lower.includes(` ${makeName.toLowerCase()} ${mod.toLowerCase()} `));
  const makeData = MAKES.find((m) => m.name === v.make);
  if (makeData) {
    const model = [...makeData.models].sort((a, b) => b.length - a.length).find((mod) => modelRe(mod).test(lower) && plainWordOk(mod, makeData.name));
    if (model) v.model = model;
  } else {
    // A model name that belongs to only one make ("F-150", "Silverado 1500") also tells us the make.
    const found = MAKES.flatMap((m) => m.models.filter((mod) => mod.length >= 3 && modelRe(mod).test(lower) && plainWordOk(mod)).map((mod) => ({ make: m.name, mod })));
    // The longest match wins ("Silverado 1500" over Ram's "1500"); a name shared by two makes is left alone.
    const longest = found.sort((a, b) => b.mod.length - a.mod.length)[0];
    if (longest && found.filter((f) => f.mod.length === longest.mod.length && f.make !== longest.make).length === 0) {
      v.make = longest.make;
      v.model = longest.mod;
    }
  }
  const engine = message.match(/\b(\d\.\d)\s?-?\s?(l|liter|litre|turbo|t)\b|\b(v6|v8|v10|v12|i4|i6|hemi|ecoboost|turbo diesel|diesel|hybrid)\b/i);
  if (engine) v.engine = engine[1] ? `${engine[1]}L${/^t/i.test(engine[2]) ? " turbo" : ""}` : engine[0].toUpperCase();
  // Trim names are only read once we know the make, so ordinary words are not taken for a trim.
  if (v.make) {
    const trim = message.match(TRIM_RE);
    if (trim) v.trim = TRIMS.find((t) => new RegExp(`^${t.replace(/[-]/g, "[- ]?")}$`, "i").test(trim[0])) ?? trim[0];
  }
  return v;
}

const AMBIGUOUS_MODELS = new Set(
  ["fit", "edge", "escape", "pilot", "journey", "passport", "accent", "soul", "rogue", "frontier", "compass", "express", "ranger",
   "charger", "challenger", "odyssey", "element", "insight", "clarity", "venue", "envoy", "encore", "enclave", "envision", "pacifica",
   "voyager", "durango", "ascent", "outback", "forester", "legacy", "atlas", "golf", "beetle", "spark", "trax", "blazer", "colorado",
   "tahoe", "sierra", "yukon", "terrain", "acadia", "canyon", "sequoia", "tundra", "highlander", "matrix", "sentra", "versa", "leaf",
   "titan", "armada", "murano", "pathfinder", "telluride", "sorento", "sportage", "seltos", "carnival", "forte", "rio", "optima", "elantra",
   "sonata", "tucson", "kona", "santa fe", "palisade", "mirage", "outlander", "eclipse", "model s", "model x", "model y", "model 3"]
    .filter((m) => !/\d/.test(m)),
);

/** Common US trim names (multi-letter, so "S" or "L" in ordinary text is never read as a trim). */
const TRIMS = ["XLT", "XL", "Lariat", "King Ranch", "Platinum", "Raptor", "Tremor", "LTZ", "LT", "LS", "RST", "High Country", "Trail Boss", "ZR2",
     "SLE", "SLT", "Denali", "AT4", "Laramie", "Big Horn", "Lone Star", "Rebel", "Tradesman", "Longhorn", "Limited", "SR5", "TRD Pro",
     "TRD Off-Road", "TRD Sport", "XLE", "XSE", "LE", "SE", "SEL", "EX-L", "EX", "LX", "Touring", "Sport", "Premium", "Rubicon", "Sahara",
     "Laredo", "Overland", "Summit", "SV", "SL", "Pro-4X", "Titanium", "Wildtrak", "Badlands", "GT", "Premium Plus", "Prestige"];
const TRIM_RE = new RegExp(
  "\\b(" +
    [...TRIMS]
      .sort((a, b) => b.length - a.length)
      .map((t) => t.replace(/[-]/g, "[- ]?"))
      .join("|") +
    ")\\b",
  "i",
);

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

export function quoteLink(part: string | undefined, v: Vehicle): string {
  const p = new URLSearchParams();
  // The quote form has no trim or engine field, so they go into the part description.
  const extra = [v.trim && `trim: ${v.trim}`, v.engine && `engine: ${v.engine}`].filter(Boolean).join(", ");
  const partText = [part, extra && `(${extra})`].filter(Boolean).join(" ");
  if (partText) p.set("part", partText);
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
  ["diagnosis", /\b(check engine light|engine light|warning light|trouble code|obd|p0\d{3}|diagnos(e|is)|what'?s wrong with my)\b/i],
  ["service", /\b(install(ation|ed|ing)?|fit it for me|do you (fix|repair)|mechanic service|labor)\b/i],
  ["quote-time", /\bhow (long|soon)\b.*\b(quote|reply|respond|hear back|answer)\b/i],
  ["payment", /\b(payment methods?|pay (with|by)|credit card|paypal|financing|how do i pay|accept (cards|credit))\b/i],
  ["location", /\b(where are you( located| based)?|your (address|location|store|warehouse|showroom)|pick ?(it )?up|visit (you|your)|walk[- ]in)\b/i],
  ["supplier", /\b(who (is|are) (your|the) suppliers?|which suppliers?|your suppliers?|where do you (get|source|buy) (your|the|these)? ?parts|are you (an? )?(authori[sz]ed|official) (dealer|distributor|reseller))\b/i],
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

const VIN_IN_TEXT = /\b[A-HJ-NPR-Z0-9]{17}\b/i;
export function containsVin(message: string): boolean {
  const m = message.match(VIN_IN_TEXT);
  return !!m && /\d/.test(m[0]) && /[A-Z]/i.test(m[0]);
}

export function detectIntent(message: string): Intent {
  if (hasCardNumber(message)) return "card-number";
  if (containsVin(message)) return "vin";
  if (POLICY_WORDS.test(message) && !/\b(fit|fits|fitment|compatible)\b/i.test(message)) return "answer";
  // "Do you sell OEM or aftermarket?" is a question about part types, answered by the OEM guide.
  if (/\b(oem|aftermarket|genuine|remanufactured)\b/i.test(message) && !/\b(price|cost|how much|in stock)\b/i.test(message)) return "answer";
  for (const [intent, re] of INTENTS) if (re.test(message)) return intent;
  return "answer";
}

/** Below this BM25 score per query term, a match is too weak to show as an answer. */
export const MIN_SCORE = 0.9;

const CALL = { label: `Call ${CONTACT.phone}`, href: CONTACT.phoneTel };

export function answer(message: string, known: Vehicle = {}, context: { part?: string } = {}): AssistantReply {
  const text = message.trim().slice(0, 500);
  const intent = detectIntent(text);
  const vehicle = extractVehicle(text, known);
  const part = detectPartType(text) ?? (context.part && PART_TYPE_PAGES.some((p) => p.partType === context.part) ? context.part : undefined);
  const quote = { label: part ? `Request a ${part.toLowerCase().replace(/s$/, "")} quote` : "Request a quote", href: quoteLink(part, vehicle) };
  const base = { vehicle, part, missing: missingDetails(vehicle), sources: [] as AssistantReply["sources"], grounding: "" };
  const newVehicleInfo = (["year", "make", "model", "trim", "engine"] as const).some((k) => vehicle[k] && vehicle[k] !== known[k]);
  const doc = (id: string) => buildKnowledge().find((d) => d.id === id)!;

  // A reply that only gives vehicle details ("2018 F-150 XLT 3.5L") continues the quote, not a search.
  const effective: Intent =
    intent === "answer" && newVehicleInfo && (tokens(text).length <= 8 || (search(text)[0]?.score ?? 0) < MIN_SCORE) ? "vehicle" : intent;
  const have = [vehicle.year, vehicle.make, vehicle.model, vehicle.trim, vehicle.engine].filter(Boolean).join(" ");
  const stillNeed = base.missing.filter((m) => m !== "VIN");

  switch (effective) {
    case "location": {
      const d = doc("company");
      return { ...base, intent, escalate: false, sources: [{ title: d.title, url: d.url }, { title: "Shipping", url: "/shipping" }], actions: [quote, CALL], grounding: d.text,
        text: "We work by phone and online quote requests, and we do not run a retail store or a pickup counter. Parts usually ship directly from the supplier to you." };
    }
    case "diagnosis":
      return { ...base, intent, escalate: true, actions: [CALL, quote],
        text: "I can't diagnose a warning light or fault here. If a repair shop or scan tool has given you a trouble code or a diagnosis, send it with your vehicle details and the part, and a specialist will help you find the right part." };
    case "service": {
      const d = doc("warranty");
      return { ...base, intent, escalate: false, sources: [{ title: "About Elite Enterprizes", url: "/about" }, { title: d.title, url: d.url }], actions: [quote, CALL], grounding: d.text,
        text: "Elite Enterprizes sources and supplies parts; this chat can't book installation. A qualified repair facility of your choice can fit them, and using one does not void a manufacturer's warranty." };
    }
    case "quote-time": {
      const d = doc("contact");
      return { ...base, intent, escalate: false, sources: [{ title: d.title, url: d.url }], actions: [quote, CALL], grounding: d.text,
        text: `${d.text} For the quickest answer, call with your VIN ready.` };
    }
    case "payment": {
      const d = doc("payment-safety");
      return { ...base, intent, escalate: true, sources: [{ title: "Refund Policy", url: "/refunds" }], actions: [CALL, quote], grounding: d.text,
        text: `${d.text} A specialist explains how payment works for your order when you accept your quotation.` };
    }
    case "supplier": {
      const d = doc("how-quotes-work");
      return { ...base, intent, escalate: false, sources: [{ title: d.title, url: d.url }], actions: [quote, CALL], grounding: d.text,
        text: "Elite Enterprizes is an independent sourcing company. We source parts from a network of suppliers and distributors, and parts usually ship directly from the supplier to you. We don't name suppliers here; the brand and part for your vehicle are shown in your quotation." };
    }
    case "vin":
      return { ...base, intent, escalate: true, actions: [quote, CALL],
        text: "Thanks. I can't look up a VIN here, and this chat doesn't save it. Please enter it in the VIN box of the quote request form (or read it to a specialist by phone) and we'll confirm the exact part for your vehicle." };
    case "vehicle":
      return { ...base, intent: "vehicle", escalate: false, actions: [quote, CALL],
        text: `Noted: ${have}.${stillNeed.length ? ` If you know them, the ${stillNeed.join(" and ")} help too.` : ""} The most reliable way to confirm fitment is the 17-character VIN; add it in the quote request${part ? ` for the ${part.toLowerCase()}` : ""} and a specialist will check the exact part.` };
    case "card-number":
      return { ...base, intent, escalate: true, actions: [CALL], vehicle: {}, missing: [],
        text: "For your security, please don't share card numbers here. We never take card details by chat, message or email. Call us and a specialist will explain how payment works for your order." };
    case "greeting":
      return { ...base, intent, escalate: false, actions: [quote, CALL],
        text: "Hi! I can answer questions about ordering, fitment checks, shipping, returns and warranty, and point you to our parts guides. For a specific part, tell me the part and your vehicle's year, make and model." };
    case "human":
      return { ...base, intent, escalate: true, actions: [CALL, { label: "Send a message", href: "/contact#message" }, quote],
        text: `A parts specialist can help. Call ${CONTACT.phone}, send us a message, or send a quote request and we'll get back to you.` };
    case "order-status": {
      const d = doc("order-status");
      return { ...base, intent, escalate: true, sources: [{ title: d.title, url: d.url }], actions: [{ label: "Check order status", href: "/orders" }, CALL], grounding: d.text,
        text: `${d.text} I can't see individual orders here, so for anything about a specific order please call ${CONTACT.phone}.` };
    }
    case "fitment": {
      const d = doc("fitment");
      return { ...base, intent, escalate: true, sources: [{ title: d.title, url: d.url }], actions: [quote, CALL, { label: "Fitment help", href: "/fitment" }], grounding: d.text,
        text: `I can't confirm fitment here: a specialist checks every part against your vehicle before quoting, ideally using the 17-character VIN.${have ? ` I've noted: ${have}.` : ""} ${stillNeed.length ? `Please also include the ${stillNeed.join(", ")} and ` : "Please include "}the VIN in your quote request. If we quote a part for the details and VIN you give us and it doesn't fit, our Fitment Guarantee applies.` };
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
        text: /\bship(ping)? to\b/i.test(text)
          ? `${bestSentences(d, text + " addresses united states quoted individually", 2)} Send a quote request with your delivery address and we'll confirm the options.`
          : `${bestSentences(d, text + " processing timeline estimate quotation", 3)} I can't give a delivery date here; your quotation states the estimate for your order.` };
    }
    default: {
      // Policy questions ("how do returns work") are answered from the policy pages first, so a
      // part page that mentions returns in passing (e.g. core returns) does not win.
      const policyHits = POLICY_WORDS.test(text) && !/\bcore\b/i.test(text) ? search(text, 3, "policy") : [];
      const hits = policyHits[0] && policyHits[0].score >= MIN_SCORE ? policyHits : search(text);
      const top = hits[0];
      if (!top || top.score < MIN_SCORE) {
        return { ...base, intent: "unknown", escalate: true, actions: [quote, CALL],
          text: `I don't have a verified answer to that on our site. A parts specialist can help: call ${CONTACT.phone} or send a quote request with the part and your vehicle details.` };
      }
      const snippet = bestSentences(top.doc, text, 3);
      const sources = hits
        .filter((h) => h.score >= Math.max(MIN_SCORE, top.score * 0.6))
        .filter((h, i, all) => all.findIndex((x) => x.doc.url === h.doc.url) === i)
        .slice(0, 2)
        .map((h) => ({ title: h.doc.title, url: h.doc.url }));
      return { ...base, intent: "answer", escalate: false, sources, actions: [quote, CALL], grounding: top.doc.text, text: snippet };
    }
  }
}
