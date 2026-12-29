import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORIES, CATEGORY_SLUGS, getPartTypesByCategory, type Category } from "@/lib/catalog";
import { FEATURED_CATEGORIES } from "@/lib/category-images";

/** One large photo, two smaller ones, and every other category as a plain list. All 16 stay linked. */
const PHOTOS: { category: Category; src: string; alt: string }[] = [
  { category: "Brakes", src: "/images/parts/performance-brakes.webp", alt: "Brake caliper and drilled rotor on a car" },
  { category: "Lighting", src: "/images/parts/headlight.webp", alt: "Headlight on a black car" },
  { category: "Electrical", src: "/images/parts/alternator.webp", alt: "Alternator on a workbench" },
];
const REST = FEATURED_CATEGORIES.filter((c) => !PHOTOS.some((p) => p.category === c));

function PhotoTile({ category, src, alt, large }: (typeof PHOTOS)[number] & { large?: boolean }) {
  return (
    <Link href={`/category/${CATEGORY_SLUGS[category]}`} className={`group flex flex-col ${large ? "h-full" : ""}`}>
      <span className={`relative block overflow-hidden rounded-lg bg-zinc-900 ${large ? "aspect-[4/3] lg:aspect-auto lg:min-h-0 lg:flex-1" : "aspect-[4/3] lg:aspect-[2/1]"}`}>
        <Image
          src={src}
          alt={alt}
          fill
          loading="lazy"
          sizes={large ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 38vw, 50vw"}
          className="object-cover transition-opacity duration-300 group-hover:opacity-85"
        />
      </span>
      <span className="mt-3 flex items-center gap-2 font-display text-2xl font-bold leading-none text-zinc-950 lg:text-[28px]">
        {category}
        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
      </span>
      <span className="mt-1.5 text-sm text-zinc-600">{getPartTypesByCategory(category).slice(0, 3).join(", ")}</span>
    </Link>
  );
}

export default function ShopCategories() {
  const [lead, ...small] = PHOTOS;
  return (
    <section aria-labelledby="categories-title" className="container-site py-16 sm:py-24 lg:py-32">
      <h2 id="categories-title" className="home-title">Shop by part</h2>

      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-12 lg:gap-x-8">
        <div className="col-span-2 lg:col-span-7 lg:row-span-2"><PhotoTile {...lead} large /></div>
        {small.map((p) => <div key={p.category} className="lg:col-span-5"><PhotoTile {...p} /></div>)}
      </div>

      <div className="mt-12 lg:mt-16 lg:grid lg:grid-cols-12 lg:gap-x-8">
        <p className="text-sm text-zinc-600 lg:col-span-3 lg:pt-4">
          Looking for something else?{" "}
          <Link href="/parts" className="mt-1 font-semibold text-zinc-950 underline underline-offset-4 hover:no-underline lg:block lg:w-fit">
            See all {CATEGORIES.length} categories
          </Link>
        </p>
        <ul className="mt-5 grid grid-cols-2 gap-x-4 sm:grid-cols-3 lg:col-span-9 lg:mt-0 lg:gap-x-8">
          {REST.map((c) => (
            <li key={c} className="border-t border-zinc-200">
              <Link href={`/category/${CATEGORY_SLUGS[c]}`} className="group flex min-h-12 items-center justify-between gap-2 py-3 text-[15px] font-semibold text-zinc-950 sm:text-base">
                {c}
                <ArrowRight className="hidden h-4 w-4 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:text-zinc-950 sm:block" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
