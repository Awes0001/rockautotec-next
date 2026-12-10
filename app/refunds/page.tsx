import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import PolicyPage from "@/components/policy-page";
import { BUSINESS } from "@/lib/business";
import { POLICY } from "@/lib/policy";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Refund Policy",
    description: "When Elite Enterprizes issues refunds, how much, how long it takes and how refunds are verified and returned to the original payment method.",
    path: "/refunds",
  }),
};

const SECTIONS = [
  { id: "when", label: "When a refund is due" },
  { id: "amount", label: "Refund amounts" },
  { id: "timing", label: "Timing" },
  { id: "method", label: "Refund method" },
  { id: "cancellations", label: "Cancellations" },
  { id: "partial", label: "Partial refunds" },
  { id: "records", label: "Confirmation & records" },
  { id: "questions", label: "Questions & disputes" },
];

export default function RefundsPage() {
  return (
    <PolicyPage
      path="/refunds"
      title="Refund Policy"
      intro="How and when refunds are issued for Elite Enterprizes orders, and how we confirm them."
      sections={SECTIONS}
    >
      <h2 id="when">When a refund is due</h2>
      <ul>
        <li>We cancel your order before it ships (for example, a part becomes unavailable or fitment cannot be confirmed).</li>
        <li>You cancel an order that has not yet been handed to the carrier.</li>
        <li>A package is confirmed lost, or a delivery investigation cannot locate it, and you choose a refund instead of a replacement.</li>
        <li>An authorized return is received and passes inspection under our <Link href="/returns">Return &amp; Replacement Policy</Link>.</li>
        <li>A defective part cannot be replaced or repaired under our <Link href="/warranty">Warranty Policy</Link>.</li>
      </ul>

      <h2 id="amount">Refund amounts</h2>
      <ul>
        <li><strong>Our error</strong> (wrong part, damaged in transit, order cancelled by us, lost package): the full amount paid for the affected item(s), including original shipping and tax.</li>
        <li><strong>Our fitment error:</strong> handled by sending the correct replacement part under our <Link href="/fitment#guarantee">Fitment Guarantee</Link>. If the correct replacement part can&apos;t be sourced, we give you a full refund for that part.</li>
        <li><strong>Cancellation by you before shipment:</strong> the full amount paid.</li>
        <li><strong>Change-of-mind return:</strong> the part price and applicable tax, less any restocking fee disclosed in your quotation. Original and return shipping are not refunded.</li>
        <li><strong>Core charges:</strong> refunded separately, only after the returned core is accepted by the supplier, under the core terms stated in your quotation.</li>
      </ul>

      <h2 id="timing">Timing</h2>
      <p>
        We issue approved refunds within <strong>{POLICY.refundIssueDays} business days</strong> of approving them — for returns,
        after the part has been received and inspected. Your bank or card issuer then typically takes 5–10 business days to show
        the credit on your statement; this timing is controlled by your bank, not by us.
      </p>

      <h2 id="method">Refund method</h2>
      <p>
        Refunds are issued to the original payment method through our payment provider. We cannot refund to a different card or
        account, or in cash. We will never ask for your card number, CVV or expiry date to process a refund.
      </p>

      <h2 id="cancellations">Cancellations</h2>
      <p>
        You can cancel at no cost before your order ships by calling {BUSINESS.phoneDisplay} or using our <Link href="/contact#message">contact form</Link>. Once an
        order has been handed to the carrier it can no longer be cancelled, and the <Link href="/returns">Return &amp; Replacement
        Policy</Link> applies instead. Special-order and made-to-order parts may not be cancellable once ordered from the
        supplier; when that applies it is stated in your quotation.
      </p>

      <h2 id="partial">Partial refunds</h2>
      <p>
        If a returned part fails inspection — for example it has been installed, damaged after delivery or is incomplete — we will
        contact you with photos and the reason before deciding. A partial refund may be offered to reflect the condition, or the
        part can be returned to you.
      </p>

      <h2 id="records">Confirmation &amp; records</h2>
      <p>
        When a refund is issued we email you the amount and date, and record the payment-provider transaction reference against
        your order. A refund is recorded in our system only after it has been verified with our payment provider. You can ask us
        for the refund reference at any time to help trace it with your bank.
      </p>

      <h2 id="questions">Questions &amp; disputes</h2>
      <p>
        If a refund has not appeared after the timing above, or you disagree with a refund decision, please contact us first —
        we can usually resolve it quickly and provide the transaction reference. Our escalation steps are on the{" "}
        <Link href="/contact#escalation">Contact page</Link>. Contacting us first does not affect any right you have to dispute a
        charge with your card issuer.
      </p>
    </PolicyPage>
  );
}
