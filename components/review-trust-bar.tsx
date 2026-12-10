import Link from "next/link";
import { ChevronRight, Star } from "lucide-react";

/**
 * Homepage-only review bar above the main header.
 * The five stars are decoration only (aria-hidden): no rating, score or review count is shown or
 * implied. Real figures appear only on /reviews, calculated from staff-approved genuine reviews.
 * One line at every width — the text shortens on small phones instead of wrapping.
 *
 * Server-rendered on every page but hidden by default; CSS shows it only when the homepage's
 * [data-home-page] marker is in the document (see globals.css). Deciding this with usePathname in
 * the root layout made the server HTML and the browser disagree (React hydration error #418).
 */
export default function ReviewTrustBar() {
  return (
    <div className="review-trust-bar hidden border-b border-zinc-200 bg-gradient-to-b from-white to-surface">
      <Link
        href="/reviews"
        className="group container-site flex h-9 items-center justify-center gap-2 whitespace-nowrap text-[13px] max-[379px]:gap-1.5 max-[379px]:text-[12px] sm:h-10 sm:gap-3 sm:text-sm"
      >
        <span className="font-semibold text-zinc-900">Customer Reviews</span>
        <span aria-hidden="true" className="flex items-center gap-[3px]">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className="flex h-[18px] w-[18px] items-center justify-center rounded-[3px] bg-emerald-600 max-[379px]:h-[15px] max-[379px]:w-[15px] sm:h-5 sm:w-5">
              <Star className="h-3 w-3 fill-white text-white max-[379px]:h-2.5 max-[379px]:w-2.5 sm:h-3.5 sm:w-3.5" strokeWidth={0} />
            </span>
          ))}
        </span>
        <span className="inline-flex items-center gap-0.5 font-semibold text-brand-700 underline decoration-brand-700/30 underline-offset-4 transition group-hover:text-brand-600 group-hover:decoration-brand-600">
          <span className="hidden sm:inline">Read Customer Reviews</span>
          <span className="sm:hidden">Read reviews</span>
          <ChevronRight className="h-4 w-4 max-[379px]:hidden" aria-hidden="true" />
        </span>
      </Link>
    </div>
  );
}
