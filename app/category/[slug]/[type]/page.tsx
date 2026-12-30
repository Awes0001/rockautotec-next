import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FileText, Phone, ShieldCheck } from "lucide-react";
import { CATEGORY_ICON_NAMES, getProductsByCategory } from "@/lib/catalog";
import { BUSINESS } from "@/lib/business";
import { quoteHref } from "@/lib/quote";
import { partTypeImage } from "@/lib/part-images";
import { PART_TYPE_PAGES, partTypeHref, partTypePageFor } from "@/lib/part-type-content";
import { partTypeFaqs } from "@/lib/part-type-faqs";
import CantFindPart from "@/components/cant-find-part";
import { breadcrumbJsonLd, jsonLdString, pageMetadata } from "@/lib/seo";
import { CATEGORY_SEO } from "@/lib/category-content";
import { GUIDES } from "@/lib/guides";
import PageHero from "@/components/page-hero";
import PartImage from "@/components/part-image";
import ListingCard from "@/components/listing-card";

/**
 * Indexable part-type landing page, e.g. /category/brakes/brake-pads. Only the 12 pages defined in
 * lib/part-type-content.ts exist; every other slug is a 404. Category ?type= views for these part
 * types 308-redirect here. Query parameters (vehicle, brand) never change the canonical URL.
 */
type Props = {
  params: Promise<{ slug: string; type: string }>;
  searchParams: Promise<{ brand?: string; year?: string; make?: string; model?: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return PART_TYPE_PAGES.map((p) => ({ slug: p.categorySlug, type: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, type } = await params;
  const page = partTypePageFor(slug, type);
  if (!page) return { title: "Page not found", robots: { index: false } };
  const url = partTypeHref(page);
  return {
    ...pageMetadata({
      title: page.title,
      description: page.description,
      path: url,
    }),
  };
}

export default async function PartTypePage({ params, searchParams }: Props) {
  const { slug, type } = await params;
  const page = partTypePageFor(slug, type);
  if (!page) notFound();
  const { brand, year = "", make = "", model = "" } = await searchParams;
  const vehicle = year && make && model ? { year, make, model } : undefined;
  const vehicleQuery = vehicle ? { year, make, model } : undefined;

  // Only owner-confirmed brands are ever listed. Until confirmed, no brand listings are shown.
  const confirmed = new Set(page.confirmedBrands);
  const listings = confirmed.size
    ? getProductsByCategory(page.category).filter(
        (p) => p.partType === page.partType && confirmed.has(p.brand) && (!brand || p.brand === brand),
      )
    : [];
  // Guides that point to this landing page link back from it (crawl paths to the guides).
  const relatedGuides = GUIDES.filter((g) => g.links.some((l) => l.href === partTypeHref(page))).slice(0, 4);
  const related = page.related
    .map((s) => PART_TYPE_PAGES.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const photo = partTypeImage(page.category, page.partType);
  const quoteLink = quoteHref({ name: page.h1, year, make, model });

  const faqs = partTypeFaqs(page.slug);
  const faqJsonLd = faqs.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }
    : null;

  const breadcrumbs = breadcrumbJsonLd([
    ["All categories", "/parts"],
    [page.category, `/category/${page.categorySlug}`],
    [page.h1, partTypeHref(page)],
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbs) }} />
      {faqJsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd) }} />}
      <PageHero
        title={page.h1}
        eyebrow={vehicle ? `For your ${year} ${make} ${model}` : CATEGORY_SEO[page.category].h1}
        description={page.lede}
        crumbs={[
          { label: "All categories", href: "/parts" },
          { label: page.category, href: `/category/${page.categorySlug}` },
          { label: page.h1 },
        ]}
      >
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link href={quoteLink} className="btn-red">
            <FileText className="h-4 w-4" /> Request a quote
          </Link>
          <a href={BUSINESS.phoneTel} className="btn-light">
            <Phone className="h-4 w-4" /> {BUSINESS.phoneDisplay}
          </a>
        </div>
      </PageHero>

      <section className="container-site grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)]">
        <div className="max-w-3xl">
          {page.sections.map((s) => (
            <div key={s.heading} className="mb-8">
              <h2 className="h-display text-2xl text-zinc-900 sm:text-3xl">{s.heading}</h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-zinc-700 sm:text-base">
                {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
                {s.bullets && (
                  <ul className="list-disc space-y-2 pl-5">
                    {s.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                )}
              </div>
            </div>
          ))}
          {faqs.length > 0 && (
            <div className="mb-8" id="faq">
              <h2 className="h-display text-2xl text-zinc-900 sm:text-3xl">Common questions</h2>
              <div className="mt-3 divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white">
                {faqs.map((f) => (
                  <details key={f.q} className="group p-4">
                    <summary className="cursor-pointer list-none font-semibold text-zinc-900 marker:hidden">
                      <span className="flex items-start justify-between gap-3">
                        {f.q}
                        <span aria-hidden className="text-brand-700 transition group-open:rotate-45">+</span>
                      </span>
                    </summary>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-700 sm:text-base">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          )}
          <p className="text-sm text-zinc-600">
            Not sure where to find your VIN or which version your vehicle has? See our{" "}
            <Link href="/fitment" className="font-semibold text-brand-700 underline">fitment help</Link>, or browse all{" "}
            <Link href={`/category/${page.categorySlug}`} className="font-semibold text-brand-700 underline">{page.category.toLowerCase()} parts</Link>.
          </p>
        </div>

        <aside className="space-y-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-zinc-200">
            <PartImage
              src={photo ?? undefined}
              alt={`${page.partType} — representative photo`}
              category={page.category}
              partType={page.partType}
              iconName={CATEGORY_ICON_NAMES[page.category]}
              sizes="(min-width: 1024px) 360px, 100vw"
              large
            />
          </div>
          <p className="-mt-3 text-xs text-zinc-500">Representative photo. The exact brand, part number and fitment are confirmed in your quote.</p>

          <div className="panel p-5">
            <h2 className="font-display text-xl font-bold uppercase text-zinc-900">What to send for an accurate quote</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-zinc-700">
              {page.quoteDetails.map((d) => <li key={d}>{d}</li>)}
            </ul>
            <Link href={quoteLink} className="btn-red mt-4 w-full !py-3">
              <FileText className="h-4 w-4" /> Request a quote
            </Link>
          </div>
        </aside>
      </section>

      <section className="border-t border-zinc-200 bg-surface py-10" aria-labelledby="brand-options">
        <div className="container-site">
          <h2 id="brand-options" className="h-display text-2xl text-zinc-900 sm:text-3xl">Brand options</h2>
          {listings.length > 0 ? (
            <div className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
              {listings.map((p) => <ListingCard key={p.id} part={p} vehicle={vehicle} />)}
            </div>
          ) : (
            <div className="panel mt-5 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-start gap-3 text-sm text-zinc-700">
                <ShieldCheck className="h-5 w-5 shrink-0 text-brand-600" />
                <span>
                  <strong className="text-zinc-900">Brand options are confirmed in your quote.</strong> Tell us your vehicle and any
                  brand preference, and a specialist confirms which options our suppliers can provide.
                </span>
              </p>
              <Link href={quoteLink} className="btn-red shrink-0">Request a quote</Link>
            </div>
          )}

          {related.length > 0 && (
            <>
              <h2 className="mt-10 text-xs font-bold uppercase tracking-wider text-zinc-600">Related parts</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={partTypeHref(r, vehicleQuery)} className="rounded-full border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:border-navy-900">
                      {r.h1}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}

          <CantFindPart className="mt-10" partName={page.h1} />

          {relatedGuides.length > 0 && (
            <>
              <h2 className="mt-10 text-xs font-bold uppercase tracking-wider text-zinc-600">Related guides</h2>
              <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                {relatedGuides.map((g) => (
                  <li key={g.slug}>
                    <Link href={`/guides/${g.slug}`} className="block h-full rounded-lg border border-zinc-200 bg-white p-4 hover:border-navy-900">
                      <span className="block text-sm font-bold text-zinc-900">{g.h1}</span>
                      <span className="mt-1 block text-xs text-zinc-600">{g.lede}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>
    </>
  );
}
