import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import PolicyPage from "@/components/policy-page";
import { GarageManager } from "@/components/my-garage";
import { BUSINESS } from "@/lib/business";
import { POLICY } from "@/lib/policy";
import { quoteHref } from "@/lib/quote";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Fitment Help & Fitment Guarantee",
    description: "How Elite Enterprizes confirms part fitment using your VIN and vehicle details, where to find your VIN, and the terms of our Fitment Guarantee.",
    path: "/fitment",
  }),
};

const SECTIONS = [
  { id: "how", label: "How we confirm fitment" },
  { id: "vin", label: "Finding your VIN" },
  { id: "garage", label: "My Garage" },
  { id: "guarantee", label: "Fitment Guarantee" },
  { id: "not-covered", label: "What isn't covered" },
];

export default function FitmentPage() {
  return (
    <PolicyPage
      path="/fitment"
      title="Fitment Help"
      intro="Getting the right part the first time starts with accurate vehicle details. Here's how we confirm fitment — and what happens if we get it wrong."
      sections={SECTIONS}
    >
      <h2 id="how">How we confirm fitment</h2>
      <p>
        Many parts vary within the same model year by trim, engine, drivetrain, production date or factory options.
        Before quoting, an Elite Enterprizes specialist checks the part against the vehicle details you give us — ideally
        your 17-character VIN. The vehicle (and VIN, if provided) we quoted for is shown on your quotation so you can
        check it before accepting. If we need your VIN to confirm fitment, the quotation asks for it and can&apos;t be
        accepted without it.
      </p>
      <p>
        Have your VIN ready and call <a href={BUSINESS.phoneTel}>{BUSINESS.phoneDisplay}</a>, or{" "}
        <Link href={quoteHref({ name: "" })}>send a quote request</Link> with your VIN included.
      </p>

      <h2 id="vin">Finding your VIN</h2>
      <ul>
        <li>On the driver-side dashboard, visible through the bottom of the windshield.</li>
        <li>On the sticker inside the driver&apos;s door jamb.</li>
        <li>On your vehicle registration, title or insurance card.</li>
      </ul>
      <p>
        A VIN is 17 characters and never contains the letters I, O or Q. Our guide to{" "}
        <Link href="/guides/parts-by-vin">finding car parts by VIN</Link> explains what each part of the VIN means and when we
        need more details, such as the build date or a photo of the old part. Already have a number from the old part? Use our{" "}
        <Link href="/part-number">OEM part number search</Link>.
      </p>

      <h2 id="garage">My Garage</h2>
      <p>Save your vehicles in this browser to speed up future searches. Saved vehicles stay on this device only.</p>
      <div className="not-prose mt-4">
        <GarageManager />
      </div>

      <h2 id="guarantee">Fitment Guarantee</h2>
      <p>
        If a part does not fit the vehicle shown on your quotation, and that vehicle information was accurate, that is
        our fitment error: we send you the correct replacement part and a prepaid return label for the part that
        doesn&apos;t fit. If the correct replacement part can&apos;t be sourced, we give you a full refund for that part
        instead. No restocking fee applies. To use the guarantee:
      </p>
      <ul>
        <li>Contact us within {POLICY.fitmentReportDays} calendar days after delivery, before installing the part, with your order number and a description or photos of the fitment problem.</li>
        <li>The part must be uninstalled (a careful test fit is fine), undamaged and in its original packaging.</li>
        <li>Follow the return instructions and Return Authorization we provide.</li>
      </ul>

      <h2 id="not-covered">What isn&apos;t covered</h2>
      <ul>
        <li>Fitment problems caused by inaccurate or incomplete vehicle information or VIN supplied to us.</li>
        <li>Vehicles with aftermarket modifications, engine or body swaps, or non-factory components that affect fitment, unless disclosed to us before quoting.</li>
        <li>A wrong part ordered by you, including a specific part number you asked us to supply after we advised it might not fit.</li>
        <li>Parts that have been installed, modified or damaged.</li>
      </ul>
      <p>
        These returns are handled under our standard <Link href="/returns">Return &amp; Replacement Policy</Link>, including
        any applicable restocking fee. Nothing in
        this guarantee limits rights you have under applicable consumer protection law.
      </p>
    </PolicyPage>
  );
}
