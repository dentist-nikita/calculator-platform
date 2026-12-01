# Other Calculators Reference Inventory and Crosswalk

**Status:** Captured from the owner-provided Calculator.net “Other” list. Proposed destinations and formula families below are planning mappings, not published pages or verified source behavior. The provisional SEO target for each future calculator page is its exact task name; keyword research and each page's individual title/description still need review. Per-subsection and per-calculator specs live under [`calculators/others/`](calculators/others/README.md).

The category directory is available at `/other-calculator.html` with title/H1 `Other Calculators`. It is `noindex,follow` and excluded from the sitemap until it contains approved live calculators and passes the category publication gate.

Its desktop right rail contains the reserved ad slot directly, with no basic arithmetic calculator. On narrow screens the ad slot stacks above the directory.

The reference site uses “Other” as a broad hub. Our product should preserve discoverability without making “Other” the default parent for unrelated tasks. Route each tool to an expected category. Candidate paths follow the reference's lowercase hyphenated `.html` convention. Each listed route now resolves to the live calculator, when implemented, or a noindex `Coming soon` placeholder.

## Date and Time

Formula family: calendar arithmetic, elapsed durations, time-zone conversion (IANA data and DST), timecard totals and day/date mapping. Required choices include timezone, inclusive/exclusive endpoints, break handling, locale and date formats.

| Calculator / SEO task phrase | Candidate path | Our category |
|---|---|---|
| Age Calculator | `/age-calculator.html` | Dates & Time — Age & personal dates |
| Date Calculator | `/date-calculator.html` | Dates & Time — Date arithmetic |
| Time Calculator | `/time-calculator.html` | Dates & Time — Time arithmetic |
| Hours Calculator | `/hours-calculator.html` | Dates & Time — Work hours |
| Time Card Calculator | `/time-card-calculator.html` | Education & Work — Work hours & timesheets |
| Time Zone Calculator | `/time-zone-calculator.html` | Dates & Time — Time zones |
| Time Duration Calculator | `/time-duration-calculator.html` | Dates & Time — Durations |
| Day Counter | `/day-counter.html` | Dates & Time — Date differences |
| Day of the Week Calculator | `/day-of-the-week-calculator.html` | Dates & Time — Calendar lookup |

## Housing/Building

Formula family: geometric quantities (area, volume, rise/run), material-yield and coverage assumptions, package rounding and cost estimates. Show units and a diagram where dimensions need explanation. Building/code uses need qualified review.

| Calculator / SEO task phrase | Candidate path | Our category |
|---|---|---|
| Concrete Calculator | `/concrete-calculator.html` | Home & Engineering — Construction materials |
| BTU Calculator | `/btu-calculator.html` | Home & Engineering — Energy & utilities |
| Square Footage Calculator | `/square-footage-calculator.html` | Home & Engineering — Room, area & volume |
| Stair Calculator | `/stair-calculator.html` | Home & Engineering — Construction materials |
| Roofing Calculator | `/roofing-calculator.html` | Home & Engineering — Construction materials |
| Tile Calculator | `/tile-calculator.html` | Home & Engineering — Construction materials |
| Mulch Calculator | `/mulch-calculator.html` | Home & Engineering — Construction materials |
| Gravel Calculator | `/gravel-calculator.html` | Home & Engineering — Construction materials |

## Various Measurements/Units

Formula family: unit conversion and dimensional analysis; density = mass/volume; speed = distance/time; molarity = amount of substance/solution volume; molecular weight uses a sourced/versioned atomic-weight table. GDP requires an explicitly named definition and source; it is not a simple universal conversion. Roman numeral conversion must define supported range and invalid-input behavior.

| Calculator / SEO task phrase | Candidate path | Our category |
|---|---|---|
| Height Calculator | `/height-calculator.html` | Conversions & Measurement — Length/height |
| Conversion Calculator | `/conversion-calculator.html` | Conversions & Measurement — Unit conversion |
| GDP Calculator | `/gdp-calculator.html` | Lifestyle & Fun — Economic reference (reassess category before launch) |
| Density Calculator | `/density-calculator.html` | Conversions & Measurement — Density |
| Mass Calculator | `/mass-calculator.html` | Conversions & Measurement — Mass |
| Weight Calculator | `/weight-calculator.html` | Conversions & Measurement — Weight/force distinction |
| Speed Calculator | `/speed-calculator.html` | Conversions & Measurement — Speed |
| Molarity Calculator | `/molarity-calculator.html` | Home & Engineering — Science & Chemistry |
| Molecular Weight Calculator | `/molecular-weight-calculator.html` | Home & Engineering — Science & Chemistry |
| Roman Numeral Converter | `/roman-numeral-converter.html` | Technology — Numeric conversion |

## Electronics/Circuits

Formula family: Ohm's law and circuit equations with stated DC/AC, series/parallel, material, temperature, conductor, and phase assumptions. Voltage-drop and electricity cost tools need regional codes or dated tariff inputs. Safety-critical wiring sizing requires qualified review.

| Calculator / SEO task phrase | Candidate path | Our category |
|---|---|---|
| Voltage Drop Calculator | `/voltage-drop-calculator.html` | Home & Engineering — Electrical & circuits |
| Resistor Calculator | `/resistor-calculator.html` | Home & Engineering — Electrical & circuits |
| Ohms Law Calculator | `/ohms-law-calculator.html` | Home & Engineering — Electrical & circuits |
| Electricity Calculator | `/electricity-calculator.html` | Home & Engineering — Energy & utilities |

## Internet

Formula family: CIDR/network masks; data-size and transfer-rate arithmetic with bits/bytes and SI/IEC conventions; bounded base64/URL encoding; password generation with browser cryptographic randomness. Never store/log generated passwords; cap text size and explain whether calculations stay local.

| Calculator / SEO task phrase | Candidate path | Our category |
|---|---|---|
| IP Subnet Calculator | `/ip-subnet-calculator.html` | Technology — Networking & IP |
| Password Generator | `/password-generator.html` | Technology — Passwords & random generation |
| Bandwidth Calculator | `/bandwidth-calculator.html` | Technology — Data & bandwidth |
| Base64 Encode / Decode | `/base64-encode-decode.html` | Technology — Encoding |
| URL Encode / Decode | `/url-encode-decode.html` | Technology — Encoding |

## Everyday Utility

This source group spans different parent destinations. GPA and grades belong in Education & Work; bra/shoe sizing, tip, golf, and sleep belong in Lifestyle & Fun. Grade scales and sizing tables need user-configurable or sourced definitions; sleep and golf results are estimates or standards-based references, not health or competition guarantees.

| Calculator / SEO task phrase | Candidate path | Our category |
|---|---|---|
| GPA Calculator | `/gpa-calculator.html` | Education & Work — Grades/GPA |
| Grade Calculator | `/grade-calculator.html` | Education & Work — Grades |
| Bra Size Calculator | `/bra-size-calculator.html` | Lifestyle & Fun — Sizing references |
| Shoe Size Conversion | `/shoe-size-conversion.html` | Lifestyle & Fun — Sizing references |
| Tip Calculator | `/tip-calculator.html` | Lifestyle & Fun — Everyday utility |
| Golf Handicap Calculator | `/golf-handicap-calculator.html` | Lifestyle & Fun — Sports references |
| Sleep Calculator | `/sleep-calculator.html` | Lifestyle & Fun — Sleep reference |

## Weather

Formula family: wind-chill, heat-index and dew-point estimates are condition- and unit-dependent. State the applicable temperature/humidity/wind ranges, formula version and source; do not extrapolate outside validity ranges. Initially group under Home & Engineering → Weather & Outdoor Conditions; promote to a distinct parent only if user/search evidence supports it.

| Calculator / SEO task phrase | Candidate path | Our category |
|---|---|---|
| Wind Chill Calculator | `/wind-chill-calculator.html` | Home & Engineering — Weather & Outdoor Conditions |
| Heat Index Calculator | `/heat-index-calculator.html` | Home & Engineering — Weather & Outdoor Conditions |
| Dew Point Calculator | `/dew-point-calculator.html` | Home & Engineering — Weather & Outdoor Conditions |

## Transportation

Formula family: fuel cost/consumption and efficiency conversions; power estimates; mileage and tire geometry. Show input/road-condition assumptions, unit conventions and error bounds; do not imply estimated engine output equals a measured dyno result.

| Calculator / SEO task phrase | Candidate path | Our category |
|---|---|---|
| Fuel Cost Calculator | `/fuel-cost-calculator.html` | Travel & Automotive — Fuel costs |
| Gas Mileage Calculator | `/gas-mileage-calculator.html` | Travel & Automotive — Fuel economy |
| Horsepower Calculator | `/horsepower-calculator.html` | Travel & Automotive — Vehicle performance |
| Engine Horsepower Calculator | `/engine-horsepower-calculator.html` | Travel & Automotive — Vehicle performance |
| Mileage Calculator | `/mileage-calculator.html` | Travel & Automotive — Trip distance |
| Tire Size Calculator | `/tire-size-calculator.html` | Travel & Automotive — Tire comparison |

## Entertainment/Anecdotes

Formula family: dice use a documented random source and fair sampling; love calculator is entertainment-only and must not imply relationship prediction. No personal relationship data collection.

| Calculator / SEO task phrase | Candidate path | Our category |
|---|---|---|
| Dice Roller | `/dice-roller.html` | Lifestyle & Fun — Random tools |
| Love Calculator | `/love-calculator.html` | Lifestyle & Fun — Entertainment only |

## Implementation gate

This reference list contains 54 entries. For every candidate route, create a calculator-specific record before implementation with target-intent evidence, page title/H1/description/canonical, formula and source, exact fields/units/bounds/cross-field rules, examples/edge cases, privacy/API/MCP contract, risk tier, reviewers and maintenance owner. The category formula notes above are orientation only; they are not a substitute for tool-specific validation. Do not publish empty/thin pages or link routes that do not exist.
