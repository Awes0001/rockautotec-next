import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { CATEGORY_ICON_NAMES, type Product } from "@/lib/catalog";
import PartIcon from "@/components/part-icon";
import ProductQuoteCta from "@/components/product-quote-cta";

/** Catalog listing card. Shows only what we know; price, availability and fitment come from the customer's quote. */
export default function ListingCard({
  part,
  vehicle,
}: {
  part: Product;
  vehicle?: { year?: string; make?: string; model?: string };
}) {
  return (
    <article className="card group flex h-full flex-col overflow-hidden transition-shadow hover:shadow-lg">
      <Link href={`/part/${part.id}`} className="relative block" tabIndex={-1} aria-hidden="true">
        <PartIcon
          category={part.category}
          iconName={CATEGORY_ICON_NAMES[part.category]}
          className="h-28 w-full"
          iconClassName="h-10 w-10 transition-transform duration-300 group-hover:scale-110"
        />
        <span className="absolute left-3 top-3 rounded bg-ink px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
          {part.category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
          {part.brand} · {part.partType}
        </p>
        <h3 className="mt-1.5 line-clamp-2 text-sm font-bold leading-snug text-zinc-900">
          <Link href={`/part/${part.id}`} className="hover:text-brand-700">
            {part.name}
          </Link>
        </h3>
        <p className="mt-1 text-[11px] text-zinc-500">Listing ref. {part.sku}</p>
        <p className="mt-3 flex items-start gap-1.5 text-xs text-zinc-600">
          <ShieldCheck className="mt-px h-3.5 w-3.5 shrink-0 text-brand-600" />
          Price, availability &amp; fitment confirmed in your quote
        </p>
        <ProductQuoteCta
          name={part.name}
          sku={part.sku}
          year={vehicle?.year}
          make={vehicle?.make}
          model={vehicle?.model}
          className="mt-auto pt-4"
        />
      </div>
    </article>
  );
}
