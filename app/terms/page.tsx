import type { Metadata } from "next";
import Link from "next/link";
import PolicyPage from "@/components/policy-page";
import { BUSINESS } from "@/lib/business";

export const metadata: Metadata = {
  title: "Terms & Conditions and SMS Terms",
  description:
    "Terms for RockAutoTec quotations, order requests, payments, shipping and returns, plus our SMS Terms: message types, frequency, fees, opt-in, STOP and HELP.",
  alternates: { canonical: "/terms" },
};

const SECTIONS = [
  { id: "agreement", label: "Agreement" },
  { id: "how-we-sell", label: "How ordering works" },
  { id: "your-info", label: "Vehicle information & VIN" },
  { id: "quotes", label: "Quotations" },
  { id: "orders", label: "Order requests & acceptance" },
  { id: "payment", label: "Payment" },
  { id: "availability", label: "Supplier availability" },
  { id: "shipping", label: "Shipping, returns & warranty" },
  { id: "chargebacks", label: "Chargebacks & disputes" },
  { id: "liability", label: "Limitation of liability" },
  { id: "website", label: "Website use" },
  { id: "sms-terms", label: "SMS Terms" },
  { id: "general", label: "General" },
];

export default function TermsPage() {
  return (
    <PolicyPage
      title="Terms & Conditions"
      intro="The terms that apply to quotations, order requests, payments and text messages from RockAutoTec LLC."
      sections={SECTIONS}
    >
      <h2 id="agreement">Agreement</h2>
      <p>
        These Terms &amp; Conditions (&ldquo;Terms&rdquo;) apply when you use rockautotec.com, request or accept a
        quotation, place an order request, or communicate with {BUSINESS.legalName} (&ldquo;RockAutoTec,&rdquo;
        &ldquo;we,&rdquo; &ldquo;us&rdquo;). Our <Link href="/privacy">Privacy Policy</Link>,{" "}
        <Link href="/shipping">Shipping Policy</Link>, <Link href="/returns">Return &amp; Refund Policy</Link>,{" "}
        <Link href="/warranty">Warranty Policy</Link> and <Link href="/fitment#guarantee">Fitment Guarantee</Link> form
        part of these Terms. Nothing in these Terms limits any right you have under applicable consumer protection law
        that cannot be limited by agreement.
      </p>

      <h2 id="how-we-sell">How ordering works</h2>
      <p>
        RockAutoTec is a parts sourcing business. We do not sell from a fixed online price list. The catalog on our
        website describes parts we can source; price, availability, the exact part number and fitment are confirmed
        for your vehicle in an individual quotation. Parts are generally shipped directly from our suppliers and
        distributors.
      </p>
      <ol>
        <li>You call us or submit a quote request.</li>
        <li>A specialist reviews your vehicle details, checks fitment and supplier availability, and prepares a quotation.</li>
        <li>You review the quotation through a private link and, if you choose, accept it and submit an order request.</li>
        <li>Our team contacts you to collect payment through our payment provider.</li>
        <li>After payment is verified, we confirm the order and arrange shipment.</li>
      </ol>

      <h2 id="your-info">Vehicle information &amp; VIN</h2>
      <p>
        Correct fitment depends on accurate information. You are responsible for providing accurate vehicle details —
        year, make, model, trim, engine and, where we request it, the 17-character VIN — and for reviewing the vehicle
        details shown in your quotation before accepting it. Where a quotation states that a VIN is required, we will
        not process the order without it. If a part does not fit because the information you supplied was inaccurate
        or incomplete, the <Link href="/fitment#guarantee">Fitment Guarantee</Link> does not apply and the return is
        handled under our standard <Link href="/returns">Return Policy</Link>.
      </p>

      <h2 id="quotes">Quotations</h2>
      <ul>
        <li>Each quotation is specific to the customer, part, quantity and vehicle shown and is valid until the expiry date stated on it.</li>
        <li>Quotations itemize the part price, quantity, shipping, applicable tax, any discount and the total. The total shown when you accept is the amount you will be asked to pay.</li>
        <li>Quoted prices cannot be changed by the customer. If you need a different part or quantity, contact us for a revised quotation.</li>
        <li>We may revise or withdraw a quotation before it is accepted — for example if supplier pricing or availability changes. A revised quotation replaces the earlier version.</li>
        <li>Quotation links are private. Do not share your link; anyone with it can view the quotation.</li>
        <li>Product images on our website are illustrative unless your quotation states otherwise.</li>
      </ul>

      <h2 id="orders">Order requests &amp; acceptance</h2>
      <p>
        Accepting a quotation submits an <strong>order request</strong>, shown as &ldquo;Order Request Submitted —
        Payment Pending.&rdquo; An order request is an offer to buy at the quoted total; it is not a confirmed order.
        A contract for the sale is formed only when we confirm the order after your payment has been verified. We will
        email you when this happens.
      </p>
      <p>
        We may decline or cancel an order request before confirmation — for example if a part becomes unavailable,
        fitment cannot be verified, payment cannot be completed, or we suspect fraud. If we cancel after receiving
        payment, we refund the full amount paid to the original payment method.
      </p>
      <p>
        <strong>Special-order and non-returnable parts.</strong> Some parts (for example electrical components,
        special-order, dealer-only, made-to-order or custom-programmed parts) are non-returnable or carry a restocking
        fee. These conditions will be stated in your quotation before you accept it.
      </p>

      <h2 id="payment">Payment</h2>
      <ul>
        <li>Payment is collected by authorized RockAutoTec staff through our payment provider after you submit an order request.</li>
        <li>We will never ask you to send a card number, CVV code or expiry date by email, text message or web form. If anyone does so claiming to be RockAutoTec, do not respond and call us at {BUSINESS.phoneDisplay}.</li>
        <li>Your order is marked paid only after our staff independently verify the transaction with the payment provider.</li>
        <li>Prices are in US dollars. Sales tax is charged where required by law and itemized in your quotation.</li>
      </ul>

      <h2 id="availability">Supplier availability</h2>
      <p>
        Parts are sourced from third-party suppliers whose stock changes constantly. Availability is confirmed when we
        prepare your quotation and again before your order is confirmed. If a part becomes unavailable we will offer
        an alternative (which you may decline) or cancel the order with a full refund of any amount paid. Shipping
        times are estimates and are covered in our <Link href="/shipping">Shipping Policy</Link>.
      </p>

      <h2 id="shipping">Shipping, returns &amp; warranty</h2>
      <p>
        Shipping, lost and damaged packages, returns, refunds and warranty claims are governed by our{" "}
        <Link href="/shipping">Shipping Policy</Link>, <Link href="/returns">Return &amp; Refund Policy</Link> and{" "}
        <Link href="/warranty">Warranty Policy</Link>. All returns require a Return Authorization (RA) number issued
        by us before the part is sent back.
      </p>

      <h2 id="chargebacks">Chargebacks &amp; disputes</h2>
      <p>
        If you have a problem with an order, please contact us first — most issues are resolved quickly by phone. If
        you dispute a charge with your card issuer, we will respond with the records of the transaction, which may
        include your quotation, the version and time you accepted it, the IP address used, the payment record,
        shipping and delivery confirmation, and our communications with you. Filing a chargeback for an order that was
        delivered as quoted does not cancel your obligation to pay for it, and we may pursue amounts lawfully owed.
      </p>
      <p>
        Before starting any formal legal proceeding, you and we agree to try to resolve a dispute informally by
        contacting the other party with a written description of the issue and allowing 30 days for a response.
      </p>

      <h2 id="liability">Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, RockAutoTec&apos;s total liability for any claim arising from a part or
        order is limited to the amount you paid for that part, and we are not liable for indirect, incidental or
        consequential damages such as labor, installation or removal costs, towing, rental vehicles, lost profits or
        downtime, except where we were negligent in a way the law does not allow us to exclude. Parts should be
        installed by a qualified technician following the manufacturer&apos;s instructions. Some states do not allow
        these limitations or exclusions, so they may not apply to you.
      </p>

      <h2 id="website">Website use</h2>
      <p>
        You agree not to misuse the website, including by submitting false information, attempting to access
        quotations or accounts that are not yours, interfering with its security, or scraping it in bulk. Brand names
        shown on the site are trademarks of their owners, used only to identify parts we can source; RockAutoTec is
        not affiliated with or endorsed by those manufacturers unless stated.
      </p>

      <h2 id="sms-terms">SMS Terms</h2>
      <h3>SMS Consent Communication</h3>
      <p>
        Phone numbers obtained as part of the SMS consent process will not be shared with third parties for marketing
        purposes.
      </p>
      <h3>Types of SMS Communications</h3>
      <p>If you opt in, {BUSINESS.legalName} may send you text messages for:</p>
      <ul>
        <li>Customer care.</li>
        <li>Delivery notifications.</li>
        <li>Order-related updates.</li>
        <li>Conversational messages related to customer inquiries and support.</li>
      </ul>
      <p>We do not send marketing messages based on this consent.</p>
      <h3>Message Frequency</h3>
      <p>Message frequency may vary depending on the type of communication.</p>
      <h3>Potential Fees</h3>
      <p>
        Message and data rates may apply depending on the customer&apos;s carrier and pricing plan. Fees may vary for
        domestic and international messages.
      </p>
      <h3>Opt-In Methods</h3>
      <ul>
        <li>
          Voluntary online form submission with a separate SMS checkbox. The checkbox is optional and never pre-selected.
          After you opt in online, we&apos;ll send one text asking you to reply YES to confirm; we won&apos;t send other
          messages until you do.
        </li>
        <li>Verbal consent during a phone call with a RockAutoTec representative, recorded by the representative with the date and time.</li>
      </ul>
      <h3>Opt-Out</h3>
      <p>
        Reply <strong>STOP</strong> to any SMS message to opt out. You will receive one confirmation message and no
        further messages unless you opt in again. Customers may also contact RockAutoTec directly at{" "}
        <a href={BUSINESS.phoneTel}>{BUSINESS.phoneDisplay}</a> or <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a> to opt out.
      </p>
      <h3>Help</h3>
      <p>
        Reply <strong>HELP</strong> or contact <a href={BUSINESS.phoneTel}>{BUSINESS.phoneDisplay}</a>.
      </p>
      <h3>Privacy</h3>
      <p>
        See our <Link href="/privacy">Privacy Policy</Link> and these <a href="#sms-terms">SMS Terms</a> for how we
        handle your phone number and consent.
      </p>
      <h3>Standard Disclosures</h3>
      <ul>
        <li>Message and data rates may apply.</li>
        <li>Reply STOP to opt out.</li>
        <li>Reply HELP for assistance.</li>
        <li>Message frequency may vary.</li>
        <li>Consent is not a condition of purchase.</li>
      </ul>
      <p>Carriers are not liable for delayed or undelivered messages.</p>

      <h2 id="general">General</h2>
      <p>
        If any part of these Terms is found unenforceable, the rest remains in effect. We may update these Terms by
        posting a new version with a new &ldquo;Last updated&rdquo; date; the version in effect when you accepted a
        quotation applies to that order. Questions: <a href={BUSINESS.phoneTel}>{BUSINESS.phoneDisplay}</a> or{" "}
        <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>.
      </p>
    </PolicyPage>
  );
}
