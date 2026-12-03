import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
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

      <section className="container-site py-10">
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
                      <p className="mt-0.5 text-xs text-zinc-500">{types} part types</p>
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

      <PopularPartTypes
        heading="Popular part types"
        intro="Guides to the parts we're asked for most: what changes between versions, signs of wear, and what to send for an accurate quote."
        vehicle={hasVehicle ? { year: year!, make: make!, model: model! } : undefined}
      />
    </>
  );
}
