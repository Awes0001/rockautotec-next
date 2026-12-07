import Link from "next/link";
import { BUSINESS } from "@/lib/business";

/**
 * SMS Terms (RingCentral / TCR). Shared by /terms#sms-terms and the standalone /sms-terms page so
 * both always show identical wording. Do not change the required disclosures without updating
 * SMS_CONSENT_VERSION in lib/sms-consent.ts.
 */
export default function SmsTermsContent({ headingLevel = "h2" }: { headingLevel?: "h2" | "none" }) {
  return (
    <>
        {headingLevel === "h2" && <h2 id="sms-terms">SMS Terms</h2>}
        <h3>SMS Consent Communication</h3>
        <p>
          No mobile information will be shared with third parties or affiliates for marketing or promotional purposes.
          Text messaging originator opt-in data and consent will not be shared with any third parties.
        </p>
        <h3>Types of SMS Communications</h3>
        <p>If you opt in, Rock Auto Tec ({BUSINESS.legalName}) may send you text messages for:</p>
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
        <h3>Consent Records</h3>
        <p>
          We keep a record of each opt-in, confirmation and opt-out — including the date and time, the method, the
          consent wording shown and, for online opt-ins, the confirmation reply — so that we only message numbers that
          have agreed to receive texts and always honor opt-outs.
        </p>
        <h3>Help</h3>
        <p>
          Reply <strong>HELP</strong> for assistance, or contact <a href={BUSINESS.phoneTel}>{BUSINESS.phoneDisplay}</a>,{" "}
          <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a> or visit {BUSINESS.siteUrl}.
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

    </>
  );
}
