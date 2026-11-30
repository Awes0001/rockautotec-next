import { NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/lib/server/db";
import { createCustomerRequest, smsEmailLine } from "@/lib/server/requests";
import { NOTIFY, sendEmail } from "@/lib/server/email";
import { rateLimit } from "@/lib/server/rate-limit";
import { requestMeta } from "@/lib/server/request";
import { isHoneypotFilled, rejectUntrustedPost } from "@/lib/server/public-guard";
import { toE164 } from "@/lib/sms-consent";
import type { WebOptInResult } from "@/lib/server/customers";
import { EMAIL_RE, clean, containsCardNumber, isValidPhone } from "@/lib/validation";

export async function POST(request: Request) {
  // Only our own pages may call this API, and only with JSON.
  const rejected = rejectUntrustedPost(request);
  if (rejected) return rejected;

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) throw new Error();
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Please submit a valid request." }, { status: 400 });
  }

  // Automated submission: answer like a success, but store and send nothing.
  if (isHoneypotFilled(body)) return NextResponse.json({ success: true, reference: null });

  const data = {
    firstName: clean(body.firstName, 80),
    lastName: clean(body.lastName, 80),
    email: clean(body.email, 254),
    phone: clean(body.phone, 30),
    company: clean(body.company, 120),
    subject: clean(body.subject, 100),
    orderNumber: clean(body.orderNumber, 40),
    message: clean(body.message, 3000),
  };
  const smsConsent = body.smsConsent === "yes";

  if (!data.firstName || !data.lastName || !EMAIL_RE.test(data.email) || !data.subject || data.message.length < 5) {
    return NextResponse.json({ error: "Please complete the required fields." }, { status: 400 });
  }
  if (data.phone && !isValidPhone(data.phone)) {
    return NextResponse.json({ error: "Please enter a valid phone number or leave it blank." }, { status: 400 });
  }
  if (smsConsent && (!data.phone || !toE164(data.phone))) {
    return NextResponse.json(
      { error: "Text message updates need a valid 10-digit US mobile number. Add one or uncheck the SMS box." },
      { status: 400 }
    );
  }
  if (containsCardNumber(data.message)) {
    return NextResponse.json(
      { error: "For your security, please don't send card numbers by message. Call us to arrange payment." },
      { status: 400 }
    );
  }

  const meta = await requestMeta();
  let reference: string | null = null;
  let sms: WebOptInResult | "none" = "none";
  if (isDatabaseConfigured()) {
    try {
      if (!(await rateLimit(`contact:${meta.ip}`, 10, 60 * 60))) {
        return NextResponse.json({ error: "Too many messages. Please call 1-844-408-3004." }, { status: 429 });
      }
      ({ reference, sms } = await createCustomerRequest(
        {
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          phone: data.phone,
          company: data.company,
          vehicle: {},
          partRequested: `Contact: ${data.subject}`,
          message: [data.orderNumber && `Order number: ${data.orderNumber}`, data.message].filter(Boolean).join("\n\n"),
          source: "web:contact-form",
          smsConsent,
        },
        meta
      ));
    } catch (err) {
      console.error("Contact message could not be stored:", err instanceof Error ? err.message : err);
    }
  }

  const email = await sendEmail({
    to: [NOTIFY.sales],
    replyTo: data.email,
    subject: `Website message: ${data.subject}${reference ? ` (${reference})` : ""}`,
    text: [
      `Contact form message${reference ? ` — reference ${reference}` : ""}`,
      "",
      `Name: ${data.firstName} ${data.lastName}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone || "Not provided"}`,
      `Company: ${data.company || "N/A"}`,
      `Subject: ${data.subject}`,
      `Order number: ${data.orderNumber || "N/A"}`,
      "",
      data.message,
      "",
      smsEmailLine(smsConsent, sms, meta.ip),
    ].join("\n"),
  });

  if (!email.sent && !reference) {
    return NextResponse.json(
      { error: "We couldn't send your message. Please email support@rockautotec.com or call 1-844-408-3004." },
      { status: 502 }
    );
  }
  return NextResponse.json({ success: true, reference });
}
