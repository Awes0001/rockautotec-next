import Link from "next/link";
import { ChevronRight } from "lucide-react";

/**
 * Homepage-only review link above the main header.
 * No stars, score or count here: a row of stars reads as a rating we have not earned on this page.
 * Real figures appear only on /reviews, calculated from staff-approved genuine reviews.
 * One line at every width — the text shortens on small phones instead of wrapping.
 *
 * Server-rendered on every page but hidden by default; CSS shows it only when the homepage's
 * [data-home-page] marker is in the document (see globals.css). Deciding this with usePathname in
 * the root layout made the server HTML and the browser disagree (React hydration error #418).
 */
export default function ReviewTrustBar() {
  return (
    <div className="review-trust-bar hidden border-b border-zinc-200 bg-surface">
      <Link
        href="/reviews"
        className="group container-site flex h-9 items-center justify-center gap-2 whitespace-nowrap text-[13px] sm:h-10 sm:text-sm"
      >
        <span className="text-zinc-600">
          <span className="hidden sm:inline">Bought a part from us? </span>Customer reviews
        </span>
        <span className="inline-flex items-center gap-0.5 font-semibold text-brand-700 underline decoration-brand-700/30 underline-offset-4 transition group-hover:text-brand-600 group-hover:decoration-brand-600">
          Read or write one
          <ChevronRight className="h-4 w-4 max-[379px]:hidden" aria-hidden="true" />
        </span>
      </Link>
    </div>
  );
}
