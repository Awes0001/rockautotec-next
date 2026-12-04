import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PART_TYPE_PAGES, partTypeHref } from "@/lib/part-type-content";

/**
 * Links to every part-type landing page (lib/part-type-content.ts), so each one is reachable from
 * the catalog hub and the vehicle-make pages, not only from its own category.
 */
export default function PopularPartTypes({
  heading,
  intro,
  vehicle,
  exclude = [],
  className = "container-site pb-12",
}: {
  heading: string;
  intro: string;
  /** Carried into the link only when the visitor has already chosen a vehicle. */
  vehicle?: { year: string; make: string; model: string };
  /** Landing-page slugs to leave out (e.g. engine-only parts on an all-electric make page). */
  exclude?: string[];
  className?: string;
}) {
  return (
    <section className={className} aria-labelledby="popular-part-types">
      <h2 id="popular-part-types" className="h-display text-2xl text-zinc-900 sm:text-3xl">{heading}</h2>
      <p className="mt-2 max-w-2xl text-sm text-zinc-600">{intro}</p>
      <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {PART_TYPE_PAGES.filter((page) => !exclude.includes(page.slug)).map((page) => (
          <li key={`${page.categorySlug}/${page.slug}`}>
            <Link
              href={partTypeHref(page, vehicle)}
              className="group flex items-center justify-between gap-3 rounded-lg border border-zinc-200 bg-white px-4 py-3 hover:border-navy-900"
            >
              <span>
                <span className="block text-sm font-bold text-zinc-900 group-hover:text-brand-700">{page.h1}</span>
                <span className="block text-xs text-zinc-500">{page.category}</span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-brand-600 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
