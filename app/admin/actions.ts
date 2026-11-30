"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { login, logout, requireStaff } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import { audit } from "@/lib/server/audit";
import { requestMeta } from "@/lib/server/request";
import { confirmSmsReply, recordSmsConsent } from "@/lib/server/customers";
import { createQuote, issueQuoteLink, isUuid, parseQuoteForm, revokeQuote, updateQuote } from "@/lib/server/quotes";
import { changeOrderStatus, parsePaymentForm, recordPayment } from "@/lib/server/orders";
import { createStaff, resetStaffPassword, updateStaff } from "@/lib/server/staff";
import { ORDER_STATUSES, type OrderStatus } from "@/lib/order-status";
import { toE164 } from "@/lib/sms-consent";
import { centralTimeToDate } from "@/lib/central-time";
import { EMAIL_RE, clean, containsCardNumber } from "@/lib/validation";
import type { Permission } from "@/lib/roles";

export type ActionState = { ok?: boolean; error?: string; message?: string; link?: string } | null;

/** The record id posted by a dashboard form, or null if it is missing or malformed. */
function idFrom(form: FormData): string | null {
  const id = clean(form.get("id"), 40);
  return isUuid(id) ? id : null;
}

const INVALID_RECORD: ActionState = { error: "This record could not be found. Reload the page and try again." };

// ─── Auth ──────────────────────────────────────────────────────────────────

export async function loginAction(_prev: ActionState, form: FormData): Promise<ActionState> {
  const email = clean(form.get("email"), 254);
  const password = typeof form.get("password") === "string" ? String(form.get("password")).slice(0, 200) : "";
  if (!EMAIL_RE.test(email) || !password) return { error: "Enter your email and password." };
  const result = await login(email, password);
  if (!result.ok) return { error: result.error };
  redirect("/admin");
}

export async function logoutAction(): Promise<void> {
  await logout();
  redirect("/admin/login");
}

// ─── Requests & customers ──────────────────────────────────────────────────

export async function updateRequestStatusAction(_prev: ActionState, form: FormData): Promise<ActionState> {
  const staff = await requireStaff("requests.edit");
  const id = idFrom(form);
  if (!id) return INVALID_RECORD;
  const status = clean(form.get("status"), 20);
  if (!["new", "in_progress", "quoted", "closed"].includes(status)) return { error: "Invalid status." };
  const meta = await requestMeta();
  await db().begin(async (tx) => {
    await tx`update quote_requests set status = ${status}, assigned_to = coalesce(assigned_to, ${staff.id}), updated_at = now() where id = ${id}`;
    await audit({ actorType: "staff", actorId: staff.id, actorLabel: staff.email, action: "request.status_changed", entityType: "quote_request", entityId: id, details: { status }, ip: meta.ip }, tx);
  });
  revalidatePath("/admin/requests");
  return { ok: true, message: "Request updated." };
}

export async function updateCustomerNotesAction(_prev: ActionState, form: FormData): Promise<ActionState> {
  const staff = await requireStaff("customers.edit");
  const id = idFrom(form);
  if (!id) return INVALID_RECORD;
  const notes = clean(form.get("notes"), 4000);
  if (containsCardNumber(notes)) return { error: "Card numbers must never be stored. Remove it from the notes." };
  const meta = await requestMeta();
  await db().begin(async (tx) => {
    await tx`update customers set notes = ${notes || null}, updated_at = now() where id = ${id}`;
    await audit({ actorType: "staff", actorId: staff.id, actorLabel: staff.email, action: "customer.notes_updated", entityType: "customer", entityId: id, ip: meta.ip }, tx);
  });
  revalidatePath(`/admin/customers/${id}`);
  return { ok: true, message: "Notes saved." };
}

// ─── SMS consent (verbal and staff-recorded) ───────────────────────────────

export async function recordConsentAction(_prev: ActionState, form: FormData): Promise<ActionState> {
  const staff = await requireStaff("sms.record");
  const phone = clean(form.get("phone"), 30);
  const status = form.get("status") === "opted_out" ? "opted_out" : "opted_in";
  const method = clean(form.get("method"), 20);
  const notes = clean(form.get("notes"), 500);
  const customerId = clean(form.get("customerId"), 40);
  if (!toE164(phone)) return { error: "Enter a valid 10-digit US phone number." };
  if (!["verbal", "sms_keyword", "staff_update"].includes(method)) return { error: "Choose how this was received." };
  if (status === "opted_in") {
    if (method !== "verbal") return { error: "Opt-ins can only be recorded here for verbal consent given on a call." };
    if (form.get("scriptRead") !== "on" || form.get("customerAgreed") !== "on") {
      return { error: "Confirm you read the consent disclosure and the customer clearly agreed. Never record consent the customer didn't give." };
    }
  }
  const meta = await requestMeta();
  await db().begin(async (tx) => {
    await recordSmsConsent(tx, {
      phone, status, method: method as "verbal" | "sms_keyword" | "staff_update",
      customerId: isUuid(customerId) ? customerId : null,
      source: `staff:${staff.email}`, recordedBy: staff.id, notes: notes || null, ip: meta.ip,
    });
    await audit({ actorType: "staff", actorId: staff.id, actorLabel: staff.email, action: `sms.${status}`, entityType: "phone", entityId: toE164(phone)!, details: { method }, ip: meta.ip }, tx);
  });
  revalidatePath("/admin/sms");
  if (isUuid(customerId)) revalidatePath(`/admin/customers/${customerId}`);
  return { ok: true, message: status === "opted_in" ? "Verbal SMS consent recorded." : "Opt-out recorded — do not text this number." };
}

/**
 * Confirms a pending web opt-in from the customer's YES reply to the
 * confirmation text. The agent copies the reply, its time and (optionally) the
 * RingCentral message reference from the RingCentral message history; all of
 * it is stored as evidence. Refused unless the number has a pending web opt-in
 * and the reply is an unambiguous YES received after that opt-in.
 */
export async function confirmSmsReplyAction(_prev: ActionState, form: FormData): Promise<ActionState> {
  const staff = await requireStaff("sms.record");
  const phone = clean(form.get("phone"), 30);
  const replyText = clean(form.get("replyText"), 160);
  const replyReceivedAt = centralTimeToDate(clean(form.get("replyReceivedAt"), 16));
  const replyReference = clean(form.get("replyReference"), 120);
  const notes = clean(form.get("notes"), 500);
  if (!toE164(phone)) return { error: "Enter the valid 10-digit US number the reply came from." };
  if (!replyText) return { error: "Copy the customer's reply exactly as it appears in RingCentral." };
  if (!replyReceivedAt) return { error: "Enter the date and time RingCentral shows for the reply (Central Time)." };
  if (form.get("verifiedInRingCentral") !== "on") {
    return { error: "Confirm you opened this reply in RingCentral and checked it came from this number. Never confirm consent you haven't seen." };
  }
  const meta = await requestMeta();
  const result = await db().begin(async (tx) => {
    const r = await confirmSmsReply(tx, {
      phone, replyText, replyReceivedAt, replyReference: replyReference || null, notes: notes || null, staffId: staff.id, ip: meta.ip,
    });
    if (r.ok) {
      await audit({
        actorType: "staff", actorId: staff.id, actorLabel: staff.email, action: "sms.confirmed_by_reply", entityType: "phone", entityId: r.phone,
        details: { replyText, replyReceivedAt: replyReceivedAt.toISOString(), replyReference: replyReference || null }, ip: meta.ip,
      }, tx);
    }
    return r;
  });
  if (!result.ok) return { error: result.error };
  revalidatePath("/admin/sms");
  if (result.customerId) revalidatePath(`/admin/customers/${result.customerId}`);
  return { ok: true, message: "Confirmed — this number is now opted in. The reply evidence is saved in the ledger." };
}

// ─── Quotes ────────────────────────────────────────────────────────────────

export async function createQuoteAction(_prev: ActionState, form: FormData): Promise<ActionState> {
  const staff = await requireStaff("quotes.edit");
  const parsed = parseQuoteForm(form);
  if (!parsed.ok) return { error: parsed.error };
  const id = await createQuote(staff, parsed.value, await requestMeta());
  redirect(`/admin/quotes/${id}?created=1`);
}

export async function updateQuoteAction(_prev: ActionState, form: FormData): Promise<ActionState> {
  const staff = await requireStaff("quotes.edit");
  const id = idFrom(form);
  if (!id) return INVALID_RECORD;
  const parsed = parseQuoteForm(form);
  if (!parsed.ok) return { error: parsed.error };
  const result = await updateQuote(staff, id, parsed.value, await requestMeta());
  if (!result.ok) return { error: result.error };
  revalidatePath(`/admin/quotes/${id}`);
  return { ok: true, message: "Saved as a new version. If the quote was already sent, the customer's link now shows this version." };
}

export async function issueQuoteLinkAction(_prev: ActionState, form: FormData): Promise<ActionState> {
  const staff = await requireStaff("quotes.edit");
  const id = idFrom(form);
  if (!id) return INVALID_RECORD;
  const result = await issueQuoteLink(staff, id, { email: form.get("email") === "on" }, await requestMeta());
  if (!result.ok) return { error: result.error };
  revalidatePath(`/admin/quotes/${id}`);
  return {
    ok: true,
    link: result.value.url,
    message: result.value.emailed
      ? "New link generated and emailed to the customer. Any earlier link no longer works."
      : form.get("email") === "on"
        ? "New link generated, but the email could not be sent. Copy the link and send it to the customer."
        : "New link generated. Any earlier link no longer works. Copy it now — it won't be shown again.",
  };
}

export async function revokeQuoteAction(_prev: ActionState, form: FormData): Promise<ActionState> {
  const staff = await requireStaff("quotes.edit");
  const id = idFrom(form);
  if (!id) return INVALID_RECORD;
  const reason = clean(form.get("reason"), 300);
  if (!reason) return { error: "Enter a reason for revoking." };
  const result = await revokeQuote(staff, id, reason, await requestMeta());
  if (!result.ok) return { error: result.error };
  revalidatePath(`/admin/quotes/${id}`);
  return { ok: true, message: "Quote revoked. The customer link no longer works." };
}

// ─── Orders & payments ─────────────────────────────────────────────────────

export async function recordPaymentAction(_prev: ActionState, form: FormData): Promise<ActionState> {
  const staff = await requireStaff("payments.record");
  const id = idFrom(form);
  if (!id) return INVALID_RECORD;
  const parsed = parsePaymentForm(form);
  if (!parsed.ok) return { error: parsed.error };
  const result = await recordPayment(staff, id, parsed.value, await requestMeta());
  if (!result.ok) return { error: result.error };
  revalidatePath(`/admin/orders/${id}`);
  return {
    ok: true,
    message:
      result.value === "paid"
        ? "Payment recorded. The order is now fully paid and can be confirmed."
        : result.value === "refunded"
          ? "Refund recorded. Order marked refunded."
          : "Recorded. The order is not yet fully paid.",
  };
}

const STATUS_PERMISSION: Partial<Record<OrderStatus, Permission>> = {
  confirmed: "orders.confirm",
  cancelled: "orders.cancel",
  processing: "shipping.update",
  shipped: "shipping.update",
  delivered: "shipping.update",
};

export async function changeOrderStatusAction(_prev: ActionState, form: FormData): Promise<ActionState> {
  const to = clean(form.get("to"), 20) as OrderStatus;
  if (!(ORDER_STATUSES as readonly string[]).includes(to) || !STATUS_PERMISSION[to]) return { error: "Invalid status." };
  const staff = await requireStaff(STATUS_PERMISSION[to]!);
  const id = idFrom(form);
  if (!id) return INVALID_RECORD;
  const extra = {
    carrier: clean(form.get("carrier"), 60) || undefined,
    trackingNumber: clean(form.get("trackingNumber"), 80) || undefined,
    reason: clean(form.get("reason"), 300) || undefined,
  };
  const result = await changeOrderStatus(staff, id, to, extra, await requestMeta());
  if (!result.ok) return { error: result.error };
  revalidatePath(`/admin/orders/${id}`);
  return { ok: true, message: "Order updated and the customer has been notified where applicable." };
}

// ─── Staff management ──────────────────────────────────────────────────────

export async function createStaffAction(_prev: ActionState, form: FormData): Promise<ActionState> {
  const staff = await requireStaff("staff.manage");
  const result = await createStaff(staff, form, await requestMeta());
  if (!result.ok) return { error: result.error };
  revalidatePath("/admin/staff");
  return { ok: true, message: "Agent account created. Share the temporary password securely and ask them to keep it private." };
}

export async function updateStaffAction(_prev: ActionState, form: FormData): Promise<ActionState> {
  const staff = await requireStaff("staff.manage");
  const targetId = idFrom(form);
  if (!targetId) return INVALID_RECORD;
  const result = await updateStaff(staff, targetId, form, await requestMeta());
  if (!result.ok) return { error: result.error };
  revalidatePath("/admin/staff");
  return { ok: true, message: "Account updated." };
}

export async function resetStaffPasswordAction(_prev: ActionState, form: FormData): Promise<ActionState> {
  const staff = await requireStaff("staff.manage");
  const targetId = idFrom(form);
  if (!targetId) return INVALID_RECORD;
  const result = await resetStaffPassword(staff, targetId, form, await requestMeta());
  if (!result.ok) return { error: result.error };
  return { ok: true, message: "Password reset. The agent has been signed out everywhere." };
}

// ─── Customer reviews ─────────────────────────────────────────────────────

/**
 * Approve, reject or unpublish a customer review. Only approved reviews are public. The verified-
 * purchase flag is never set here — it comes only from an order match at submission time; staff
 * may remove it (e.g. after a refund) but cannot add it.
 */
export async function moderateReviewAction(_prev: ActionState, form: FormData): Promise<ActionState> {
  const staff = await requireStaff("reviews.moderate");
  const id = idFrom(form);
  if (!id) return INVALID_RECORD;
  const decision = clean(form.get("decision"), 20);
  if (!["approve", "reject", "unpublish", "remove_verified"].includes(decision)) return { error: "Invalid action." };
  const note = clean(form.get("note"), 500) || null;
  const meta = await requestMeta();
  const updated = await db().begin(async (tx) => {
    let rows;
    if (decision === "remove_verified") {
      rows = await tx`update customer_reviews set verified_purchase = false, moderation_note = coalesce(${note}, moderation_note)
                      where id = ${id} returning id`;
    } else {
      const status = decision === "approve" ? "approved" : decision === "reject" ? "rejected" : "pending";
      rows = await tx`update customer_reviews set status = ${status}, moderation_note = coalesce(${note}, moderation_note),
                        reviewed_at = now(), reviewed_by = ${staff.id}
                      where id = ${id} returning id`;
    }
    if (rows.length === 0) return false;
    await audit({ actorType: "staff", actorId: staff.id, actorLabel: staff.email, action: `review.${decision}`, entityType: "customer_review", entityId: id, details: note ? { note } : undefined, ip: meta.ip }, tx);
    return true;
  });
  if (!updated) return INVALID_RECORD;
  revalidatePath("/admin/reviews");
  revalidatePath("/reviews");
  revalidatePath("/");
  const labels: Record<string, string> = { approve: "Review approved and published.", reject: "Review rejected.", unpublish: "Review moved back to pending.", remove_verified: "Verified-purchase badge removed." };
  return { ok: true, message: labels[decision] };
}
