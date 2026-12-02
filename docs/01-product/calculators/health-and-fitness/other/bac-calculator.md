# BAC Calculator Specification

**Status:** implemented-local  
**Section:** [Health and Fitness](../README.md)  
**Subsection:** [Other](README.md)

## Identity and discovery

- **Calculator ID:** `bac`
- **Display name:** BAC Calculator
- **Primary category / parent navigation:** Health and Fitness → Other
- **Code catalog ID:** `health-other`
- **Lifecycle status:** `draft`
- **Risk tier:** D (consequential/sensitive — qualified professional sign-off, risk review, safe-result copy, privacy assessment)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/bac-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/bac-calculator.html](https://www.calculator.net/bac-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** BAC Calculator task under Health and Fitness → Other.
- **Primary query intent hypothesis:** `bac calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `BAC Calculator` (reference H1: `Blood Alcohol Concentration (BAC) Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Health and Fitness → Other → BAC Calculator; related tools in `Other`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `csex` | Male | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `m` | Inline error, no silent clamp | Local-only by default |
| `bodyweight` | Body Weight | Observed (confirm) | text | Confirm unit/locale | `70` | Inline error, no silent clamp | Local-only by default |
| `bodyweightunit` | Body Weight | Observed (confirm) | select (pounds, kilograms, grams) | Confirm unit/locale | `kilograms` | Inline error, no silent clamp | Local-only by default |
| `thour` | Time Since First Drink | Observed (confirm) | text | Confirm unit/locale | `2` | Inline error, no silent clamp | Local-only by default |
| `tmin` | hours | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `ba` | Beer | Observed (confirm) | text | Confirm unit/locale | `2` | Inline error, no silent clamp | Local-only by default |
| `bsize` | Beer | Observed (confirm) | select (250ml bottle, 12oz/330ml bottle, 16oz/500ml bottle, 250ml bar cup, 12oz/330ml bar cup (small), 16oz/500ml bar cup (+5 more)) | Confirm unit/locale | `12oz/330ml bottle` | Inline error, no silent clamp | Local-only by default |
| `babv` | 250ml bottle 12oz/330ml bottle 16oz/500ml bottle 250ml bar cup 12oz/330ml bar cu | Observed (confirm) | select (4.2%, light, 5%, 5.8%) | Confirm unit/locale | `5%` | Inline error, no silent clamp | Local-only by default |
| `wa` | Wine | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `wsize` | Wine | Observed (confirm) | select (2oz/60ml cup (small), 5oz/150ml cup, 8oz/250ml cup (big), 375ml bottle, 500ml bottle, 750ml bottle (+2 more)) | Confirm unit/locale | `5oz/150ml cup` | Inline error, no silent clamp | Local-only by default |
| `wabv` | 2oz/60ml cup (small) 5oz/150ml cup 8oz/250ml cup (big) 375ml bottle 500ml bottle | Observed (confirm) | select (6%, 7%, 8%, 9%, 10%, 11% (+5 more)) | Confirm unit/locale | `12%` | Inline error, no silent clamp | Local-only by default |
| `la` | Liquor | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `lsize` | Liquor | Observed (confirm) | select (0.5oz/15ml shot, 1oz/30ml shot, 1.5oz/50ml shot, 8oz/250ml cup, 100 ml bottle, 250 ml bottle (+3 more)) | Confirm unit/locale | `1.5oz/50ml shot` | Inline error, no silent clamp | Local-only by default |
| `labv` | 0.5oz/15ml shot 1oz/30ml shot 1.5oz/50ml shot 8oz/250ml cup 100 ml bottle 250 ml | Observed (confirm) | select (35%, 40%, 45%, 50%, 55%, 60%) | Confirm unit/locale | `40%` | Inline error, no silent clamp | Local-only by default |
| `oa` | Other | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `osize` | Other | Observed (confirm) | text | Confirm unit/locale | `250` | Inline error, no silent clamp | Local-only by default |
| `osizeunit` | Other | Observed (confirm) | select (Milliliter, ml, Liter, l, Cup (Metric), Fluid Oz (US), Pint (US), Cup (US) (+3 more)) | Confirm unit/locale | `Milliliter, ml` | Inline error, no silent clamp | Local-only by default |
| `oabv` | Milliliter, ml Liter, l Cup (Metric) Fluid Oz (US) Pint (US) Cup (US) Fluid Oz ( | Observed (confirm) | text | Confirm unit/locale | `8` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Nutrient distribution from calorie/macronutrient targets; TDEE equations; clinical GFR; body-surface-area; BAC population estimates; body-type frameworks.
- **Reference headings / topics observed:** Alcohol and health; Effects by blood alcohol concentration
- **Derivation/specification:**
  - Widmark formula: `Peak BAC% = (Alcohol (g) / (Weight (g) × r)) × 100`, where `r = 0.68` (male) or `0.55` (female).
  - US standard drink = `14 g` pure ethanol; `1 lb = 0.45359237 kg`.
  - Estimated BAC% = `max(0, Peak BAC% − 0.015 × Hours Elapsed)` (`0–48` hours).
  - Time to `0.00%` = `Estimated BAC% / 0.015` hours.
- **Authoritative primary source(s):** Widmark EMP (1932); NIAAA US Standard Drink definition (`14 g`); NHTSA BAC reference.
- **Worked examples:**
  1. **Ordinary (Male US lbs):** `170 lbs`, `3` standard drinks (`42 g`), `2` hours → Peak `0.080%`, Current `0.050%`, `3.3 hrs` to `0.00%`.
  2. **Boundary (Female kg, cleared):** `60 kg`, `14 g`, `5` hours → `0.000%`, `0.0 hrs` to `0.00%`.
  3. **Error:** Body weight `20 lbs` → `{ ok: false, field: "bodyWeight", error: "Body weight (lbs) must be between 60 and 600." }`.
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

- **UX archetype:** `sensitive`
- **Subsection UX guidance:** Keep health inputs local; GFR and BAC require elevated clinical/safety review and conservative scope.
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
