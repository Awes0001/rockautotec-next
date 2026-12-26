import type { Metadata } from "next";
import CantFindPart from "@/components/cant-find-part";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Car, ChevronRight, ArrowLeft, FileText, Phone, Search, Zap } from "lucide-react";
import {
  ICE_ONLY_CATEGORIES,
  ICE_ONLY_PART_TYPES,
  MAKES_BY_SLUG,
  MAKE_SLUGS,
  RECOMMENDED_CATEGORIES,
  RECOMMENDED_HEADING,
} from "@/lib/makes";
import { CATEGORIES, CATEGORY_SLUGS, type Category } from "@/lib/catalog";
import { CATEGORY_SEO } from "@/lib/category-content";
import { BUSINESS } from "@/lib/business";
import { quoteHref } from "@/lib/quote";
import { breadcrumbJsonLd, jsonLdString, pageMetadata } from "@/lib/seo";
import PopularPartTypes from "@/components/popular-part-types";

interface Props {
  params: Promise<{ make: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { make } = await params;
  const data = MAKES_BY_SLUG[make];
  if (!data) return { title: "Make not found", robots: { index: false } };
  return pageMetadata({ title: `${data.name} Parts — OEM & Aftermarket`, description: data.description, path: `/make/${make}` });
}

/** "A", "A and B", "A, B and C" */
function listText(items: string[]): string {
  return items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;
}

export default async function MakePage({ params }: Props) {
  const { make: makeSlug } = await params;
  const makeData = MAKES_BY_SLUG[makeSlug];

  if (!makeData) notFound();

  const makeName = makeData.name;
  const isEv = makeData.kind === "ev";
  const evModels = makeData.evModels ?? [];

  // Categories: the ones recommended for this kind of make first, then the rest. All-electric makes
  // leave out engine-only categories. Links use the clean category URL (no ?make=), which is the canonical.
  const shown = CATEGORIES.filter((c) => !(isEv && ICE_ONLY_CATEGORIES.includes(c)));
  const recommended = RECOMMENDED_CATEGORIES[makeData.kind].filter((c): c is Category => shown.includes(c as Category));
  const others = shown.filter((c) => !recommended.includes(c));
  const related = makeData.related.map((slug) => MAKES_BY_SLUG[slug]).filter(Boolean);

  const breadcrumbs = breadcrumbJsonLd([[`${makeName} parts`, `/make/${makeSlug}`]]);
  const faqs = makeData.faqs ?? [];
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbs) }} />

      {/* ── Hero ───────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-zinc-50 border-b border-zinc-200">
        {/* radial glow */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 60% 50%, #dc2626 0%, transparent 65%)" }}
        />
        {/* grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-zinc-500 mb-6">
            <Link href="/" className="hover:text-brand-600 transition-colors">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-zinc-700">{makeName} parts</span>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            {/* Make logo / icon */}
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-100 text-5xl select-none shadow-lg">
              {makeData.logo ?? "🚗"}
            </div>

            <div>
              <p className="text-xs font-semibold text-brand-600 uppercase tracking-widest mb-1">
                Shop by Make
              </p>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 leading-tight">
                {makeName} parts
              </h1>
              <p className="mt-2 max-w-2xl text-zinc-600 text-sm sm:text-base">
                OEM and aftermarket parts for {makeData.models.length} {makeName} models. Send your VIN and a specialist
                confirms the correct part, price and availability in a personal quote.
              </p>
            </div>
          </div>

          {/* CTAs: the search button below is the page's only link to the (robots-blocked) search route. */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3 max-w-3xl">
            <Link
              href={quoteHref({ name: "", make: makeName })}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white font-semibold px-5 py-3 text-sm transition-colors"
            >
              <FileText className="h-4 w-4" />
              Request a {makeName} quote
            </Link>
            <Link
              href={`/search?make=${encodeURIComponent(makeName)}`}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-zinc-100 hover:bg-zinc-200 text-zinc-800 font-semibold px-5 py-3 text-sm transition-colors"
            >
              <Search className="h-4 w-4" />
              Search all {makeName} parts
            </Link>
            <a
              href={BUSINESS.phoneTel}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-white hover:bg-zinc-100 text-zinc-800 font-semibold px-5 py-3 text-sm transition-colors"
            >
              <Phone className="h-4 w-4" />
              {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">

        {/* ── Models (each starts a quote request prefilled with make and model) ── */}
        <section aria-labelledby="make-models">
          <div className="mb-6">
            <h2 id="make-models" className="text-xl sm:text-2xl font-bold text-zinc-900">
              {makeName} models
            </h2>
            <p className="text-sm text-zinc-600 mt-1">
              Choose your model to start a quote request. Add the year, the part you need and your VIN, and we
              confirm fitment before you pay.
            </p>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {makeData.models.map((model) => (
              <li key={model}>
                <Link
                  href={quoteHref({ name: "", make: makeName, model })}
                  className="group flex h-full items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3.5 hover:border-brand-600 hover:bg-zinc-100 transition-colors"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                      <Car className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-bold text-zinc-900 group-hover:text-brand-600 transition-colors leading-snug">
                        {makeName} {model}
                      </span>
                      <span className="flex items-center gap-1.5 text-xs text-zinc-500">
                        {evModels.includes(model) && !isEv && (
                          <span className="inline-flex items-center gap-0.5 font-semibold text-zinc-700"><Zap className="h-3 w-3" /> Electric ·</span>
                        )}
                        Request a quote
                      </span>
                    </span>
                  </span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-zinc-400 group-hover:text-brand-600 transition-colors" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Make-specific guidance ──────────────────────────────────────── */}
        <section aria-labelledby="make-guide" className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)]">
          <div>
            <h2 id="make-guide" className="text-xl sm:text-2xl font-bold text-zinc-900">
              Getting the right {makeName} parts
            </h2>
            <div className="mt-3 max-w-3xl space-y-3 text-sm leading-relaxed text-zinc-700">
              {makeData.intro.map((p) => <p key={p}>{p}</p>)}
              {evModels.length > 0 && !isEv && (
                <p>
                  The {makeName} {listText(evModels)} {evModels.length > 1 ? "are" : "is"} fully electric, so ignition,
                  exhaust, fuel-system and engine-oil parts don&apos;t apply to {evModels.length > 1 ? "them" : "it"}.
                </p>
              )}
              <p>
                Not sure where to find your VIN? See our{" "}
                <Link href="/fitment" className="font-semibold text-brand-700 underline">fitment help</Link> page.
              </p>
            </div>
          </div>
          <aside className="rounded-xl border border-zinc-200 bg-zinc-50 p-5">
            <h3 className="text-base font-bold text-zinc-900">What to send for a {makeName} quote</h3>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-zinc-700">
              {makeData.quoteTips.map((t) => <li key={t}>{t}</li>)}
            </ul>
            {related.length > 0 && (
              <>
                <h3 className="mt-5 text-xs font-bold uppercase tracking-wider text-zinc-500">Related makes</h3>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link href={`/make/${r.slug}`} className="inline-block rounded-full border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:border-brand-600">
                        {r.name} parts
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </aside>
        </section>

        {/* ── Make-specific questions (lib/makes.ts `faqs`) ─────────────────── */}
        {faqs.length > 0 && (
          <section aria-labelledby="make-faqs">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd) }} />
            <h2 id="make-faqs" className="text-xl sm:text-2xl font-bold text-zinc-900">
              {makeName} parts questions
            </h2>
            <dl className="mt-4 grid gap-4 md:grid-cols-3">
              {faqs.map((f) => (
                <div key={f.q} className="rounded-xl border border-zinc-200 bg-white p-5">
                  <dt className="text-sm font-bold text-zinc-900">{f.q}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-zinc-700">{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {/* ── Recommended categories for this kind of vehicle ─────────────── */}
        <section aria-labelledby="make-categories">
          <div className="mb-6">
            <h2 id="make-categories" className="text-xl sm:text-2xl font-bold text-zinc-900">
              {RECOMMENDED_HEADING[makeData.kind](makeName)}
            </h2>
            <p className="text-sm text-zinc-600 mt-1">
              Each category explains what decides fitment and what to send. We confirm the exact part for your {makeName} in your quote.
            </p>
          </div>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {recommended.map((c) => (
              <li key={c}>
                <Link
                  href={`/category/${CATEGORY_SLUGS[c]}`}
                  className="group flex h-full flex-col justify-between gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-4 hover:border-brand-600 hover:bg-zinc-100 transition-colors"
                >
                  <span className="text-sm font-bold text-zinc-900 group-hover:text-brand-600 leading-snug">{CATEGORY_SEO[c].h1}</span>
                  <ChevronRight className="h-4 w-4 text-brand-600" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Part-type guides (indexable landing pages) ──────────────────── */}
        <PopularPartTypes
          className=""
          heading="Frequently replaced parts"
          intro={`General guides to common replacement parts. Send your ${makeName}'s model, year and VIN and a specialist confirms the exact part for it in your quote.`}
          exclude={isEv ? ICE_ONLY_PART_TYPES : []}
        />

        {/* ── Other categories ────────────────────────────────────────────── */}
        <section aria-labelledby="make-all-categories">
          <h2 id="make-all-categories" className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4">
            More parts categories
          </h2>
          <ul className="flex flex-wrap gap-2">
            {others.map((c) => (
              <li key={c}>
                <Link
                  href={`/category/${CATEGORY_SLUGS[c]}`}
                  className="inline-block rounded-full border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:border-brand-600"
                >
                  {CATEGORY_SEO[c].h1}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <CantFindPart className="mb-8" make={makeName} />

        {/* ── Back to the catalog hub ─────────────────────────────────────── */}
        <div className="pb-4">
          <Link
            href="/parts"
            className="inline-flex items-center gap-2 text-sm text-zinc-600 hover:text-zinc-900 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Browse all parts categories
          </Link>
        </div>

      </div>
    </div>
  );
}

export function generateStaticParams() {
  return MAKE_SLUGS.map((make) => ({ make }));
}
