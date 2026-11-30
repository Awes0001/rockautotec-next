import "server-only";
import { db, isDatabaseConfigured } from "@/lib/server/db";
import { audit } from "@/lib/server/audit";
import type { RequestMeta } from "@/lib/server/request";
import { displayName, type ReviewInput } from "@/lib/reviews";

export interface PublicReview {
  id: string;
  displayName: string;
  rating: number;
  title: string | null;
  body: string;
  vehicle: string | null;
  partPurchased: string | null;
  verifiedPurchase: boolean;
  submittedAt: Date;
}

/**
 * Finds the order a review refers to — only when the order number and the reviewer's email match an
 * order that is paid and has shipped or been delivered. That match is the only way a review can be
 * marked as a verified purchase.
 */
async function verifiedOrderId(orderNumber: string, email: string): Promise<string | null> {
  if (!orderNumber) return null;
  const [row] = await db()<{ id: string }[]>`
    select o.id from orders o join customers c on c.id = o.customer_id
    where upper(o.order_number) = upper(${orderNumber}) and lower(c.email) = lower(${email})
      and o.payment_status = 'paid' and o.status in ('shipped', 'delivered')
    limit 1`;
  return row?.id ?? null;
}

/** Stores a new review as 'pending'. It is never shown publicly until staff approve it. */
export async function createReview(input: ReviewInput, meta: RequestMeta): Promise<{ id: string; verified: boolean }> {
  const orderId = await verifiedOrderId(input.orderNumber, input.email);
  const [row] = await db()<{ id: string }[]>`
    insert into customer_reviews
      (display_name, email, rating, title, body, vehicle, part_purchased, order_number, order_id,
       verified_purchase, consent_to_publish, submitted_ip)
    values
      (${displayName(input.firstName, input.lastName)}, ${input.email}, ${input.rating}, ${input.title || null}, ${input.body},
       ${input.vehicle || null}, ${input.partPurchased || null}, ${input.orderNumber || null}, ${orderId},
       ${orderId !== null}, ${input.consent}, ${meta.ip})
    returning id`;
  await audit({
    actorType: "customer",
    actorLabel: input.email,
    action: "review.submitted",
    entityType: "customer_review",
    entityId: row.id,
    details: { rating: input.rating, verified: orderId !== null },
    ip: meta.ip,
  });
  return { id: row.id, verified: orderId !== null };
}

/** Approved reviews only, newest first. Returns [] when the database is not configured or unavailable. */
export async function listApprovedReviews(limit = 12): Promise<PublicReview[]> {
  if (!isDatabaseConfigured()) return [];
  try {
    const rows = await db()<{
      id: string; display_name: string; rating: number; title: string | null; body: string; vehicle: string | null;
      part_purchased: string | null; verified_purchase: boolean; submitted_at: Date;
    }[]>`
      select id, display_name, rating, title, body, vehicle, part_purchased, verified_purchase, submitted_at
      from customer_reviews where status = 'approved'
      order by submitted_at desc limit ${limit}`;
    return rows.map((r) => ({
      id: r.id, displayName: r.display_name, rating: r.rating, title: r.title, body: r.body, vehicle: r.vehicle,
      partPurchased: r.part_purchased, verifiedPurchase: r.verified_purchase, submittedAt: r.submitted_at,
    }));
  } catch (err) {
    console.error("Reviews could not be loaded:", err instanceof Error ? err.message : err);
    return [];
  }
}

/** Approved-review summary (count and average) for display next to the list. */
export async function reviewSummary(): Promise<{ count: number; average: number | null }> {
  if (!isDatabaseConfigured()) return { count: 0, average: null };
  try {
    const [row] = await db()<{ count: number; average: string | null }[]>`
      select count(*)::int as count, round(avg(rating)::numeric, 1)::text as average
      from customer_reviews where status = 'approved'`;
    return { count: row.count, average: row.average === null ? null : Number(row.average) };
  } catch {
    return { count: 0, average: null };
  }
}
