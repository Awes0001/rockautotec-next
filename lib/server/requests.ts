import "server-only";
import { db } from "@/lib/server/db";
import { audit } from "@/lib/server/audit";
import { addVehicle, findOrCreateCustomer, recordWebSmsOptIn, type VehicleInput, type WebOptInResult } from "@/lib/server/customers";
import { requestReference } from "@/lib/server/tokens";
import type { RequestMeta } from "@/lib/server/request";
import { requestSourceLabel } from "@/lib/attribution";

export interface CustomerRequestInput {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company?: string;
  vehicle: VehicleInput;
  partRequested: string;
  message?: string;
  /** Where the request came from, e.g. "web:availability-form" or "web:contact-form". */
  source: string;
  /** Optional traffic source summary from lib/attribution.ts, e.g. "organic:google · landing /category/brakes". */
  attribution?: string;
  smsConsent: boolean;
}

export interface CustomerRequestResult {
  reference: string;
  /** What happened to the SMS opt-in: "none" when the box wasn't ticked. */
  sms: WebOptInResult | "none";
}

/**
 * Stores a public quote/contact request with its customer, vehicle and
 * (optional) SMS opt-in atomically. The customer is matched by email but never
 * modified; the details exactly as submitted are kept on the request. A ticked
 * SMS box is recorded as a pending opt-in that needs the customer's YES reply.
 */
export async function createCustomerRequest(input: CustomerRequestInput, meta: RequestMeta): Promise<CustomerRequestResult> {
  const reference = requestReference();
  let sms: CustomerRequestResult["sms"] = "none";
  await db().begin(async (tx) => {
    const customerId = await findOrCreateCustomer(tx, input);
    const vehicleId = await addVehicle(tx, customerId, input.vehicle);
    const [req] = await tx<{ id: string }[]>`
      insert into quote_requests
        (reference, customer_id, vehicle_id, part_requested, source, message, ip,
         contact_first_name, contact_last_name, contact_phone)
      values (${reference}, ${customerId}, ${vehicleId}, ${input.partRequested}, ${requestSourceLabel(input.source, input.attribution)},
              ${input.message || null}, ${meta.ip},
              ${input.firstName}, ${input.lastName}, ${input.phone || null})
      returning id`;
    if (input.smsConsent) {
      sms = await recordWebSmsOptIn(tx, {
        phone: input.phone,
        customerId,
        source: input.source,
        ip: meta.ip,
        userAgent: meta.userAgent,
      });
    }
    await audit(
      {
        actorType: "customer",
        actorId: customerId,
        actorLabel: input.email,
        action: "request.submitted",
        entityType: "quote_request",
        entityId: req.id,
        details: { reference, source: input.source, attribution: input.attribution ?? null, sms },
        ip: meta.ip,
      },
      tx
    );
  });
  return { reference, sms };
}

/** The SMS line in the support email. A ticked box is never treated as consent until the YES reply is recorded. */
export function smsEmailLine(ticked: boolean, sms: WebOptInResult | "none", ip: string): string {
  if (!ticked) return "SMS consent: NO — do not text this customer";
  const when = new Date().toISOString();
  if (sms === "pending") {
    return `SMS consent: PENDING CONFIRMATION — web form opt-in at ${when} (IP ${ip}). Send the confirmation text from the SMS page in the dashboard; do not send any other texts until the customer's YES reply is recorded.`;
  }
  if (sms === "limited") return "SMS consent: NOT RECORDED — too many opt-ins for this number today. Do not text this customer.";
  return `SMS consent: box ticked at ${when} but NOT RECORDED (database unavailable). Do not text this customer until consent is recorded.`;
}
