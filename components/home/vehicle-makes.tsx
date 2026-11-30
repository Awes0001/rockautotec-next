import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SnapCarousel from "@/components/home/snap-carousel";
import { MAKE_SLUGS } from "@/lib/makes";
import { quoteHref } from "@/lib/quote";
import { VEHICLE_MAKES } from "@/lib/home-content";

const MAKE_PAGE = new Set(MAKE_SLUGS);

/**
 * "Shop by vehicle make" — one real photo per make (public/images/vehicles, credited on /credits).
 * Covers every make in the catalog's make list plus luxury, exotic, muscle and classic makes.
 */
export default function VehicleMakes() {
  return (
    <SnapCarousel
      id="vehicles"
      eyebrow="American · Japanese · European · luxury · muscle · classic"
      title={<>Shop by <span className="text-brand-600">vehicle make</span></>}
      ariaLabel={`${VEHICLE_MAKES.length} vehicle makes`}
      itemClassName="w-[72%] sm:w-[44%] md:w-[31%] lg:w-[23%] xl:w-[19%]"
      className="bg-surface py-10 sm:py-12"
    >
      {VEHICLE_MAKES.map((m, i) => (
        <Link
          key={m.slug}
          href={MAKE_PAGE.has(m.slug) ? `/make/${m.slug}` : quoteHref({ name: `${m.name} part`, make: m.name })}
          className="group block overflow-hidden rounded-xl bg-navy-900 shadow-[0_10px_28px_rgba(15,23,42,0.16)] ring-1 ring-black/5"
        >
          <div className="relative aspect-[4/3]">
            <Image
              src={`/images/vehicles/${m.slug}.webp`}
              alt={`${m.name} vehicle`}
              fill
              loading={i < 10 ? "eager" : "lazy"}
              sizes="(min-width: 1280px) 19vw, (min-width: 1024px) 23vw, (min-width: 768px) 31vw, (min-width: 640px) 44vw, 72vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
            <span className="absolute left-3 top-3 rounded bg-white/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-zinc-800">{m.segment}</span>
            <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
              <span className="font-display text-2xl font-extrabold uppercase leading-none text-white">{m.name}</span>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white transition group-hover:bg-brand-500">
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </div>
        </Link>
      ))}
    </SnapCarousel>
  );
}
