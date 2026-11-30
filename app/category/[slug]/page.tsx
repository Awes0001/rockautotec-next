import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, FileText, Phone } from "lucide-react";
import { BRANDS, CATEGORY_ICON_NAMES, SLUG_TO_CATEGORY, CATEGORY_SLUGS, getProductsByCategory } from "@/lib/catalog";
import { CATEGORY_IMAGES } from "@/lib/category-images";
import { BUSINESS } from "@/lib/business";
import { quoteHref } from "@/lib/quote";
import PageHero from "@/components/page-hero";
import ListingCard from "@/components/listing-card";
import Pagination, { PAGE_SIZE, pageFrom } from "@/components/pagination";
import { interleaveBy } from "@/lib/interleave";
import { partTypeImage, photosFirst, uniqueImages } from "@/lib/part-images";
import PartImage from "@/components/part-image";
import BrandMark from "@/components/brand-mark";
import ProductQuoteCta from "@/components/product-quote-cta";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ type?: string; brand?: string; year?: string; make?: string; model?: string; page?: string }>;
};

export function generateStaticParams() {
  return Object.values(CATEGORY_SLUGS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = SLUG_TO_CATEGORY[(await params).slug];
  if (!category) return { title: "Category not found", robots: { index: false } };
  const types = Array.from(new Set(getProductsByCategory(category).map((p) => p.partType)));
  return {
    title: `${category} Parts — OEM & Aftermarket`,
    description: `Source ${category.toLowerCase()} parts including ${types.slice(0, 4).join(", ").toLowerCase()} and more. Fitment checked for your vehicle and quoted individually by RockAutoTec.`,
    alternates: { canonical: `/category/${CATEGORY_SLUGS[category]}` },
  };
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const category = SLUG_TO_CATEGORY[slug];
  if (!category) notFound();
  const { type, brand, year = "", make = "", model = "", page: pageParam } = await searchParams;
  const vehicle = year && make && model ? { year, make, model } : undefined;

  const all = getProductsByCategory(category);
  const types = Array.from(new Set(all.map((p) => p.partType)));
  const filtered = all.filter((p) => (!type || p.partType === type) && (!brand || p.brand === brand));
  // Without a part-type filter, mix part types (those with a genuine photo first) so each page
  // shows a variety of parts. Each photo appears at most once per page.
  const parts = type ? filtered : interleaveBy(photosFirst(filtered), (p) => p.partType);
  const page = pageFrom(pageParam, parts.length);
  const pageParts = uniqueImages(parts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE));

  const filterHref = (next: { type?: string; brand?: string; page?: number }) => {
    const qs = new URLSearchParams();
    if (next.page && next.page > 1) qs.set("page", String(next.page));
    const t = "type" in next ? next.type : type;
    const b = "brand" in next ? next.brand : brand;
    if (t) qs.set("type", t);
    if (b) qs.set("brand", b);
    if (vehicle) Object.entries(vehicle).forEach(([k, v]) => qs.set(k, v));
    const s = qs.toString();
    return `/category/${slug}${s ? `?${s}` : ""}`;
  };
  const chip = (active: boolean) =>
    `rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
      active ? "border-navy-900 bg-navy-900 text-white" : "border-zinc-300 bg-white text-zinc-700 hover:border-navy-900"
    }`;

  return (
    <>
      <PageHero
        title={`${category} parts`}
        eyebrow={vehicle ? `For your ${year} ${make} ${model}` : "Parts category"}
        description={`${types.length} part types from ${new Set(all.map((p) => p.brand)).size} brands. Tell us your vehicle and we confirm the correct part, availability and price in a personal quote.`}
        image={CATEGORY_IMAGES[category]}
        crumbs={[{ label: "All categories", href: "/parts" }, { label: category }]}
      >
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link href={quoteHref({ name: `${category} part`, year, make, model })} className="btn-red">
            <FileText className="h-4 w-4" /> Request a {category.toLowerCase()} quote
          </Link>
          <a href={BUSINESS.phoneTel} className="btn-light">
            <Phone className="h-4 w-4" /> {BUSINESS.phoneDisplay}
          </a>
        </div>
      </PageHero>

      <section className="container-site py-10">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-bold uppercase tracking-wider text-zinc-500">Part type</span>
            <Link href={filterHref({ type: undefined })} className={chip(!type)}>All</Link>
            {types.map((t) => (
              <Link key={t} href={filterHref({ type: t })} className={chip(type === t)}>{t}</Link>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-bold uppercase tracking-wider text-zinc-500">Brand</span>
            <Link href={filterHref({ brand: undefined })} className={chip(!brand)}>All</Link>
            {BRANDS.map((b) => (
              <Link key={b} href={filterHref({ brand: b })} className={chip(brand === b)}>{b}</Link>
            ))}
          </div>
        </div>

        {!type && !brand ? (
          /* Default view: one photo card per part type — every photo appears once, no blank repeats. */
          <>
            <p className="mt-6 text-sm text-zinc-600">{types.length} part types · {all.length} listings — choose a part type to see the brands we can source.</p>
            <ul className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
              {types.map((t) => {
                const listings = all.filter((p) => p.partType === t);
                return (
                  <li key={t}>
                    <Link href={filterHref({ type: t })} className="panel group flex h-full flex-col overflow-hidden transition-shadow hover:shadow-[0_12px_34px_rgba(15,23,42,0.12)]">
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <PartImage
                          src={partTypeImage(category, t) ?? undefined}
                          alt={`${t} — representative photo`}
                          category={category}
                          partType={t}
                          iconName={CATEGORY_ICON_NAMES[category]}
                          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                        />
                      </div>
                      <div className="flex flex-1 items-center justify-between gap-2 p-3 sm:p-4">
                        <div>
                          <p className="font-display text-base font-bold uppercase leading-tight text-zinc-900 group-hover:text-brand-700 sm:text-lg">{t}</p>
                          <p className="mt-0.5 text-xs text-zinc-500">{listings.length} brand listings</p>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-brand-600 transition-transform group-hover:translate-x-0.5" />
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </>
        ) : type ? (
          /* One part type: its photo once, then a compact list of the brand listings (no repeated images). */
          <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,380px)_1fr] lg:items-start">
            <div className="lg:sticky lg:top-36">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-zinc-200 shadow-[0_12px_34px_rgba(15,23,42,0.10)]">
                <PartImage
                  src={partTypeImage(category, type) ?? undefined}
                  alt={`${type} — representative photo`}
                  category={category}
                  partType={type}
                  iconName={CATEGORY_ICON_NAMES[category]}
                  sizes="(min-width: 1024px) 380px, 100vw"
                  large
                />
              </div>
              <p className="mt-2 text-xs text-zinc-500">Photo shows the type of part. The exact brand, part number and fitment are confirmed in your quotation.</p>
            </div>
            <div>
              <p className="text-sm text-zinc-600" aria-live="polite">{filtered.length} {type.toLowerCase()} listings</p>
              <ul className="mt-3 divide-y divide-zinc-200 overflow-hidden rounded-xl border border-zinc-200 bg-white">
                {filtered.map((p) => (
                  <li key={p.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <BrandMark name={p.brand} />
                        {p.condition === "Remanufactured" && <span className="chip">Remanufactured</span>}
                      </div>
                      <Link href={`/part/${p.id}`} className="mt-1.5 block font-bold text-zinc-900 hover:text-brand-700">{p.name}</Link>
                      <p className="text-[11px] text-zinc-500">Listing ref. {p.sku} · price, availability &amp; fitment confirmed in your quote</p>
                    </div>
                    <ProductQuoteCta name={p.name} sku={p.sku} year={year} make={make} model={model} className="shrink-0 sm:w-48" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : null}

        {brand && !type && (
        <p className="mt-6 text-sm text-zinc-600" aria-live="polite">
          {parts.length} listings{parts.length > PAGE_SIZE ? ` · showing ${(page - 1) * PAGE_SIZE + 1}–${Math.min(page * PAGE_SIZE, parts.length)}` : ""}
        </p>
        )}
        {brand && !type && parts.length > 0 ? (
          <div className="mt-4 grid gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            {pageParts.map((p) => <ListingCard key={p.id} part={p} vehicle={vehicle} />)}
          </div>
        ) : null}
        {brand && !type && parts.length > 0 && <Pagination page={page} total={parts.length} hrefFor={(n) => filterHref({ page: n })} />}
        {parts.length === 0 && (
          <div className="card mt-4 p-8 text-center">
            <p className="font-semibold text-zinc-900">No listings match those filters.</p>
            <p className="mt-1 text-sm text-zinc-600">We can still source it — send us a quote request.</p>
            <Link href={quoteHref({ name: [brand, type].filter(Boolean).join(" ") || category, year, make, model })} className="btn-red mt-4">
              Request a quote
            </Link>
          </div>
        )}
      </section>
    </>
  );
}
