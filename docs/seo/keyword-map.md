# Keyword-to-page map

**Source:** Google Autocomplete (US, English), collected on December 4, 2026 from 35 seed terms. The raw data is in `data/google-autocomplete-us-2026-12-04.json`.

**What this data is and isn't:** autocomplete shows queries that real people type, but not how often. **No search volumes are recorded here**, because none have been verified. To add volumes, use one of these:

- **Google Search Console → Performance:** best, because these are queries the site already appears for.
- **Google Ads Keyword Planner:** available in the existing Ads account; its ranges are approximate.

Record the source and date next to any figure you add.

## How the site maps to search intent

| Intent | Example queries (autocomplete) | Page type | Pages |
| --- | --- | --- | --- |
| Make-level parts | "ford parts online", "toyota parts online", "honda parts oem", "bmw parts catalog", "tesla parts online" | Make page | `/make/[make]` (26) |
| Category | "brake pads and rotors", "truck parts online", "aftermarket parts for trucks" | Category page | `/category/[slug]` (16) |
| Part type | "brake calipers", "struts", "control arms", "wheel bearing hub assembly", "alternator", "radiator hose", "cv axle assembly" | Part-type landing page | `/category/[slug]/[type]` (12) |
| Research / how-to | "oem vs aftermarket parts", "how to find vin number on car", "brake calipers sticking", "wheel bearing noise", "struts vs shocks", "fuel pump symptoms" | Guide | `/guides/[slug]` (33) |
| Lookup by VIN or part number | "car parts by vin number", "auto parts by vin number search", "part number lookup by vin", "vin number parts finder" | Guide + quote form | `/guides/parts-by-vin`, `/fitment`, home page quote form |
| Business buyers | "fleet parts", "fleet parts online", "fleet parts and service" | Service page | `/fleet` |
| Transactional with "near me" | "brake pads near me", "truck parts near me", "ford parts near me" | none | Not targeted. RockAutoTec has no public store, so "near me" queries expect a local business it can't honestly claim to be. |
| Cost queries | "alternator replacement cost", "brake pads and rotors replacement cost", "struts replacement cost" | none | Not targeted. Answering them needs real prices, which aren't published. |

## Page-by-page targets

The primary target is the phrase the title and H1 are built around. Secondary phrases should appear naturally in the copy, never stuffed.

| Page | Primary target | Secondary / supporting |
| --- | --- | --- |
| `/` | OEM and aftermarket auto parts | auto parts quote, car parts by VIN number |
| `/parts` | auto parts categories | shop by vehicle make |
| `/make/ford` (and the other 25) | Ford parts | Ford parts online, Ford OEM and aftermarket parts, model names (F-150 parts, Explorer parts …) |
| `/category/brakes` | brake parts | brake pads and rotors, brake calipers, ABS sensors |
| `/category/suspension` | suspension and steering parts | struts and shocks, control arms and ball joints |
| `/category/electrical` | alternators, starters and electrical parts | batteries, sensors |
| `/category/cooling` | cooling system parts | radiator hose, thermostat, fan clutch |
| `/category/drivetrain` | drivetrain parts | CV axle, differential, transfer case |
| `/category/brakes/brake-pads` | brake pads | front brake pads, rear brake pads |
| `/category/brakes/brake-rotors` | brake rotors | brake pads and rotors |
| `/category/brakes/brake-calipers` | brake calipers | brake calipers sticking |
| `/category/suspension/struts` | struts | strut assembly, struts vs shocks |
| `/category/suspension/shocks` | shock absorbers | struts and shocks |
| `/category/suspension/wheel-bearings` | wheel bearing and hub assembly | wheel bearing noise |
| `/category/electrical/alternators` | alternators | remanufactured alternator, alternator pulley |
| `/category/electrical/starters` | starter motors | starter for car, remanufactured starters |
| `/category/cooling/radiators` | radiators | radiator cap |
| `/category/cooling/thermostats` | engine thermostats | thermostat housing, thermostat replacement |
| `/guides/oem-vs-aftermarket-parts` | OEM vs aftermarket parts | OEM parts meaning, aftermarket parts meaning, does aftermarket void warranty |
| `/guides/parts-by-vin` | car parts by VIN number | how to find VIN number on car, part number lookup by VIN |
| `/guides/brake-job-parts-checklist` | brake job parts | brake pads and rotors, brake calipers sticking |
| `/guides/engine-overheating-parts-to-check` | engine overheating causes | thermostat replacement (radiator hose moved to its own guide, Dec 29, 2026) |
| `/guides/car-wont-start-battery-alternator-starter` | car won't start battery or alternator | car won't start clicking (starter solenoid and starter relay moved to their own guide, Dec 29, 2026) |
| `/guides/wheel-bearing-noise` | wheel bearing noise | wheel bearing hub assembly, wheel bearing replacement |
| `/guides/shocks-vs-struts` | struts vs shocks | struts and shocks, strut assembly |
| `/guides/sticking-brake-caliper` | brake calipers sticking | brake calipers replacement, brake calipers and rotors |
| `/guides/fuel-pump-failure-symptoms` | fuel pump symptoms | fuel pump relay, fuel pump control module, fuel pump module |
| `/guides/engine-code-from-vin` | engine code from VIN | engine number from VIN, part number lookup by VIN |
| `/guides/cv-axle-clicking-noise` | CV axle clicking noise | cv axle boot, cv axle replacement, cv axle assembly |
| `/guides/control-arm-bushings` | control arm bushings | control arms and ball joints, control arms replacement |
| `/guides/headlight-assembly-replacement` | headlight assembly replacement | headlight assembly, headlight assembly parts |
| `/guides/discontinued-brand-parts` | parts for discontinued car brands | pontiac parts, oldsmobile parts, mercury parts, saturn parts |
| `/guides/classic-car-parts-nos-reproduction` | classic car parts | NOS parts, reproduction parts, restoration parts |
| `/guides/catalytic-converter-replacement` | catalytic converter replacement | oem vs aftermarket catalytic converter, CARB legal catalytic converter |
| `/guides/timing-belt-chain-kit` | timing chain kit what's included | timing belt kit, timing belt kit with water pump, interference engine |
| `/guides/fleet-parts-by-vin` | fleet parts by VIN | fleet parts specialist, fleet parts online |
| `/guides/oem-vs-aftermarket-spark-plugs` | oem vs aftermarket spark plugs | spark plug heat range, misfire after spark plug change |
| `/guides/squealing-serpentine-belt-tensioner` | alternator belt squeal | alternator belt, alternator pulley, serpentine belt tensioner |
| `/guides/oem-part-number-lookup` | part number lookup | part number lookup gm / toyota / honda / chevy, superseded part number |
| `/guides/oem-vs-aftermarket-oil-air-filters` | oem vs aftermarket oil filter | oem vs aftermarket air filter, oem vs aftermarket engine air filter |
| `/guides/remanufactured-vs-new-alternator-starter` | remanufactured vs new alternator | rebuilt starter motor, remanufactured starters, core charge |
| `/guides/tpms-sensor-replacement` | TPMS sensor replacement | TPMS light flashing, tire pressure sensor relearn |
| `/guides/thermostat-housing-leak` | thermostat housing leak | thermostat housing, thermostat housing replacement |
| `/guides/radiator-fluid-coolant-types` | radiator fluid | radiator flush, coolant types, antifreeze vs coolant |
| `/guides/read-oem-parts-diagram` | parts diagram | ford parts diagram, f150 parts diagram, chevy silverado parts diagram, ram 1500 parts diagram, jeep wrangler parts diagram |
| `/guides/starter-solenoid-vs-starter-relay` | starter solenoid | starter relay, starter solenoid vs relay |
| `/guides/radiator-hose-replacement` | radiator hose | upper vs lower radiator hose, radiator hose leak |
| `/guides/wheel-bearing-grease-repacking` | wheel bearing grease | repacking wheel bearings, tapered roller bearings, trailer wheel bearings |
| `/fleet` | fleet parts supplier | fleet parts online, parts sourcing for repair shops |

## Rules

- **One primary target per page.** If two pages compete for the same query in Search Console, merge or differentiate them; don't add a third.
- **No make × model × part pages** (for example "Ford F-150 brake pads") without real fitment data. They'd be thin doorway pages. See `content-plan.md`.
- **Model names live on make pages** ("F-150 parts" belongs to `/make/ford`). Per-model pages need unique, verified model content first.
- **Recheck every quarter:** re-run the autocomplete collection for the same seeds and compare.


**Note (Dec 6, 2026):** the two discontinued/classic guides target the niche in `content-plan.md`; their keywords are not from the autocomplete file and have no recorded volumes yet. Check them in Search Console after indexing.

**Note (Dec 6, 2026, weekly run):** Search Console returned no queries in positions 8–50 for the last 3 months, so topics came from autocomplete and `content-plan.md`. "catalytic converter replacement" and "oem vs aftermarket catalytic converter" are in the autocomplete file; "timing chain kit what's included" is item 5 of the content plan; "fleet parts specialist" / "fleet parts online" are in the autocomplete file. `/fleet` keeps "fleet parts supplier"; the guide targets the how-to intent. No volumes recorded.

**Note (Dec 8, 2026, weekly run):** Search Console (last 3 months, positions 8–50) again showed only misspelled brand queries ("rockauto", "rock auto", "rocjauto"), so topics came from the autocomplete file: "oem vs aftermarket spark plugs" (seed "oem vs aftermarket"), "alternator belt" and "alternator pulley" (seed "alternator"), and "part number lookup" with its make variants (seed "part number lookup"). `/guides/parts-by-vin` keeps "part number lookup by vin"; the new lookup guide targets the general and make-specific forms plus supersessions. No volumes recorded.

**Note (Dec 15, 2026, weekly run):** Search Console (Sep 12 – Dec 12, 2026, all positions) still shows mostly misspelled brand queries, plus a few non-brand ones with impressions: "remanufactured alternator(s)" (7), "rebuilt starter motor" (5), "rebuilt alternators for sale" (2), "remanufactured starters" (1) and "rockauto tpms sensor" (1). The filters guide comes from the autocomplete file (seed "oem vs aftermarket": "oil filter", "air filter", "engine air filter"). `/category/electrical/alternators` keeps "remanufactured alternator" as a secondary target; the new guide targets the comparison intent ("remanufactured vs new") and core charges. TPMS has no autocomplete row; it was chosen as a symptom-to-part guide for a catalog part type. "front brake calipers" (14) and "rear brake pads" (5) were skipped: the caliper, pad and rotor landing pages and the brake-job checklist already cover them. No volumes recorded.

**Note (Dec 22, 2026, weekly run):** Search Console (Sep 19 – Dec 19, 2026, all positions) again showed mostly misspelled brand queries. Non-brand queries with impressions ("front brake calipers" 25, "front calipers" 17, "remanufactured alternator" 11, "oem alternative filters" 8, "rear brake pads" 5, "brake rotor" 7) are already covered by landing pages and existing guides, so topics came from the autocomplete file: "thermostat housing" (seed "thermostat"), "radiator flush" and "radiator fluid" (seed "radiator"), and the "parts diagram" variants of the Ford, F-150, Silverado, Ram 1500 and Jeep Wrangler seeds. `/category/cooling/thermostats` keeps "thermostat replacement"; the new guide targets the leak/symptom intent. `/guides/oem-part-number-lookup` keeps "part number lookup"; the diagram guide targets reading the drawing itself. No volumes recorded (OpenSEO keyword metrics unavailable: no credits). Medium-duty truck queries ("gmc topkick parts", "ram 5500 parts") were skipped because the owner has not confirmed medium-duty sourcing.

**Note (Dec 29, 2026, weekly run):** Search Console (Sep 26 – Dec 26, 2026, all positions) again showed mostly misspelled brand queries. Its non-brand queries with impressions ("oem alternative filters" 38, "front brake calipers" 25, "front calipers" 17, "remanufactured alternator" 13, "truck starter motor market" 13, "rebuilt starter motor" 6) are already covered by landing pages and existing guides, so topics came from the autocomplete file: "starter solenoid" and "starter relay" (seed "starter"), "radiator hose" (seed "radiator") and "wheel bearing grease" (seed "wheel bearing"). Those starter and hose phrases were secondary targets of the no-start and overheating guides; they now belong to the new guides, and the older guides keep their primary targets. The wheel bearing grease guide targets the classic-vehicle and trailer niche (serviceable tapered bearings); `/guides/wheel-bearing-noise` keeps the noise/diagnosis intent. No volumes recorded.
