import type { Metadata } from "next";
import Link from "next/link";
import { FileText, Mail, Package, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { quoteHref } from "@/lib/quote";
import PageHero from "@/components/page-hero";
import ContactForm from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact RockAutoTec by phone at 1-844-408-3004, by email, or send a message about a quote, order, return or fitment question.",
  alternates: { canonical: "/contact" },
};

const SUBJECTS = [
  "Quote question",
  "Order status / tracking",
  "Returns & exchanges",
  "Fitment question",
  "Warranty claim",
  "Billing & payment",
  "Fleet / commercial inquiry",
  "SMS / text message preferences",
  "Privacy request",
  "Other",
];

const FAQS = [
  { q: "How do I get a price?", a: "Call us or send a quote request with the part and your vehicle details (VIN recommended). A specialist confirms fitment and availability and sends you an itemized quotation." },
  { q: "How do I pay?", a: "After you accept your quotation, our team contacts you to take payment through our payment provider. We never ask for card numbers by email, text or web form." },
  { q: "How do I track my order?", a: "Use the Order Status page with your order number and email. We also email tracking details when your order ships." },
  { q: "What is your return window?", a: "Request a Return Authorization within 30 days of delivery. Full details, including non-returnable parts and fees, are in our Return & Refund Policy." },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact RockAutoTec"
        eyebrow="We're here to help"
        description="The fastest way to a price or an answer is a phone call with a parts specialist. You can also email us or send a message below."
        crumbs={[{ label: "Contact" }]}
      />
      <section className="container-site grid gap-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <a href={BUSINESS.phoneTel} className="card p-5 hover:border-brand-600">
          <Phone className="h-6 w-6 text-brand-600" />
          <p className="mt-3 text-xs font-bold uppercase tracking-wider text-zinc-500">Call</p>
          <p className="font-bold text-zinc-900">{BUSINESS.phoneDisplay}</p>
        </a>
        <a href={`mailto:${BUSINESS.email}`} className="card p-5 hover:border-brand-600">
          <Mail className="h-6 w-6 text-brand-600" />
          <p className="mt-3 text-xs font-bold uppercase tracking-wider text-zinc-500">Email</p>
          <p className="break-all font-bold text-zinc-900">{BUSINESS.email}</p>
        </a>
        <Link href={quoteHref({ name: "" })} className="card p-5 hover:border-brand-600">
          <FileText className="h-6 w-6 text-brand-600" />
          <p className="mt-3 text-xs font-bold uppercase tracking-wider text-zinc-500">Quote</p>
          <p className="font-bold text-zinc-900">Request a parts quote</p>
        </Link>
        <Link href="/orders" className="card p-5 hover:border-brand-600">
          <Package className="h-6 w-6 text-brand-600" />
          <p className="mt-3 text-xs font-bold uppercase tracking-wider text-zinc-500">Orders</p>
          <p className="font-bold text-zinc-900">Check order status</p>
        </Link>
      </section>

      <section className="container-site grid gap-10 pb-16 lg:grid-cols-3">
        <div className="lg:col-span-2">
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
            <Link href="/shipping" className="font-semibold text-brand-700 underline">Shipping</Link> ·{" "}
            <Link href="/warranty" className="font-semibold text-brand-700 underline">Warranty</Link>
          </p>
        </div>
      </section>
    </>
  );
}
