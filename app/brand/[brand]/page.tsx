import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FileText } from "lucide-react";
import { BRAND_DISPLAY_NAMES, BRAND_SLUGS, CATEGORIES, MANUFACTURER_NAMES, getProductsByBrand, type Brand } from "@/lib/catalog";
import { quoteHref } from "@/lib/quote";
import PageHero from "@/components/page-hero";
import ListingCard from "@/components/listing-card";

type Props = { params: Promise<{ brand: string }>; searchParams: Promise<{ category?: string }> };

export function generateStaticParams() {
  return BRAND_SLUGS.map((brand) => ({ brand }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).brand;
  const name = BRAND_DISPLAY_NAMES[slug];
  if (!name) return { title: "Brand not found", robots: { index: false } };
  return {
    title: `${name} Auto Parts`,
    description: `Source ${name} auto parts through RockAutoTec. Fitment checked for your vehicle and quoted individually — call 1-844-408-3004 or request a quote.`,
    alternates: { canonical: `/brand/${slug}` },
  };
}

export default async function BrandPage({ params, searchParams }: Props) {
  const slug = (await params).brand;
  const name = BRAND_DISPLAY_NAMES[slug] as Brand | undefined;
  if (!name) notFound();
  const { category } = await searchParams;
  const all = getProductsByBrand(slug);
  const categories = CATEGORIES.filter((c) => all.some((p) => p.category === c));
  const parts = category ? all.filter((p) => p.category === category) : all;

  return (
    <>
      <PageHero
        title={`${name} parts`}
        eyebrow="Brand"
        description={`${all.length} ${name} listings across ${categories.length} categories. ${name} is a trademark of ${MANUFACTURER_NAMES[name]}; RockAutoTec is an independent sourcing company and is not affiliated with the manufacturer.`}
        crumbs={[{ label: "Brands" }, { label: name }]}
      >
        <Link href={quoteHref({ name: `${name} part` })} className="btn-red mt-6">
          <FileText className="h-4 w-4" /> Request a {name} quote
        </Link>
      </PageHero>
      <section className="container-site py-10">
        <div className="flex flex-wrap gap-2">
          {[undefined, ...categories].map((c) => (
            <Link
              key={c ?? "all"}
              href={c ? `/brand/${slug}?category=${encodeURIComponent(c)}` : `/brand/${slug}`}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${
                category === c ? "border-ink bg-ink text-white" : "border-zinc-300 text-zinc-700 hover:border-ink"
              }`}
            >
              {c ?? "All categories"}
            </Link>
          ))}
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {parts.map((p) => <ListingCard key={p.id} part={p} />)}
        </div>
      </section>
    </>
  );
}
