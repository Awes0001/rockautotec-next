# Organic content plan

**Goal:** a small number of genuinely useful pages that answer the questions real US buyers ask before ordering parts: mechanics, repair shops, fleet managers and vehicle owners. This plan does not involve mass-generated articles.

## Ground rules for every page

- Write only general, checkable automotive knowledge, or facts about how RockAutoTec actually works (a sourcing desk; fitment, price and availability confirmed in an individual quote; no own warehouse).
- Never state prices, stock, delivery times, OEM or interchange numbers, ratings, company history or guarantees unless the owner has confirmed them in writing (see `docs/owner-confirmations.md`).
- Every page needs a clear next step (request a quote, or call) and links to the matching category pages.
- Have someone with hands-on parts or repair experience review the page before publishing. Note the reviewer internally.
- Publish one page, then measure its impressions and clicks in Search Console over 4–8 weeks before writing the next in the same area.

## Already published on this branch

Each of these category pages now has a fitment guide ("Getting the right … parts" plus "What to send for an accurate quote"). The guides are in `lib/category-content.ts`.

| Topic | Page |
| --- | --- |
| Brake parts | `/category/brakes` |
| Suspension parts | `/category/suspension` |
| Engine parts | `/category/engine` |
| Cooling system parts | `/category/cooling` |
| Electrical parts | `/category/electrical` |
| Transmission and drivetrain | `/category/drivetrain`. The catalog has no separate transmission category, so the guide explains that transmission parts are requested with the VIN and transmission code. |

**SEO Priority 2 (December 2026):** the other ten categories now have a guide too: fuel system, ignition, exhaust, lighting, body parts, tires and wheels, performance, towing and hauling, A/C and heating, and filters and maintenance. Each also has:

- a header summary;
- "What's in this category", which explains every catalog part type in that category (`tests/seo-content.test.mts` checks the list against `lib/catalog.ts`);
- "Before you buy", with compatibility, legal (for example CARB for converters and performance parts, FMVSS 108 for lighting, EPA Section 609 for A/C) and diagnosis points;
- "Useful pages" links to related part-type landing pages and policy sections.

The tests require at least 250 words per guide, no repeated sentences across guides and landing pages, valid links and no stock, price, shipping-time or guarantee claims. Like the landing pages, these guides should be read by someone with hands-on repair experience. Nothing on the site claims they have been.

**SEO Priority 3 (December 2026):** the 26 vehicle-make pages (`lib/makes.ts`) each have two paragraphs of make-specific copy, a "What to send for a quote" list and related makes. The copy states facts about each make's lineup and what decides fitment, never that parts are interchangeable or in stock. No model years are shown, because none have been verified per model. `tests/make-pages.test.mts` checks lengths, unique wording, banned claims, links and that only US-market models are listed. Add a model only after checking it in NHTSA vPIC.

There are also 12 part-type landing pages with their own copy, in `lib/part-type-content.ts`: brake pads, brake rotors, brake calipers, shocks, struts, control arms, ball joints, wheel bearings, alternators, starters, radiators and thermostats. See `indexing-strategy.md`. Add more part types only when there's genuine content for them, and keep each one at 250 words or more of copy written for that page.

## Published guides (December 2026)

Five guides are live under `/guides`. The content is in `lib/guides.ts` and the tests in `tests/guides.test.mts`. They cover items 1, 2, 4, 6 and 7 in the table below.

| Guide | URL | Matching US query patterns (Google Autocomplete, December 4, 2026) |
| --- | --- | --- |
| OEM vs aftermarket parts: how to choose | `/guides/oem-vs-aftermarket-parts` | "oem vs aftermarket parts", "oem parts meaning", "aftermarket parts meaning" |
| Finding car parts by VIN | `/guides/parts-by-vin` | "car parts by vin number", "auto parts by vin", "how to find vin number on car", "part number lookup by vin" |
| Brake job parts checklist | `/guides/brake-job-parts-checklist` | "brake pads and rotors", "brake calipers sticking" |
| Engine overheating: which parts to check | `/guides/engine-overheating-parts-to-check` | "thermostat replacement", "radiator hose", "radiator flush" |
| Won't start? Battery, alternator or starter | `/guides/car-wont-start-battery-alternator-starter` | "alternator replacement", "starter solenoid", "starter relay" |

- **Review status:** all five are marked `pending-mechanic-review` internally. Have someone with hands-on repair experience read the brake, overheating and no-start guides, then change `reviewStatus`. Don't add a "reviewed by" line until that has happened.
- **Sources:** the warranty statements cite the FTC, and the VIN statements cite 49 CFR Part 565.
- **Item 2:** it became a guide instead of an expansion of `/fitment`, because `/fitment` is mainly the fitment-guarantee policy. `/fitment` now links to the guide.

## Next pages, in priority order

| # | Working title | Target searches (examples) | Format | What makes it genuinely useful | Owner input needed |
| --- | --- | --- | --- | --- | --- |
| 1 | OEM vs aftermarket parts: how to choose | "oem vs aftermarket parts", "are aftermarket brake pads ok" | Guide at `/guides/oem-vs-aftermarket` | Definitions (OEM, OE-supplier/OES, aftermarket, remanufactured); when each makes sense (warranty and lease work, safety systems, older vehicles, fleets); how insurance and warranty can affect the choice; how RockAutoTec quotes both options. | Whether quotes routinely offer both options. |
| 2 | How VIN-based fitment checking works | "how to find parts by vin", "what does vin tell you about parts" | Expand the existing `/fitment` page rather than adding a new one | What the VIN does and doesn't identify (for example, the 8th character is often the engine on US vehicles; options and production-date splits may need a build sheet); where to find the VIN; when photos or the old part number are needed. | None. This is general knowledge plus the existing process. |
| 3 | Parts sourcing for repair shops and fleets | "fleet parts supplier", "parts sourcing for repair shops" | Expand `/fleet` | How a shop or fleet sends multi-vehicle requests; what information speeds up a quote; how quotes, payment and tracking work. | Volume terms, accounts and invoicing are **only** if they're real. Don't publish account or net-terms claims unless they exist. |
| 4 | Brake job parts checklist | "what parts do i need for a brake job" | Guide linked from `/category/brakes` | Pads, rotors (replace or resurface), hardware kits, fluid; front versus rear; signs that calipers or hoses also need replacing. | Mechanic review. |
| 5 | Timing belt / chain replacement: what's in a kit | "timing chain kit what's included" | Guide linked from `/category/engine` | Interference versus non-interference engines; why tensioners, guides and water pumps are often replaced together. | Mechanic review. |
| 6 | Diagnosing an overheating engine: parts to check | "car overheating which part" | Guide linked from `/category/cooling` | Thermostat, radiator, fan, water pump, hoses and coolant type, each with the symptoms that point to it. Recommend diagnosis first. | Mechanic review. |
| 7 | Alternator vs battery vs starter: which part failed? | "alternator or battery", "car won't start clicking" | Guide linked from `/category/electrical` | Symptom-based checks a shop or owner can do, plus what details to send for a quote (amperage, group size, start-stop). | Mechanic review. |

**Status:** items 1, 2, 4, 6 and 7 are published. Next:

1. Item 5 (timing kits): published Dec 6, 2026 as `/guides/timing-belt-chain-kit`, pending mechanic review. Also published that day: `/guides/catalytic-converter-replacement` and `/guides/fleet-parts-by-vin`.
2. Item 3 (expand `/fleet`), once account terms are decided.
3. "Shocks vs struts" and "wheel bearing noise", which both appear in autocomplete. The shocks, struts and wheel-bearing landing pages partly answer them already, so extend those pages rather than adding near-duplicate guides.

## What not to do

- Don't create pages for every combination of make, model and part type, such as "Ford F-150 brake pads". Without real fitment data they'd be thin doorway pages.
- Don't publish "best brake pads 2027"-style roundups that would need product testing we haven't done.
- Don't add FAQ structured data to pages unless the questions and answers are visible on the page. Google currently shows FAQ rich results only for government and health sites anyway.

## Technical notes for new guides

- Add a route under `app/guides/[slug]/page.tsx` with its own `title`, `description` and canonical, plus a `BreadcrumbList` built with `breadcrumbJsonLd()` from `lib/seo.ts`.
- Add each published guide to `STATIC_PATHS` in `app/sitemap.ts`.
- `Article` schema is fine on guides if the author or reviewer and the publish date are shown on the page.
