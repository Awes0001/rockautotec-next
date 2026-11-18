import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FileText, Phone } from "lucide-react";
import { BRANDS, SLUG_TO_CATEGORY, CATEGORY_SLUGS, getProductsByCategory } from "@/lib/catalog";
import { CATEGORY_IMAGES } from "@/lib/category-images";
import { BUSINESS } from "@/lib/business";
import { quoteHref } from "@/lib/quote";
import PageHero from "@/components/page-hero";
import ListingCard from "@/components/listing-card";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ type?: string; brand?: string; year?: string; make?: string; model?: string }>;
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
  const { type, brand, year = "", make = "", model = "" } = await searchParams;
  const vehicle = year && make && model ? { year, make, model } : undefined;

  const all = getProductsByCategory(category);
  const types = Array.from(new Set(all.map((p) => p.partType)));
  const parts = all.filter((p) => (!type || p.partType === type) && (!brand || p.brand === brand));

  const filterHref = (next: { type?: string; brand?: string }) => {
    const qs = new URLSearchParams();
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
      active ? "border-ink bg-ink text-white" : "border-zinc-300 bg-white text-zinc-700 hover:border-ink"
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
          <a href={BUSINESS.phoneTel} className="btn-ghost-light">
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

        <p className="mt-6 text-sm text-zinc-600" aria-live="polite">{parts.length} listings</p>
        {parts.length > 0 ? (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {parts.map((p) => <ListingCard key={p.id} part={p} vehicle={vehicle} />)}
          </div>
        ) : (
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
