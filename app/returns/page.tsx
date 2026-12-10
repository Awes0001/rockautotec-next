import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import PolicyPage from "@/components/policy-page";
import { BUSINESS } from "@/lib/business";
import { POLICY } from "@/lib/policy";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Return & Replacement Policy",
    description: "Elite Enterprizes returns: how to get an RMA, deadlines, condition rules, wrong, damaged or defective parts, change-of-mind returns and exclusions.",
    path: "/returns",
  }),
};

const SECTIONS = [
  { id: "summary", label: "Summary" },
  { id: "rma", label: "RMA required" },
  { id: "wrong-part", label: "Wrong part sent" },
  { id: "damaged", label: "Damaged in transit" },
  { id: "defective", label: "Defective part" },
  { id: "fitment", label: "Does not fit" },
  { id: "change-of-mind", label: "Change of mind" },
  { id: "condition", label: "Condition requirements" },
  { id: "exclusions", label: "Non-returnable & restricted parts" },
  { id: "restocking", label: "Restocking fees" },
  { id: "cores", label: "Core charges" },
  { id: "outcome", label: "Replacement, repair or refund" },
  { id: "rights", label: "Your legal rights" },
];

export default function ReturnsPage() {
  return (
    <PolicyPage
      path="/returns"
      title="Return & Replacement Policy"
      intro="Strict, clear rules so every return is handled quickly and fairly. Every return needs an RMA number from us before anything is sent back."
      sections={SECTIONS}
    >
      <h2 id="summary">Summary</h2>
      <table className="mt-4 w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-zinc-300">
            <th className="py-2 pr-3">Situation</th>
            <th className="py-2 pr-3">Report within</th>
            <th className="py-2 pr-3">Return shipping</th>
            <th className="py-2">Restocking fee</th>
          </tr>
        </thead>
        <tbody className="text-zinc-700">
          <tr className="border-b border-zinc-200"><td className="py-2 pr-3">Wrong part sent by us</td><td className="py-2 pr-3">{POLICY.reportIssueDays} calendar days after delivery</td><td className="py-2 pr-3">Paid by us</td><td className="py-2">None</td></tr>
          <tr className="border-b border-zinc-200"><td className="py-2 pr-3">Damaged in transit</td><td className="py-2 pr-3">{POLICY.reportIssueDays} calendar days after delivery</td><td className="py-2 pr-3">Paid by us</td><td className="py-2">None</td></tr>
          <tr className="border-b border-zinc-200"><td className="py-2 pr-3">Defective part</td><td className="py-2 pr-3">Within the warranty period</td><td className="py-2 pr-3">Paid by us once confirmed</td><td className="py-2">None</td></tr>
          <tr className="border-b border-zinc-200"><td className="py-2 pr-3">Does not fit — our fitment error</td><td className="py-2 pr-3">{POLICY.fitmentReportDays} calendar days after delivery</td><td className="py-2 pr-3">Paid by us</td><td className="py-2">None</td></tr>
          <tr><td className="py-2 pr-3">Change of mind / ordered incorrectly</td><td className="py-2 pr-3">{POLICY.returnWindowDays} days of delivery</td><td className="py-2 pr-3">Paid by customer</td><td className="py-2">Up to {POLICY.maxRestockingFeePercent}%, if stated in your quote</td></tr>
        </tbody>
      </table>

      <h2 id="rma">Return Merchandise Authorization (RMA) required</h2>
      <ol>
        <li>Contact us at {BUSINESS.phoneDisplay} or through our <Link href="/contact#message">contact form</Link> with your order number, the part, the reason for the return and photos where relevant.</li>
        <li>We review the request and, if it is eligible, issue an <strong>RMA number</strong> with written return instructions — including the return address, which may be a supplier location rather than our office.</li>
        <li>Ship the part back within <strong>{POLICY.rmaShipBackDays} days</strong> of receiving the RMA, using a trackable service, with the RMA number clearly marked on the package. Where we pay for return shipping, we will send you a prepaid label.</li>
        <li>When the part arrives, it is inspected. We tell you the outcome and, where a refund is due, issue it under our <Link href="/refunds">Refund Policy</Link>.</li>
      </ol>
      <p>
        Parts sent back without an RMA, to an address other than the one we provide, or after the RMA has expired cannot
        be processed by our suppliers and may be refused or returned to you. If that happens we will contact you and help
        put it right where we can.
      </p>

      <h2 id="wrong-part">Wrong part sent</h2>
      <p>
        If the part you received does not match the part number or description on your quotation, report it within{" "}
        {POLICY.reportIssueDays} calendar days after delivery with photos of the part and its labels. Do not install it. Once confirmed,
        we ship the correct part (if available) and send a prepaid return label, or issue a full refund including original
        shipping — your choice.
      </p>

      <h2 id="damaged">Damaged in transit</h2>
      <p>
        Report damage within {POLICY.reportIssueDays} calendar days after delivery with photos of the part, the outer box, the packing
        material and the shipping label. Keep all packaging until the claim is complete, as the carrier may inspect it. We
        will arrange a replacement or a full refund; you do not need to wait for the carrier claim to be settled. See also
        our <Link href="/shipping">Shipping Policy</Link>.
      </p>

      <h2 id="defective">Defective part</h2>
      <p>
        A part that fails because of a defect in materials or workmanship is handled under our{" "}
        <Link href="/warranty">Warranty Policy</Link>. Some manufacturers require diagnostic information (for example a
        scan-tool report or a technician&apos;s statement) before approving a claim; we will tell you what is needed. When a
        defect is confirmed we provide a replacement, repair or refund as described below, and refund your reasonable return
        shipping cost.
      </p>

      <h2 id="fitment">Part does not fit</h2>
      <ul>
        <li>
          <strong>Our fitment error:</strong> if we quoted a part for the vehicle details and VIN you provided and it does not
          fit that vehicle, we send the correct replacement part and a prepaid return label under our{" "}
          <Link href="/fitment#guarantee">Fitment Guarantee</Link> (or, if the correct replacement part can&apos;t be
          sourced, a full refund for that part), and no restocking fee applies — provided you report it
          within {POLICY.fitmentReportDays} calendar days after delivery and the part has not been installed or modified.
        </li>
        <li>
          <strong>Incorrect or incomplete information supplied:</strong> if the part does not fit because the vehicle details
          given to us were inaccurate or incomplete, the vehicle has been modified, or you ordered the wrong part, the
          standard change-of-mind return policy applies, including any applicable restocking fee.
        </li>
      </ul>

      <h2 id="change-of-mind">Change of mind or ordered incorrectly</h2>
      <p>
        You may request an RMA for a part you no longer need, or ordered incorrectly, within{" "}
        <strong>{POLICY.returnWindowDays} days of delivery</strong>, provided the part is eligible (see exclusions) and meets
        the condition requirements. Return shipping is paid by you and a restocking fee may apply if it was disclosed in your
        quotation. Original shipping charges are not refundable for change-of-mind returns.
      </p>

      <h2 id="condition">Condition requirements</h2>
      <p>To be accepted, a returned part must be:</p>
      <ul>
        <li>Unused and uninstalled — no fluid, grease, tool marks, scratches or signs of fitting.</li>
        <li>In the original, undamaged manufacturer packaging with all labels, seals, hardware, instructions and accessories.</li>
        <li>Packed securely inside a separate shipping box (do not write on or tape labels directly onto the manufacturer&apos;s box).</li>
      </ul>
      <p>
        If a returned part fails inspection — for example because it has been installed, damaged after delivery, modified or is
        incomplete — we will contact you with photos and the reason before deciding the outcome. Depending on the circumstances,
        we may return the part to you at your cost, or offer a partial refund that reflects the condition.
      </p>

      <h2 id="exclusions">Non-returnable and restricted parts</h2>
      <p>Unless the part is wrong, damaged in transit or defective, the following cannot be returned for change of mind:</p>
      <ul>
        <li>Parts that have been installed, used, modified, painted, cut or wired.</li>
        <li>Electrical and electronic components once the sealed packaging has been opened (for example sensors, modules, ECUs and switches).</li>
        <li>Special-order, dealer-only, made-to-order, programmed or VIN-coded parts.</li>
        <li>Engines, transmissions, and other major assemblies once delivered, unless your quotation states otherwise.</li>
        <li>Fluids, chemicals, gaskets, seals and hardware kits once opened.</li>
        <li>Oversized or freight items, where return freight and restocking are quoted individually before an RMA is issued.</li>
      </ul>
      <p>
        Where a part has return restrictions, we will state them in your quotation before you accept it. These exclusions do not
        limit returns for parts that are wrong, damaged in transit or defective.
      </p>

      <h2 id="restocking">Restocking fees</h2>
      <p>
        A restocking fee applies only to change-of-mind returns, only where it was disclosed in your quotation before you
        accepted it, and never more than {POLICY.maxRestockingFeePercent}% of the part price. No restocking fee applies to wrong,
        damaged-in-transit or defective parts, or where the return results from our fitment error. Restocking fees are not
        charged where prohibited by law.
      </p>

      <h2 id="cores">Core charges</h2>
      <p>
        Some remanufactured parts carry a refundable core charge, shown separately in your quotation. Your quotation also
        states the deadline for returning the old part (the core), who pays the return shipping and the condition the core
        must be in. The core charge is refunded only after the supplier accepts the returned core; if the core is not
        returned by the deadline, or the supplier does not accept it, the core charge is not refunded.
      </p>

      <h2 id="outcome">Replacement, repair or refund</h2>
      <ul>
        <li><strong>Wrong part or damaged in transit:</strong> the correct or undamaged part where available, otherwise a full refund including original shipping — your choice.</li>
        <li><strong>Our fitment error:</strong> the correct replacement part, with a prepaid return label and no restocking fee; if the correct replacement part can&apos;t be sourced, a full refund for that part (see the <Link href="/fitment#guarantee">Fitment Guarantee</Link>).</li>
        <li><strong>Defective part:</strong> replacement or repair under the applicable warranty; a refund if replacement or repair is not available or not successful.</li>
        <li><strong>Change of mind:</strong> a refund of the part price, less any disclosed restocking fee; original and return shipping are not refunded.</li>
      </ul>
      <p>Refund timing and methods are explained in our <Link href="/refunds">Refund Policy</Link>.</p>

      <h2 id="rights">Your legal rights</h2>
      <p>
        This policy does not limit any rights you have under federal or state consumer protection law, including implied
        warranties where they cannot lawfully be excluded. If any part of this policy conflicts with the law that applies to
        you, the law prevails. If you are not satisfied with how a return was handled, see the escalation steps on our{" "}
        <Link href="/contact#escalation">Contact page</Link>.
      </p>
    </PolicyPage>
  );
}
