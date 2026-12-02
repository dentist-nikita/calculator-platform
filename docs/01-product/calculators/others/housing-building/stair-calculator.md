# Stair Calculator Specification

**Status:** implemented-local  
**Section:** [Others](../README.md)  
**Subsection:** [Housing/Building](README.md)

## Identity and discovery

- **Calculator ID:** `stair`
- **Display name:** Stair Calculator
- **Primary category / parent navigation:** Others → Housing/Building
- **Code catalog ID:** `housing-building`
- **Lifecycle status:** `draft`
- **Risk tier:** D (consequential/sensitive — qualified professional sign-off, risk review, safe-result copy, privacy assessment)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/stair-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/stair-calculator.html](https://www.calculator.net/stair-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Stair Calculator task under Others → Housing/Building.
- **Primary query intent hypothesis:** `stair calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Stair Calculator` (reference H1: `Stair Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Others → Housing/Building → Stair Calculator; related tools in `Housing/Building`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `run` | Run | Observed (confirm) | text | Confirm unit/locale | `25` | Inline error, no silent clamp | Local-only by default |
| `rununit` | Run | Observed (confirm) | select (feet, inches, meters, centimeters) | Confirm unit/locale | `centimeters` | Inline error, no silent clamp | Local-only by default |
| `totalrun` | Total Run | Observed (confirm) | text | Confirm unit/locale | `5` | Inline error, no silent clamp | Local-only by default |
| `totalrununit` | Total Run | Observed (confirm) | select (feet, inches, meters, centimeters) | Confirm unit/locale | `meters` | Inline error, no silent clamp | Local-only by default |
| `totalheight` | Total Rise | Observed (confirm) | text | Confirm unit/locale | `3.5` | Inline error, no silent clamp | Local-only by default |
| `totalheightunit` | Total Rise | Observed (confirm) | select (feet, inches, meters, centimeters) | Confirm unit/locale | `meters` | Inline error, no silent clamp | Local-only by default |
| `run2` | Run | Observed (confirm) | text | Confirm unit/locale | `25` | Inline error, no silent clamp | Local-only by default |
| `rununit2` | Run | Observed (confirm) | select (feet, inches, meters, centimeters) | Confirm unit/locale | `centimeters` | Inline error, no silent clamp | Local-only by default |
| `totalrun2` | Total Run | Observed (confirm) | text | Confirm unit/locale | `5` | Inline error, no silent clamp | Local-only by default |
| `totalrununit2` | Total Run | Observed (confirm) | select (feet, inches, meters, centimeters) | Confirm unit/locale | `meters` | Inline error, no silent clamp | Local-only by default |
| `totalheight2` | Total Rise | Observed (confirm) | text | Confirm unit/locale | `3.5` | Inline error, no silent clamp | Local-only by default |
| `totalheightunit2` | Total Rise | Observed (confirm) | select (feet, inches, meters, centimeters) | Confirm unit/locale | `meters` | Inline error, no silent clamp | Local-only by default |
| `risesetting` | Fixed rise (step height) | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `r` | Inline error, no silent clamp | Local-only by default |
| `rise2` | Rise | Observed (confirm) | text | Confirm unit/locale | `20` | Inline error, no silent clamp | Local-only by default |
| `riseunit2` | Rise | Observed (confirm) | select (feet, inches, meters, centimeters) | Confirm unit/locale | `centimeters` | Inline error, no silent clamp | Local-only by default |
| `step2` | Rise | Observed (confirm) | text | Confirm unit/locale | `15` | Inline error, no silent clamp | Local-only by default |
| `treadsetting` | No tread | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `n` | Inline error, no silent clamp | Local-only by default |
| `treadthickness2` | Tread | Observed (confirm) | text | Confirm unit/locale | `1` | Inline error, no silent clamp | Local-only by default |
| `treadthicknessunit2` | Tread | Observed (confirm) | select (feet, inches, meters, centimeters) | Confirm unit/locale | `centimeters` | Inline error, no silent clamp | Local-only by default |
| `headroomsetting` | No headroom restriction | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `n` | Inline error, no silent clamp | Local-only by default |
| `flooropen` | Headroom | Observed (confirm) | text | Confirm unit/locale | `7` | Inline error, no silent clamp | Local-only by default |
| `flooropenunit` | Headroom | Observed (confirm) | select (feet, inches, meters, centimeters) | Confirm unit/locale | `meters` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Geometric quantities (area, volume, rise/run), material-yield and coverage assumptions, package rounding, and HVAC/BTU sizing.
- **Reference headings / topics observed:** Basic Version; Comprehensive Version; Stair terminology and common building codes; Fraction to Decimal Conversion
- **Derivation/specification:** Exact equation/algorithm to be documented and verified prior to implementation.
- **Authoritative primary source(s):** Pending source citation and license check.
- **Source rights/license/attribution:** Verify public-domain / open-standard / licensed dataset terms before use.
- **Jurisdiction, effective date, dataset version:** N/A or model-versioned
- **Required refresh cadence / event trigger:** On formula/source errata or scheduled review
- **Intermediate precision:** Double-precision / decimal-safe arithmetic as required by domain; avoid premature rounding.
- **Rounding and display policy:** Locale-aware formatting with documented decimal places; never display false precision.
- **Outputs:** Primary numeric result, unit, breakdown/schedule/chart where applicable, and assumption summary.
- **Assumptions, known limitations and unsupported cases:** Document boundary conditions and out-of-scope inputs explicitly.
- **Warnings/disclaimers:** Prominent scope, uncertainty, and professional-review disclaimer required.
- **Worked examples:** At least 3–5 reproducible worked examples (ordinary, boundary, and error cases) required before review.
- **Correction/contact route:** Page-level "Report an issue" link to editorial/calculation triage.

## UX and accessibility

- **UX archetype:** `quick-input`
- **Subsection UX guidance:** Show dimensions and units, allow waste factor and package size; building/code uses require location context and qualified review.
- **Layout:** Core inputs first, progressive disclosure for optional/advanced fields, accessible result hierarchy.
- **Mobile behavior:** Single-column reflow, appropriate mobile keyboard hints (`inputmode`), no horizontal scroll.
- **Keyboard and screen reader behavior:** Semantic `<label>` associations, `aria-describedby` for help/errors, full keyboard operability.
- **Error and empty states:** Preserve entered values on error; clear inline correction guidance; no destructive reset.
- **Print/share/export needs:** Print-friendly summary/schedule where helpful; no raw sensitive inputs in shareable URLs.
- **Optional data/ads/analytics dependencies:** Calculation runs 100% client-side; never blocked by ads, analytics, or network.

## Implementation and quality contract

- **Calculation package/function:** Shared TypeScript engine module under `src/lib/calculators/`
- **Input/output schema version:** `1.0.0` (draft)
- **Golden fixtures:** Ordinary, boundary, invalid, locale/unit, and precision test vectors required before merge.
- **Expression parser constraints (if applicable):** Allowlisted grammar only; no `eval` or arbitrary code execution.
- **Independent verification:** Hand derivation or authoritative reference cross-check required.
- **Browser/API/MCP parity cases:** Required if exposed via REST API or MCP in a later milestone.
- **Performance limits:** Instant client-side evaluation (< 50 ms); bounded input length and iteration counts.
- **Owner, review date, next review trigger:** Pending assignment.

## AI exposure

- **MCP/API status:** `not-exposed` (pending web engine verification and API/MCP release gate)
- **Required disambiguation questions:** Clarify units, mode, and jurisdiction/assumptions if exposed to AI clients.
- **AI-safe input subset:** Exclude sensitive/personal inputs by default.
- **Structured output fields:** `result`, `unit`, `formulaVersion`, `source`, `assumptions`, `limitations`, `warnings`
- **Client-specific UI need:** `none` (standard structured output; optional MCP Apps UI later if justified)

## Locked Implementation Contract (en-US, v1.0.0)

- **Authoritative Source:** International Residential Code (IRC R311.7.5: max riser height `7.75` in, min tread depth `10` in) and NIST SP 811 (`1 in = 0.0254 m`, `1 ft = 12 in`).
- **Inputs:**
  - `stepMode`: `"auto"` (from target riser height) or `"manual"` (exact number of steps/risers)
  - `totalRise` + `totalRiseUnit` (`in` | `ft` | `cm` | `m`), `> 0` and `<= 1200 in` (`100 ft`), default `108 in` (`9 ft`)
  - `treadDepth` + `treadDepthUnit` (`in` | `ft` | `cm` | `m`), `> 0` and `<= 120 in`, default `10.5 in`
  - `targetRiser` + `targetRiserUnit` (`in` | `ft` | `cm` | `m`, used in `auto` mode), `> 0` and `<= 36 in`, default `7.25 in`
  - `numberOfSteps` (integer `1`–`100`, used in `manual` mode), default `15`
  - `includeTopTread` (boolean, `false` = standard `N - 1` treads where top riser meets upper floor, `true` = `N` treads), default `false`
- **Formulas:**
  - `numberOfRisers = stepMode === "auto" ? Math.max(1, Math.round(totalRiseIn / targetRiserIn)) : parsedSteps`
  - `actualRiserIn = totalRiseIn / numberOfRisers`
  - `numberOfTreads = includeTopTread ? numberOfRisers : Math.max(0, numberOfRisers - 1)`
  - `totalRunIn = numberOfTreads * treadDepthIn`
  - `stringerLengthIn = Math.hypot(totalRiseIn, totalRunIn)`
  - `stairAngleDeg = Math.atan2(actualRiserIn, treadDepthIn) * (180 / Math.PI)`
  - `blondelSumIn = 2 * actualRiserIn + treadDepthIn` (comfort target `24`–`25` in)
  - `ircRiserOk = actualRiserIn <= 7.75`, `ircTreadOk = treadDepthIn >= 10`
- **Worked Examples:**
  1. **Ordinary (9 ft floor-to-floor):** `totalRise = 108 in`, `targetRiser = 7.25 in`, `treadDepth = 10.5 in`, `includeTopTread = false` → `15` risers at `7.20 in`, `14` treads, `totalRun = 147.00 in` (`12.25 ft`), `stringerLength = 182.41 in` (`15.20 ft`), `angle = 34.44°`, IRC Pass (`7.20 <= 7.75`, `10.50 >= 10`).
  2. **Boundary (Single-step / IRC fail):** `totalRise = 16 in`, `manual 2 steps`, `treadDepth = 9.5 in` → `2` risers at `8.00 in` (exceeds 7.75 in), `1` tread at `9.50 in` (below 10 in), `totalRun = 9.50 in`, `stringerLength = 18.61 in`, IRC Check.
  3. **Invalid input:** `totalRise = "0"` → `{ ok: false, field: "totalRise", error: "Total rise must be greater than 0." }`.

## Approval checklist

- [ ] User task and distinct canonical intent confirmed
- [ ] Formula/source rights and reviewer recorded
- [ ] Required/optional/conditional fields independently verified
- [ ] Golden cases and edge behavior approved
- [ ] Category-specific UX and accessibility reviewed
- [ ] SEO title/content/link plan approved; no thin/duplicate page
- [ ] Privacy/risk and AI exposure approved
- [ ] Refresh owner and correction process assigned
- [ ] Ready for publication review
