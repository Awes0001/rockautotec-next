import Link from "next/link";
import { ArrowRight, ChevronDown, FileText } from "lucide-react";
import { MAKES } from "@/lib/makes";
import { QUOTE_SECTION_ID } from "@/lib/quote";
import VehicleLookup from "@/components/vehicle-lookup";

const FEATURED_MAKES = 13;

/**
 * Reference 1 vehicle-search concept: a white panel overlapping the bottom of the hero with
 * "Find the right part for your vehicle", the Year/Make/Model · VIN · part finder and a
 * "Get My Quote" action that jumps to the request form. Text-only make tiles below
 * (no manufacturer logos). Extra makes expand without JavaScript; on mobile they scroll.
 */
export default function SearchStrip() {
  const featured = MAKES.slice(0, FEATURED_MAKES);
  const more = MAKES.slice(FEATURED_MAKES);
  return (
    <section id="find-parts" aria-labelledby="find-parts-title" className="relative z-10 -mt-16 scroll-mt-32 pb-8 sm:-mt-20">
      <div className="container-site">
        <div className="panel grid gap-5 p-4 sm:p-6 lg:grid-cols-[230px_1fr_auto] lg:items-start lg:gap-6">
          <div>
            <h2 id="find-parts-title" className="font-display text-2xl font-extrabold uppercase leading-[0.95] tracking-tight text-zinc-900">
              Find the right part
              <span className="block text-brand-600">for your vehicle</span>
            </h2>
            <p className="mt-2 text-xs text-zinc-500">Choose your vehicle to browse parts, or send us the details for a checked quote.</p>
          </div>
          <VehicleLookup variant="strip" />
          <div className="flex flex-col gap-2 lg:w-44">
            <Link href={`/#${QUOTE_SECTION_ID}`} className="btn-red !py-3.5">
              <FileText className="h-4 w-4" /> Get My Quote
            </Link>
            <Link href="/parts" className="text-center text-xs font-bold uppercase tracking-wide text-brand-700 hover:text-brand-600">
              Browse all categories <ArrowRight className="inline h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-5">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">Shop by popular make</p>
          <ul className="-mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-5 sm:overflow-visible sm:px-0 lg:grid-cols-7">
            {featured.map((m) => (
              <li key={m.slug} className="shrink-0 snap-start">
                <MakeTile name={m.name} slug={m.slug} />
              </li>
            ))}
            {/* On mobile, the remaining makes continue in the same scrolling row. */}
            {more.map((m) => (
              <li key={m.slug} className="shrink-0 snap-start sm:hidden">
                <MakeTile name={m.name} slug={m.slug} />
              </li>
            ))}
          </ul>
          {more.length > 0 && (
            <details className="group mt-2 hidden sm:block">
              <summary className="flex cursor-pointer list-none items-center gap-1 text-xs font-bold uppercase tracking-wide text-zinc-600 hover:text-zinc-900">
                All vehicle makes <ChevronDown className="h-3.5 w-3.5 transition-transform group-open:rotate-180" />
              </summary>
              <ul className="mt-2 grid grid-cols-5 gap-2 lg:grid-cols-7">
                {more.map((m) => (
                  <li key={m.slug}>
                    <MakeTile name={m.name} slug={m.slug} />
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>
      </div>
    </section>
  );
}

function MakeTile({ name, slug }: { name: string; slug: string }) {
  return (
    <Link
      href={`/make/${slug}`}
      className="flex min-h-11 items-center justify-center rounded-md border border-zinc-200 bg-white px-4 text-center text-[13px] font-bold uppercase tracking-wide text-zinc-800 shadow-sm transition-colors hover:border-brand-600 hover:text-brand-700"
    >
      {name}
    </Link>
  );
}
