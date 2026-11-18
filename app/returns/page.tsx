import type { Metadata } from "next";
import Link from "next/link";
import PolicyPage from "@/components/policy-page";
import { BUSINESS } from "@/lib/business";

export const metadata: Metadata = {
  title: "Return & Refund Policy",
  description:
    "RockAutoTec return authorization, eligibility, restocking fees, non-returnable parts, damaged or incorrect parts, and refund timelines.",
  alternates: { canonical: "/returns" },
};

const SECTIONS = [
  { id: "summary", label: "Summary" },
  { id: "authorization", label: "Return authorization" },
  { id: "eligibility", label: "Eligibility" },
  { id: "non-returnable", label: "Non-returnable parts" },
  { id: "our-error", label: "Damaged, defective or incorrect" },
  { id: "fees", label: "Restocking fees & shipping" },
  { id: "cores", label: "Core charges" },
  { id: "refunds", label: "Refunds" },
  { id: "refused", label: "Refused or undeliverable" },
];

export default function ReturnsPage() {
  return (
    <PolicyPage
      title="Return & Refund Policy"
      intro="Because every part is sourced and quoted for your specific vehicle, returns follow a clear authorization process."
      sections={SECTIONS}
    >
      <h2 id="summary">Summary</h2>
      <ul>
        <li>Request a Return Authorization (RA) within <strong>30 days of delivery</strong>. Returns sent without an RA number cannot be accepted.</li>
        <li>Parts must be new, uninstalled, undamaged and in the original, unmarked packaging.</li>
        <li>Report shipping damage, missing items or an incorrect part within <strong>48 hours of delivery</strong>.</li>
        <li>If we made the mistake — wrong part shipped, defective on arrival, or our confirmed fitment was wrong — there is no restocking fee and we pay return shipping.</li>
        <li>Special-order and other non-returnable parts are identified in your quotation before you accept it.</li>
      </ul>

      <h2 id="authorization">Return authorization</h2>
      <p>
        To start a return, call <a href={BUSINESS.phoneTel}>{BUSINESS.phoneDisplay}</a> or email{" "}
        <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a> with your order number, the part, the reason for
        the return and, where relevant, photos. We will confirm eligibility and issue an RA number with return
        instructions. Parts usually return to our supplier rather than to RockAutoTec, so please use only the address
        and method we give you. Ship the return within 10 days of receiving the RA, with tracking.
      </p>

      <h2 id="eligibility">Eligibility</h2>
      <p>A part is eligible for return when all of the following are true:</p>
      <ul>
        <li>The RA was requested within 30 days of delivery.</li>
        <li>The part has not been installed, mounted, wired, filled with fluid, painted, modified or damaged. A brief test fit that leaves no marks is acceptable.</li>
        <li>It is in the original manufacturer packaging, which has not been written on, taped over or damaged, with all hardware, instructions and accessories.</li>
        <li>The part is not listed as non-returnable in your quotation.</li>
      </ul>
      <p>
        Returned parts are inspected on arrival. A return that does not meet these conditions may be refused and sent
        back to you at your cost, or accepted with a deduction for its reduced value, which we will tell you about
        before processing.
      </p>

      <h2 id="non-returnable">Non-returnable parts</h2>
      <p>The following are non-returnable unless they arrive damaged, defective or incorrect:</p>
      <ul>
        <li>Special-order, dealer-only, made-to-order or custom-programmed parts identified as non-returnable in your quotation.</li>
        <li>Electrical and electronic parts (such as sensors, modules and control units) whose sealed packaging has been opened.</li>
        <li>Parts that have been installed or show signs of installation.</li>
        <li>Fluids, chemicals and opened consumables.</li>
      </ul>
      <p>We state these conditions in your quotation so you can decide before accepting it.</p>

      <h2 id="our-error">Damaged, defective, missing or incorrect parts</h2>
      <p>
        Inspect your shipment when it arrives. If the package is damaged, an item is missing, the part is damaged, or
        it is not the part shown on your quotation, contact us within 48 hours of delivery with your order number and
        photos of the part, packaging and shipping label. Prompt reports let us file carrier and supplier claims;
        later reports are still reviewed, but may limit the remedies available from the carrier.
      </p>
      <p>
        Once confirmed, we will send a replacement or issue a full refund — including original shipping — at no
        restocking fee, and provide a prepaid return label where a return is needed. Parts that fail after
        installation are handled under our <Link href="/warranty">Warranty Policy</Link>. Parts that don&apos;t fit
        despite our fitment confirmation are covered by the <Link href="/fitment#guarantee">Fitment Guarantee</Link>.
      </p>

      <h2 id="fees">Restocking fees &amp; return shipping</h2>
      <p>
        For returns not caused by our error — for example, you changed your mind, ordered the wrong part yourself, or
        the vehicle information you gave us was inaccurate — you pay return shipping, original shipping is not
        refunded, and a restocking fee of up to 20% of the part price may apply. Suppliers set these fees, so the
        exact fee, if any, is stated in your quotation.
      </p>

      <h2 id="cores">Core charges</h2>
      <p>
        Some remanufactured parts carry a refundable core charge, shown separately in your quotation. Return the old
        part (the &ldquo;core&rdquo;) drained, complete, uncracked and in the new part&apos;s box within 30 days of
        delivery using the RA we provide, and the core charge is refunded once the supplier accepts the core.
      </p>

      <h2 id="refunds">Refunds</h2>
      <p>
        Approved refunds are issued to the original payment method within 5 business days after the returned part is
        received and inspected (or, where no return is needed, after approval). Your bank or card issuer may take a
        further 5–10 business days to post the credit. Refunds equal the amount you paid for the returned item, less
        any disclosed restocking fee and non-refundable shipping. We will email you when the refund is issued.
      </p>

      <h2 id="refused">Refused or undeliverable shipments</h2>
      <p>
        If you refuse a delivery or a shipment is returned because of an incorrect address you provided, it is treated
        as a return: we refund the part price once it is received back by the supplier, less original and return
        shipping and any disclosed restocking fee. Please contact us before refusing a package.
      </p>
      <p>
        This policy does not limit any rights you have under applicable consumer protection law.
      </p>
    </PolicyPage>
  );
}
