# Inflation Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Other](README.md)

## Identity and discovery

- **Calculator ID:** `inflation`
- **Display name:** Inflation Calculator
- **Primary category / parent navigation:** Finance → Other
- **Code catalog ID:** `financial-other`
- **Lifecycle status:** `draft`
- **Risk tier:** C (changing rules/data — named jurisdiction & effective period, official source, refresh owner/cadence)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/inflation-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/inflation-calculator.html](https://www.calculator.net/inflation-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Inflation Calculator task under Finance → Other.
- **Primary query intent hypothesis:** `inflation calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Inflation Calculator` (reference H1: `Inflation Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Finance → Other → Inflation Calculator; related tools in `Other`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `cstartingamount1` | `cstartingamount1` | Observed (confirm) | text | Confirm unit/locale | `100` | Inline error, no silent clamp | Local-only by default |
| `cinmonth1` | in | Observed (confirm) | select (13) | Confirm unit/locale | `13` | Inline error, no silent clamp | Local-only by default |
| `cinyear1` | in | Observed (confirm) | select (2026, 2025, 2024, 2023, 2022, 2021 (+108 more)) | Confirm unit/locale | `2016` | Inline error, no silent clamp | Local-only by default |
| `coutmonth1` | in | Observed (confirm) | select (10) | Confirm unit/locale | `10` | Inline error, no silent clamp | Local-only by default |
| `coutyear1` | in | Observed (confirm) | select (2026, 2025, 2024, 2023, 2022, 2021 (+108 more)) | Confirm unit/locale | `2026` | Inline error, no silent clamp | Local-only by default |
| `cstartingamount2` | 20262025202420232022202120202019201820172016201520142013201220112010200920082007 | Observed (confirm) | text | Confirm unit/locale | `100` | Inline error, no silent clamp | Local-only by default |
| `cinrate2` | with inflation rate | Observed (confirm) | text | Confirm unit/locale | `3` | Inline error, no silent clamp | Local-only by default |
| `cinyear2` | after | Observed (confirm) | text | Confirm unit/locale | `10` | Inline error, no silent clamp | Local-only by default |
| `cstartingamount3` | ? | Observed (confirm) | text | Confirm unit/locale | `100` | Inline error, no silent clamp | Local-only by default |
| `cinrate3` | with inflation rate | Observed (confirm) | text | Confirm unit/locale | `3` | Inline error, no silent clamp | Local-only by default |
| `cinyear3` | ? | Observed (confirm) | text | Confirm unit/locale | `10` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Individual financial domains: amortization/discounting, exchange rates with source/timestamp, CPI adjustment, sales tax/VAT, debt payoff, depreciation, margin/markup, and budgeting.
- **Reference headings / topics observed:** Inflation Calculator with U.S. CPI Data; Forward Flat Rate Inflation Calculator; Backward Flat Rate Inflation Calculator; Historical Inflation Rate for the U.S.; What is Inflation?; Why Inflation Occurs?; How is Inflation Calculated?; Problems with Measuring Inflation
- **Derivation/specification:**
  - Historical CPI-U mode: `adjustedAmount = amount * (CPI[endYear] / CPI[startYear])`; `cumulativeChangePercent = ((CPI[endYear] / CPI[startYear]) - 1) * 100`.
  - Forward flat-rate mode: `adjustedAmount = amount * (1 + r)^years`; `purchasingPower = amount / (1 + r)^years`.
- **Authoritative primary source(s):** U.S. Bureau of Labor Statistics (BLS) CPI-U Annual Average (`CUUR0000SA0`, 1982–84 = 100), 1913–2025.
- **Worked examples:**
  1. **Ordinary ($100, 2015 → 2025 CPI-U):** `100 * (321.943 / 237.017) = $135.83` (+35.83%, 3.11%/yr).
  2. **Backward ($100, 2025 → 1913 CPI-U):** `100 * (9.9 / 321.943) = $3.08`.
  3. **Forward ($1,000, 3% for 10 years):** Future equivalent `$1,343.92`, purchasing power `$744.09`.
  4. **Boundary / Error:** `0%` rate → `$1,000.00`; non-integer `years` or negative `amount` → inline error.
- **Source rights/license/attribution:** Verify public-domain / open-standard / licensed dataset terms before use.
- **Jurisdiction, effective date, dataset version:** Required (jurisdiction/date-dependent rules)
- **Required refresh cadence / event trigger:** Annual / rule-change trigger with named owner
- **Intermediate precision:** Double-precision / decimal-safe arithmetic as required by domain; avoid premature rounding.
- **Rounding and display policy:** Locale-aware formatting with documented decimal places; never display false precision.
- **Outputs:** Primary numeric result, unit, breakdown/schedule/chart where applicable, and assumption summary.
- **Assumptions, known limitations and unsupported cases:** Document boundary conditions and out-of-scope inputs explicitly.
- **Warnings/disclaimers:** Prominent scope, uncertainty, and professional-review disclaimer required.
- **Worked examples:** At least 3–5 reproducible worked examples (ordinary, boundary, and error cases) required before review.
- **Correction/contact route:** Page-level "Report an issue" link to editorial/calculation triage.

## UX and accessibility

- **UX archetype:** `reference`
- **Subsection UX guidance:** Show assumptions, compounding/payment timing, and source/effective date for rate- or CPI-dependent tools.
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
- **AI-safe input subset:** Strictly schema-validated bounded inputs only.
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
