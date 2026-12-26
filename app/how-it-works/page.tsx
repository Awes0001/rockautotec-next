import type { Metadata } from "next";
import Link from "next/link";
import { ClipboardList, CreditCard, FileText, Phone, ScanLine, Search, Truck } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { POLICY } from "@/lib/policy";
import { quoteHref } from "@/lib/quote";
import { jsonLdString, pageMetadata } from "@/lib/seo";
import PageHero from "@/components/page-hero";

/**
 * Plain-language walkthrough of how an order works, from request to delivery. Every step matches the
 * Terms ("How ordering works", "Payment") — if the process changes there, change it here too
 * (tests/how-it-works.test.mts checks the key safety statements).
 */
export const metadata: Metadata = {
  ...pageMetadata({
    title: "How Ordering Works",
    description:
      "How ordering auto parts from Elite Enterprizes works, step by step: send your vehicle details, get an itemized quote, accept it, pay safely and track your order.",
    path: "/how-it-works",
  }),
};

const STEPS = [
  {
    icon: Search,
    title: "Tell us what you need",
    text: "Call us or send a quote request with the part you need and your vehicle: year, make, model and engine, or better, your 17-character VIN. A photo of the old part or its label helps with hard-to-identify parts.",
  },
  {
    icon: ScanLine,
    title: "We check fitment and availability",
    text: "A specialist checks the part against your vehicle details and asks our suppliers and distributors about availability and price. If we need more information, such as your VIN, we contact you before quoting.",
  },
  {
    icon: FileText,
    title: "You get an itemized quote",
    text: "You receive a private quote link showing the exact part, brand, quantity, shipping, any applicable tax and the total, plus the vehicle we quoted for. Check the vehicle details before you accept. Each quote shows its own expiry date.",
  },
  {
    icon: ClipboardList,
    title: "Accept the quote",
    text: "If you're happy with it, accept the quote online. That sends us an order request at the quoted total. Nothing is charged at this point, and the order is not confirmed yet.",
  },
  {
    icon: CreditCard,
    title: "Our team arranges payment",
    text: "Authorized Elite Enterprizes staff contact you to take payment through our payment provider. Once our staff have verified the payment with the provider, we confirm your order by email.",
  },
  {
    icon: Truck,
    title: "Your part ships with tracking",
    text: "Parts usually ship directly from our suppliers and distributors. Your quote states the expected dispatch and delivery timeline, and you can check progress any time on the order status page.",
  },
];

const FAQS = [
  {
    q: "Why don't you show prices on the website?",
    a: "Prices and availability change often, and many parts differ by trim, engine or build date. We confirm the exact part for your vehicle first, then quote a real price instead of a guess.",
  },
  {
    q: "Do I pay anything to get a quote?",
    a: "No. Asking for a quote is free, and you are under no obligation to accept it.",
  },
  {
    q: "Will you ask for my card number by email or text?",
    a: `Never. We will never ask you to send a card number, CVV code or expiry date by email, text message or web form. If anyone does that claiming to be Elite Enterprizes, don't respond and call us at ${BUSINESS.phoneDisplay}.`,
  },
  {
    q: "What if the part doesn't fit?",
    a: `If the part doesn't fit the vehicle shown on your quote and the vehicle details you gave us were accurate, contact us within ${POLICY.fitmentReportDays} days after delivery, before installing it. Our Fitment Help page explains exactly what we do in that case.`,
  },
];

export default function HowItWorksPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd) }} />
      <PageHero
        title="How ordering works"
        eyebrow="From request to delivery"
        description="We don't sell from a fixed online price list. Every part is checked against your vehicle and quoted individually. Here is each step, so you know exactly what happens and when you pay."
        crumbs={[{ label: "How ordering works" }]}
        path="/how-it-works"
      >
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link href={quoteHref({ name: "" })} className="btn-red">
            <FileText className="h-4 w-4" /> Request a quote
          </Link>
          <a href={BUSINESS.phoneTel} className="btn-light">
            <Phone className="h-4 w-4" /> {BUSINESS.phoneDisplay}
          </a>
        </div>
      </PageHero>

      <section className="container-site py-10 sm:py-14" aria-labelledby="steps-title">
        <h2 id="steps-title" className="h-display text-2xl text-zinc-900 sm:text-3xl">Six steps</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="panel flex flex-col p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy-900 font-display text-lg font-bold text-white">
                  {i + 1}
                </span>
                <s.icon className="h-5 w-5 text-brand-600" aria-hidden />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold uppercase text-zinc-900">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-700">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-3xl text-sm text-zinc-600">
          The full terms are in our <Link href="/terms#how-we-sell" className="font-semibold text-brand-700 underline">Terms &amp; Conditions</Link>.
          For returns, see the <Link href="/returns" className="font-semibold text-brand-700 underline">Return &amp; Replacement Policy</Link>{" "}
          and <Link href="/fitment" className="font-semibold text-brand-700 underline">Fitment Help</Link>.
        </p>
      </section>

      <section className="border-t border-zinc-200 bg-surface py-10 sm:py-14" aria-labelledby="hiw-faq">
        <div className="container-site max-w-3xl">
          <h2 id="hiw-faq" className="h-display text-2xl text-zinc-900 sm:text-3xl">Common questions</h2>
          <dl className="mt-6 space-y-6">
            {FAQS.map((f) => (
              <div key={f.q}>
                <dt className="font-semibold text-zinc-900">{f.q}</dt>
                <dd className="mt-1 text-sm leading-6 text-zinc-700">{f.a}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={quoteHref({ name: "" })} className="btn-red">
              <FileText className="h-4 w-4" /> Request a quote
            </Link>
            <Link href="/orders" className="btn-light">Check an order</Link>
          </div>
        </div>
      </section>
    </>
  );
}
