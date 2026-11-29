import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

export const PAGE_SIZE = 24;

/** Clamps a ?page= value to a valid page number. */
export function pageFrom(value: string | undefined, total: number): number {
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const n = Number(value);
  return Number.isInteger(n) && n >= 1 ? Math.min(n, pages) : 1;
}

/** Link-based pagination (works without JavaScript and keeps every page crawlable). */
export default function Pagination({ page, total, hrefFor }: { page: number; total: number; hrefFor: (page: number) => string }) {
  const pages = Math.ceil(total / PAGE_SIZE);
  if (pages <= 1) return null;
  const nums = Array.from({ length: pages }, (_, i) => i + 1).filter((n) => n === 1 || n === pages || Math.abs(n - page) <= 1);
  const item = "flex h-10 min-w-10 items-center justify-center rounded-md border px-3 text-sm font-semibold";
  return (
    <nav aria-label="Pagination" className="mt-8 flex flex-wrap items-center justify-center gap-2">
      {page > 1 && (
        <Link href={hrefFor(page - 1)} rel="prev" className={`${item} border-zinc-300 bg-white text-zinc-800 hover:border-zinc-500`}>
          <ChevronLeft className="h-4 w-4" /> Prev
        </Link>
      )}
      {nums.map((n, i) => (
        <span key={n} className="flex items-center gap-2">
          {i > 0 && n - nums[i - 1] > 1 && <span className="text-zinc-400">…</span>}
          <Link
            href={hrefFor(n)}
            aria-current={n === page ? "page" : undefined}
            className={`${item} ${n === page ? "border-navy-900 bg-navy-900 text-white" : "border-zinc-300 bg-white text-zinc-800 hover:border-zinc-500"}`}
          >
            {n}
          </Link>
        </span>
      ))}
      {page < pages && (
        <Link href={hrefFor(page + 1)} rel="next" className={`${item} border-zinc-300 bg-white text-zinc-800 hover:border-zinc-500`}>
          Next <ChevronRight className="h-4 w-4" />
        </Link>
      )}
    </nav>
  );
}
