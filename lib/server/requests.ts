import "server-only";
import { db } from "@/lib/server/db";
import { audit } from "@/lib/server/audit";
import { addVehicle, recordSmsConsent, upsertCustomer, type VehicleInput } from "@/lib/server/customers";
import { requestReference } from "@/lib/server/tokens";
import type { RequestMeta } from "@/lib/server/request";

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
  smsConsent: boolean;
  smsConsentVersion?: string;
}

/** Stores a public quote/contact request with its customer, vehicle and (optional) SMS consent atomically. */
export async function createCustomerRequest(input: CustomerRequestInput, meta: RequestMeta): Promise<string> {
  const reference = requestReference();
  await db().begin(async (tx) => {
    const customerId = await upsertCustomer(tx, input);
    const vehicleId = await addVehicle(tx, customerId, input.vehicle);
    const [req] = await tx<{ id: string }[]>`
      insert into quote_requests (reference, customer_id, vehicle_id, part_requested, source, message, ip)
      values (${reference}, ${customerId}, ${vehicleId}, ${input.partRequested}, ${input.source},
              ${input.message || null}, ${meta.ip})
      returning id`;
    if (input.smsConsent) {
      await recordSmsConsent(tx, {
        phone: input.phone,
        customerId,
        status: "opted_in",
        method: "web_form",
        source: input.source,
        consentVersion: input.smsConsentVersion,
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
        details: { reference, source: input.source, smsConsent: input.smsConsent },
        ip: meta.ip,
      },
      tx
    );
  });
  return reference;
}
