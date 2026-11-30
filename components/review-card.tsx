import { BadgeCheck, Star } from "lucide-react";
import type { PublicReview } from "@/lib/server/reviews";
import { formatReviewDate } from "@/lib/reviews";

export function Stars({ rating, className = "h-4 w-4" }: { rating: number; className?: string }) {
  return (
    <span className="inline-flex items-center gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} aria-hidden="true" className={`${className} ${n <= rating ? "fill-amber-400 text-amber-400" : "text-zinc-300"}`} />
      ))}
    </span>
  );
}

/** One approved customer review. The verified badge is shown only when the review is linked to a verified order. */
export default function ReviewCard({ r }: { r: PublicReview }) {
  return (
    <article className="panel flex h-full flex-col p-5">
      <div className="flex items-center justify-between gap-2">
        <Stars rating={r.rating} />
        <time className="text-xs text-zinc-500" dateTime={new Date(r.submittedAt).toISOString()}>{formatReviewDate(r.submittedAt)}</time>
      </div>
      {r.title && <h3 className="mt-3 font-bold text-zinc-900">{r.title}</h3>}
      <p className="mt-2 line-clamp-6 flex-1 whitespace-pre-line text-sm leading-relaxed text-zinc-700">{r.body}</p>
      <div className="mt-4 border-t border-zinc-100 pt-3">
        <p className="text-sm font-bold text-zinc-900">{r.displayName}</p>
        {(r.vehicle || r.partPurchased) && (
          <p className="text-xs text-zinc-500">{[r.partPurchased, r.vehicle].filter(Boolean).join(" · ")}</p>
        )}
        {r.verifiedPurchase && (
          <p className="mt-1.5 inline-flex items-center gap-1 rounded bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200">
            <BadgeCheck className="h-3.5 w-3.5" /> Verified purchase
          </p>
        )}
      </div>
    </article>
  );
}
