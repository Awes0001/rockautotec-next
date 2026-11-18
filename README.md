# RockAutoTec

Website and operations dashboard for RockAutoTec LLC — a call-first, quote-confirmed
OEM and aftermarket auto parts sourcing business. Built with Next.js (App Router),
Tailwind CSS and Postgres.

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
cp .env.example .env.local      # fill in DATABASE_URL and RESEND_API_KEY
npm run db:migrate              # creates the tables (safe to re-run)
npm run staff:create -- --email owner@rockautotec.com --name "Owner Name" --roles owner
npm run dev
```

`staff:create` prompts for a password (12+ characters, letters and numbers). After the first
Owner exists, further agents are created in the dashboard at `/admin/staff`.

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
  method (web form / verbal / STOP), source, IP and wording version.
- Staff record verbal consent (after reading the script) and STOP opt-outs at `/admin/sms`.
- Policies: `/privacy` and `/terms#sms-terms`.

## Notes

- Catalog listings (`lib/catalog.ts`) describe part types × brands that can be sourced. They
  intentionally carry no prices, stock, ratings, OEM numbers or fitment — those are confirmed
  per customer in the quotation.
- Photos in `public/images` are from Unsplash under the Unsplash License (see `CREDITS.md`).
