import "server-only";
import type postgres from "postgres";
import { db } from "@/lib/server/db";
import { audit } from "@/lib/server/audit";
import { upsertCustomer, recordWebSmsOptIn } from "@/lib/server/customers";
import { emailLayout, NOTIFY, sendEmail, siteUrl } from "@/lib/server/email";
import { hashToken, newToken, orderNumber, quoteNumber } from "@/lib/server/tokens";
import type { StaffUser } from "@/lib/server/auth";
import type { RequestMeta } from "@/lib/server/request";
import { MAX_AMOUNT_CENTS, formatCents, parseDollars, quoteTotalCents } from "@/lib/money";
import { effectiveQuoteStatus, type QuoteStatus } from "@/lib/order-status";
import { toE164 } from "@/lib/sms-consent";
import { EMAIL_RE, VIN_RE, clean, containsCardNumber, escapeHtml, isValidPhone } from "@/lib/validation";

export type Result<T = undefined> = { ok: true; value: T } | { ok: false; error: string };

// ─── Quote builder input ───────────────────────────────────────────────────

export interface QuoteInput {
  requestId: string | null;
  customer: { firstName: string; lastName: string; email: string; phone: string };
  partName: string;
  sku: string;
  imageUrl: string;
  description: string;
  vehicle: { year: string; make: string; model: string; trim: string; engine: string };
  vin: string;
  vinRequired: boolean;
  quantity: number;
  unitPriceCents: number;
  shippingCents: number;
  taxCents: number;
  discountCents: number;
  totalCents: number;
  expiresAt: Date;
  internalNotes: string;
  supplierCostCents: number | null;
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isUuid(value: string): boolean {
  return UUID_RE.test(value);
}

/** Validates the quote builder form. Prices are entered in dollars and stored as cents. */
export function parseQuoteForm(form: FormData): Result<QuoteInput> {
  const get = (k: string, max = 200) => clean(form.get(k), max);
  const requestId = get("requestId", 40);
  const customer = {
    firstName: get("firstName", 80),
    lastName: get("lastName", 80),
    email: get("email", 254).toLowerCase(),
    phone: get("phone", 30),
  };
  if (!customer.firstName || !customer.lastName) return { ok: false, error: "Customer first and last name are required." };
  if (!EMAIL_RE.test(customer.email)) return { ok: false, error: "Enter a valid customer email." };
  if (customer.phone && !isValidPhone(customer.phone)) return { ok: false, error: "Enter a valid customer phone or leave it blank." };

  const partName = get("partName", 200);
  if (partName.length < 2) return { ok: false, error: "Part name is required." };

  const imageUrl = get("imageUrl", 500);
  if (imageUrl && !/^https:\/\/[^\s"'<>]+$/i.test(imageUrl)) return { ok: false, error: "Image URL must start with https://" };

  const vin = get("vin", 17).toUpperCase();
  if (vin && !VIN_RE.test(vin)) return { ok: false, error: "VIN must be 17 characters (letters I, O and Q are not used)." };

  const quantity = Number(get("quantity", 5));
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 999) return { ok: false, error: "Quantity must be a whole number from 1 to 999." };

  const money: Record<string, number | null> = {};
  for (const k of ["unitPrice", "shipping", "tax", "discount", "supplierCost"]) {
    money[k] = parseDollars(get(k, 20));
    if (money[k] === null) return { ok: false, error: `Enter a valid dollar amount for ${k.replace(/([A-Z])/g, " $1").toLowerCase()}.` };
  }
  const unitPriceCents = money.unitPrice!;
  if (unitPriceCents <= 0) return { ok: false, error: "Selling price must be greater than $0." };

  const amounts = {
    quantity,
    unitPriceCents,
    shippingCents: money.shipping!,
    taxCents: money.tax!,
    discountCents: money.discount!,
  };
  if (quantity * unitPriceCents + amounts.shippingCents + amounts.taxCents > MAX_AMOUNT_CENTS) {
    return { ok: false, error: `A single quotation can't exceed ${formatCents(MAX_AMOUNT_CENTS)}. Check the price and quantity, or split the order.` };
  }
  const totalCents = quoteTotalCents(amounts);
  if (amounts.discountCents > quantity * unitPriceCents + amounts.shippingCents + amounts.taxCents) {
    return { ok: false, error: "Discount can't exceed the quote amount." };
  }

  const expiresOn = get("expiresOn", 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(expiresOn)) return { ok: false, error: "Choose a quote expiry date." };
  // End of the chosen day, US Central time.
  const expiresAt = new Date(`${expiresOn}T23:59:59-06:00`);
  const days = (expiresAt.getTime() - Date.now()) / 86_400_000;
  if (!(days > 0) || days > 90) return { ok: false, error: "Expiry must be a future date within 90 days." };

  const description = get("description", 2000);
  const internalNotes = get("internalNotes", 2000);
  if (containsCardNumber(description) || containsCardNumber(internalNotes)) {
    return { ok: false, error: "Card numbers must never be stored. Remove the card number from the text." };
  }

  return {
    ok: true,
    value: {
      requestId: isUuid(requestId) ? requestId : null,
      customer,
      partName,
      sku: get("sku", 80),
      imageUrl,
      description,
      vehicle: {
        year: get("vehicleYear", 4),
        make: get("vehicleMake", 80),
        model: get("vehicleModel", 100),
        trim: get("vehicleTrim", 100),
        engine: get("vehicleEngine", 100),
      },
      vin,
      vinRequired: form.get("vinRequired") === "on",
      ...amounts,
      totalCents,
      expiresAt,
      internalNotes,
      supplierCostCents: get("supplierCost", 20) ? money.supplierCost : null,
    },
  };
}

function snapshot(q: QuoteInput) {
  return { ...q, expiresAt: q.expiresAt.toISOString() };
}

export async function createQuote(staff: StaffUser, q: QuoteInput, meta: RequestMeta): Promise<string> {
  return db().begin(async (tx) => {
    const customerId = await upsertCustomer(tx, q.customer);
    const [row] = await tx<{ id: string; quote_number: string }[]>`
      insert into quotes (
        quote_number, customer_id, request_id, part_name, sku, image_url, description,
        vehicle_year, vehicle_make, vehicle_model, vehicle_trim, vehicle_engine, vin, vin_required,
        quantity, unit_price_cents, shipping_cents, tax_cents, discount_cents, total_cents,
        expires_at, internal_notes, supplier_cost_cents, created_by)
      values (
        ${quoteNumber()}, ${customerId}, ${q.requestId}, ${q.partName}, ${q.sku || null}, ${q.imageUrl || null},
        ${q.description || null}, ${q.vehicle.year || null}, ${q.vehicle.make || null}, ${q.vehicle.model || null},
        ${q.vehicle.trim || null}, ${q.vehicle.engine || null}, ${q.vin || null}, ${q.vinRequired},
        ${q.quantity}, ${q.unitPriceCents}, ${q.shippingCents}, ${q.taxCents}, ${q.discountCents}, ${q.totalCents},
        ${q.expiresAt}, ${q.internalNotes || null}, ${q.supplierCostCents}, ${staff.id})
      returning id, quote_number`;
    await tx`
      insert into quote_versions (quote_id, version, snapshot, created_by)
      values (${row.id}, 1, ${tx.json(snapshot(q) as unknown as postgres.JSONValue)}, ${staff.id})`;
    if (q.requestId) {
      await tx`update quote_requests set status = 'quoted', updated_at = now() where id = ${q.requestId}`;
    }
    await audit(
      {
        actorType: "staff", actorId: staff.id, actorLabel: staff.email, action: "quote.created",
        entityType: "quote", entityId: row.id,
        details: { quoteNumber: row.quote_number, totalCents: q.totalCents }, ip: meta.ip,
      },
      tx
    );
    return row.id;
  });
}

/** Saves a new version of a draft or sent quote. Accepted and revoked quotes are immutable. */
export async function updateQuote(staff: StaffUser, id: string, q: QuoteInput, meta: RequestMeta): Promise<Result> {
  return db().begin(async (tx) => {
    const [cur] = await tx<{ status: QuoteStatus; version: number }[]>`
      select status, version from quotes where id = ${id} for update`;
    if (!cur) return { ok: false, error: "Quote not found." };
    if (cur.status === "accepted" || cur.status === "revoked") {
      return { ok: false, error: "Accepted or revoked quotes can't be edited. Create a new quote instead." };
    }
    const customerId = await upsertCustomer(tx, q.customer);
    const version = cur.version + 1;
    await tx`
      update quotes set
        customer_id = ${customerId}, part_name = ${q.partName}, sku = ${q.sku || null},
        image_url = ${q.imageUrl || null}, description = ${q.description || null},
        vehicle_year = ${q.vehicle.year || null}, vehicle_make = ${q.vehicle.make || null},
        vehicle_model = ${q.vehicle.model || null}, vehicle_trim = ${q.vehicle.trim || null},
        vehicle_engine = ${q.vehicle.engine || null}, vin = ${q.vin || null}, vin_required = ${q.vinRequired},
        quantity = ${q.quantity}, unit_price_cents = ${q.unitPriceCents}, shipping_cents = ${q.shippingCents},
        tax_cents = ${q.taxCents}, discount_cents = ${q.discountCents}, total_cents = ${q.totalCents},
        expires_at = ${q.expiresAt}, internal_notes = ${q.internalNotes || null},
        supplier_cost_cents = ${q.supplierCostCents}, version = ${version}, updated_at = now()
      where id = ${id}`;
    await tx`
      insert into quote_versions (quote_id, version, snapshot, created_by)
      values (${id}, ${version}, ${tx.json(snapshot(q) as unknown as postgres.JSONValue)}, ${staff.id})`;
    await audit(
      {
        actorType: "staff", actorId: staff.id, actorLabel: staff.email, action: "quote.revised",
        entityType: "quote", entityId: id, details: { version, totalCents: q.totalCents }, ip: meta.ip,
      },
      tx
    );
    return { ok: true, value: undefined };
  });
}

/**
 * Issues a fresh customer link (any earlier link stops working) and marks the
 * quote as sent. The raw token is returned once and only its hash is stored.
 */
export async function issueQuoteLink(
  staff: StaffUser,
  id: string,
  opts: { email: boolean },
  meta: RequestMeta
): Promise<Result<{ url: string; emailed: boolean }>> {
  const token = newToken();
  const result = await db().begin(async (tx) => {
    const [q] = await tx<{ status: QuoteStatus; expires_at: Date; quote_number: string }[]>`
      select status, expires_at, quote_number from quotes where id = ${id} for update`;
    if (!q) return { ok: false as const, error: "Quote not found." };
    if (q.status === "accepted" || q.status === "revoked") {
      return { ok: false as const, error: "This quote is closed and can't be sent." };
    }
    if (effectiveQuoteStatus(q.status, q.expires_at) === "expired") {
      return { ok: false as const, error: "This quote has expired. Edit it with a new expiry date first." };
    }
    await tx`
      update quotes set token_hash = ${hashToken(token)}, status = 'sent',
        sent_at = coalesce(sent_at, now()), updated_at = now()
      where id = ${id}`;
    await audit(
      {
        actorType: "staff", actorId: staff.id, actorLabel: staff.email, action: "quote.link_issued",
        entityType: "quote", entityId: id, details: { emailed: opts.email }, ip: meta.ip,
      },
      tx
    );
    return { ok: true as const, quoteNumber: q.quote_number };
  });
  if (!result.ok) return result;

  const url = `${siteUrl()}/quote/${token}`;
  let emailed = false;
  if (opts.email) {
    const [c] = await db()<{ email: string; first_name: string; part_name: string; total_cents: number; expires_at: Date }[]>`
      select c.email, c.first_name, q.part_name, q.total_cents, q.expires_at
      from quotes q join customers c on c.id = q.customer_id where q.id = ${id}`;
    const sent = await sendEmail({
      to: [c.email],
      subject: `Your Elite Enterprizes quotation ${result.quoteNumber}`,
      text: [
        `Hi ${c.first_name},`,
        "",
        `Your quotation ${result.quoteNumber} for ${c.part_name} is ready (total ${formatCents(c.total_cents)}).`,
        `Review and accept it here: ${url}`,
        `This quote expires ${c.expires_at.toUTCString()}.`,
        "",
        "Accepting the quote submits an order request. Payment is arranged with our team afterwards — we never ask for card details by email or web form.",
      ].join("\n"),
      html: emailLayout(
        `Your quotation ${result.quoteNumber}`,
        `<p>Hi ${escapeHtml(c.first_name)},</p>
         <p>Your quotation for <strong>${escapeHtml(c.part_name)}</strong> is ready. Quoted total: <strong>${formatCents(c.total_cents)}</strong>.</p>
         <p><a href="${escapeHtml(url)}" style="display:inline-block;background:#e10600;color:#fff;padding:12px 20px;border-radius:6px;text-decoration:none;font-weight:bold">Review your quotation</a></p>
         <p style="font-size:13px;color:#52525b">This quote expires ${escapeHtml(c.expires_at.toUTCString())}. Accepting it submits an order request; our team then contacts you to arrange payment. We never ask for card details by email or web form.</p>`
      ),
    });
    emailed = sent.sent;
  }
  return { ok: true, value: { url, emailed } };
}

export async function revokeQuote(staff: StaffUser, id: string, reason: string, meta: RequestMeta): Promise<Result> {
  return db().begin(async (tx) => {
    const [q] = await tx<{ status: QuoteStatus }[]>`select status from quotes where id = ${id} for update`;
    if (!q) return { ok: false, error: "Quote not found." };
    if (q.status === "accepted") return { ok: false, error: "This quote has already been accepted. Cancel the order instead." };
    if (q.status === "revoked") return { ok: false, error: "Quote is already revoked." };
    await tx`update quotes set status = 'revoked', revoked_at = now(), token_hash = null, updated_at = now() where id = ${id}`;
    await audit(
      {
        actorType: "staff", actorId: staff.id, actorLabel: staff.email, action: "quote.revoked",
        entityType: "quote", entityId: id, details: { reason }, ip: meta.ip,
      },
      tx
    );
    return { ok: true, value: undefined };
  });
}

// ─── Customer-facing quote ─────────────────────────────────────────────────

/** Customer-safe view of a quote. Internal notes and supplier cost are deliberately not selected. */
export interface PublicQuote {
  id: string;
  quoteNumber: string;
  status: ReturnType<typeof effectiveQuoteStatus>;
  version: number;
  partName: string;
  sku: string | null;
  imageUrl: string | null;
  description: string | null;
  vehicle: { year: string | null; make: string | null; model: string | null; trim: string | null; engine: string | null };
  vin: string | null;
  vinRequired: boolean;
  quantity: number;
  unitPriceCents: number;
  shippingCents: number;
  taxCents: number;
  discountCents: number;
  totalCents: number;
  expiresAt: Date;
  customer: { firstName: string; lastName: string; email: string; phone: string | null };
  orderNumber: string | null;
}

export async function getPublicQuote(token: string): Promise<PublicQuote | null> {
  if (!/^[A-Za-z0-9_-]{40,60}$/.test(token)) return null;
  const [r] = await db()<
    {
      id: string; quote_number: string; status: QuoteStatus; version: number; part_name: string;
      sku: string | null; image_url: string | null; description: string | null;
      vehicle_year: string | null; vehicle_make: string | null; vehicle_model: string | null;
      vehicle_trim: string | null; vehicle_engine: string | null; vin: string | null; vin_required: boolean;
      quantity: number; unit_price_cents: number; shipping_cents: number; tax_cents: number;
      discount_cents: number; total_cents: number; expires_at: Date;
      first_name: string; last_name: string; email: string; phone: string | null; order_number: string | null;
    }[]
  >`
    select q.id, q.quote_number, q.status, q.version, q.part_name, q.sku, q.image_url, q.description,
           q.vehicle_year, q.vehicle_make, q.vehicle_model, q.vehicle_trim, q.vehicle_engine,
           q.vin, q.vin_required, q.quantity, q.unit_price_cents, q.shipping_cents, q.tax_cents,
           q.discount_cents, q.total_cents, q.expires_at,
           c.first_name, c.last_name, c.email, c.phone, o.order_number
    from quotes q
    join customers c on c.id = q.customer_id
    left join orders o on o.quote_id = q.id
    where q.token_hash = ${hashToken(token)}`;
  if (!r) return null;
  return {
    id: r.id,
    quoteNumber: r.quote_number,
    status: effectiveQuoteStatus(r.status, r.expires_at),
    version: r.version,
    partName: r.part_name,
    sku: r.sku,
    imageUrl: r.image_url,
    description: r.description,
    vehicle: { year: r.vehicle_year, make: r.vehicle_make, model: r.vehicle_model, trim: r.vehicle_trim, engine: r.vehicle_engine },
    vin: r.vin,
    vinRequired: r.vin_required,
    quantity: r.quantity,
    unitPriceCents: r.unit_price_cents,
    shippingCents: r.shipping_cents,
    taxCents: r.tax_cents,
    discountCents: r.discount_cents,
    totalCents: r.total_cents,
    expiresAt: r.expires_at,
    customer: { firstName: r.first_name, lastName: r.last_name, email: r.email, phone: r.phone },
    orderNumber: r.order_number,
  };
}

export interface Address {
  name: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  zip: string;
}

export interface AcceptanceInput {
  quoteVersion: number;
  contactPhone: string;
  billing: Address;
  shipping: Address;
  vin: string;
  notes: string;
  smsConsent: boolean;
}

const US_STATES = new Set(
  "AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY PR".split(" ")
);

function parseAddress(form: FormData, prefix: string): Result<Address> {
  const get = (k: string, max: number) => clean(form.get(`${prefix}${k}`), max);
  const a: Address = {
    name: get("Name", 120),
    line1: get("Line1", 200),
    line2: get("Line2", 200),
    city: get("City", 100),
    state: get("State", 2).toUpperCase(),
    zip: get("Zip", 10),
  };
  const label = prefix === "billing" ? "billing" : "shipping";
  if (!a.name || !a.line1 || !a.city) return { ok: false, error: `Complete the ${label} name, street address and city.` };
  if (!US_STATES.has(a.state)) return { ok: false, error: `Choose a valid ${label} state.` };
  if (!/^\d{5}(-\d{4})?$/.test(a.zip)) return { ok: false, error: `Enter a valid ${label} ZIP code.` };
  return { ok: true, value: a };
}

export function parseAcceptanceForm(form: FormData): Result<AcceptanceInput> {
  if (form.get("confirmVehicle") !== "on" || form.get("confirmQuantity") !== "on") {
    return { ok: false, error: "Please confirm the quantity and that the vehicle details are correct." };
  }
  if (form.get("acceptTerms") !== "on") {
    return { ok: false, error: "Please accept the quotation terms to submit your order request." };
  }
  const contactPhone = clean(form.get("contactPhone"), 30);
  if (!isValidPhone(contactPhone)) return { ok: false, error: "Enter a valid contact phone number." };

  const billing = parseAddress(form, "billing");
  if (!billing.ok) return billing;
  let shipping: Result<Address> = { ok: true, value: billing.value };
  if (form.get("shippingSame") !== "on") {
    shipping = parseAddress(form, "shipping");
    if (!shipping.ok) return shipping;
  }

  const vin = clean(form.get("vin"), 17).toUpperCase();
  if (vin && !VIN_RE.test(vin)) return { ok: false, error: "VIN must be exactly 17 characters." };
  const notes = clean(form.get("notes"), 1000);
  if (containsCardNumber(notes)) {
    return { ok: false, error: "Please don't include card numbers. Our team will contact you to arrange payment securely." };
  }
  const smsConsent = form.get("smsConsent") === "yes";
  if (smsConsent && !toE164(contactPhone)) {
    return { ok: false, error: "Text updates need a valid 10-digit US mobile number. Correct it or uncheck the SMS box." };
  }

  return {
    ok: true,
    value: {
      quoteVersion: Number(form.get("quoteVersion")),
      contactPhone,
      billing: billing.value,
      shipping: shipping.value,
      vin,
      notes,
      smsConsent,
    },
  };
}

export type AcceptOutcome =
  | { ok: true; orderNumber: string; alreadySubmitted: boolean }
  | { ok: false; error: string };

/**
 * Turns an accepted quote into an order request. The quote row is locked for
 * the duration of the transaction and orders.quote_id is unique, so double
 * clicks, retries and concurrent submissions can only ever create one order.
 * Prices are copied from the quote — nothing price-related is read from the form.
 */
export async function acceptQuote(token: string, input: AcceptanceInput, meta: RequestMeta): Promise<AcceptOutcome> {
  if (!/^[A-Za-z0-9_-]{40,60}$/.test(token)) return { ok: false, error: "This quotation link is not valid." };

  const outcome = await db().begin(async (tx): Promise<AcceptOutcome & { notify?: boolean }> => {
    const [q] = await tx<
      {
        id: string; quote_number: string; status: QuoteStatus; version: number; expires_at: Date;
        customer_id: string; email: string; first_name: string; part_name: string; sku: string | null;
        description: string | null; quantity: number; unit_price_cents: number; shipping_cents: number;
        tax_cents: number; discount_cents: number; total_cents: number; vin: string | null; vin_required: boolean;
        vehicle_year: string | null; vehicle_make: string | null; vehicle_model: string | null;
        vehicle_trim: string | null; vehicle_engine: string | null;
      }[]
    >`
      select q.*, c.email, c.first_name
      from quotes q join customers c on c.id = q.customer_id
      where q.token_hash = ${hashToken(token)}
      for update of q`;
    if (!q) return { ok: false, error: "This quotation link is not valid or has been replaced. Please contact us." };

    if (q.status === "accepted") {
      const [existing] = await tx<{ order_number: string }[]>`select order_number from orders where quote_id = ${q.id}`;
      return existing
        ? { ok: true, orderNumber: existing.order_number, alreadySubmitted: true }
        : { ok: false, error: "This quotation has already been accepted." };
    }
    const status = effectiveQuoteStatus(q.status, q.expires_at);
    if (status === "expired") return { ok: false, error: "This quotation has expired. Call us for an updated quote." };
    if (status !== "sent") return { ok: false, error: "This quotation is no longer available. Please contact us." };
    if (input.quoteVersion !== q.version) {
      return { ok: false, error: "This quotation was updated by our team while you were viewing it. Please reload the page and review the latest version." };
    }
    const vin = q.vin || input.vin;
    if (q.vin_required && !vin) return { ok: false, error: "A VIN is required for this part. Please enter your 17-character VIN." };

    const number = orderNumber();
    const vehicle = {
      year: q.vehicle_year, make: q.vehicle_make, model: q.vehicle_model,
      trim: q.vehicle_trim, engine: q.vehicle_engine, vin: vin || null,
    };
    const [order] = await tx<{ id: string }[]>`
      insert into orders (
        order_number, quote_id, quote_version, customer_id, part_name, sku, description, quantity,
        unit_price_cents, shipping_cents, tax_cents, discount_cents, total_cents, vehicle,
        contact_phone, billing_address, shipping_address, customer_notes, submitted_ip)
      values (
        ${number}, ${q.id}, ${q.version}, ${q.customer_id}, ${q.part_name}, ${q.sku}, ${q.description},
        ${q.quantity}, ${q.unit_price_cents}, ${q.shipping_cents}, ${q.tax_cents}, ${q.discount_cents},
        ${q.total_cents}, ${tx.json(vehicle)}, ${input.contactPhone},
        ${tx.json({ ...input.billing })}, ${tx.json({ ...input.shipping })}, ${input.notes || null}, ${meta.ip})
      returning id`;
    await tx`update quotes set status = 'accepted', accepted_at = now(), updated_at = now() where id = ${q.id}`;
    // A ticked box is a pending opt-in until the customer replies YES to the confirmation text.
    const sms = input.smsConsent
      ? await recordWebSmsOptIn(tx, {
          phone: input.contactPhone,
          customerId: q.customer_id,
          source: `web:quote-acceptance:${q.quote_number}`,
          ip: meta.ip,
          userAgent: meta.userAgent,
        })
      : "none";
    await audit(
      {
        actorType: "customer", actorId: q.customer_id, actorLabel: q.email, action: "quote.accepted",
        entityType: "order", entityId: order.id,
        details: { orderNumber: number, quoteNumber: q.quote_number, quoteVersion: q.version, totalCents: q.total_cents, sms },
        ip: meta.ip,
      },
      tx
    );
    return { ok: true, orderNumber: number, alreadySubmitted: false, notify: true };
  }).catch(async (err: { code?: string }) => {
    // A concurrent submission won the race on orders.quote_id — report the order it created.
    if (err?.code === "23505") {
      const [existing] = await db()<{ order_number: string }[]>`
        select o.order_number from orders o join quotes q on q.id = o.quote_id
        where q.token_hash = ${hashToken(token)}`;
      if (existing) return { ok: true as const, orderNumber: existing.order_number, alreadySubmitted: true };
    }
    throw err;
  });

  if (outcome.ok && "notify" in outcome && outcome.notify) await notifyOrderSubmitted(outcome.orderNumber);
  return outcome.ok
    ? { ok: true, orderNumber: outcome.orderNumber, alreadySubmitted: outcome.alreadySubmitted }
    : outcome;
}

async function notifyOrderSubmitted(number: string): Promise<void> {
  const [o] = await db()<{ email: string; first_name: string; last_name: string; part_name: string; quantity: number; total_cents: number; contact_phone: string }[]>`
    select c.email, c.first_name, c.last_name, o.part_name, o.quantity, o.total_cents, o.contact_phone
    from orders o join customers c on c.id = o.customer_id where o.order_number = ${number}`;
  if (!o) return;
  const lookup = `${siteUrl()}/orders?order=${encodeURIComponent(number)}`;
  await Promise.all([
    sendEmail({
      to: [o.email],
      subject: `Order request ${number} received — payment pending`,
      text: [
        `Hi ${o.first_name},`,
        "",
        `We received your order request ${number} for ${o.quantity} × ${o.part_name} (quoted total ${formatCents(o.total_cents)}).`,
        "Status: Order Request Submitted — Payment Pending.",
        "",
        "This is not an order confirmation yet. A Elite Enterprizes team member will review fitment, availability and shipping, then contact you to arrange payment. Your order is confirmed only after payment has been verified.",
        "We will never ask for your card number by email or text.",
        "",
        `Check status any time: ${lookup}`,
      ].join("\n"),
      html: emailLayout(
        `Order request ${number} received`,
        `<p>Hi ${escapeHtml(o.first_name)},</p>
         <p>We received your order request for <strong>${o.quantity} × ${escapeHtml(o.part_name)}</strong> (quoted total <strong>${formatCents(o.total_cents)}</strong>).</p>
         <p style="background:#fef3c7;border:1px solid #fcd34d;padding:12px;border-radius:6px"><strong>Status: Order Request Submitted — Payment Pending.</strong><br>This is not an order confirmation yet. Our team will review fitment, availability and shipping, then contact you to arrange payment. Your order is confirmed only after payment is verified.</p>
         <p style="font-size:13px;color:#52525b">We will never ask for your card number by email or text.</p>
         <p><a href="${escapeHtml(lookup)}" style="color:#e10600">Check your order status</a></p>`
      ),
    }),
    sendEmail({
      to: Array.from(new Set([NOTIFY.payments, NOTIFY.sales])),
      subject: `New order request ${number} — payment pending`,
      text: [
        `Order request ${number} was submitted from a customer quotation.`,
        `Customer: ${o.first_name} ${o.last_name} <${o.email}>, phone ${o.contact_phone}`,
        `Item: ${o.quantity} × ${o.part_name}`,
        `Quoted total: ${formatCents(o.total_cents)}`,
        "",
        "Next: review fitment/availability/shipping, collect payment through the approved provider, then record the verified payment in the admin dashboard.",
        `${siteUrl()}/admin/orders`,
      ].join("\n"),
    }),
  ]);
}
