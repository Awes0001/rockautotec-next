/**
 * The support assistant's knowledge base: only text already published on rockautotec.com.
 *
 * - Policy entries restate the Shipping, Returns, Refund, Warranty and Fitment pages, using the same
 *   POLICY figures the pages use (lib/policy.ts), so the assistant and the pages cannot disagree.
 *   If a policy page changes, update its entry here (tests check every entry links to a real page).
 * - Guides, part-type pages and make FAQs are read from their data files, so new pages are added
 *   automatically.
 *
 * Nothing here mentions prices, stock or delivery dates: those are confirmed only in a quotation.
 */
import { POLICY } from "../policy.ts";
import { GUIDES } from "../guides.ts";
import { MAKES } from "../makes.ts";
import { PART_TYPE_PAGES } from "../part-type-content.ts";

export type KnowledgeDoc = { id: string; title: string; url: string; text: string; kind: "policy" | "guide" | "part-type" | "make-faq" };

const PHONE = "1-844-408-3004";
const CONTACT_FORM = "the contact form on our website";

export const POLICY_DOCS: KnowledgeDoc[] = [
  {
    id: "how-quotes-work",
    kind: "policy",
    title: "How ordering works",
    url: "/fitment",
    text: `Elite Enterprizes sources parts by quotation instead of selling from a stocked shelf. Tell us the part you need and your vehicle's year, make, model, trim and engine, or better, the 17-character VIN. A specialist checks fitment and sends an itemized quotation with the part, price, shipping and expected timeline before you pay anything.`,
  },
  {
    id: "fitment",
    kind: "policy",
    title: "Fitment Guarantee",
    url: "/fitment",
    text: `Fitment is confirmed by a specialist against your vehicle details, ideally the VIN, before we quote. If we quoted a part for the vehicle details and VIN you provided and it does not fit that vehicle, we send the correct replacement part and a prepaid return label under our Fitment Guarantee, or a full refund for that part if the correct one can't be sourced. Report it within ${POLICY.fitmentReportDays} calendar days after delivery, before the part is installed or modified. If the vehicle details given to us were inaccurate or incomplete, or the vehicle has been modified, the standard change-of-mind return policy applies.`,
  },
  {
    id: "shipping",
    kind: "policy",
    title: "Shipping",
    url: "/shipping",
    text: `Parts ship directly from our suppliers or distributors, so a multi-part order may arrive in more than one package with different tracking numbers. Processing starts after your payment is verified and the order is confirmed by email. Your quotation states the expected processing time and estimated delivery timeline for your order. Delivery dates are estimates, not guarantees, unless your quotation states a guaranteed service. Orders ship with carriers such as ${POLICY.carriers.join(", ")} or freight carriers for large items. When your order ships we email the carrier name and tracking number. We ship to addresses in the United States; Alaska, Hawaii, US territories and APO/FPO addresses are quoted individually where available.`,
  },
  {
    id: "delivery-problems",
    kind: "policy",
    title: "Late, lost or damaged packages",
    url: "/shipping",
    text: `If a package is late, stuck, or marked delivered but not received, contact us at ${PHONE} or through ${CONTACT_FORM}. We review the tracking, check the address and open a carrier inquiry, normally after ${POLICY.carrierTraceDays} business days without a tracking update, or immediately for a package marked delivered that you did not receive. If the package is confirmed lost or cannot be located, we ship a replacement or issue a refund for the affected items. Report damaged, missing or incorrect items within ${POLICY.reportIssueDays} calendar days after delivery with photos of the part, labels and packaging.`,
  },
  {
    id: "returns",
    kind: "policy",
    title: "Returns and RMA",
    url: "/returns",
    text: `Every return needs an RMA number from us before anything is sent back. Contact us at ${PHONE} or through ${CONTACT_FORM} with your order number, the part, the reason and photos where relevant. Wrong parts sent by us and parts damaged in transit must be reported within ${POLICY.reportIssueDays} calendar days after delivery; we pay return shipping. A change-of-mind return can be requested within ${POLICY.returnWindowDays} days of delivery; return shipping is paid by you and a restocking fee of up to ${POLICY.maxRestockingFeePercent}% may apply if it was stated in your quotation. Returned parts must be unused, uninstalled and in the original undamaged packaging. Ship an authorized return back within ${POLICY.rmaShipBackDays} days of receiving the RMA.`,
  },
  {
    id: "warranty",
    kind: "policy",
    title: "Warranty",
    url: "/warranty",
    text: `New and remanufactured parts sourced by Elite Enterprizes carry the warranty provided by their manufacturer or remanufacturer. Warranty length and terms vary by brand and part and are stated in your quotation or available on request. Manufacturer warranties generally cover defects in materials and workmanship, not labor, installation, normal wear items or damage from improper installation. To make a claim, contact us with your order number and a description of the problem; we handle the claim with the supplier and manufacturer.`,
  },
  {
    id: "refunds",
    kind: "policy",
    title: "Refunds and cancellations",
    url: "/refunds",
    text: `You can cancel at no cost before your order ships by calling ${PHONE} or using ${CONTACT_FORM}. Once an order has been handed to the carrier it can no longer be cancelled and the return policy applies. We issue approved refunds within ${POLICY.refundIssueDays} business days of approving them; for returns, after the part has been received and inspected. Refunds go to the original payment method through our payment provider; your bank then controls when the credit appears.`,
  },
  {
    id: "order-status",
    kind: "policy",
    title: "Order status",
    url: "/orders",
    text: `You can check your order status at any time on our Order Status page using your order number and email address. When your order ships we email you the carrier name and tracking number.`,
  },
  {
    id: "payment-safety",
    kind: "policy",
    title: "Payments and card safety",
    url: "/refunds",
    text: `There are no card forms on our website, and we will never ask for your card number, CVV or expiry date by message or email. Staff verify every payment with our payment provider before an order is confirmed.`,
  },
  {
    id: "find-vin",
    kind: "policy",
    title: "Finding your VIN",
    url: "/fitment",
    text: `You can find your VIN on the driver-side dashboard, visible through the bottom of the windshield, on the sticker inside the driver's door jamb, or on your vehicle registration, title or insurance card. A VIN is 17 characters and never contains the letters I, O or Q.`,
  },
  {
    id: "company",
    kind: "policy",
    title: "About Elite Enterprizes",
    url: "/about",
    text: `Elite Enterprizes is a brand name used by RockAutoTec LLC, a Wyoming limited liability company. It sources OEM and aftermarket auto parts for mechanics, repair shops, fleet buyers and vehicle owners across the United States. We work by phone and online quote requests, and we do not run a retail store or a pickup counter. Parts usually ship directly from the supplier to you.`,
  },
  {
    id: "contact",
    kind: "policy",
    title: "Contact a specialist",
    url: "/contact",
    text: `Call a parts specialist at ${PHONE}, or send a quote request or a message on our website. We aim to reply to emails and messages within ${POLICY.responseTarget}.`,
  },
];

function guideDocs(): KnowledgeDoc[] {
  return GUIDES.map((g) => ({
    id: `guide:${g.slug}`,
    kind: "guide",
    title: g.h1,
    url: `/guides/${g.slug}`,
    text: [g.lede, ...g.sections.flatMap((s) => s.paragraphs)].join(" "),
  }));
}

function partTypeDocs(): KnowledgeDoc[] {
  return PART_TYPE_PAGES.map((p) => ({
    id: `part-type:${p.slug}`,
    kind: "part-type",
    title: p.h1,
    url: `/category/${p.categorySlug}/${p.slug}`,
    text: [p.lede, ...p.sections.flatMap((s) => s.paragraphs)].join(" "),
  }));
}

function makeFaqDocs(): KnowledgeDoc[] {
  return MAKES.flatMap((m) =>
    (m.faqs ?? []).map((f, i) => ({ id: `make:${m.slug}:${i}`, kind: "make-faq" as const, title: f.q, url: `/make/${m.slug}`, text: `${f.q} ${f.a}` })),
  );
}

export function buildKnowledge(): KnowledgeDoc[] {
  return [...POLICY_DOCS, ...guideDocs(), ...partTypeDocs(), ...makeFaqDocs()];
}

export const CONTACT = { phone: PHONE, phoneTel: "tel:+18444083004" };
