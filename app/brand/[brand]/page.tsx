import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FileText } from "lucide-react";
import { BRAND_DISPLAY_NAMES, BRAND_SLUGS, CATEGORIES, MANUFACTURER_NAMES, getProductsByBrand, type Brand } from "@/lib/catalog";
import { quoteHref } from "@/lib/quote";
import PageHero from "@/components/page-hero";
import ListingCard from "@/components/listing-card";
import BrandMark from "@/components/brand-mark";
import Pagination, { PAGE_SIZE, pageFrom } from "@/components/pagination";
import { interleaveBy } from "@/lib/interleave";
import { photosFirst, uniqueImages } from "@/lib/part-images";
import { breadcrumbJsonLd, jsonLdString } from "@/lib/seo";
import { BRAND_NOTES } from "@/lib/brand-content";

type Props = { params: Promise<{ brand: string }>; searchParams: Promise<{ category?: string; page?: string }> };

export function generateStaticParams() {
  return BRAND_SLUGS.map((brand) => ({ brand }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).brand;
  const name = BRAND_DISPLAY_NAMES[slug];
  if (!name) return { title: "Brand not found", robots: { index: false } };
  return {
    title: `${name} Auto Parts`,
    description: `Request ${name} auto parts through Elite Enterprizes, an independent sourcing company. Fitment, price and availability are confirmed for your vehicle in a quote.`,
    // ?category= and ?page= views canonicalize to the main brand page.
    alternates: { canonical: `/brand/${slug}` },
    // Indexable only for brands with owner-confirmed part types (lib/verified-listings.ts); other
    // brand pages stay noindex and out of the sitemap. See docs/seo/indexing-strategy.md.
    robots: { index: getProductsByBrand(slug).length > 0, follow: true },
  };
}

export default async function BrandPage({ params, searchParams }: Props) {
  const slug = (await params).brand;
  const name = BRAND_DISPLAY_NAMES[slug] as Brand | undefined;
  if (!name) notFound();
  const { category, page: pageParam } = await searchParams;
  const all = getProductsByBrand(slug);
  const categories = CATEGORIES.filter((c) => all.some((p) => p.category === c));
  const partTypes = [...new Set(all.map((p) => p.partType.toLowerCase()))];
  // Mix part types so each page shows a variety of parts.
  const parts = interleaveBy(photosFirst(category ? all.filter((p) => p.category === category) : all), (p) => p.partType);
  const page = pageFrom(pageParam, parts.length);
  const pageParts = uniqueImages(parts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE));
  const hrefFor = (n: number) => {
    const qs = new URLSearchParams();
    if (category) qs.set("category", category);
    if (n > 1) qs.set("page", String(n));
    const q = qs.toString();
    return `/brand/${slug}${q ? `?${q}` : ""}`;
  };

  // Buying notes only on indexable brand pages (those with owner-confirmed part lines).
  const note = all.length > 0 ? BRAND_NOTES[slug] : undefined;
  const breadcrumbs = breadcrumbJsonLd([[`${name} parts`, `/brand/${slug}`]]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbs) }} />
      <PageHero
        title={`${name} parts`}
        eyebrow="Brand"
        description={`${all.length > 0 ? `${all.length} supplier-confirmed ${name} listings across ${categories.length} categories. ` : `Which ${name} parts we can source is confirmed in your quote. `}${name} is a trademark of ${MANUFACTURER_NAMES[name]}; Elite Enterprizes is an independent sourcing company and is not affiliated with the manufacturer.`}
        crumbs={[{ label: "Brands" }, { label: name }]}
      >
        <div className="mt-5"><BrandMark name={name} size="lg" /></div>
        <Link href={quoteHref({ name: `${name} part` })} className="btn-red mt-6">
          <FileText className="h-4 w-4" /> Request a {name} quote
        </Link>
      </PageHero>
      <section className="container-site py-10">
        {/* Only supplier-confirmed listings are shown (lib/verified-listings.ts). */}
        {all.length === 0 ? (
          <div className="panel p-6">
            <p className="font-semibold text-zinc-900">Brand options are confirmed in your quote.</p>
            <p className="mt-1 text-sm text-zinc-600">
              Tell us your vehicle and the part you need, and a specialist confirms whether a {name} option is available from our suppliers.
            </p>
            <Link href={quoteHref({ name: `${name} part` })} className="btn-red mt-4">Request a quote</Link>
          </div>
        ) : (
        <>
        <h2 className="text-xl font-bold text-zinc-900 sm:text-2xl">{name} parts we source</h2>
        <p className="mt-2 mb-5 max-w-3xl text-sm leading-relaxed text-zinc-600">
          {name} {partTypes.length > 1 ? "part lines" : "part line"} available through Elite Enterprizes:{" "}
          {partTypes.join(", ")}. {name} often makes several versions of a part for one vehicle, so send your VIN
          and a specialist confirms the exact {name} part number, price and availability in your quote.
        </p>
        <div className="flex flex-wrap gap-2">
          {[undefined, ...categories].map((c) => (
            <Link
              key={c ?? "all"}
              href={c ? `/brand/${slug}?category=${encodeURIComponent(c)}` : `/brand/${slug}`}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${
                category === c ? "border-navy-900 bg-navy-900 text-white" : "border-zinc-300 bg-white text-zinc-700 hover:border-navy-900"
              }`}
            >
              {c ?? "All categories"} <span className="opacity-60">({c ? all.filter((p) => p.category === c).length : all.length})</span>
            </Link>
          ))}
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {pageParts.map((p) => <ListingCard key={p.id} part={p} />)}
        </div>
        <Pagination page={page} total={parts.length} hrefFor={hrefFor} />
        {note && (
          <div className="mt-12 max-w-3xl">
            <h2 className="text-xl font-bold text-zinc-900 sm:text-2xl">{note.heading}</h2>
            {note.paragraphs.map((text) => (
              <p key={text} className="mt-3 text-sm leading-relaxed text-zinc-700 sm:text-base">{text}</p>
            ))}
          </div>
        )}
        </>
        )}
      </section>
    </>
  );
}
