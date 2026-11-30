# RockAutoTec

Website and operations dashboard for RockAutoTec LLC — a call-first, quote-confirmed
OEM and aftermarket auto parts sourcing business. Built with Next.js (App Router),
Tailwind CSS and Postgres (Neon).

## How the business flow works

1. Customers browse the catalog, call 1-844-408-3004, or submit a quote request
   (`/#check-availability`, `/contact`, `/fleet`). Requests are stored and emailed to support.
2. Staff build a customer-specific quotation in `/admin/quotes` and send a private link
   (`/quote/<token>`). Only a SHA-256 hash of the token is stored.
3. The customer reviews the quote, confirms quantity and vehicle, enters billing/shipping,
   and submits an **order request** ("Order Request Submitted — Payment Pending").
4. A Payment Agent collects payment through the payment provider (Kurv), then records the
   verified transaction reference. No card data ever touches this app.
5. Once paid, the order is confirmed; Shipping Agents add carrier + tracking. Customers can
   check status at `/orders` with their order number and email.

## Setup

```bash
npm install
cp .env.example .env.local      # fill in DATABASE_URL, DATABASE_URL_UNPOOLED and RESEND_API_KEY
npm run db:migrate              # applies db/migrations/*.sql once each (safe to re-run)
npm run staff:create -- --email owner@rockautotec.com --name "Owner Name" --roles owner
npm run dev
```

`staff:create` prompts for a password (12+ characters, letters and numbers). After the first
Owner exists, further agents are created in the dashboard at `/admin/staff`.

### Database (Neon)

- Create a Neon branch for development and previews (e.g. `dev`); keep the main branch for production.
  Run migrations on `dev` and test there before running them on production.
- `DATABASE_URL` is the **pooled** connection string (host contains `-pooler`) used by the site.
  `DATABASE_URL_UNPOOLED` is the **direct** string used by `db:migrate` and `staff:create`.
- Connections to any non-local database always use TLS.
- Keep Neon's **Data API disabled**. The app connects with its own credentials and does not use row-level
  security, so the tables must not be exposed through a public API.
- Migrations are append-only: never edit a migration that has been applied anywhere. Add a new numbered file.
  The runner takes a lock so two runs can't overlap, and prints only the host and database name.

### Roles

| Role | Can |
| --- | --- |
| Owner / Admin | Everything, including agents and the audit log |
| Sales Agent | Requests, customers, vehicles, quotations, SMS consent |
| Payment Agent | Record verified payments/refunds, confirm or cancel orders |
| Order / Shipping Agent | Fulfilment status, carrier and tracking |

Permissions are enforced on the server in every page and server action (`lib/roles.ts`,
`requireStaff` in `lib/server/auth.ts`), and the database itself refuses to mark an unpaid
order confirmed, shipped or delivered.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / server |
| `npm run lint` · `npm run typecheck` | ESLint · TypeScript |
| `npm test` | Unit tests for money, order/quote state rules, roles, validation, consent text, passwords |
| `npm run db:migrate` | Apply `db/migrations/*.sql` |
| `npm run staff:create` | Create a staff account |

## SMS (RingCentral TCR) compliance

- Every form that collects a phone number has a separate, optional, unchecked SMS checkbox
  (`components/sms-consent-checkbox.tsx`). The wording lives in `lib/sms-consent.ts`; bump
  `SMS_CONSENT_VERSION` whenever it changes.
- Consents and opt-outs are stored in the append-only `sms_consent_events` table with time,
  method (web form / verbal / text reply / STOP), source, IP and wording version. The wording and
  version are set by the server.
- **Double opt-in for web forms.** A ticked box is stored as *pending confirmation*. Staff send the
  single confirmation text shown at `/admin/sms` from RingCentral; only when the customer replies YES,
  and the agent records that reply (text, received time and optional RingCentral reference, after
  checking it in RingCentral), does the number become *opted in*. Pending numbers must not receive any
  other texts. Opt-ins not confirmed within 30 days expire.
- Staff record verbal consent (after reading the script) and STOP opt-outs at `/admin/sms`.
- The public form APIs accept only JSON from the site's own origins, ignore submissions that fill the
  hidden honeypot field, and record at most 3 web opt-ins per number per day.
- Policies: `/privacy` and `/terms#sms-terms`.

## Notes

- Catalog listings (`lib/catalog.ts`) describe part types × brands that can be sourced. They
  intentionally carry no prices, stock, ratings, OEM numbers or fitment — those are confirmed
  per customer in the quotation.
- Photos in `public/images` are from Unsplash under the Unsplash License (see `CREDITS.md`).
