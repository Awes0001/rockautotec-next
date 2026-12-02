# Owner confirmations needed before launch

Policy numbers live in `lib/policy.ts`; changing a value there updates every policy page.

## Required for launch (payment processors and card networks commonly require these on the website)

| # | Item | Where it appears | Current state |
| --- | --- | --- | --- |
| 1 | Registered business mailing address | Contact page, Terms, Privacy (`POLICY.mailingAddress`) | **Not provided — not shown.** Most processors require a physical business address on the site. |
| 2 | Customer service hours and time zone | Contact, Shipping (`POLICY.businessHours`) | Not provided — pages say "during business hours". |
| 3 | State of organization / governing law for the Terms | Terms → General | Not stated (we did not invent one). |
| 4 | Payment provider and method (Kurv / other; payment link vs. virtual terminal) | docs/payment-and-refund-procedure.md | Not confirmed. Determines PCI self-assessment scope. |
| 5 | Logo file (SVG or high-resolution PNG) | Header, footer | Text wordmark in use. |
| 6 | Neon `dev` connection strings in `.env.local` (`DATABASE_URL`, `DATABASE_URL_UNPOOLED`) | Database | Not set — dashboard, quotes and order lookup stay off until set. |

## Policy figures to confirm (currently published as written)

| Setting | Value | Page(s) |
| --- | --- | --- |
| Processing / dispatch time | Not published — stated per quotation (no supplier dispatch records yet) | Shipping |
| Typical transit (contiguous US) | Not published — stated per quotation | Shipping |
| Report wrong/damaged/missing parts within | 7 calendar days after delivery | Shipping, Returns, Contact |
| Change-of-mind return window | 30 days of delivery | Returns, Contact FAQ |
| Ship authorized return back within | 14 days of RMA | Returns |
| Maximum restocking fee (only if disclosed in the quote) | 20% | Returns, Refunds |
| Refund issued within | 5 business days of approval | Refunds |
| Open carrier trace after | 5 business days without tracking update | Shipping |
| First response target | 1 business day | Shipping, Contact |
| Escalation decision target | 5 business days | Contact |
| Record retention | up to 7 years | Privacy |

## Claims we did NOT publish (need confirmation first)

- "Live experts ready to help" (we say "Talk to a parts specialist").
- Genuine/OEM guarantee, "100% guaranteed", expedited shipping, LTL freight & protective crating, OEM inventory.
- Manufacturing solutions, bulk orders programme, dealer accounts, resources section.
- ~~"Hard-to-find parts? We can source it."~~ — **now shown on the homepage** (it is in the owner's reference
  design). Please confirm the wording; the supporting text says a specialist checks the supplier network and quotes.
- ~~Car-maker logos on the make tiles~~ — **now shown** in the make slider, pending owner/legal sign-off (see below).
- Any PCI certification, processor approval, or RingCentral/TCR campaign approval.
- Call recording: Privacy says we will announce any recording; confirm whether calls are recorded.

## Legal review

These policies were written to be clear and consumer-protective and to avoid waiving statutory rights, but they
are not legal advice. Have a US attorney review the Terms, Privacy Policy (including state privacy laws such as
CCPA/CPRA if applicable), Return & Replacement, Refund, Warranty and SMS Terms before launch.

## Vehicle-make logos and photography (added 2026-11-29)

- **Make logos on the homepage slider — owner/legal sign-off needed before launch.** The 30 logo files come from
  Wikimedia Commons, where they are hosted as copyright-free (public domain or CC). They are still trademarks of
  the vehicle manufacturers. They are used only to identify the make a customer is shopping for, with a visible
  "not affiliated" notice. To switch to text wordmarks only, set `SHOW_MAKE_LOGOS = false` in
  `components/home/make-marquee.tsx`.
- **Part photos:** 89 of 110 part types have a genuine, licensed photo (credited on /credits and in
  public/images/CREDITS.md). These 21 still show "Photo available on request" and need supplier/manufacturer
  product images: Brake Hoses, Brake Hardware, Wheel Bearings, Engine Mounts, Fuel Pumps, Fuel Tanks, Fuel System
  Hoses, Exhaust Gaskets & Seals, Lighting Detailing Products, Hood Parts, Body Panels, Body Window Parts,
  Body Pumps, Performance Electronics, Towing Mirrors, Heating Components, Blower Motors, Axles, Drain Hardware,
  Fuel Filters (maintenance), Transmission Filters.

## Customer reviews (added 2026-11-29)

- Migration `db/migrations/0003_customer_reviews.sql` (additive: one new table) must be applied to Neon with
  `npm run db:migrate` before the review form can store submissions. So far it has only been applied to the local
  test database.
- Reviews are published only after staff approval (Owner or Sales Agent → Dashboard → Reviews). Publish genuine
  critical reviews too; never edit a customer's words or post reviews on a customer's behalf (FTC rule on fake and
  suppressed reviews).
- "Verified purchase" is set automatically and only when the order number and email match a paid order that has
  shipped or been delivered. Staff can remove the badge but cannot add it.
