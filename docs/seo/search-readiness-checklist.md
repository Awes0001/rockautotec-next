# Google and Bing search readiness checklist

**Status:** nothing below has been verified yet. Tick items only once you have actually completed them.

## 1. Google Search Console: verify the domain

- [ ] Go to https://search.google.com/search-console, click **Add property** and choose **Domain**. Enter `rockautotec.com`, without `www` or `https`. A domain property covers www, the apex, http and https.
- [ ] Copy the `google-site-verification=…` TXT record Google shows you.
- [ ] Add it as a **TXT** record on the root (`@`) of `rockautotec.com` wherever the domain's DNS is managed (your registrar, or Vercel if Vercel hosts the DNS). Don't change the existing A, CNAME or MX records.
- [ ] Click **Verify** in Search Console. DNS can take from a few minutes to a few hours.
- [ ] Optional: add a second user, so access isn't tied to one account.

## 2. Submit the sitemap

- [ ] After this branch is deployed, open https://www.rockautotec.com/sitemap.xml and check that it lists 74 URLs, all starting `https://www.rockautotec.com/`, with no `/part/` or `/brand/` URLs. Twelve of them are the part-type landing pages under `/category/<category>/<part-type>`, and six are the guides hub and guides under `/guides`.
- [ ] In Search Console, go to **Sitemaps**, enter `sitemap.xml` and click **Submit**.
- [ ] After a few days, check that the status is **Success** and that "Discovered pages" roughly matches the sitemap.
- robots.txt already points to the sitemap (`public/robots.txt`).

## 3. URL Inspection and indexing requests

- [ ] Use **URL Inspection** on the home page, `/parts`, `/fleet`, `/fitment` and the six category pages that have guides (brakes, suspension, engine, cooling, electrical, drivetrain).
- [ ] For each one, check the following under "Page indexing":
  - "User-declared canonical" equals the URL itself.
  - The page is "Indexing allowed".
- [ ] Click **Test live URL**, then **Request indexing**. Google limits how many requests you can make per day, so prioritize the most important pages. The sitemap handles the rest.
- [ ] Inspect one `/part/…` URL and one `/brand/…` URL and confirm each shows "Excluded by 'noindex' tag". That's expected.
- [ ] Inspect one `/admin/login` URL and confirm it's blocked or noindex.

## 4. Page indexing report (check weekly for the first two months)

- **Pages report:** expect `/part/` URLs under "Excluded by 'noindex' tag" and filtered URLs under "Alternate page with proper canonical tag". Both are intended.
- **Investigate:**
  - "Crawled – currently not indexed" on category pages. This usually means the content is too thin, so extend that page's guide.
  - Any "Server error (5xx)" entries.
  - "Duplicate, Google chose different canonical".

## 5. Core Web Vitals

- [ ] In Search Console, open **Experience → Core Web Vitals**. Data appears only once the site has enough Chrome traffic, which can take weeks.
- [ ] Meanwhile, run https://pagespeed.web.dev on the home page and one category page, on mobile. Targets: LCP under 2.5 s, INP under 200 ms, CLS under 0.1.
- [ ] In Vercel, you can enable **Speed Insights** for real-user data. It's a project setting and may be a paid feature, so decide before enabling it.

## 6. Bing Webmaster Tools

- [ ] Go to https://www.bing.com/webmasters and sign in. Choose **Import from Google Search Console**; this verifies the site and imports the sitemap in one step.
- [ ] If you can't import, add `https://www.rockautotec.com`, verify with the DNS CNAME or meta tag that Bing provides, and submit `https://www.rockautotec.com/sitemap.xml`.
- Bing also feeds DuckDuckGo and Yahoo results.

## 7. Google Analytics: organic traffic reporting

- [ ] Confirm that GA4 is receiving data. The site loads GA4 (`G-QMTF5JVRYW`) and the Google Ads tag through `components/analytics.tsx` on all public pages. Check **Realtime** while you browse the live site.
- [ ] In GA4, go to **Admin → Product links → Search Console links** and link the property. This adds the Search Console reports under **Reports → Search Console**.
- [ ] To see organic traffic, open **Reports → Acquisition → Traffic acquisition** and filter on "Session default channel group = Organic Search".
- [ ] Mark `generate_lead` as a **key event** (Admin → Data display → Events, or Key events), so organic leads are counted, not just visits. The site sends it when a quote request or message is accepted. `phone_call_click` can be a second key event. See `measurement-plan.md`.

## 8. After launch, monthly

- Search Console **Performance** report: impressions and clicks for category pages, the queries they show for, and pages with high impressions but low click-through. Improve those pages' titles and descriptions.
- Re-check the Page indexing report and the sitemap status.
- Publish the next guide from `content-plan.md` only after the previous one has been live for 4–8 weeks.
