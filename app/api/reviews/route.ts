import { NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/lib/server/db";
import { createReview } from "@/lib/server/reviews";
import { NOTIFY, sendEmail } from "@/lib/server/email";
import { rateLimit } from "@/lib/server/rate-limit";
import { requestMeta } from "@/lib/server/request";
import { isHoneypotFilled, rejectUntrustedPost } from "@/lib/server/public-guard";
import { REVIEW_LIMITS, reviewProblem, type ReviewInput } from "@/lib/reviews";
import { EMAIL_RE, clean, containsCardNumber } from "@/lib/validation";

/**
 * Accepts a customer review for moderation. Reviews are stored as 'pending' and are published only
 * after a staff member approves them in the dashboard. Nothing is published automatically.
 */
export async function POST(request: Request) {
  const rejected = rejectUntrustedPost(request);
  if (rejected) return rejected;

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) throw new Error();
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Please submit a valid review." }, { status: 400 });
  }
  if (isHoneypotFilled(body)) return NextResponse.json({ success: true });

  const input: ReviewInput = {
    firstName: clean(body.firstName, REVIEW_LIMITS.name),
    lastName: clean(body.lastName, REVIEW_LIMITS.name),
    email: clean(body.email, 254),
    rating: typeof body.rating === "number" ? body.rating : Number(body.rating),
    title: clean(body.title, REVIEW_LIMITS.title),
    body: clean(body.body, REVIEW_LIMITS.body),
    vehicle: clean(body.vehicle, REVIEW_LIMITS.vehicle),
    partPurchased: clean(body.partPurchased, REVIEW_LIMITS.part),
    orderNumber: clean(body.orderNumber, REVIEW_LIMITS.orderNumber),
    consent: body.consent === true || body.consent === "yes",
  };
  const problem = reviewProblem(input, EMAIL_RE.test(input.email));
  if (problem) return NextResponse.json({ error: problem }, { status: 400 });
  if (containsCardNumber(`${input.title} ${input.body}`)) {
    return NextResponse.json({ error: "For your security, please don't include card numbers in a review." }, { status: 400 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Reviews can't be received right now. Please email support@rockautotec.com." },
      { status: 503 }
    );
  }

  const meta = await requestMeta();
  try {
    if (!(await rateLimit(`review:${meta.ip}`, 5, 60 * 60 * 24))) {
      return NextResponse.json({ error: "Thanks — we've already received reviews from this connection today." }, { status: 429 });
    }
    const { verified } = await createReview(input, meta);
    // Let the team know a review is waiting for moderation (no review text in the email subject).
    await sendEmail({
      to: [NOTIFY.sales],
      subject: "New customer review waiting for approval",
      text: [
        `A ${input.rating}-star review was submitted and is waiting for approval in the dashboard (Reviews).`,
        verified ? "The order number matched a paid, shipped order (verified purchase)." : "No verified order was matched.",
        "Nothing is published until a staff member approves it.",
      ].join("\n"),
    }).catch(() => undefined);
    return NextResponse.json({ success: true, verified });
  } catch (err) {
    console.error("Review could not be stored:", err instanceof Error ? err.message : err);
    return NextResponse.json({ error: "We couldn't save your review. Please try again or email support@rockautotec.com." }, { status: 500 });
  }
}
