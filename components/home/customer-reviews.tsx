import Link from "next/link";
import { MessageSquareQuote, PenLine, ShieldCheck } from "lucide-react";
import { listApprovedReviews, reviewSummary } from "@/lib/server/reviews";
import { REVIEWS_MIN_TO_SHOW } from "@/lib/reviews";
import ReviewCard, { Stars } from "@/components/review-card";

/**
 * Homepage customer reviews. Shows only genuine reviews that staff have approved. Until there are
 * any, it shows an honest invitation instead of placeholder testimonials — nothing is invented.
 */
export default async function CustomerReviews() {
  const [reviews, summary] = await Promise.all([listApprovedReviews(6), reviewSummary()]);
  const hasReviews = reviews.length >= REVIEWS_MIN_TO_SHOW;

  return (
    <section aria-labelledby="reviews-title" className="bg-white py-10 sm:py-14">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Customer reviews</p>
            <h2 id="reviews-title" className="section-title mt-2">
              {hasReviews ? (
                <>What our <span className="text-brand-600">customers say</span></>
              ) : (
                <>Customer <span className="text-brand-600">feedback</span></>
              )}
            </h2>
          </div>
          {hasReviews && summary.average !== null && (
            <div className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-surface px-4 py-3">
              <span className="font-display text-3xl font-extrabold text-zinc-900">{summary.average.toFixed(1)}</span>
              <span>
                <Stars rating={Math.round(summary.average)} />
                <span className="block text-xs text-zinc-500">{summary.count} approved review{summary.count === 1 ? "" : "s"}</span>
              </span>
            </div>
          )}
        </div>

        {hasReviews ? (
          <>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {reviews.map((r) => (
                <li key={r.id}><ReviewCard r={r} /></li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link href="/reviews" className="btn-light">Read all reviews</Link>
              <Link href="/reviews#write" className="btn-red"><PenLine className="h-4 w-4" /> Write a review</Link>
            </div>
          </>
        ) : (
          <div className="mt-6 grid overflow-hidden rounded-2xl border border-zinc-200 bg-gradient-to-br from-surface to-white md:grid-cols-[1fr_auto]">
            <div className="flex gap-4 p-6 sm:p-8">
              <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600 ring-1 ring-brand-100 sm:flex">
                <MessageSquareQuote className="h-7 w-7" />
              </span>
              <div>
                <h3 className="font-display text-2xl font-extrabold uppercase leading-none text-zinc-900">Be one of our first reviewers</h3>
                <p className="mt-2 max-w-2xl text-sm text-zinc-600">
                  We&apos;re a new parts sourcing company and we only publish genuine reviews from real customers — no paid or
                  invented testimonials. If we&apos;ve sourced a part for you, we&apos;d appreciate hearing how it went.
                </p>
                <p className="mt-3 flex items-center gap-2 text-xs text-zinc-500">
                  <ShieldCheck className="h-4 w-4 text-brand-600" /> Every review is checked by our team before it is published. Orders we can match are marked &ldquo;Verified purchase&rdquo;.
                </p>
              </div>
            </div>
            <div className="flex items-center border-t border-zinc-200 p-6 sm:p-8 md:border-l md:border-t-0">
              <Link href="/reviews#write" className="btn-red w-full whitespace-nowrap md:w-auto">
                <PenLine className="h-4 w-4" /> Share your feedback
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
