# Rebrand: RockAutoTec → Elite Enterprizes (public brand)

Started December 10, 2026. Public brand: **Elite Enterprizes** (exact spelling). Legal entity until the
Wyoming name amendment is accepted: **RockAutoTec LLC**. Domain unchanged: rockautotec.com.

`lib/business.ts` holds the brand (`name`), the legal entity (`legalName`), the former brand
(`formerName`) and the identity line shown in the footer, About, Contact and emails:
"Elite Enterprizes is a brand name used by RockAutoTec LLC, a Wyoming limited liability company."
`tests/rebrand.test.mts` fails if the old brand, an email address or the registered-office address
reappears in a page or component.

## Where "RockAutoTec" still appears, and why

| Where | Why it stays |
| --- | --- |
| "RockAutoTec LLC" in Privacy Policy, Terms, SMS Terms, SMS consent wording, footer/About/Contact identity line, emails, schema.org `legalName` | Legal entity name. Must stay accurate until the Wyoming amendment is accepted. |
| "formerly RockAutoTec" in Privacy Policy and Terms; schema.org `alternateName` | Lets customers, card issuers and Google connect the old and new names. |
| Domain `rockautotec.com` (canonical URLs, sitemap, redirects, IndexNow, email sender domain `orders@rockautotec.com`) | The new domain has not been bought; domain changes are out of scope. |
| `support@rockautotec.com` in `lib/business.ts` and `lib/server/email.ts` | Internal inbox for staff notifications. |
| `support@rockautotec.com` in the Privacy Policy, "Advertising & Measurement" section | Opt-out address for hashed ad-measurement sharing (owner decision, Dec 17, 2026). The only email shown on the website. |
| `registeredOffice` in `lib/business.ts` | Kept as a record; not shown on the website. |
| Code identifiers (`package.json` name, `__rockautotecSql`, `RockAutoTec-IndexNow` user agent, repository name) | Internal only. |
| Database records (orders, quotes, consent records, reviews written by customers), git history, `db/migrations/0001_initial.sql` comments | Historical records; must not be rewritten. |
| `docs/seo/*`, `README.md` | Internal working documents written before the rebrand. |

## Owner actions outside the code

1. **SMS (RingCentral / TCR):** the campaign was registered with DBA "Rock auto tec". The website and
   SMS wording now say Elite Enterprizes (RockAutoTec LLC). Update the brand DBA and the campaign's
   sample messages / opt-in description to "Elite Enterprizes" in RingCentral, otherwise the campaign
   may be rejected or suspended for a brand mismatch. Consent wording version is now `2026-12-10`.
2. **Vercel env `EMAIL_FROM`:** if set, it overrides the new default sender name. Change it to
   `Elite Enterprizes <orders@rockautotec.com>`.
3. **Google Ads:** keep the verified advertiser (legal) name. Update the ads' *business name* and
   *business logo* assets to Elite Enterprizes, and ad text that says RockAutoTec, so ads match the
   landing pages (Google's business-name and misrepresentation policies). Do not change the
   verification identity until the LLC name change is accepted.
4. **Payment provider / merchant account:** update the public business name (DBA) and, if possible,
   the card statement descriptor, so customers recognise charges (reduces disputes). Check whether the
   provider requires an email address or address on the website; the site now shows phone and forms only.
5. **Google Search Console / Business profiles:** no action needed for the brand on the same domain.
   Rename the Facebook and LinkedIn pages to Elite Enterprizes.
6. **Trademark:** run a USPTO search for "Elite Enterprizes" before investing in the new name.

## After the Wyoming name amendment is accepted

- `lib/business.ts`: `legalName` → the new legal name; review `identityLine` and `formerName`.
- Privacy Policy, Terms, SMS Terms: legal name, "formerly" notes; bump the policy dates.
- `lib/sms-consent.ts`: consent wording and `SMS_CONSENT_VERSION`.
- TCR brand (legal name and EIN record), payment provider, Google Ads advertiser verification, bank.

## When the new domain is bought

- Point the domain to Vercel; make it primary; 301-redirect every rockautotec.com URL path-for-path
  (keep the old domain registered for years).
- Update `BUSINESS.siteUrl`, `lib/public-origin.ts` (`PRODUCTION_ORIGINS`), `next.config.ts` redirects,
  IndexNow `SITE_HOST` and its key file, `public/robots.txt`, `.env` `SITE_URL`, email sender domain
  (Resend DNS: SPF/DKIM), SMS consent "visit www…" text.
- Search Console: add the new Domain property and use the Change of Address tool; submit the new
  sitemap. Bing Webmaster: site move. Update GA4 stream URL, Google Ads final URLs, GTM triggers that
  match the hostname, Clarity project URL.
- Update profile links (Facebook, LinkedIn) and any directory listings.
