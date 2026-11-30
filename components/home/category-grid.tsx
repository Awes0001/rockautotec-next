import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORIES, CATEGORY_SLUGS } from "@/lib/catalog";
import { CATEGORY_IMAGES, FEATURED_CATEGORIES } from "@/lib/category-images";

/** "Shop by Parts Category" — all 16 categories as photographic cards: 8 across on desktop (2 rows), 4 on tablets and phones (4 rows). */
export default function CategoryGrid() {
  return (
    <section aria-labelledby="categories-title" className="bg-white pb-6 pt-6 sm:pb-8 sm:pt-8">
      <div className="container-site">
        <div className="flex items-end justify-between gap-4">
          <h2 id="categories-title" className="section-title">
            Shop by <span className="text-brand-600">parts category</span>
          </h2>
          <Link href="/parts" className="shrink-0 text-xs font-bold uppercase tracking-wide text-brand-700 hover:text-brand-600">
            View all {CATEGORIES.length} <ArrowRight className="inline h-3.5 w-3.5" />
          </Link>
        </div>
        <ul className="mt-6 grid grid-cols-4 gap-2 sm:gap-4 lg:grid-cols-8 lg:gap-3">
          {FEATURED_CATEGORIES.map((c) => (
            <li key={c}>
              <Link href={`/category/${CATEGORY_SLUGS[c]}`} className="group block h-full overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(15,23,42,0.14)]">
                <div className="relative aspect-square overflow-hidden bg-zinc-100 sm:aspect-[4/3]">
                  {CATEGORY_IMAGES[c] && (
                    <Image src={CATEGORY_IMAGES[c]!} alt="" fill loading="eager" sizes="(min-width: 1024px) 12vw, 25vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  )}
                </div>
                <div className="flex h-10 items-center justify-between gap-1.5 px-1.5 sm:h-14 sm:px-3">
                  <span className="line-clamp-2 font-display text-[10.5px] font-bold uppercase leading-[1.05] text-zinc-900 sm:text-[14px]">{c}</span>
                  <span className="hidden h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white transition group-hover:bg-brand-700 xl:flex">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
