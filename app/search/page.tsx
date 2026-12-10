import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText, Phone, Search } from "lucide-react";
import { CATEGORIES, CATEGORY_ICON_NAMES, CATEGORY_SLUGS } from "@/lib/catalog";
import { searchPartTypes, searchProducts } from "@/lib/search";
import { landingForPartType, partTypeHref } from "@/lib/part-type-content";
import { BUSINESS } from "@/lib/business";
import { quoteHref } from "@/lib/quote";
import PageHero from "@/components/page-hero";
import PartIcon from "@/components/part-icon";
import ListingCard from "@/components/listing-card";
import { uniqueImages } from "@/lib/part-images";

type Props = {
  searchParams: Promise<{ q?: string; year?: string; make?: string; model?: string; engine?: string; vin?: string }>;
};

export const metadata: Metadata = {
  title: "Search Parts",
  description: "Search Elite Enterprizes' parts catalog by part, brand or category, or find parts for your vehicle.",
  robots: { index: false, follow: true },
};

const MAX_RESULTS = 48;

export default async function SearchPage({ searchParams }: Props) {
  const { q = "", year = "", make = "", model = "", engine = "", vin = "" } = await searchParams;
  const query = q.trim().slice(0, 100);
  const vehicle = year && make && model ? { year, make, model } : undefined;
  const vehicleLabel = vehicle ? `${year} ${make} ${model}${engine ? ` ${engine}` : ""}` : "";
  const results = query ? searchProducts(query) : [];
  const typeResults = query ? searchPartTypes(query) : [];
  const vehicleQs = vehicle ? `?${new URLSearchParams(vehicle).toString()}` : "";

  /** Quote link carrying the selected vehicle (and decoded VIN, when present). */
  function quoteLink(name: string) {
    const href = quoteHref({ name, year, make, model });
    if (!vin) return href;
    const [path, hash] = href.split("#");
    return `${path}${path.includes("?") ? "&" : "?"}vin=${encodeURIComponent(vin)}#${hash}`;
  }

  return (
    <>
      <PageHero
        title={vehicle ? `Parts for your ${vehicleLabel}` : query ? `Results for “${query}”` : "Search parts"}
        eyebrow={vehicle ? "Vehicle selected" : "Parts search"}
        description={
          vehicle
            ? "Choose a category, or send us a quote request — a specialist confirms the exact part for this vehicle before you pay."
            : undefined
        }
        crumbs={[{ label: "Search" }]}
      >
        <form action="/search" method="get" role="search" className="mt-6 flex max-w-xl">
          <label htmlFor="search-page-q" className="sr-only">Search parts</label>
          <input id="search-page-q" name="q" defaultValue={query} placeholder="Part, brand or category…" className="field rounded-r-none" />
          <button type="submit" className="btn-red rounded-l-none" aria-label="Search">
            <Search className="h-4 w-4" />
          </button>
        </form>
      </PageHero>

      <section className="container-site py-10">
        {vehicle && !query && (
          <>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {CATEGORIES.map((c) => (
                <Link key={c} href={`/category/${CATEGORY_SLUGS[c]}${vehicleQs}`} className="card flex items-center gap-3 p-3 hover:border-brand-600">
                  <PartIcon category={c} iconName={CATEGORY_ICON_NAMES[c]} className="h-10 w-10 shrink-0 rounded" iconClassName="h-5 w-5" />
                  <span className="text-sm font-bold text-zinc-900">{c}</span>
                </Link>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-4 rounded-lg bg-ink p-6 text-white sm:flex-row sm:items-center sm:justify-between">
              <p>Know what you need? Get a quote for your {vehicleLabel} directly.</p>
              <Link href={quoteLink("")} className="btn-red shrink-0">Request a quote <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </>
        )}

        {query && (
          <>
            <p className="text-sm text-zinc-600" aria-live="polite">
              {results.length === 0 && typeResults.length === 0
                ? "No catalog part types matched."
                : `${typeResults.length} part type${typeResults.length === 1 ? "" : "s"}${results.length ? ` · ${results.length} listing${results.length === 1 ? "" : "s"}` : ""}`}
            </p>
            {typeResults.length > 0 && (
              <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {typeResults.slice(0, MAX_RESULTS).map(({ category, partType }) => {
                  const landing = landingForPartType(category, partType);
                  const href = landing
                    ? partTypeHref(landing, vehicle)
                    : `/category/${CATEGORY_SLUGS[category]}?${new URLSearchParams({ type: partType, ...(vehicle ?? {}) })}`;
                  return (
                    <li key={`${category}-${partType}`}>
                      <Link href={href} className="card flex items-center gap-3 p-3 hover:border-brand-600">
                        <PartIcon category={category} iconName={CATEGORY_ICON_NAMES[category]} className="h-10 w-10 shrink-0 rounded" iconClassName="h-5 w-5" />
                        <span className="min-w-0">
                          <span className="block text-sm font-bold text-zinc-900">{partType}</span>
                          <span className="block text-xs text-zinc-500">{category} · brand options confirmed in your quote</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
            {results.length > 0 && (
              <div className="mt-4 grid gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
                {uniqueImages(results.slice(0, MAX_RESULTS).map(({ product }) => product)).map((product) => (
                  <ListingCard key={product.id} part={product} vehicle={vehicle} />
                ))}
              </div>
            )}
            <div className="card mt-8 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-bold text-zinc-900">{results.length === 0 && typeResults.length === 0 ? "We can still source it." : "Not seeing the exact part?"}</p>
                <p className="mt-1 text-sm text-zinc-600">
                  Our catalog lists common part types. Send the part name or OEM number and a specialist will find it for you.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
                <Link href={quoteLink(query)} className="btn-red"><FileText className="h-4 w-4" /> Request a quote</Link>
                <a href={BUSINESS.phoneTel} className="btn-outline"><Phone className="h-4 w-4" /> Call</a>
              </div>
            </div>
          </>
        )}

        {!query && !vehicle && (
          <p className="text-zinc-600">
            Enter a part, brand or category above, or <Link href="/parts" className="font-semibold text-brand-700 underline">browse all categories</Link>.
          </p>
        )}
      </section>
    </>
  );
}
