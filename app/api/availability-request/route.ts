import { NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/lib/server/db";
import { createCustomerRequest, smsEmailLine } from "@/lib/server/requests";
import { NOTIFY, sendEmail } from "@/lib/server/email";
import { rateLimit } from "@/lib/server/rate-limit";
import { requestMeta } from "@/lib/server/request";
import { isHoneypotFilled, rejectUntrustedPost } from "@/lib/server/public-guard";
import { toE164 } from "@/lib/sms-consent";
import type { WebOptInResult } from "@/lib/server/customers";
import { formatAttribution, sanitizeAttribution } from "@/lib/attribution";

type AvailabilityRequest = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  year: string;
  make: string;
  model: string;
  vin: string;
  part: string;
};

function isAvailabilityRequest(value: unknown): value is AvailabilityRequest {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const request = value as Record<string, unknown>;
  const fields: (keyof AvailabilityRequest)[] = [
    "firstName",
    "lastName",
    "email",
    "phone",
    "year",
    "make",
    "model",
    "vin",
    "part",
  ];

  return fields.every((field) => typeof request[field] === "string");
}

export async function POST(request: Request) {
  // Only our own pages may call this API, and only with JSON.
  const rejected = rejectUntrustedPost(request);
  if (rejected) return rejected;

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Please submit a valid request." }, { status: 400 });
  }

  // Automated submission: answer like a success, but store and send nothing.
  if (typeof payload === "object" && payload !== null && !Array.isArray(payload) && isHoneypotFilled(payload as Record<string, unknown>)) {
    return NextResponse.json({ success: true, reference: null });
  }

  if (!isAvailabilityRequest(payload)) {
    return NextResponse.json(
      { error: "Please complete the required request fields." },
      { status: 400 }
    );
  }

  const data: AvailabilityRequest = {
    firstName: payload.firstName.trim(),
    lastName: payload.lastName.trim(),
    email: payload.email.trim(),
    phone: payload.phone.trim(),
    year: payload.year.trim(),
    make: payload.make.trim(),
    model: payload.model.trim(),
    vin: payload.vin.trim().toUpperCase(),
    part: payload.part.trim(),
  };

  // SMS consent is optional and only counts when the box was actually ticked.
  const raw = payload as Record<string, unknown>;
  const smsConsent = raw.smsConsent === "yes";

  // Optional traffic source for reporting (lib/attribution.ts). Rebuilt from the untrusted body;
  // a missing or malformed value never blocks the request.
  const visit = sanitizeAttribution(raw.attribution);
  const attribution = visit ? formatAttribution(visit) : undefined;

  const fieldLimits: [keyof AvailabilityRequest, number][] = [
    ["firstName", 80],
    ["lastName", 80],
    ["email", 254],
    ["phone", 30],
    ["year", 4],
    ["make", 80],
    ["model", 100],
    ["vin", 17],
    ["part", 1000],
  ];
  const validPhone = /^[+()\d.\-\s]+$/.test(data.phone) &&
    data.phone.replace(/\D/g, "").length >= 7;

  if (
    fieldLimits.some(([field, limit]) => data[field].length > limit) ||
    !data.firstName ||
    !data.lastName ||
    !data.make ||
    !data.model ||
    !/^\d{4}$/.test(data.year) ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) ||
    !validPhone ||
    data.part.length < 3 ||
    (data.vin !== "" && !/^[A-HJ-NPR-Z0-9]{17}$/.test(data.vin))
  ) {
    return NextResponse.json(
      { error: "Please check the required fields and try again." },
      { status: 400 }
    );
  }

  if (smsConsent && !toE164(data.phone)) {
    return NextResponse.json(
      { error: "Text message updates need a valid 10-digit US mobile number. Uncheck the SMS box or correct the number." },
      { status: 400 }
    );
  }

  const meta = await requestMeta();

  // Store the request (customer, vehicle, consent) when the database is available.
  // The email below is still sent if storage fails so no lead is lost.
  let reference: string | null = null;
  let sms: WebOptInResult | "none" = "none";
  if (isDatabaseConfigured()) {
    try {
      if (!(await rateLimit(`request:${meta.ip}`, 10, 60 * 60))) {
        return NextResponse.json(
          { error: "Too many requests from this connection. Please call 1-844-408-3004." },
          { status: 429 }
        );
      }
      ({ reference, sms } = await createCustomerRequest(
        {
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          phone: data.phone,
          vehicle: { year: data.year, make: data.make, model: data.model, vin: data.vin },
          partRequested: data.part,
          source: "web:availability-form",
          attribution,
          smsConsent,
        },
        meta
      ));
    } catch (err) {
      console.error("Availability request could not be stored:", err instanceof Error ? err.message : err);
    }
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey && !reference) {
    console.error("Availability request email is unavailable: RESEND_API_KEY is not configured.");
    return NextResponse.json(
      { error: "Requests are temporarily unavailable. Please call 1-844-408-3004." },
      { status: 503 }
    );
  }

  const text = [
    "Part availability request",
    reference ? `Reference: ${reference}` : "Reference: (not stored — database unavailable)",
    "",
    `Name: ${data.firstName} ${data.lastName}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Vehicle: ${data.year} ${data.make} ${data.model}`,
    `VIN: ${data.vin || "Not provided"}`,
    `Requested part: ${data.part}`,
    `Came from: ${attribution ?? "not recorded"}`,
    "",
    smsEmailLine(smsConsent, sms, meta.ip),
  ].join("\n");

  const email = await sendEmail({
    to: [NOTIFY.sales],
    replyTo: data.email,
    subject: reference ? `Part availability request ${reference}` : "Part availability request",
    text,
  });

  if (!email.sent && !reference) {
    return NextResponse.json(
      { error: "We couldn't send your request. Please try again or call 1-844-408-3004." },
      { status: 502 }
    );
  }

  return NextResponse.json({ success: true, reference });
}
