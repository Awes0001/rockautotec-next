import type { Metadata } from "next";
import PartsCarousel from "@/components/home/parts-carousel";
import VehicleMakes from "@/components/home/vehicle-makes";
import CantFindPart from "@/components/cant-find-part";
import { jsonLdString, pageMetadata } from "@/lib/seo";
import { POLICY } from "@/lib/policy";
import { BUSINESS } from "@/lib/business";
import { quoteHref } from "@/lib/quote";
import { MAKES } from "@/lib/makes";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { CATEGORIES, CATEGORY_SLUGS, CATEGORY_ICON_NAMES, PART_TYPES_BY_CATEGORY, getPartTypesByCategory } from "@/lib/catalog";
import { CATEGORY_IMAGES } from "@/lib/category-images";
import PageHero from "@/components/page-hero";
import PartImage from "@/components/part-image";
import PopularPartTypes from "@/components/popular-part-types";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "All Parts Categories",
    description: `Browse ${CATEGORIES.length} auto parts categories: brakes, suspension, engine, cooling, electrical and more. Fitment, price and availability are confirmed in your quote.`,
    path: "/parts",
  }),
};

const QUOTE_CHECKLIST = [
  { title: "Your vehicle", text: "The 17-character VIN is best. Otherwise year, make, model, engine size and trim." },
  { title: "The part", text: "Its name, and the OEM or old part number if you have it. It is usually stamped or printed on the old part." },
  { title: "Photos", text: "A clear photo of the old part and its label or connector helps when two versions look alike." },
  { title: "Where it ships", text: "The ZIP code, so the quote can show shipping and any sales tax." },
];

const FAQS = [
  {
    q: "Do you sell new and used parts?",
    a: "We source new OEM and aftermarket parts, and used or remanufactured parts where that is the better option. A used or remanufactured part is named as such in the quote and on the invoice, and we send photos before you order it.",
  },
  {
    q: "How do you check that a part fits?",
    a: "A parts specialist checks your VIN or vehicle details against the supplier's fitment data before quoting. The quote names the exact brand and part number, so you can check it too.",
  },
  {
    q: "Can I return a part?",
    a: `Yes. Report a wrong, damaged or non-fitting part within ${POLICY.reportIssueDays} days of delivery, before installing it. Change-of-mind returns can be requested within ${POLICY.returnWindowDays} days of delivery. Ask for a return authorization (RMA) first: returns go to the address in the RMA, not to our mailing address.`,
  },
  {
    q: "Do you sell emissions parts such as catalytic converters?",
    a: "Only parts that are legal for your vehicle. For California, New York, Colorado and Maine that means a CARB-approved part with an Executive Order number for your vehicle. We never sell parts that remove or defeat emissions controls.",
  },
];

interface Props {
  searchParams: Promise<{ year?: string; make?: string; model?: string }>;
}

export default async function PartsPage({ searchParams }: Props) {
  const { year, make, model } = await searchParams;
  const hasVehicle = Boolean(year && make && model);
  const vehicleQs = hasVehicle ? `?${new URLSearchParams({ year: year!, make: make!, model: model! })}` : "";

  return (
    <>
      <PageHero
        title={hasVehicle ? `Parts for your ${year} ${make} ${model}` : "All parts categories"}
        eyebrow="Catalog"
        description={
          hasVehicle
            ? "Choose a category. A specialist confirms which parts fit your vehicle, with price and availability, in your quotation."
            : `${Object.values(PART_TYPES_BY_CATEGORY).reduce((n, t) => n + t.length, 0)} part types across ${CATEGORIES.length} categories. Fitment, brand options, price and availability are confirmed for your vehicle in your quotation.`
        }
        crumbs={[{ label: "All categories" }]}
        path="/parts"
      >
        <Link href="/search" className="mt-6 flex max-w-xl items-center gap-3 rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-500 shadow-sm hover:border-zinc-500">
          <Search className="h-4 w-4 text-brand-600" /> Search by part name, part number or brand…
          <span className="ml-auto text-xs font-bold uppercase tracking-wide text-brand-700">Search</span>
        </Link>
      </PageHero>

      <section id="categories" className="container-site scroll-mt-32 py-10">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {CATEGORIES.map((name) => {
            const types = getPartTypesByCategory(name).length;
            return (
              <li key={name}>
                <Link href={`/category/${CATEGORY_SLUGS[name]}${vehicleQs}`} className="panel group flex h-full flex-col overflow-hidden hover:shadow-[0_12px_34px_rgba(15,23,42,0.12)]">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <PartImage
                      src={CATEGORY_IMAGES[name]}
                      alt={`${name} parts`}
                      category={name}
                      partType={name}
                      iconName={CATEGORY_ICON_NAMES[name]}
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                      showLabel={false}
                    />
                  </div>
                  <div className="flex flex-1 items-end justify-between gap-2 p-4">
                    <div>
                      <p className="font-display text-lg font-bold uppercase leading-tight text-zinc-900 group-hover:text-brand-700">{name}</p>
                      <p className="mt-0.5 text-xs text-zinc-500">
                        {getPartTypesByCategory(name).slice(0, 3).join(" · ")}
                        {types > 3 ? ` · +${types - 3} more` : ""}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-brand-600 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
        {hasVehicle && (
          <p className="mt-8 text-sm">
            <Link href="/#find-parts" className="font-semibold text-brand-700 underline">Change vehicle</Link>
          </p>
        )}
      </section>

      <PartsCarousel />

      <section className="border-y border-zinc-200 bg-surface" aria-labelledby="quote-checklist">
        <div className="container-site grid gap-8 py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-12">
          <div>
            <h2 id="quote-checklist" className="h-display text-2xl text-zinc-900 sm:text-3xl">What to send for an accurate quote</h2>
            <p className="mt-2 text-sm text-zinc-600">
              The more of this you send, the fewer questions we need to ask before quoting. Call{" "}
              <a href={BUSINESS.phoneTel} className="font-semibold text-brand-700 underline">{BUSINESS.phoneDisplay}</a> or use the{" "}
              <Link href={quoteHref({ name: "" })} className="font-semibold text-brand-700 underline">quote form</Link>.
            </p>
          </div>
          <ol className="divide-y divide-zinc-200 border-y border-zinc-200">
            {QUOTE_CHECKLIST.map((item, i) => (
              <li key={item.title} className="flex gap-4 py-3">
                <span className="w-5 shrink-0 font-display text-xl font-bold leading-6 text-brand-600">{i + 1}</span>
                <span className="text-sm leading-6 text-zinc-700">
                  <strong className="font-semibold text-zinc-900">{item.title}:</strong> {item.text}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-site py-10" aria-labelledby="shop-by-make">
        <h2 id="shop-by-make" className="h-display scroll-mt-32 text-2xl text-zinc-900 sm:text-3xl">Shop by vehicle make</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {MAKES.map((m) => (
            <li key={m.slug}>
              <Link href={`/make/${m.slug}`} className="rounded-full border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:border-navy-900">
                {m.name} parts
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-zinc-600">
          Not sure which part you need? Read our <Link href="/guides" className="font-semibold text-brand-700 underline">parts guides</Link>, including{" "}
          <Link href="/guides/oem-vs-aftermarket-parts" className="font-semibold text-brand-700 underline">OEM vs aftermarket parts</Link> and{" "}
          <Link href="/guides/parts-by-vin" className="font-semibold text-brand-700 underline">finding parts by VIN</Link>.
        </p>
      </section>

      <div className="mb-10">
        <VehicleMakes />
      </div>

      <PopularPartTypes
        heading="Popular part types"
        intro="Guides to the parts we're asked for most: what changes between versions, signs of wear, and what to send for an accurate quote."
        vehicle={hasVehicle ? { year: year!, make: make!, model: model! } : undefined}
      />

      <section className="container-site pb-14" aria-labelledby="parts-faq">
        <h2 id="parts-faq" className="h-display text-2xl text-zinc-900 sm:text-3xl">Common questions</h2>
        <dl className="mt-5 grid gap-x-10 gap-y-6 md:grid-cols-2">
          {FAQS.map((f) => (
            <div key={f.q}>
              <dt className="font-semibold text-zinc-900">{f.q}</dt>
              <dd className="mt-1 text-sm leading-6 text-zinc-600">{f.a}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-sm text-zinc-600">
          Full details: <Link href="/returns" className="font-semibold text-brand-700 underline">returns</Link>,{" "}
          <Link href="/shipping" className="font-semibold text-brand-700 underline">shipping</Link> and{" "}
          <Link href="/warranty" className="font-semibold text-brand-700 underline">warranty</Link>.
        </p>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLdString({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            }),
          }}
        />
      </section>
      <div className="container-site pb-12">
        <CantFindPart />
      </div>
    </>
  );
}
