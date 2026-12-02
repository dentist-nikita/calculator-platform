# Savings Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Investment](README.md)

## Identity and discovery

- **Calculator ID:** `savings`
- **Display name:** Savings Calculator
- **Primary category / parent navigation:** Finance → Investment
- **Code catalog ID:** `investment`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/savings-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/savings-calculator.html](https://www.calculator.net/savings-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Savings Calculator task under Finance → Investment.
- **Primary query intent hypothesis:** `savings calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Savings Calculator` (reference H1: `Savings Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Finance → Investment → Savings Calculator; related tools in `Investment`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `cstartingprinciple` | Initial deposit | Observed (confirm) | text | Confirm unit/locale | `20000` | Inline error, no silent clamp | Local-only by default |
| `cannualaddition` | Annual contribution | Observed (confirm) | text | Confirm unit/locale | `5000` | Inline error, no silent clamp | Local-only by default |
| `cannualadditionincrease` | increase | Observed (confirm) | text | Confirm unit/locale | `3` | Inline error, no silent clamp | Local-only by default |
| `cmonthlyaddition` | Monthly contribution | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cmonthlyadditionincrease` | increase | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cinterestrate` | Interest rate | Observed (confirm) | text | Confirm unit/locale | `3` | Inline error, no silent clamp | Local-only by default |
| `ccompound` | Compound | Observed (confirm) | select (annually, semiannually, quarterly, monthly, semimonthly, biweekly (+3 more)) | Confirm unit/locale | `annually` | Inline error, no silent clamp | Local-only by default |
| `cyears` | Years to save | Observed (confirm) | text | Confirm unit/locale | `10` | Inline error, no silent clamp | Local-only by default |
| `ctaxtrate` | Tax rate | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Compound interest with growing annual/monthly deposits, Effective Annual Yield (APY, 12 CFR Part 1030), annual interest tax drag, and inflation-adjusted purchasing power.
- **Derivation/specification:**
  - `EAR = nominalToEffectiveAnnualRate(interestRate / 100, compoundingFrequency)`, `r_m = (1 + EAR)^(1/12) - 1`.
  - For each year `y = 1..years`:
    - `annualDeposit_y = annualContribution * (1 + annualIncreaseRate / 100)^(y - 1)`
    - `monthlyDeposit_y = monthlyContribution * (1 + monthlyIncreaseRate / 100)^(y - 1)`
    - Simulate 12 months (end-of-month `monthlyDeposit_y`, end-of-year `annualDeposit_y`).
    - Apply annual tax drag on gross interest earned: `tax_y = grossInterest_y * (taxRate / 100)`; `balance -= tax_y`.
    - Real purchasing power: `realBalance_y = balance / (1 + inflationRate / 100)^y`.
- **Bounds (`en-US`):** `initialDeposit` `0..100,000,000` (default `20000`), `annualContribution` `0..100,000,000` (default `5000`), `monthlyContribution` `0..100,000,000` (default `0`), `interestRate` `0..100%` (default `3`), `compoundingFrequency` (`annually` default), `years` integer `0..100` (default `10`), `taxRate` `0..99.99%` (default `0`), `inflationRate` `0..50%` (default `0`), `annualIncreaseRate` `0..50%` (default `0`), `monthlyIncreaseRate` `0..50%` (default `0`).
- **Worked examples:**
  1. **Ordinary:** `$20,000` initial, `$5,000/yr`, `$0/mo`, `3%` annually, `10` years, `0%` tax, `0%` inflation -> Ending Balance `$84,202.27` (`$70,000.00` total deposits, `$14,202.27` net interest).
  2. **Boundary (tax + inflation):** Same inputs with `22%` tax and `2.5%` inflation -> Net Ending Balance `$79,957.93`, Real Purchasing Power `$62,462.99`.
  3. **Invalid:** `taxRate = "100"` -> `{ ok: false, field: "taxRate", error: "Tax rate must be between 0 and 99.99." }`.
- **Authoritative primary source(s):** Pending source citation and license check.
- **Source rights/license/attribution:** Verify public-domain / open-standard / licensed dataset terms before use.
- **Jurisdiction, effective date, dataset version:** N/A or model-versioned
- **Required refresh cadence / event trigger:** On formula/source errata or scheduled review
- **Intermediate precision:** Double-precision / decimal-safe arithmetic as required by domain; avoid premature rounding.
- **Rounding and display policy:** Locale-aware formatting with documented decimal places; never display false precision.
- **Outputs:** Primary numeric result, unit, breakdown/schedule/chart where applicable, and assumption summary.
- **Assumptions, known limitations and unsupported cases:** Document boundary conditions and out-of-scope inputs explicitly.
- **Warnings/disclaimers:** Standard assumption and rounding disclosure.
- **Worked examples:** At least 3–5 reproducible worked examples (ordinary, boundary, and error cases) required before review.
- **Correction/contact route:** Page-level "Report an issue" link to editorial/calculation triage.

## UX and accessibility

- **UX archetype:** `schedule`
- **Subsection UX guidance:** Make compounding, contribution timing, rate type, fees and uncertainty explicit. Returns must not imply a guarantee.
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
