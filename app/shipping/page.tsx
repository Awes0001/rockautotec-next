import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import PolicyPage from "@/components/policy-page";
import { BUSINESS } from "@/lib/business";
import { HOURS_TEXT, POLICY } from "@/lib/policy";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Shipping Policy",
    description: "How Elite Enterprizes ships: supplier-direct fulfillment, processing and transit estimates, carriers, tracking, and delayed, lost or damaged packages.",
    path: "/shipping",
  }),
};

const SECTIONS = [
  { id: "fulfillment", label: "Supplier-direct fulfillment" },
  { id: "processing", label: "Processing time" },
  { id: "transit", label: "Carriers & transit time" },
  { id: "tracking", label: "Tracking & communication" },
  { id: "delays", label: "Dispatch vs. transit delays" },
  { id: "investigation", label: "Delivery problem investigations" },
  { id: "damaged", label: "Damaged, missing or wrong items" },
  { id: "address", label: "Addresses & signatures" },
  { id: "areas", label: "Where we ship" },
  { id: "costs", label: "Shipping costs & freight" },
  { id: "records", label: "Records we keep" },
];

export default function ShippingPage() {
  return (
    <PolicyPage
      path="/shipping"
      title="Shipping Policy"
      intro="How your parts get from our supplier network to your door — what we control, what the carrier controls, and what we do when something goes wrong."
      sections={SECTIONS}
    >
      <h2 id="fulfillment">Supplier-direct fulfillment</h2>
      <p>
        {BUSINESS.name} is a parts sourcing business. We do not hold inventory in our own warehouse. After your
        order is confirmed, the part is shipped directly to you by one of our suppliers or distributors. Because parts
        can ship from different supplier locations, a multi-part order may arrive in more than one package, on
        different days and with different tracking numbers.
      </p>

      <h2 id="processing">Processing time</h2>
      <p>
        Processing starts only after your payment has been verified and your order is confirmed by email. Dispatch
        times depend on the part and the supplier that holds it, so <strong>your quotation states the expected
        processing time for your order</strong> before you accept it. Special-order, dealer-only, oversized and
        made-to-order parts usually take longer. Business days are Monday to Friday, excluding US federal holidays.
      </p>

      <h2 id="transit">Carriers &amp; transit time</h2>
      <p>
        Orders ship with carriers such as {POLICY.carriers.join(", ")} or freight carriers for large items. Transit time
        depends on the shipping origin, destination and service, so <strong>your quotation states the estimated
        delivery timeline</strong> for your order.
      </p>
      <p>
        <strong>Delivery dates are estimates, not guarantees.</strong> After a package leaves the supplier, the
        carrier controls its transportation and delivery. Weather, carrier network disruptions, holidays, address
        problems, inspections and other events outside our control can delay delivery. We do not guarantee a delivery
        date unless your quotation expressly states a guaranteed service and its terms.
      </p>

      <h2 id="tracking">Tracking &amp; communication</h2>
      <ul>
        <li>When your order ships, we email you the carrier name and tracking number.</li>
        <li>You can check your order status at any time on our <Link href="/orders">Order Status</Link> page using your order number and email address.</li>
        <li>If we learn that your order will be delayed — at the supplier or in transit — we will contact you proactively with the reason (where known) and your options.</li>
        <li>Carrier tracking pages are operated by the carrier. Tracking can lag behind the package or occasionally show incorrect events; if tracking looks wrong, contact us and we will check directly with the supplier and carrier.</li>
      </ul>

      <h2 id="delays">Dispatch delays vs. transit delays</h2>
      <p>We treat these two situations differently because different parties are responsible:</p>
      <ul>
        <li>
          <strong>Dispatch delay (our responsibility):</strong> the order has not been handed to the carrier within the
          processing time stated above or in your quotation. We will tell you the new expected dispatch date. If you no
          longer want the part, you may cancel an order that has not yet shipped for a full refund.
        </li>
        <li>
          <strong>Transit delay (carrier responsibility):</strong> the package has been handed to the carrier and is
          moving more slowly than estimated. We monitor it, contact the carrier on your behalf and keep you informed.
          Orders already in transit cannot be cancelled, but the protections in the next sections still apply.
        </li>
      </ul>

      <h2 id="investigation">Delivery problem investigations</h2>
      <p>If a package is late, stuck, marked delivered but not received, or shows an incorrect tracking update, we follow this process:</p>
      <ol>
        <li><strong>Report it to us</strong> by phone at {BUSINESS.phoneDisplay} or through our <Link href="/contact#message">contact form</Link>. We record the report and give you a reference.</li>
        <li><strong>Initial checks:</strong> we review the tracking history, confirm the shipping address, and ask you to check with neighbors, building management and any secure delivery locations.</li>
        <li><strong>Carrier inquiry:</strong> if the issue is not resolved, we open an inquiry or trace with the carrier — normally after {POLICY.carrierTraceDays} business days without a tracking update, or immediately for a package marked delivered that you did not receive.</li>
        <li><strong>Evidence:</strong> we retain the tracking history, carrier responses, delivery scans, any proof-of-delivery or GPS data the carrier provides, and our communications with you.</li>
        <li><strong>Outcome:</strong> if the carrier confirms the package is lost, or the investigation cannot locate it, we will ship a replacement or issue a refund for the affected item(s) — you choose where a replacement is available. We will not ask you to wait for a carrier claim to be paid before we resolve your order.</li>
      </ol>
      <p>
        We may ask you to sign a short statement that a package marked delivered was not received, as carriers require
        this for their investigations. We aim to respond to delivery reports within {POLICY.responseTarget} {HOURS_TEXT}.
      </p>

      <h2 id="damaged">Damaged, missing or wrong items</h2>
      <p>
        Please inspect your delivery promptly. If the box is visibly damaged, note it with the driver where possible
        and keep all packaging. Report damaged, missing or incorrect items within <strong>{POLICY.reportIssueDays} calendar days
        after delivery</strong> with photos of the part, labels and packaging. We will arrange a replacement or refund at no
        cost to you for items damaged in transit or sent in error. Full procedures are in our{" "}
        <Link href="/returns">Return &amp; Replacement Policy</Link>. Reporting later does not remove any rights you have
        by law, but prompt reports make carrier and supplier claims possible.
      </p>

      <h2 id="address">Addresses &amp; signatures</h2>
      <ul>
        <li>Please check your shipping address carefully when accepting your quotation. Address changes are only possible before the order ships.</li>
        <li>If a package is returned to sender because of an incorrect or incomplete address supplied by the customer, re-shipping costs may apply. We will tell you the cost before reshipping.</li>
        <li>High-value or large shipments may require a signature or a scheduled delivery appointment. This will be noted in your quotation.</li>
      </ul>

      <h2 id="areas">Where we ship</h2>
      <p>
        We ship to addresses in the United States. Shipments to Alaska, Hawaii, US territories, APO/FPO addresses or
        outside the US are quoted individually where available, and may be subject to additional time, cost, customs
        procedures or carrier restrictions, all stated in your quotation.
      </p>

      <h2 id="costs">Shipping costs &amp; freight</h2>
      <p>
        Shipping is itemized in every quotation before you accept it. Oversized and heavy items — such as engines,
        transmissions, axles and body panels — may ship by freight, which can require a commercial address, a liftgate,
        a delivery appointment or a signature. Any such requirements and costs are stated in your quotation.
      </p>

      <h2 id="records">Records we keep</h2>
      <p>
        For every shipment we keep the order confirmation, invoice, carrier, tracking number, tracking history and
        delivery confirmation, along with our communications with you, so that we can investigate problems and answer
        questions about your order. See our <Link href="/privacy">Privacy Policy</Link> for how long records are kept.
      </p>
    </PolicyPage>
  );
}
