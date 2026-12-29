import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SnapCarousel from "@/components/home/snap-carousel";
import { CATEGORY_SLUGS, type Category } from "@/lib/catalog";
import { PART_TYPE_PHOTOS } from "@/lib/part-images";
import { interleaveBy } from "@/lib/interleave";
import { landingForPartType, partTypeHref } from "@/lib/part-type-content";

/**
 * Parts showcase — every part type that has an accurate, licensed photo (one photo per part type,
 * never reused). Part types without one are not shown here; they keep the branded placeholder in the
 * catalog until supplier images arrive. Categories are interleaved so the slider shows variety.
 */
const PARTS = interleaveBy(
  Object.entries(PART_TYPE_PHOTOS)
    .filter((e): e is [string, string] => e[1] !== null)
    .map(([key, src]) => {
      const [category, partType] = key.split(" > ") as [Category, string];
      // Part types with an indexable landing page link straight to it; others use the category filter.
      const landing = landingForPartType(category, partType);
      const href = landing
        ? partTypeHref(landing)
        : `/category/${CATEGORY_SLUGS[category]}?type=${encodeURIComponent(partType)}`;
      return { category, partType, src, href };
    }),
  (p) => p.category,
);

/** A varied sample on /parts; every part type is one click away in its category. */
export const SLIDER_PARTS_COUNT = 24;
const SHOWN = PARTS.slice(0, SLIDER_PARTS_COUNT);

export default function PartsCarousel() {
  return (
    <SnapCarousel
      id="parts-showcase"
      eyebrow={`${PARTS.length} part types · representative photos`}
      title="Parts we source"
      ariaLabel={`${PARTS.length} part types`}
      itemClassName="w-[46%] sm:w-[31%] md:w-[24%] lg:w-[19%] xl:w-[16%]"
      className="bg-white pb-10 pt-2 sm:pb-12"
    >
      {SHOWN.map((p) => (
        <Link
          key={`${p.category}-${p.partType}`}
          href={p.href}
          className="group block h-full overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(15,23,42,0.14)]"
        >
          <div className="relative aspect-square overflow-hidden bg-zinc-100">
            <Image
              src={p.src}
              alt={`${p.partType} — representative photo`}
              fill
              loading="lazy"
              sizes="(min-width: 1280px) 16vw, (min-width: 1024px) 19vw, (min-width: 768px) 24vw, (min-width: 640px) 31vw, 46vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="flex h-[58px] items-center justify-between gap-2 px-3">
            <span className="min-w-0">
              <span className="block truncate font-display text-[15px] font-bold uppercase leading-tight text-zinc-900">{p.partType}</span>
              <span className="block truncate text-[11px] text-zinc-500">{p.category}</span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-brand-600 transition-transform group-hover:translate-x-0.5" />
          </div>
        </Link>
      ))}
      <Link
        key="all-parts"
        href="/parts#categories"
        className="group flex h-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-zinc-300 bg-surface p-4 text-center transition hover:border-navy-900"
      >
        <span className="font-display text-2xl font-bold uppercase text-zinc-900">{PARTS.length}</span>
        <span className="text-sm font-semibold text-zinc-700">part types in our catalog</span>
        <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
          Choose a category <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </Link>
    </SnapCarousel>
  );
}
