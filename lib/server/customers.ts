import "server-only";
import type postgres from "postgres";
import {
  SMS_CONFIRMATION_WINDOW_DAYS,
  SMS_CONSENT_TEXT,
  SMS_CONSENT_VERSION,
  VERBAL_CONSENT_SCRIPT,
  isConfirmationReply,
  toE164,
  type SmsConsentStatus,
} from "@/lib/sms-consent";

type Tx = postgres.TransactionSql;

export interface CustomerInput {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company?: string;
}

/**
 * Staff-entered details (quotations built in the dashboard): finds the customer
 * by email (case-insensitive) or creates one, refreshing name/phone with the
 * details the agent entered. Staff are signed in and accountable for edits.
 */
export async function upsertCustomer(tx: Tx, c: CustomerInput): Promise<string> {
  const [row] = await tx<{ id: string }[]>`
    insert into customers (first_name, last_name, email, phone, company)
    values (${c.firstName}, ${c.lastName}, ${c.email.toLowerCase()}, ${c.phone || null}, ${c.company || null})
    on conflict ((lower(email))) do update set
      first_name = excluded.first_name,
      last_name = excluded.last_name,
      phone = coalesce(excluded.phone, customers.phone),
      company = coalesce(excluded.company, customers.company),
      updated_at = now()
    returning id`;
  return row.id;
}

/**
 * Public, unauthenticated submissions: finds the customer by email or creates
 * a new one, but never changes an existing customer's details. Anyone can type
 * any email address into a public form, so the submitted name/phone are kept
 * on the request itself (see quote_requests.contact_*) for staff to review.
 */
export async function findOrCreateCustomer(tx: Tx, c: CustomerInput): Promise<string> {
  const email = c.email.toLowerCase();
  const [created] = await tx<{ id: string }[]>`
    insert into customers (first_name, last_name, email, phone, company)
    values (${c.firstName}, ${c.lastName}, ${email}, ${c.phone || null}, ${c.company || null})
    on conflict ((lower(email))) do nothing
    returning id`;
  if (created) return created.id;
  const [existing] = await tx<{ id: string }[]>`select id from customers where lower(email) = ${email}`;
  return existing.id;
}

export interface VehicleInput {
  year?: string;
  make?: string;
  model?: string;
  trim?: string;
  engine?: string;
  vin?: string;
}

export async function addVehicle(tx: Tx, customerId: string, v: VehicleInput): Promise<string | null> {
  if (!v.year && !v.make && !v.model && !v.vin) return null;
  const [row] = await tx<{ id: string }[]>`
    insert into customer_vehicles (customer_id, year, make, model, trim, engine, vin)
    values (${customerId}, ${v.year || null}, ${v.make || null}, ${v.model || null},
            ${v.trim || null}, ${v.engine || null}, ${v.vin || null})
    returning id`;
  return row.id;
}

export interface ConsentEvent {
  phone: string;
  customerId?: string | null;
  status: SmsConsentStatus;
  method: "web_form" | "verbal" | "sms_keyword" | "staff_update";
  source: string;
  recordedBy?: string | null;
  ip?: string | null;
  userAgent?: string | null;
  notes?: string | null;
}

/**
 * Appends a staff-recorded or web consent event. The consent wording and its
 * version are always set here on the server, never taken from the browser:
 * web opt-ins store the checkbox wording, verbal opt-ins the call script.
 * Web-form opt-ins must be "pending_confirmation" (enforced by the database).
 * Returns false when the phone number isn't a valid US number.
 */
export async function recordSmsConsent(tx: Tx, e: ConsentEvent): Promise<boolean> {
  const phone = toE164(e.phone);
  if (!phone) return false;
  const optIn = e.status !== "opted_out";
  const verbal = e.method === "verbal";
  await tx`
    insert into sms_consent_events
      (phone_e164, customer_id, status, method, source, consent_text, consent_version,
       recorded_by, ip, user_agent, notes)
    values (${phone}, ${e.customerId ?? null}, ${e.status}, ${e.method}, ${e.source},
            ${optIn ? (verbal ? VERBAL_CONSENT_SCRIPT : SMS_CONSENT_TEXT) : null},
            ${optIn ? (verbal ? "verbal-script" : SMS_CONSENT_VERSION) : null},
            ${e.recordedBy ?? null}, ${e.ip ?? null}, ${e.userAgent ?? null}, ${e.notes ?? null})`;
  return true;
}

/** Maximum web-form opt-ins recorded for one number per 24 hours (stops anyone flooding a number's record). */
export const WEB_OPTIN_LIMIT_PER_DAY = 3;

export type WebOptInResult = "pending" | "limited" | "invalid";

/**
 * Records a box ticked on a website form as a pending opt-in. The number may
 * not be texted (other than the single confirmation request) until the
 * customer's YES reply is recorded with confirmSmsReply().
 */
export async function recordWebSmsOptIn(
  tx: Tx,
  e: { phone: string; customerId: string | null; source: string; ip: string; userAgent: string }
): Promise<WebOptInResult> {
  const phone = toE164(e.phone);
  if (!phone) return "invalid";
  await tx`select pg_advisory_xact_lock(hashtext(${`sms:${phone}`}))`;
  const [{ n }] = await tx<{ n: number }[]>`
    select count(*)::int as n from sms_consent_events
    where phone_e164 = ${phone} and method = 'web_form' and created_at > now() - interval '24 hours'`;
  if (n >= WEB_OPTIN_LIMIT_PER_DAY) return "limited";
  await recordSmsConsent(tx, {
    phone,
    customerId: e.customerId,
    status: "pending_confirmation",
    method: "web_form",
    source: e.source,
    ip: e.ip,
    userAgent: e.userAgent,
  });
  return "pending";
}

export interface SmsReplyEvidence {
  phone: string;
  /** The reply exactly as shown in RingCentral. */
  replyText: string;
  /** When RingCentral received the reply. */
  replyReceivedAt: Date;
  /** Optional RingCentral message / conversation reference. */
  replyReference: string | null;
  notes: string | null;
  staffId: string;
  ip: string;
}

/**
 * Confirms a pending web opt-in from the customer's YES reply. Refuses unless
 * the number's most recent entry is a pending web opt-in made within the
 * confirmation window, the reply is an unambiguous YES, and the reply time is
 * after the opt-in and not in the future. The reply text, time and reference
 * are stored as evidence alongside the agent who verified it.
 */
export async function confirmSmsReply(
  tx: Tx,
  r: SmsReplyEvidence
): Promise<{ ok: true; phone: string; customerId: string | null } | { ok: false; error: string }> {
  const phone = toE164(r.phone);
  if (!phone) return { ok: false, error: "Enter the valid 10-digit US number the reply came from." };
  if (!isConfirmationReply(r.replyText)) {
    return { ok: false, error: "Only a reply of YES confirms consent. Anything else (including no reply) leaves the number unconfirmed — do not text it." };
  }
  if (Number.isNaN(r.replyReceivedAt.getTime())) return { ok: false, error: "Enter the date and time the reply was received." };

  await tx`select pg_advisory_xact_lock(hashtext(${`sms:${phone}`}))`;
  const [latest] = await tx<{
    id: string; status: string; method: string; customer_id: string | null; created_at: Date;
    consent_text: string | null; consent_version: string | null; expired: boolean;
  }[]>`
    select id, status, method, customer_id, created_at, consent_text, consent_version,
           created_at < now() - make_interval(days => ${SMS_CONFIRMATION_WINDOW_DAYS}) as expired
    from sms_consent_events where phone_e164 = ${phone}
    order by created_at desc, id desc limit 1`;
  if (!latest || latest.status !== "pending_confirmation" || latest.method !== "web_form") {
    return { ok: false, error: "This number has no web opt-in awaiting confirmation. Nothing was recorded." };
  }
  if (latest.expired) {
    return { ok: false, error: `This opt-in is older than ${SMS_CONFIRMATION_WINDOW_DAYS} days. The customer needs to opt in again.` };
  }
  // Allow a few minutes of clock difference between RingCentral and this server.
  const toleranceMs = 5 * 60 * 1000;
  if (r.replyReceivedAt.getTime() < latest.created_at.getTime() - toleranceMs) {
    return { ok: false, error: "That reply is dated before the customer opted in, so it can't confirm this opt-in." };
  }
  if (r.replyReceivedAt.getTime() > Date.now() + toleranceMs) {
    return { ok: false, error: "The reply time is in the future. Enter the time shown in RingCentral." };
  }

  await tx`
    insert into sms_consent_events
      (phone_e164, customer_id, status, method, source, consent_text, consent_version,
       recorded_by, ip, notes, confirms_event_id, reply_text, reply_received_at, reply_reference)
    values (${phone}, ${latest.customer_id}, 'opted_in', 'sms_reply', 'ringcentral:reply',
            ${latest.consent_text}, ${latest.consent_version}, ${r.staffId}, ${r.ip}, ${r.notes},
            ${latest.id}, ${r.replyText.trim().slice(0, 160)}, ${r.replyReceivedAt}, ${r.replyReference})`;
  return { ok: true, phone, customerId: latest.customer_id };
}
