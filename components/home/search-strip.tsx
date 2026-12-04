import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { QUOTE_SECTION_ID } from "@/lib/quote";
import VehicleLookup from "@/components/vehicle-lookup";

/**
 * Reference 1 vehicle-search concept: a white panel overlapping the bottom of the hero with
 * "Find the right part for your vehicle", the Year/Make/Model · VIN · part finder and a
 * "Get My Quote" action that jumps to the request form. The sliding make strip follows it.
 */
export default function SearchStrip() {
  return (
    <section id="find-parts" aria-labelledby="find-parts-title" className="relative z-40 -mt-16 scroll-mt-32 pb-6 sm:-mt-20 sm:pb-8">
      <div className="container-site">
        <div className="panel grid gap-5 p-4 shadow-[0_20px_50px_rgba(15,23,42,0.16)] sm:p-6 lg:grid-cols-[230px_1fr_auto] lg:items-start lg:gap-6">
          <div>
            <h2 id="find-parts-title" className="font-display text-2xl font-extrabold uppercase leading-[0.95] tracking-tight text-zinc-900">
              Find the right part{" "}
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
      </div>
    </section>
  );
}
