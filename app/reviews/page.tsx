import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/page-hero";
import ReviewForm from "@/components/review-form";
import ReviewCard, { Stars } from "@/components/review-card";
import { listApprovedReviews, reviewSummary } from "@/lib/server/reviews";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Customer Reviews",
    description: "Reviews from Elite Enterprizes customers, published after staff moderation, and a form to share your own experience of a quote or order with us.",
    path: "/reviews",
  }),
};

// Approved reviews change only when staff moderate them, and moderation revalidates "/reviews" at once
// (app/admin/actions.ts). Rendering on every request woke the database for each visit and crawl.
export const revalidate = 86400;

export default async function ReviewsPage() {
  const [reviews, summary] = await Promise.all([listApprovedReviews(60), reviewSummary()]);
  return (
    <>
      <PageHero
        title="Customer reviews"
        eyebrow="Genuine feedback only"
        description="We publish reviews from real customers after our team checks them. Reviews linked to a paid, shipped order are marked “Verified purchase”. We never pay for or invent reviews."
        crumbs={[{ label: "Customer reviews" }]}
        path="/reviews"
      >
        {summary.count > 0 && summary.average !== null && (
          <div className="mt-5 flex items-center gap-3">
            <span className="font-display text-4xl font-extrabold text-zinc-900">{summary.average.toFixed(1)}</span>
            <span>
              <Stars rating={Math.round(summary.average)} className="h-5 w-5" />
              <span className="block text-xs text-zinc-500">{summary.count} approved review{summary.count === 1 ? "" : "s"}</span>
            </span>
          </div>
        )}
      </PageHero>
      <section className="container-site grid gap-10 py-10 lg:grid-cols-[1fr_440px] lg:items-start">
        <div>
          <h2 className="section-title">Reviews</h2>
          {reviews.length > 0 ? (
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {reviews.map((r) => (
                <li key={r.id}><ReviewCard r={r} /></li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 max-w-xl rounded-xl border border-zinc-200 bg-surface p-5 text-sm text-zinc-600">
              No reviews have been published yet. We&apos;re a new company and we only show genuine, approved reviews — be the first
              to share your experience.
            </p>
          )}
        </div>
        <div id="write" className="scroll-mt-32 lg:sticky lg:top-32">
          <h2 className="section-title">Write a review</h2>
          <p className="mt-2 text-sm text-zinc-600">Tell other customers about your quote, fitment check, delivery and part.</p>
          <div className="mt-4"><ReviewForm /></div>
        </div>
      </section>
    </>
  );
}
