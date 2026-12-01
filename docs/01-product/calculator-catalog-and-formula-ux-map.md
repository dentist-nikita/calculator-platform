# Calculator Catalog and Formula/UX Map

**Status:** Proposed master taxonomy and candidate backlog for owner review. The catalog is intentionally broad to support the product vision of an all-purpose calculator destination. It is not a claim that every listed calculator is approved, implemented, safe to publish, or formula-reviewed. Individual per-section, per-subsection, and per-calculator specification files live under [`calculators/`](calculators/README.md).

## Catalog strategy

“All kinds” is a product direction, not a mathematically closed list. Define breadth by covering the major user-task families below, maintain a reviewed catalog, and add a calculator only when there is a distinct task, valid formula/data source, and clear UX. Avoid a large undifferentiated dump of links. Each calculator gets a stable ID, category, aliases/search terms, formula family, locale/data dependency, risk/review level, input/output schema, examples, and lifecycle status.

**Launch breadth recommendation:** Launch wave 1 should include at least one polished calculator in each of the 18 approved calculator families, using approximately 25–40 reviewed tools in total; subsequent waves expand to the 100+ candidate backlog. This is a planning target, not an SEO page quota. If a family lacks any safe, locale-supported and reviewed representative, defer it only through explicit owner approval and keep empty/placeholder pages out of the public index. Sensitive or region/year-dependent families can begin with lower-risk tools, while jurisdiction-specific tax/medical tools wait for their review gates.

## Proposed calculator families (subsections)

1. Everyday Math
2. Algebra, Equations & Number Theory
3. Geometry, Trigonometry & Shapes
4. Statistics, Probability & Research
5. Unit Conversion & Measurement
6. Finance, Banking & Investments
7. Taxes, Paychecks & Business Finance
8. Health, Body & Nutrition
9. Fitness, Sport & Training
10. Dates, Time & Calendars
11. Construction, Home & Materials
12. Electrical, Electronics & Energy
13. Science & Chemistry
14. Automotive, Travel & Transport
15. Computing, Networking & Digital Tools
16. Education, Grades & Work
17. Lifestyle, Sizing & Reference
18. Fun & Random Tools

These 18 families sit beneath the 10 parent navigation groups below. Rename/merge after query research and user testing. Avoid over-deep navigation: home → parent section → family → tool, with family pages added where they provide useful browsing context.

## Parent navigation hierarchy for a clean, broad site

Keep the primary navigation to about 8–10 parent destinations, then use the 18 families above as subgroups/filters. Proposed parent groups:

| Parent destination | Calculator families grouped beneath it |
|---|---|
| Finance | Finance, Banking & Investments; Taxes, Paychecks & Business Finance |
| Health & Fitness | Health, Body & Nutrition; Fitness, Sport & Training |
| Math & Statistics | Everyday Math; Algebra, Equations & Number Theory; Geometry, Trigonometry & Shapes; Statistics, Probability & Research |
| Conversions & Measurement | Unit Conversion & Measurement |
| Dates & Time | Dates, Time & Calendars |
| Home & Engineering | Construction, Home & Materials; Electrical, Electronics & Energy; Science & Chemistry |
| Travel & Automotive | Automotive, Travel & Transport |
| Technology | Computing, Networking & Digital Tools |
| Education & Work | Education, Grades & Work |
| Lifestyle & Fun | Lifestyle, Sizing & Reference; Fun & Random Tools |

On desktop, show these in a compact nav or grouped menu; on mobile, searchable category index. The homepage foregrounds the advanced calculator, the four top-level category links (Financial, Fitness & Health, Math, Other), then curated links grouped under each category. Do not put all taxonomy labels in a crowded primary nav.

## Candidate calculator inventory

Names below are proposed inventory items, grouped for planning. Several are region-, jurisdiction-, or version-specific and may require multiple calculation definitions rather than a single global tool. Similar terms should map to one canonical tool unless inputs or outputs materially differ.

### 1. Everyday Math

Basic arithmetic; scientific calculator; percentage; percent change; percent increase/decrease; percentage difference; percent error; fraction simplifier; fraction arithmetic; ratio/proportion; rounding; significant figures; average/mean; weighted average; standard deviation; order of operations; exponent; square/cube root; logarithm; unit price; tip; discount; tax-inclusive/exclusive price.

**Formula families:** arithmetic operators; percentage (part/whole×100); change ( (new-old)/old×100 ); weighted mean Σ(w·x)/Σw; rounding/significant-digit rules; ratio scaling.  
**UX:** formula-first simple inputs, examples with negative/zero cases, inline result and steps toggle, explicit denominator/base for percent comparisons, locale-aware decimal/grouping input.

### 2. Algebra, Equations & Number Theory

Linear equation solver; systems of linear equations; quadratic formula; polynomial roots/factorization; slope-intercept; line equation; sequence/arithmetic sequence; geometric sequence; LCM; GCF; prime factorization; divisibility; permutation/combination (also link to statistics); binary calculator; hexadecimal calculator; scientific notation; matrix operations; long division; number base converter.

**Formula families:** symbolic/closed-form algebra with explicit domain; quadratic roots using discriminant; linear systems via elimination/matrix methods; Euclidean algorithm for GCD/LCM; finite sequences; combinatorics (n!/(r!(n-r)!)) and (n!/(n-r)!); base conversion.  
**UX:** show valid/invalid input syntax, exact vs decimal roots, complex-root setting when supported, step-by-step derivation for education, solution count/domain, avoid silently losing precision for large integers.

### 3. Geometry, Trigonometry & Shapes

Area calculator; perimeter; circle; triangle; right triangle; Pythagorean theorem; volume; surface area; rectangle/room; polygon; sector/arc; coordinate distance; midpoint; slope; trigonometry; prism/cylinder/cone/sphere; angle converter; roof pitch.

**Formula families:** named Euclidean formulas; Heron’s formula for triangle area; circle (A=πr², C=2πr); Pythagorean relation; trig ratios with degree/radian mode; coordinate formulas.  
**UX:** diagrams with labeled dimensions, unit consistency, angle mode visible, check triangle/shape feasibility, show dimensions and squared/cubed output units, avoid implying estimates are construction plans.

### 4. Statistics, Probability & Research

Descriptive statistics; mean/median/mode/range; variance/standard deviation; z-score; normal distribution; probability; odds; permutations/combinations; confidence interval; margin of error; sample size; p-value; t-test; chi-square; correlation; regression; weighted average; Bayesian update (educational); random sampling.

**Formula families:** specify population vs sample; distribution-specific CDF/quantile; z/t intervals; finite-population correction where relevant; test statistic and degrees of freedom; exact/asymptotic method choice; regression definitions.  
**UX:** require study design parameters and confidence level, label assumptions (independence, distribution, sampling method), distinguish statistical significance from practical significance, explain that sample-size outputs are conditional, offer a method/source panel.

### 5. Unit Conversion & Measurement

Length; area; volume; mass/weight; temperature; speed; time; pressure; energy; power; force; torque; density; fuel economy; data storage; bandwidth/data transfer; cooking measures; clothing/shoe size; angle; frequency; viscosity; currency (dynamic rate).

**Formula families:** exact conversion constants where defined; affine temperature transformations; context-specific customary units; dimensional analysis; time/currency conversions with timestamp/source; avoid confusing mass with force/weight or US customary with Imperial.  
**UX:** choose both unit systems, preserve significant digits, distinguish exact vs approximate factors, expose rate timestamp for currencies, support swap and compound-unit conversion, make output precision visible. Use NIST/BIPM or authoritative regional standards as applicable.

### 6. Finance, Banking & Investments

Loan payment; amortization schedule; mortgage payment; mortgage affordability; mortgage payoff; refinance; home equity/HELOC; auto loan; personal loan; student loan; credit card payoff; debt payoff/consolidation; simple interest; compound interest; savings goal; CD/deposit; bond yield; investment growth; recurring contributions; ROI; IRR; NPV; CAGR/annualized return; inflation-adjusted return; annuity present/future value/payout; retirement/401(k)/IRA/RMD; pension; Social Security benefit estimates; rental property cash flow; rent vs buy; budget; debt-to-income ratio; payback period; depreciation methods.

**Formula families:** annuity/time-value-of-money equations; amortization with payment timing and rate period normalization; cash-flow discounting for NPV/IRR; nominal/effective rate conversions; compounding frequency; inflation deflation using named CPI series; amortization/retirement scenarios; tax/benefit calculators use dated jurisdictional rules/tables, not a universal equation.  
**UX:** show assumptions and total interest/fees; split P&I from tax/insurance/HOA; include schedule/chart and alternate scenario compare; editable rate/term/frequency; label nominal/effective/APR correctly; show date and jurisdiction for rules/data; mark projections as scenarios, not guaranteed returns or advice.

### 7. Taxes, Paychecks & Business Finance

Income tax estimator; paycheck/take-home pay; withholding; payroll tax; sales tax; VAT/GST; estate tax; capital gains; self-employment tax; commission; markup vs margin; gross/net margin; break-even; cash-flow forecast; business loan; invoice interest; discounts; depreciation; sales commission; tax-inclusive pricing.

**Formula families:** official progressive brackets/deductions/credits/tables with jurisdiction and tax year; payroll rules by period; sales tax/VAT/GST rate and tax-base rules; accounting definitions for margins and cost allocation; depreciation methods and conventions; break-even fixed costs/(price−variable cost).  
**UX:** jurisdiction, tax year, filing status and income frequency are required and prominent; show data-effective date and source; separate estimate from official filing advice; expose included/excluded taxes; keep wage/payroll inputs local and never send them to analytics/ad systems. Tax rules require annual refresh ownership.

### 8. Health, Body & Nutrition

Adult BMI; child/teen BMI percentile (separate clinical/reference implementation); BMR; TDEE; calorie needs; macro split; body fat estimate; ideal/healthy weight references; lean body mass; protein/carbohydrate/fat intake; body surface area; pregnancy due date; pregnancy weight gain; ovulation/conception/period estimates; GFR/eGFR; blood alcohol estimate.

**Formula families:** published anthropometric equations and clearly scoped reference ranges; age/sex/population-specific growth charts; metabolic equations with activity/units; gestational date calculations; lab-derived equations only with exact specimen/unit/model/version; probabilistic estimates must not be shown as certainty.  
**UX:** sensitive-input privacy; age/sex/population and units clearly scoped; never present screening estimates as diagnosis; ranges and uncertainty; clear limitations and clinician referral where appropriate; avoid alarming classification without context; no unnecessary account/retention. High-impact items need qualified review, conservative scope and policy sign-off. Some items may be excluded if safe interpretation cannot be supported.

### 9. Fitness, Sport & Training

Pace/speed; race time predictor; calories burned estimate; target heart rate; one-rep max; training zones; golf handicap; body-fat measurement helper; sleep timing; hydration estimate only if validated; workout percentage calculator.

**Formula families:** unit/rate arithmetic; named empirical predictor equations; sport federation standards with effective dates; estimates must expose protocol, activity, body-mass input and uncertainty.  
**UX:** distinguish measured input from estimate; avoid prescriptive training/medical recommendations; allow common race distances and units; display range and source; make inputs quick on mobile.

### 10. Dates, Time & Calendars

Age; date difference; date addition/subtraction; day counter; day of week; hours/time duration; timesheet/timecard; time zone conversion; business days; deadline/date offset; pregnancy dates; countdown.

**Formula families:** calendar arithmetic in declared calendar; timezone conversion using IANA time-zone database and daylight-saving rules; business-day rules by country/region/calendar; leap years and month-end semantics.  
**UX:** clearly show inclusive/exclusive endpoint choice, local timezone and UTC offset, DST ambiguous/nonexistent time handling, date format, calendar locale, business holiday source, and result phrasing for boundary cases.

### 11. Construction, Home & Materials

Square footage/room area; concrete; asphalt; gravel; mulch; soil; tile; paint; roofing; stairs; fence; deck; flooring; drywall; lumber; HVAC/BTU room sizing; water tank; material cost/waste.

**Formula families:** geometry × depth/density/yield; manufacturer coverage rates; unit-price totals; slope/pitch; code- or climate-dependent sizing data.  
**UX:** diagram dimensions and units, allow waste factor and package size, show quantity plus safety margin, clearly label estimates and rounding up to order units; code-dependent outputs require location and qualified review.

### 12. Electrical, Electronics & Energy

Ohm’s law; resistor color code; series/parallel resistance; voltage drop; power/energy; electricity cost; battery runtime; watts/amps/volts; BTU; solar output scenario; wire/conductor sizing only with validated standard.

**Formula families:** circuit laws and stated DC/AC assumptions; power/energy equations; wire resistance and voltage drop by material/temperature/length; utility tariff calculation with dated rate inputs.  
**UX:** AC/DC and single/three-phase modes explicit, specify line/phase voltage and power factor where applicable, show unit conversions and assumptions; safety warning and no substitute for licensed design for wiring/code tools.

### 13. Science & Chemistry

Molecular/molar mass; molarity; dilution; solution concentration; stoichiometry; ideal gas; half-life; significant figures; scientific notation; density; speed/acceleration; force/energy; wavelength/frequency; pH (limited scope); radioactive decay.

**Formula families:** dimensional analysis; atomic weights from versioned authoritative periodic table; stoichiometric ratios; ideal-gas law with unit/temperature consistency; exponential decay; physical constants source/version.  
**UX:** show units through each stage; support scientific notation; significant-figure mode; temperature/pressure units explicit; chemistry assumes defined pure substances/conditions; educational explanation separated from operational lab guidance.

### 14. Automotive, Travel & Transport

Fuel cost; fuel economy/MPG; trip cost; distance/time/speed; EV charging cost/time; tire-size comparison; horsepower/torque; vehicle loan/lease; mileage reimbursement; travel timezone; commute cost.

**Formula families:** distance = speed × time; consumption/efficiency reciprocal conversions; physical tire geometry; energy/charging calculations with efficiency and tariff inputs; vehicle finance equations.  
**UX:** country-specific fuel units/currency; real vs rated efficiency; show included route/distance assumptions; avoid live location collection; data timestamp for prices/rates.

### 15. Computing, Networking & Digital Tools

IP subnet/CIDR; bandwidth/download time; storage units; bitrate; base64 encode/decode; URL encode/decode; password generator; dice/random number; checksum/hash later; color conversion; aspect ratio; image resolution/DPI; data transfer; regex tester only if safely sandboxed.

**Formula families:** binary/network masks and address counts; decimal/binary storage convention (SI vs IEC); payload/encoding size; cryptographically secure random generation via browser crypto for passwords; probability/randomization with clear source.  
**UX:** copy/download controls and clear privacy message; generate passwords locally and never log/display generated secrets in telemetry; distinguish Mb vs MB and bits vs bytes; warn on subnet reserved addresses; sanitize encoded inputs and cap lengths.

### 16. Education, Grades & Work

GPA; grade needed on final; weighted grade; grading scale converter; attendance; work hours; overtime/pay-period calculator; timecard; study score; unit-aware homework tools.

**Formula families:** weighted scores and institution-defined grading maps; work/payroll calculators use jurisdiction-specific rules; overtime laws are not universal.  
**UX:** user-defined grading weights/scales, verify weights sum to intended total, distinguish percentage from letter grade, configure school/work rules rather than imply a universal standard.

### 17. Lifestyle, Sizing & Reference

Height/weight conversion; shoe size conversion; clothing-size lookup; bra-size conversion; cooking scale; recipe scaling; wedding/date anniversary; pet age (only if well sourced); color/typography/print sizes.

**Formula families:** lookup tables with brand/region/date metadata; recipe ingredient scaling ratios; avoid false equivalence across manufacturers.  
**UX:** region/brand selection and explicit approximate fit guidance; easy unit swap; accessible reference tables; sensitive sizing inputs remain local.

### 18. Fun & Random Tools

Random number; dice roller; coin flip; love compatibility (clearly for entertainment only); name picker; random team assignment; raffle draw.

**Formula families:** specified random source, unbiased integer sampling for fairness-critical use; no deterministic claim about relationships.  
**UX:** make entertainment status clear; disclose whether randomness is cryptographic or pseudo-random; allow seed/reproducibility only for educational use; no sensitive personal collection.

## Formula/source and review tiers

| Tier | Examples | Required evidence before publication |
|---|---|---|
| A: deterministic definitions | Arithmetic, geometry, exact conversions, calendar math | Authoritative definition/reference, independent fixtures, units/rounding review |
| B: empirical/scientific model | BMR, calorie estimates, predictors, density/material yield, statistics | Primary or standard reference, applicability range, model name/version, assumptions, independent domain review |
| C: changing rules/data | Tax, withholding, currencies, inflation series, benefits, tariffs, school rules, codes | Named jurisdiction and effective period; official data/source; refresh owner/cadence; date shown to user; change monitoring |
| D: consequential/sensitive | Clinical screening, pregnancy, kidney/lab estimates, wiring/code sizing, investment/retirement outputs | Qualified professional sign-off, risk review, safe-result copy, privacy assessment; may be deferred or excluded |

Formula-source examples include [CDC adult BMI](https://www.cdc.gov/bmi/adult-calculator/) (which explicitly calls BMI a screening measure, not diagnosis), [IRS tax estimator guidance](https://www.irs.gov/individuals/tax-withholding-estimator-faqs) (jurisdiction/year-specific inputs and limitations), [CFPB mortgage explanation](https://www.consumerfinance.gov/ask-cfpb/how-do-mortgage-lenders-calculate-monthly-payments-en-1965/), and [NIST conversion guidance](https://www.nist.gov/pml/owm/metric-si/unit-conversion). These are examples, not blanket approval to publish every tool.

## UX patterns by interaction type

| Calculator interaction type | Recommended interaction pattern |
|---|---|
| Quick one- or two-input | Inline labels, sensible example, immediate result, reset, visible unit |
| Multi-input scenario | Group inputs, preserve entered values, sections/stepper only when needed, compare scenarios, summary of assumptions |
| Schedule/table output | Summary first, accessible table/chart, totals, print/export, unit/period labels |
| Date/time | Locale-aware date entry, timezone selection, DST/calendar edge-case feedback |
| Reference/rate lookup | Search/filter table, source and effective date, region/model selection, no misleading extrapolation |
| Statistical/scientific | Guided parameter definitions, assumptions panel, method selector where warranted, steps/precision display |
| Sensitive/high-impact | Minimal fields, on-device calculation where possible, privacy note, uncertainty/range, clear scope and professional next step |
| Random/generator | Strong local randomness when security/fairness requires it, regenerate/copy, disclose limitations |

All patterns must satisfy keyboard navigation, accessible names and errors, mobile reflow, readable result hierarchy, and no reliance on color alone.

## Build and publication manifest

### Initial vertical slice

| ID | Page | Category/family | Formula | Inputs | SEO intent | Lifecycle / exposure |
|---|---|---|---|---|---|---|
| `percentage` | [`/percent-calculator.html`](percentage-calculator-spec.md) | Math / Everyday Math | Part-of-whole; percent change; symmetric percent difference (mean absolute magnitude denominator) | Two decimal values; max 32 characters; bounds ±1e12; part-of-whole denominator nonzero; percent-change old value positive; both percent-difference inputs not zero together | One canonical percentage calculator page covering “what percent”, percent change, percent difference via mode selection | Implemented prototype; `noindex` by default; AI/API not exposed pending review |

The first code slice does not change the all-category coverage target. Future launch tools must have a completed calculator spec and pass review gates before they are published or indexed.

Each candidate catalog row should eventually carry: `calculator_id`, canonical URL, section/subsection, display name, aliases/intents, formula family and version, source/reference/licence, jurisdiction/locale, input/output schema, calculation package, unit/precision policy, examples/fixtures, UX pattern, risk tier, reviewer, update cadence, related links, SEO content owner, status, and publication date. The initial catalog can be kept as reviewed YAML/JSON with schema validation; do not turn the directory itself into a database until workflows justify it.

## Proposed rollout

- **Wave 0:** cross-cutting conversion, basic math, date/time, and low-risk daily utilities; validate the content and engine system.
- **Wave 1 public breadth:** coverage across all 10 parent navigation groups and at least one reviewed representative in each of the 18 calculator families, unless a family is explicitly deferred by the owner, with a curated 25–40 tools; publish only reviewed pages and keep empty/placeholder pages out of the index.
- **Wave 2:** expand high-demand areas within finance, math, measurement, work, home, and computing; add API/MCP tools for stable engine methods.
- **Wave 3:** add jurisdiction-specific financial/tax, health/fitness and specialized engineering after data refresh, privacy and professional review processes work.
- **Wave 4:** global/localized catalog expansion, embeds, updated data sources and advanced comparisons based on first-party use and search evidence.

