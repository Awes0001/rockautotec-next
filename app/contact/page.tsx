import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { FileText, Mail, MessageSquare, Package, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { quoteHref } from "@/lib/quote";
import { HOURS_TEXT, POLICY } from "@/lib/policy";
import PageHero from "@/components/page-hero";
import ContactForm from "@/components/contact-form";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Contact Us",
    description: "Contact Elite Enterprizes by phone at 1-844-408-3004, by email, or send a message about a quote, order, return or fitment question.",
    path: "/contact",
  }),
};

const SUBJECTS = [
  "Quote question",
  "Order status / tracking",
  "Returns & replacements",
  "Fitment question",
  "Warranty claim",
  "Billing, payment & refunds",
  "Delivery problem / tracking issue",
  "Complaint / escalation",
  "Fleet / commercial inquiry",
  "SMS / text message preferences",
  "Privacy request",
  "Other",
];

const FAQS = [
  { q: "How do I get a price?", a: "Call us or send a quote request with the part and your vehicle details (VIN recommended). A specialist confirms fitment and availability and sends you an itemized quotation." },
  { q: "How do I pay?", a: "After you accept your quotation, our team contacts you to take payment through our payment provider. We never ask for card numbers by email, text or web form." },
  { q: "How do I track my order?", a: "Use the Order Status page with your order number and email. We also email tracking details when your order ships." },
  { q: "What is your return window?", a: `Change-of-mind returns need an RMA within ${POLICY.returnWindowDays} days of delivery; wrong or damaged parts should be reported within ${POLICY.reportIssueDays} calendar days after delivery. Full details, including non-returnable parts and any disclosed restocking fee, are in our Return & Replacement Policy.` },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Elite Enterprizes"
        eyebrow="We're here to help"
        description="The fastest way to a price or an answer is a phone call with a parts specialist. You can also text us or send a message below."
        crumbs={[{ label: "Contact" }]}
        path="/contact"
      />
      <section className="container-site grid gap-4 py-10 sm:grid-cols-2 lg:grid-cols-5">
        <a href={BUSINESS.phoneTel} className="card p-5 hover:border-brand-600">
          <Phone className="h-6 w-6 text-brand-600" />
          <p className="mt-3 text-xs font-bold uppercase tracking-wider text-zinc-600">Call</p>
          <p className="font-bold text-zinc-900">{BUSINESS.phoneDisplay}</p>
        </a>
        <a href={BUSINESS.smsHref} className="card p-5 hover:border-brand-600">
          <MessageSquare className="h-6 w-6 text-brand-600" />
          <p className="mt-3 text-xs font-bold uppercase tracking-wider text-zinc-600">Text</p>
          <p className="font-bold text-zinc-900">Text {BUSINESS.phoneDisplay}</p>
        </a>
        <a href="#message" className="card p-5 hover:border-brand-600">
          <Mail className="h-6 w-6 text-brand-600" />
          <p className="mt-3 text-xs font-bold uppercase tracking-wider text-zinc-600">Message</p>
          <p className="font-bold text-zinc-900">Send us a message</p>
        </a>
        <Link href={quoteHref({ name: "" })} className="card p-5 hover:border-brand-600">
          <FileText className="h-6 w-6 text-brand-600" />
          <p className="mt-3 text-xs font-bold uppercase tracking-wider text-zinc-600">Quote</p>
          <p className="font-bold text-zinc-900">Request a parts quote</p>
        </Link>
        <Link href="/orders" className="card p-5 hover:border-brand-600">
          <Package className="h-6 w-6 text-brand-600" />
          <p className="mt-3 text-xs font-bold uppercase tracking-wider text-zinc-600">Orders</p>
          <p className="font-bold text-zinc-900">Check order status</p>
        </Link>
      </section>

      <p className="container-site -mt-4 pb-8 text-sm text-zinc-600">
        {BUSINESS.identityLine} We do not run a store, warehouse or pickup location. Please contact us by phone or
        with the form below for anything about an order.
      </p>

      <section className="container-site grid gap-10 pb-16 lg:grid-cols-3">
        <div id="message" className="scroll-mt-40 lg:col-span-2">
          <h2 className="h-display text-3xl text-zinc-900">Send us a message</h2>
          <p className="mb-5 mt-2 text-sm text-zinc-600">We reply by email or phone. Include your order number if your message is about an existing order.</p>
          <ContactForm subjects={SUBJECTS} />
        </div>
        <div>
          <h2 className="h-display text-3xl text-zinc-900">Common questions</h2>
          <div className="mt-5 space-y-3">
            {FAQS.map((f) => (
              <details key={f.q} className="card group p-4">
                <summary className="cursor-pointer list-none font-semibold text-zinc-900 marker:hidden">
                  {f.q}
                </summary>
                <p className="mt-2 text-sm text-zinc-600">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-5 text-sm text-zinc-600">
            Policies: <Link href="/returns" className="font-semibold text-brand-700 underline">Returns</Link> ·{" "}
            <Link href="/refunds" className="font-semibold text-brand-700 underline">Refunds</Link> ·{" "}
            <Link href="/shipping" className="font-semibold text-brand-700 underline">Shipping</Link> ·{" "}
            <Link href="/warranty" className="font-semibold text-brand-700 underline">Warranty</Link>
          </p>
        </div>
      </section>

      <section id="escalation" aria-labelledby="escalation-title" className="scroll-mt-40 border-t border-zinc-200 bg-surface py-14">
        <div className="container-site grid gap-8 lg:grid-cols-3">
          <div>
            <p className="eyebrow">Problem with an order?</p>
            <h2 id="escalation-title" className="h-display mt-2 text-3xl text-zinc-900">How we resolve issues</h2>
            <p className="mt-3 text-sm text-zinc-600">
              Please contact us before contacting your bank about an order problem — we can usually fix it faster, and we keep
              the tracking, payment and order records needed to resolve it. Contacting us first never affects your legal rights,
              including your right to dispute a charge with your card issuer.
            </p>
          </div>
          <ol className="grid gap-4 sm:grid-cols-3 lg:col-span-2">
            <li className="panel p-5">
              <p className="font-display text-sm font-bold uppercase tracking-wide text-brand-700">Step 1 · Contact us</p>
              <p className="mt-2 text-sm text-zinc-700">
                Call <a href={BUSINESS.phoneTel} className="font-semibold text-zinc-900">{BUSINESS.phoneDisplay}</a> or send a{" "}
                <a href="#message" className="font-semibold text-zinc-900 underline">message</a> with your
                order number, what happened and photos where relevant. You will receive a reference for your issue.
              </p>
              <p className="mt-2 text-xs text-zinc-500">We aim to reply within {POLICY.responseTarget} {HOURS_TEXT}.</p>
            </li>
            <li className="panel p-5">
              <p className="font-display text-sm font-bold uppercase tracking-wide text-brand-700">Step 2 · Investigation</p>
              <p className="mt-2 text-sm text-zinc-700">
                We check the order, fitment, supplier and carrier records, keep you updated and propose a resolution — replacement,
                repair, refund or a carrier claim — under our published policies.
              </p>
            </li>
            <li className="panel p-5">
              <p className="font-display text-sm font-bold uppercase tracking-wide text-brand-700">Step 3 · Escalation</p>
              <p className="mt-2 text-sm text-zinc-700">
                If you are not satisfied, reply with &ldquo;Escalation&rdquo; in the subject (or choose &ldquo;Complaint /
                escalation&rdquo; in the form). A manager reviews the case and responds in writing, aiming for a decision within{" "}
                {POLICY.escalationTarget}.
              </p>
            </li>
          </ol>
        </div>
      </section>
    </>
  );
}
