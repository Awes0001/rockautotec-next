import { requireStaff } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import ActionForm from "@/components/admin/action-form";
import { Badge, PageTitle, Panel, fmtDate } from "@/components/admin/ui";
import { moderateReviewAction } from "@/app/admin/actions";

export const metadata = { title: "Reviews" };

const STATUS_TONE = { pending: "amber", approved: "green", rejected: "red" } as const;

export default async function ReviewsAdminPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  await requireStaff("reviews.moderate");
  const { status: statusParam } = await searchParams;
  const status = statusParam === "approved" || statusParam === "rejected" ? statusParam : "pending";
  const sql = db();
  const [rows, counts] = await Promise.all([
    sql<{
      id: string; display_name: string; email: string; rating: number; title: string | null; body: string; vehicle: string | null;
      part_purchased: string | null; order_number: string | null; order_id: string | null; verified_purchase: boolean;
      status: "pending" | "approved" | "rejected"; moderation_note: string | null; submitted_at: Date; reviewed_at: Date | null;
      reviewer: string | null; matched_order: string | null;
    }[]>`
      select r.*, s.full_name as reviewer, o.order_number as matched_order
      from customer_reviews r
      left join staff_users s on s.id = r.reviewed_by
      left join orders o on o.id = r.order_id
      where r.status = ${status}
      order by r.submitted_at desc limit 200`,
    sql<{ status: string; n: number }[]>`select status, count(*)::int as n from customer_reviews group by status`,
  ]);
  const count = (s: string) => counts.find((c) => c.status === s)?.n ?? 0;

  return (
    <>
      <PageTitle title="Customer reviews" />
      <div className="mb-5 max-w-3xl space-y-2 text-sm text-zinc-600">
        <p>
          Reviews are published only after approval. Approve genuine reviews whether they are positive or critical; reject spam,
          abuse, personal data or reviews that are not about Elite Enterprizes. Never edit a customer&apos;s words or write reviews on
          a customer&apos;s behalf.
        </p>
        <p>
          <strong>Verified purchase</strong> is set automatically only when the order number and email matched a paid order that has
          shipped or been delivered. Staff can remove the badge (for example after a refund) but cannot add it.
        </p>
      </div>
      <nav className="mb-4 flex gap-2 text-sm" aria-label="Review status">
        {(["pending", "approved", "rejected"] as const).map((s) => (
          <a key={s} href={`/admin/reviews?status=${s}`} className={`rounded-md px-3 py-1.5 font-semibold ${s === status ? "bg-ink text-white" : "bg-white text-zinc-700 ring-1 ring-zinc-200"}`}>
            {s[0].toUpperCase() + s.slice(1)} ({count(s)})
          </a>
        ))}
      </nav>
      <div className="space-y-4">
        {rows.length === 0 && <Panel><p className="text-sm text-zinc-500">No {status} reviews.</p></Panel>}
        {rows.map((r) => (
          <Panel key={r.id}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-zinc-900">
                  {"★".repeat(r.rating)}<span className="text-zinc-300">{"★".repeat(5 - r.rating)}</span>
                  <span className="ml-2">{r.title || <span className="text-zinc-400">(no title)</span>}</span>
                </p>
                <p className="text-xs text-zinc-500">
                  {r.display_name} · {r.email} · submitted {fmtDate(r.submitted_at)}
                  {r.reviewed_at && ` · ${r.status} ${fmtDate(r.reviewed_at)}${r.reviewer ? ` by ${r.reviewer}` : ""}`}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <Badge tone={STATUS_TONE[r.status]}>{r.status}</Badge>
                {r.verified_purchase ? <Badge tone="green">Verified purchase · {r.matched_order}</Badge> : <Badge>Not verified{r.order_number ? ` (order ${r.order_number} not matched)` : ""}</Badge>}
              </div>
            </div>
            <p className="mt-3 whitespace-pre-line text-sm text-zinc-800">{r.body}</p>
            {(r.vehicle || r.part_purchased) && <p className="mt-2 text-xs text-zinc-500">{[r.part_purchased, r.vehicle].filter(Boolean).join(" · ")}</p>}
            {r.moderation_note && <p className="mt-2 text-xs text-zinc-500">Note: {r.moderation_note}</p>}
            <div className="mt-4 flex flex-wrap items-end gap-3 border-t border-zinc-100 pt-3">
              {r.status !== "approved" && (
                <ActionForm action={moderateReviewAction} submitLabel="Approve & publish" variant="red">
                  <input type="hidden" name="id" value={r.id} />
                  <input type="hidden" name="decision" value="approve" />
                </ActionForm>
              )}
              {r.status !== "rejected" && (
                <ActionForm action={moderateReviewAction} submitLabel="Reject" variant="outline" className="flex items-end gap-2">
                  <input type="hidden" name="id" value={r.id} />
                  <input type="hidden" name="decision" value="reject" />
                  <input name="note" maxLength={500} placeholder="Reason (internal)" className="field !py-1.5 w-56" aria-label="Rejection reason" />
                </ActionForm>
              )}
              {r.status === "approved" && (
                <ActionForm action={moderateReviewAction} submitLabel="Unpublish" variant="outline" confirm="Move this review back to pending? It will no longer be public.">
                  <input type="hidden" name="id" value={r.id} />
                  <input type="hidden" name="decision" value="unpublish" />
                </ActionForm>
              )}
              {r.verified_purchase && (
                <ActionForm action={moderateReviewAction} submitLabel="Remove verified badge" variant="outline" confirm="Remove the verified-purchase badge from this review?">
                  <input type="hidden" name="id" value={r.id} />
                  <input type="hidden" name="decision" value="remove_verified" />
                </ActionForm>
              )}
            </div>
          </Panel>
        ))}
      </div>
    </>
  );
}
