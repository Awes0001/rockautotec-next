import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import PolicyPage from "@/components/policy-page";
import { BUSINESS } from "@/lib/business";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Privacy Policy",
    description: "How Elite Enterprizes collects, uses, protects and shares personal information, including phone numbers, SMS consent, analytics data and your privacy choices.",
    path: "/privacy",
  }),
};

// This policy has its own date (the other policy pages share POLICIES_UPDATED in lib/business.ts).
// December 3, 2026: quote-request attribution disclosure added to "Cookies & analytics".
// December 6, 2026: Microsoft Clarity disclosure added to "Cookies & analytics".
// December 7, 2026: carrier-required SMS non-sharing statements made unconditional (RingCentral/TCR resubmission).
const PRIVACY_POLICY_UPDATED = "December 17, 2026";

const SECTIONS = [
  { id: "scope", label: "Scope" },
  { id: "collect", label: "Information we collect" },
  { id: "use", label: "How we use information" },
  { id: "sms", label: "Phone numbers & SMS consent" },
  { id: "sharing", label: "How we share information" },
  { id: "advertising", label: "Advertising & Measurement" },
  { id: "payments", label: "Payment information" },
  { id: "cookies", label: "Cookies & analytics" },
  { id: "security", label: "How we protect information" },
  { id: "retention", label: "Retention" },
  { id: "choices", label: "Your choices & rights" },
  { id: "children", label: "Children" },
  { id: "changes", label: "Changes & contact" },
];

export default function PrivacyPage() {
  return (
    <PolicyPage
      path="/privacy"
      title="Privacy Policy"
      intro="How Elite Enterprizes (RockAutoTec LLC) collects, uses, protects and shares your information — including your phone number and SMS consent."
      sections={SECTIONS}
      updated={PRIVACY_POLICY_UPDATED}
    >
      <h2 id="scope">Scope</h2>
      <p>
        This Privacy Policy explains how {BUSINESS.legalName}, doing business as Elite Enterprizes (formerly RockAutoTec) (&ldquo;Elite Enterprizes,&rdquo;
        &ldquo;we,&rdquo; &ldquo;us&rdquo;),
        handles personal information collected through rockautotec.com, by phone, by email, by text message, and
        when we prepare quotations and process order requests. It applies to customers and prospective customers in
        the United States.
      </p>

      <h2 id="collect">Information we collect</h2>
      <h3>Information you give us</h3>
      <ul>
        <li><strong>Contact details:</strong> name, email address, phone number and, for business customers, company name.</li>
        <li><strong>Vehicle details:</strong> year, make, model, trim, engine and Vehicle Identification Number (VIN), used to confirm part fitment.</li>
        <li><strong>Request and order details:</strong> the parts you ask about, quotations you receive, quantities you confirm, notes you send us, and order history.</li>
        <li><strong>Billing and shipping addresses</strong> you provide when accepting a quotation.</li>
        <li><strong>SMS consent records:</strong> whether you opted in or out of text messages, when, how (online form, confirmation reply or verbal consent during a call), the wording you agreed to and, for online opt-ins, your confirmation reply.</li>
        <li><strong>Communications:</strong> emails, messages and notes from phone calls with our team. If we record a phone call, we will tell you at the start of the call, and only where recording is permitted by law.</li>
      </ul>
      <h3>Information collected automatically</h3>
      <p>
        When you use our website we receive standard technical information such as IP address, browser and device
        type, pages viewed and referring pages. We record the IP address and time when you submit a form, accept a
        quotation or give SMS consent, as a record of that action.
      </p>
      <h3>Information from carriers and payment providers</h3>
      <p>
        We receive shipment tracking and delivery information from carriers and suppliers, and transaction references
        and status (but not full card numbers) from our payment provider, so that we can confirm, deliver, refund and
        support your order.
      </p>
      <h3>Information we do not collect through our website</h3>
      <p>
        We do not collect payment card numbers, card security codes (CVV) or card expiry dates through our website
        forms, by email or by text message. See <a href="#payments">Payment information</a>.
      </p>

      <h2 id="use">How we use information</h2>
      <ul>
        <li>To respond to your requests, confirm fitment, source parts and prepare quotations.</li>
        <li>To process order requests, arrange payment, ship orders and provide tracking.</li>
        <li>To provide customer care, handle returns, warranty claims and disputes.</li>
        <li>To send transactional messages by email, phone or — only if you consented — text message.</li>
        <li>To keep records required for accounting, tax, fraud prevention, chargeback responses and legal compliance.</li>
        <li>To operate, secure and improve our website, including measuring which pages and advertisements lead to calls and quote requests.</li>
      </ul>

      <h2 id="sms">Phone numbers &amp; SMS consent</h2>
      <p>
        <strong>
          Elite Enterprizes (RockAutoTec LLC) does not share mobile information. No mobile information will be shared
          with third parties or affiliates for marketing or promotional purposes. Text messaging originator opt-in data and consent will not be shared with any third parties.
          SMS consent is not shared with third parties.
        </strong>
      </p>
      <p>
        We collect SMS consent only when you give it: by ticking the separate, optional SMS checkbox on one of our
        online forms, or by agreeing verbally during a phone call with an Elite Enterprizes representative, who records your
        consent, the date and time, and their name. The checkbox is never pre-selected, and consent is not a condition
        of purchase.
      </p>
      <p>
        We use your phone number and SMS consent only to send the kinds of messages described in our{" "}
        <Link href="/sms-terms">SMS Terms</Link> — customer care, delivery notifications, order-related updates
        and conversational messages about your inquiries. We do not use transactional SMS consent to send marketing
        messages. Your consent record is stored separately from your general contact details so that opt-ins and
        opt-outs are tracked accurately.
      </p>
      <p>
        You can opt out at any time by replying <strong>STOP</strong> to any message, or by contacting us at{" "}
        <a href={BUSINESS.phoneTel}>{BUSINESS.phoneDisplay}</a>.
        Reply <strong>HELP</strong> for help.
      </p>
      <p>
        Text messages are delivered through our business communications provider, which processes phone numbers and
        message content only to deliver messages on our behalf and may not use them for its own marketing.
      </p>

      <h2 id="sharing">How we share information</h2>
      <p>We do not sell personal information. We share it only as needed to run our business:</p>
      <ul>
        <li><strong>Suppliers and distributors</strong> — part, vehicle and shipping details needed to source and ship your order.</li>
        <li><strong>Shipping carriers</strong> — name, shipping address and phone number to deliver your order.</li>
        <li><strong>Payment provider</strong> — to process payments you authorize with our team.</li>
        <li><strong>Service providers</strong> — email delivery, telephone/SMS delivery, website hosting, database hosting and analytics, under obligations to protect the information and use it only for our services.</li>
        <li><strong>Legal and safety</strong> — when required by law, to respond to lawful requests, to prevent fraud, or to protect our rights, including providing transaction records to card issuers in a chargeback.</li>
        <li><strong>Business transfers</strong> — as part of a merger, acquisition or sale of assets, subject to this policy.</li>
        <li><strong>Advertising partners</strong> — limited contact information in a hashed format, as described under{" "}
          <a href="#advertising">Advertising &amp; Measurement</a>.</li>
      </ul>
      <p>
        <strong>
          All of the above categories exclude text messaging originator opt-in data and consent; this information
          will not be shared with any third parties or affiliates.
        </strong>
      </p>

      <h2 id="advertising">Advertising &amp; Measurement</h2>
      <p>
        We may share limited customer contact information, such as email address and phone number, with advertising
        partners including Google, in a secure hashed format, to measure ad performance and show relevant offers. You can
        opt out at any time by emailing <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a> with the subject
        &lsquo;Opt Out&rsquo;.
      </p>
      <p>
        This does not include mobile numbers provided through our SMS opt-in or SMS consent records; these are never
        shared with third parties or affiliates for marketing or promotional purposes.
      </p>

      <h2 id="payments">Payment information</h2>
      <p>
        Payments are collected by authorized Elite Enterprizes staff through our payment provider. Card data is entered
        into and processed by the payment provider&apos;s systems; Elite Enterprizes does not store card numbers, CVV codes or
        expiry dates. We keep only the information needed to reconcile your payment, such as the amount, date and the
        provider&apos;s transaction reference. Card data is protected by the payment provider that processes it, under the
        security requirements that apply to card processing, including the Payment Card Industry Data Security Standard
        (PCI DSS). We will never ask you to send card details by email, text message or web form.
      </p>

      <h2 id="cookies">Cookies &amp; analytics</h2>
      <p>
        We use Google Analytics to understand how the site is used and Google Ads conversion tracking to measure
        whether our advertising leads to phone calls and requests. These services use cookies or similar technologies
        and receive information such as pages viewed and clicks on our phone number. You can limit this through your
        browser settings, ad-personalization settings at Google, or the Google Analytics opt-out browser add-on. The
        &ldquo;My Garage&rdquo; feature saves vehicles you choose in your own browser&apos;s local storage only.
      </p>
      <p>
        We also use Microsoft Clarity to see how visitors use our pages, through heatmaps and session replays of
        clicks, scrolling and page movement, so we can improve the site. Clarity masks text typed into form fields
        by default. Microsoft&apos;s use of this data is described in the{" "}
        <a href="https://privacy.microsoft.com/privacystatement" target="_blank" rel="noopener noreferrer" className="underline">Microsoft Privacy Statement</a>.
        If your browser sends a Global Privacy Control signal, Clarity is not loaded.
      </p>
      <p>
        When you send a quote request, we also record how you reached our site (for example a search engine, an ad or
        another website) and the first page you visited, so we can see which pages lead to requests. Your browser keeps
        this in local storage until your request is sent or your next visit. If your browser sends a Global Privacy
        Control signal, this information is not recorded.
      </p>

      <h2 id="security">How we protect information</h2>
      <p>
        We use encrypted connections (HTTPS), access controls that limit staff to the information their role requires,
        individual staff accounts with audit logging, and hashed credentials. Quotation links use long, random,
        unguessable tokens. No system is perfectly secure; if we learn of a breach affecting your personal
        information we will notify you as required by law.
      </p>

      <h2 id="retention">Retention</h2>
      <p>
        We keep order, payment-reference and consent records for as long as needed for the purposes above and to meet
        legal, tax, accounting and dispute-resolution obligations, generally up to seven years after your last
        transaction. SMS opt-out records are kept so that we continue to honor your choice.
      </p>

      <h2 id="choices">Your choices &amp; rights</h2>
      <ul>
        <li>Opt out of text messages at any time by replying STOP, or by contacting us.</li>
        <li>Ask us to access, correct or delete your personal information, subject to records we must keep by law.</li>
        <li>
          Residents of some states, such as California, have additional rights under state privacy laws, including the
          right to know, delete and correct information and to not be discriminated against for exercising these
          rights. We do not sell or &ldquo;share&rdquo; personal information for cross-context behavioral advertising as
          those terms are defined in California law, other than the analytics and advertising measurement described above.
        </li>
      </ul>
      <p>
        To make a request, call <a href={BUSINESS.phoneTel}>{BUSINESS.phoneDisplay}</a> or send a request through our{" "}
        <Link href="/contact#message">contact form</Link>. We will verify your identity before acting on a request.
      </p>

      <h2 id="children">Children</h2>
      <p>Our services are intended for adults. We do not knowingly collect personal information from children under 13.</p>

      <h2 id="changes">Changes &amp; contact</h2>
      <p>
        We may update this policy and will change the &ldquo;Last updated&rdquo; date when we do. Material changes that
        affect SMS consent will not be applied to consent you gave earlier without notice.
      </p>
      <p>
        {BUSINESS.name} ({BUSINESS.legalName}) · <a href={BUSINESS.phoneTel}>{BUSINESS.phoneDisplay}</a> ·{" "}
        <Link href="/contact#message">contact form</Link>
      </p>
    </PolicyPage>
  );
}
