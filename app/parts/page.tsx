import Link from "next/link";
import { ChevronRight, Search } from "lucide-react";
import { CATEGORIES, CATEGORY_SLUGS, CATEGORY_ICON_NAMES, getProductsByCategory, ALL_PRODUCTS } from "@/lib/catalog";
import PartIcon from "@/components/part-icon";

interface Props {
  searchParams: Promise<{ year?: string; make?: string; model?: string }>;
}

export default async function PartsPage({ searchParams }: Props) {
  const { year, make, model } = await searchParams;
  const hasVehicle = Boolean(year && make && model);

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* ── Header ────────────────────────────────────────────────────── */}
        <div className="mb-8">
          {hasVehicle ? (
            <>
              <p className="text-sm text-zinc-500 mb-1.5">Parts for your vehicle</p>
              <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900">
                {year} {make} {model}
              </h1>
              <p className="text-zinc-600 text-sm mt-1.5">
                Select a category below to find compatible parts
              </p>
            </>
          ) : (
            <>
              <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900">
                Shop All Categories
              </h1>
              <p className="text-zinc-600 text-sm mt-1.5">
                Browse our full catalog of {ALL_PRODUCTS.length.toLocaleString()}+ quality auto parts
              </p>
            </>
          )}
        </div>

        {/* ── Search shortcut ───────────────────────────────────────────── */}
        <Link
          href="/search"
          className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50 hover:border-zinc-300 px-4 py-3.5 mb-8 transition-colors group"
        >
          <Search className="h-4 w-4 text-zinc-500 group-hover:text-brand-600 transition-colors shrink-0" />
          <span className="text-sm text-zinc-500 group-hover:text-zinc-700 transition-colors">
            Search for a specific part, brand, SKU, or OEM number…
          </span>
          <span className="ml-auto text-xs text-zinc-400 shrink-0">Search →</span>
        </Link>

        {/* ── Category grid ─────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {CATEGORIES.map((name) => {
            const slug = CATEGORY_SLUGS[name];
            const params = hasVehicle
              ? `?year=${year}&make=${make}&model=${model}`
              : "";
            const href = `/category/${slug}${params}`;
            const count = getProductsByCategory(name).length;

            return (
              <Link
                key={name}
                href={href}
                className="group relative rounded-xl border border-zinc-200 bg-zinc-50 overflow-hidden hover:border-brand-100 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-zinc-900/10"
              >
                <PartIcon
                  category={name}
                  iconName={CATEGORY_ICON_NAMES[name]}
                  className="h-24 sm:h-28"
                  iconClassName="h-9 w-9 group-hover:scale-110 transition-transform duration-200"
                />

                {/* Label */}
                <div className="p-3 pr-7">
                  <p className="text-xs sm:text-sm font-semibold text-zinc-900 group-hover:text-brand-600 transition-colors leading-tight">
                    {name}
                  </p>
                  <p className="text-[11px] text-zinc-500 mt-0.5">{count} parts</p>
                </div>

                <ChevronRight className="absolute right-2.5 bottom-3.5 h-3.5 w-3.5 text-zinc-300 group-hover:text-brand-600 transition-colors" />
              </Link>
            );
          })}
        </div>

        {hasVehicle && (
          <div className="mt-8 pt-6 border-t border-zinc-200">
            <Link
              href="/"
              className="text-sm text-zinc-600 hover:text-zinc-900 transition-colors"
            >
              ← Change Vehicle
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
