import type { Metadata } from "next";
import Link from "next/link";
import PolicyPage from "@/components/policy-page";
import { BUSINESS } from "@/lib/business";

export const metadata: Metadata = {
  title: "Shipping Policy",
  description:
    "How RockAutoTec ships supplier-fulfilled auto parts: processing after payment verification, delivery estimates, tracking, delays, and lost or damaged packages.",
  alternates: { canonical: "/shipping" },
};

const SECTIONS = [
  { id: "where", label: "Where we ship" },
  { id: "processing", label: "Processing" },
  { id: "estimates", label: "Delivery estimates" },
  { id: "costs", label: "Shipping costs" },
  { id: "tracking", label: "Tracking" },
  { id: "address", label: "Address accuracy" },
  { id: "delays", label: "Delays" },
  { id: "lost-damaged", label: "Lost or damaged packages" },
];

export default function ShippingPage() {
  return (
    <PolicyPage
      title="Shipping Policy"
      intro="Most parts ship directly from our supplier and distributor network once your payment has been verified."
      sections={SECTIONS}
    >
      <h2 id="where">Where we ship</h2>
      <p>
        We ship to addresses in the United States. Shipments to Alaska, Hawaii, Puerto Rico, US territories and
        APO/FPO addresses are quoted individually and may take longer. We do not currently ship internationally.
      </p>

      <h2 id="processing">Processing</h2>
      <p>
        Processing begins after your order is confirmed — that is, after you accept your quotation and our team has
        verified your payment. Most in-stock parts leave the supplier&apos;s warehouse within 1–3 business days of
        confirmation. Special-order parts can take longer; the expected lead time is stated in your quotation.
        Business days are Monday to Friday, excluding US federal holidays.
      </p>

      <h2 id="estimates">Delivery estimates</h2>
      <p>
        Your quotation includes the shipping method and an estimated delivery window. Estimates are based on supplier
        and carrier information at the time of quoting and are not guaranteed delivery dates. Because a single order
        may ship from more than one warehouse, items can arrive in separate packages.
      </p>

      <h2 id="costs">Shipping costs</h2>
      <p>
        Shipping is calculated for each order and itemized in your quotation before you accept it. Oversized and heavy
        items (such as engines, transmissions, body panels and axles) ship by freight; freight quotes may require a
        commercial address, a loading dock or liftgate service, and the requirements are stated in your quotation.
      </p>

      <h2 id="tracking">Tracking</h2>
      <p>
        When your order ships we email the carrier and tracking number, and you can check status any time on our{" "}
        <Link href="/orders">Order Status</Link> page using your order number and email. If you opted in to text
        messages, we may also text delivery updates (see our <Link href="/terms#sms-terms">SMS Terms</Link>). Some
        high-value shipments require a signature on delivery.
      </p>

      <h2 id="address">Address accuracy</h2>
      <p>
        Please check your shipping address carefully when accepting your quotation. If an order is shipped to an
        incorrect or incomplete address you provided, any carrier correction, re-delivery or return charges are your
        responsibility. Contact us as soon as possible if you need to change an address — once a supplier has
        dispatched a package we may not be able to redirect it.
      </p>

      <h2 id="delays">Delays</h2>
      <p>
        Supplier backorders, carrier disruptions, weather and other events outside our control can delay delivery. If
        a confirmed part is delayed significantly beyond its estimate, we will contact you with the new estimate and
        your options, which include cancelling the undelivered item for a full refund.
      </p>

      <h2 id="lost-damaged">Lost or damaged packages</h2>
      <ul>
        <li><strong>Damaged on arrival:</strong> note visible damage with the driver if possible, keep all packaging, and contact us within 48 hours of delivery with photos.</li>
        <li><strong>Missing items:</strong> check whether your order shipped in multiple packages, then contact us within 48 hours of delivery.</li>
        <li><strong>Lost in transit:</strong> if tracking has not updated for 7 business days, or shows delivered but you can&apos;t find the package, contact us. We open a carrier investigation and, once the carrier confirms the loss, send a replacement or issue a full refund.</li>
      </ul>
      <p>
        See our <Link href="/returns">Return &amp; Refund Policy</Link> for how we resolve damaged, missing and incorrect
        parts. Questions: <a href={BUSINESS.phoneTel}>{BUSINESS.phoneDisplay}</a>.
      </p>
    </PolicyPage>
  );
}
