import Link from "next/link";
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

  const [lead, ...rest] = reviews;

  return (
    <section aria-labelledby="reviews-title" className="bg-surface py-16 sm:py-24 lg:py-28">
      <div className="container-site grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="reviews-title" className="home-title">Customer feedback</h2>
          {hasReviews && summary.average !== null && (
            <p className="mt-4 flex items-center gap-2 text-sm text-zinc-600">
              <Stars rating={Math.round(summary.average)} />
              {summary.average.toFixed(1)} from {summary.count} review{summary.count === 1 ? "" : "s"}
            </p>
          )}
        </div>

        {hasReviews ? (
          <div className="lg:col-span-8">
            <figure>
              <blockquote className="whitespace-pre-line text-xl leading-relaxed text-zinc-950 sm:text-2xl">{lead.body}</blockquote>
              <figcaption className="mt-4 text-sm text-zinc-600">
                <span className="font-semibold text-zinc-950">{lead.displayName}</span>
                {[lead.partPurchased, lead.vehicle].filter(Boolean).map((d) => `, ${d}`)}
                {lead.verifiedPurchase ? " (verified purchase)" : ""}
              </figcaption>
            </figure>
            {rest.length > 0 && (
              <ul className="mt-10 grid gap-4 sm:grid-cols-2">
                {rest.slice(0, 4).map((r) => <li key={r.id}><ReviewCard r={r} /></li>)}
              </ul>
            )}
            <p className="mt-8 flex flex-wrap gap-3">
              <Link href="/reviews" className="btn-outline">Read all reviews</Link>
              <Link href="/reviews#write" className="btn-outline">Share your feedback</Link>
            </p>
          </div>
        ) : (
          <div className="lg:col-span-7 lg:col-start-6">
            <p className="text-xl leading-relaxed text-zinc-950 sm:text-2xl sm:leading-relaxed">
              We&apos;re a new company and have no customer reviews to show here yet. We only publish real ones, never
              paid or invented.
            </p>
            <p className="mt-4 max-w-xl leading-relaxed text-zinc-600">
              If we&apos;ve sourced a part for you, tell us how it went. Our team checks each review before it is published.
            </p>
            <Link href="/reviews#write" className="btn-outline mt-7">Share your feedback</Link>
          </div>
        )}
      </div>
    </section>
  );
}
