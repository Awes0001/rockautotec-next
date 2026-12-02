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
    description: `Request ${name} auto parts through RockAutoTec, an independent parts sourcing company. Fitment, price and availability are confirmed for your vehicle in an individual quote.`,
    // ?category= and ?page= views canonicalize to the main brand page.
    alternates: { canonical: `/brand/${slug}` },
    // Brand × part-type combinations are not supplier-confirmed yet (no listings are shown until
    // they are, see lib/verified-listings.ts). Until the owner confirms which brands are
    // sourced for which parts, keep these pages out of Google's index (still crawlable and usable)
    // and out of the sitemap. See docs/seo/indexing-strategy.md.
    robots: { index: false, follow: true },
  };
}

export default async function BrandPage({ params, searchParams }: Props) {
  const slug = (await params).brand;
  const name = BRAND_DISPLAY_NAMES[slug] as Brand | undefined;
  if (!name) notFound();
  const { category, page: pageParam } = await searchParams;
  const all = getProductsByBrand(slug);
  const categories = CATEGORIES.filter((c) => all.some((p) => p.category === c));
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

  const breadcrumbs = breadcrumbJsonLd([[`${name} parts`, `/brand/${slug}`]]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbs) }} />
      <PageHero
        title={`${name} parts`}
        eyebrow="Brand"
        description={`${all.length > 0 ? `${all.length} supplier-confirmed ${name} listings across ${categories.length} categories. ` : `Which ${name} parts we can source is confirmed in your quote. `}${name} is a trademark of ${MANUFACTURER_NAMES[name]}; RockAutoTec is an independent sourcing company and is not affiliated with the manufacturer.`}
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
        </>
        )}
      </section>
    </>
  );
}
