/**
 * Review-only catalog drafts for owner-confirmed brand × part-type lines (lib/verified-listings.ts).
 *
 * Every statement in a draft comes from data we hold: the brand name, the part type, its category,
 * the manufacturer's legal name for the trademark notice, and our own published process (VIN check,
 * quote before payment). No fitment, part numbers, prices, stock or specifications are generated,
 * because no supplier data feed exists yet to verify them; `missingData` lists what a supplier feed
 * would have to provide before richer copy is possible.
 *
 * Drafts are written to a report for review (scripts/catalog-drafts.mts). Nothing here changes the
 * website. Pure, unit-tested.
 */
import { findUnsupportedClaims } from "./ai/guardrails.ts";
import { nearDuplicates } from "./text-similarity.ts";

export type DraftInput = { brand: string; partType: string; category: string; manufacturer: string };

export type CatalogDraft = {
  key: string;
  status: "draft-needs-review";
  title: string;
  metaDescription: string;
  description: string[];
  faqs: { q: string; a: string }[];
  sourceFacts: string[];
  missingData: string[];
  checks: { titleLength: number; descriptionLength: number; guardrailIssues: string[] };
};

const singular = (s: string) => s.replace(/ies$/, "y").replace(/([^s])s$/, "$1");

export function draftFor(input: DraftInput): CatalogDraft {
  const { brand, partType, category, manufacturer } = input;
  const one = singular(partType).toLowerCase();
  const many = partType.toLowerCase();
  const title = `${brand} ${partType} | Sourced by VIN`.slice(0, 60);
  let metaDescription = `Request ${brand} ${many} through Elite Enterprizes. A specialist checks the right ${brand} ${one} for your vehicle's VIN and confirms price and availability in a quote.`;
  if (metaDescription.length > 160) metaDescription = `Request ${brand} ${many} by VIN. A specialist confirms the right ${brand} ${one}, price and availability in your quote.`;
  const description = [
    `${brand} ${many} are one of the ${category.toLowerCase()} part lines Elite Enterprizes sources on request. Send the year, make, model, trim and engine, or the 17-character VIN, and a specialist identifies the ${brand} ${one} listed for that exact vehicle.`,
    `Price and availability are confirmed in an itemized quotation before you pay anything. If ${brand} lists more than one version for your vehicle, the quotation explains the difference so you can choose.`,
    `${brand} is a trademark of ${manufacturer}. Elite Enterprizes is an independent sourcing company and is not affiliated with the manufacturer.`,
  ];
  const faqs = [
    { q: `How do I get the right ${brand} ${one} for my vehicle?`, a: `Send your VIN with the quote request. A specialist matches the ${brand} ${one} listed for your exact vehicle before quoting.` },
    { q: `Can you tell me the price of a ${brand} ${one}?`, a: `Price and availability are confirmed in your quotation, because they depend on the exact part for your vehicle.` },
  ];
  const sourceFacts = [
    `Owner-confirmed line: ${brand} > ${partType}`,
    `Catalog category: ${category}`,
    `Trademark owner: ${manufacturer}`,
    "Published process: VIN-checked quotation before payment (/fitment)",
  ];
  const source = [...sourceFacts, description.join(" ")].join(" ");
  const all = [title, metaDescription, ...description, ...faqs.flatMap((f) => [f.q, f.a])].join(" ");
  // "17" (VIN length) is published site policy, so it is part of the source facts.
  const guardrailIssues = findUnsupportedClaims(all, `${source} 17`).map((i) => `${i.kind}: ${i.match}`);
  return {
    key: `${brand} > ${partType}`,
    status: "draft-needs-review",
    title,
    metaDescription,
    description,
    faqs,
    sourceFacts,
    missingData: ["Supplier part numbers", "Vehicle applications (fitment data)", "Specifications (dimensions, materials)", "Warranty terms per line"],
    checks: { titleLength: title.length, descriptionLength: metaDescription.length, guardrailIssues },
  };
}

export function draftAll(inputs: DraftInput[]) {
  const drafts = inputs.map(draftFor);
  const duplicates = nearDuplicates(drafts.map((d) => ({ id: d.key, text: d.description.slice(0, 2).join(" ") })), 0.5);
  return { drafts, duplicates };
}
