import "server-only";
import type postgres from "postgres";
import { SMS_CONSENT_TEXT, VERBAL_CONSENT_SCRIPT, toE164 } from "@/lib/sms-consent";

type Tx = postgres.TransactionSql;

export interface CustomerInput {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company?: string;
}

/** Finds the customer by email (case-insensitive) or creates one, refreshing name/phone with the latest details. */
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
  status: "opted_in" | "opted_out";
  method: "web_form" | "verbal" | "sms_keyword" | "staff_update";
  source: string;
  consentVersion?: string | null;
  recordedBy?: string | null;
  ip?: string | null;
  userAgent?: string | null;
  notes?: string | null;
}

/**
 * Appends an SMS consent event. Opt-ins store the exact consent wording so
 * the record shows what the customer agreed to. Returns false when the phone
 * number isn't a valid US number (nothing is recorded).
 */
export async function recordSmsConsent(tx: Tx, e: ConsentEvent): Promise<boolean> {
  const phone = toE164(e.phone);
  if (!phone) return false;
  await tx`
    insert into sms_consent_events
      (phone_e164, customer_id, status, method, source, consent_text, consent_version,
       recorded_by, ip, user_agent, notes)
    values (${phone}, ${e.customerId ?? null}, ${e.status}, ${e.method}, ${e.source},
            ${e.status !== "opted_in" ? null : e.method === "verbal" ? VERBAL_CONSENT_SCRIPT : SMS_CONSENT_TEXT}, ${e.consentVersion ?? null},
            ${e.recordedBy ?? null}, ${e.ip ?? null}, ${e.userAgent ?? null}, ${e.notes ?? null})`;
  return true;
}
