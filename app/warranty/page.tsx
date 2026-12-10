import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import PolicyPage from "@/components/policy-page";
import { BUSINESS } from "@/lib/business";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Warranty Policy",
    description: "How manufacturer warranties apply to parts sourced by Elite Enterprizes, what is excluded, and how we help you make a warranty claim.",
    path: "/warranty",
  }),
};

const SECTIONS = [
  { id: "coverage", label: "Coverage" },
  { id: "exclusions", label: "Exclusions" },
  { id: "claims", label: "Making a claim" },
  { id: "remedies", label: "Remedies" },
  { id: "limits", label: "Limits" },
];

export default function WarrantyPage() {
  return (
    <PolicyPage
      path="/warranty"
      title="Warranty Policy"
      intro="Parts we source are covered by their manufacturer's warranty. We help you make the claim."
      sections={SECTIONS}
    >
      <h2 id="coverage">Coverage</h2>
      <p>
        New and remanufactured parts sourced by Elite Enterprizes carry the warranty provided by their manufacturer or
        remanufacturer. Warranty length and terms vary by brand and part; the applicable warranty is stated in your
        quotation or is available from us on request before you accept. Manufacturer warranties generally cover
        defects in materials and workmanship under normal use.
      </p>
      <p>
        Elite Enterprizes does not provide its own additional warranty unless one is expressly stated in your quotation.
        We act as your point of contact and handle the claim with the supplier and manufacturer on your behalf. Using
        a qualified repair facility of your choice does not void a manufacturer&apos;s warranty, though the
        manufacturer may decline a claim for damage caused by improper installation.
      </p>

      <h2 id="exclusions">Exclusions</h2>
      <p>Manufacturer warranties typically do not cover:</p>
      <ul>
        <li>Labor, diagnosis, installation or removal costs, towing, rental vehicles or other incidental costs.</li>
        <li>Damage from improper installation, failure to follow manufacturer instructions, or installation on a vehicle the part was not confirmed to fit.</li>
        <li>Normal wear items within their expected life, such as brake pads, rotors, wiper blades and filters.</li>
        <li>Misuse, accidents, overheating, contamination, modification, racing, off-road or competition use, or commercial use beyond the part&apos;s rating.</li>
        <li>Failures caused by other faulty components in the vehicle.</li>
      </ul>

      <h2 id="claims">Making a claim</h2>
      <ol>
        <li>Contact us at <a href={BUSINESS.phoneTel}>{BUSINESS.phoneDisplay}</a> or through our <Link href="/contact#message">contact form</Link> with your order number and a description of the problem.</li>
        <li>Provide photos and, where requested, a written diagnosis from a licensed repair facility showing the part failed.</li>
        <li>We obtain a warranty authorization from the supplier or manufacturer and send you return instructions. Do not send parts back without them.</li>
        <li>The manufacturer inspects the part and decides the claim under its warranty terms. We keep you updated and pass on the outcome.</li>
      </ol>

      <h2 id="remedies">Remedies</h2>
      <p>
        If a claim is approved, the remedy is the one provided by the manufacturer&apos;s warranty — usually
        replacement or repair of the part, or a refund of the part price if replacement or repair is unavailable or
        unsuccessful. When a defect is confirmed we refund your reasonable return shipping cost. Original shipping
        charges are generally not refundable under warranty. Refunds are issued under our{" "}
        <Link href="/refunds">Refund Policy</Link>.
      </p>

      <h2 id="limits">Limits</h2>
      <p>
        To the extent permitted by law, Elite Enterprizes makes no warranties of its own beyond those stated in your
        quotation, and our liability for a defective part is limited as described in our{" "}
        <Link href="/terms#liability">Terms &amp; Conditions</Link>. Some states do not allow limitations on implied
        warranties or the exclusion of incidental or consequential damages, so these limits may not apply to you, and
        you may have other rights that vary by state. Problems found on arrival — damaged, defective or incorrect
        parts — are handled under our <Link href="/returns">Return &amp; Replacement Policy</Link>. If you disagree with
        a warranty decision, see the escalation steps on our <Link href="/contact#escalation">Contact page</Link>.
      </p>
    </PolicyPage>
  );
}
