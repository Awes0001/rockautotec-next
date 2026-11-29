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
| Processing / dispatch time | 1–3 business days | Shipping |
| Typical transit (contiguous US) | 2–7 business days | Shipping |
| Report wrong/damaged/missing parts within | 7 days of delivery | Shipping, Returns |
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
- "Hard-to-find parts? We can source it."
- Car-maker logos on the make tiles (trademark permission).
- Any PCI certification, processor approval, or RingCentral/TCR campaign approval.
- Call recording: Privacy says we will announce any recording; confirm whether calls are recorded.

## Legal review

These policies were written to be clear and consumer-protective and to avoid waiving statutory rights, but they
are not legal advice. Have a US attorney review the Terms, Privacy Policy (including state privacy laws such as
CCPA/CPRA if applicable), Return & Replacement, Refund, Warranty and SMS Terms before launch.
