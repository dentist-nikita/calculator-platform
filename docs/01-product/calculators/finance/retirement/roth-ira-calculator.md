# Roth IRA Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Retirement](README.md)

## Identity and discovery

- **Calculator ID:** `roth-ira`
- **Display name:** Roth IRA Calculator
- **Primary category / parent navigation:** Finance → Retirement
- **Code catalog ID:** `retirement`
- **Lifecycle status:** `draft`
- **Risk tier:** C (changing rules/data — named jurisdiction & effective period, official source, refresh owner/cadence)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/roth-ira-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/roth-ira-calculator.html](https://www.calculator.net/roth-ira-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Roth IRA Calculator task under Finance → Retirement.
- **Primary query intent hypothesis:** `roth ira calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Roth IRA Calculator` (reference H1: `Roth IRA Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Finance → Retirement → Roth IRA Calculator; related tools in `Retirement`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `currentBalance` | Current Roth IRA Balance | Required | decimal `[0, 100000000]` | USD (`en-US`) | `30000` | Inline error, no silent clamp | Local-only by default |
| `annualContribution` | Annual Contribution | Required | decimal `[0, 100000]` | USD/yr | `7000` | Inline error, no silent clamp | Local-only by default |
| `maximizeContribution` | Maximize IRS Annual Limit | Required | enum (`no`, `yes`) | — | `no` | Inline error, no silent clamp | Local-only by default |
| `expectedReturn` | Expected Annual Return | Required | decimal `[0, 50]` | `%/yr` | `6.5` | Inline error, no silent clamp | Local-only by default |
| `currentAge` | Current Age | Required | integer `[18, 99]` | years | `30` | Inline error, no silent clamp | Local-only by default |
| `retirementAge` | Retirement Age | Required | integer `(currentAge, 100]` | years | `65` | Inline error, no silent clamp | Local-only by default |
| `marginalTaxRate` | Marginal Tax Rate | Required | decimal `[0, 60]` | `%` | `22` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Savings accumulation, withdrawals/depletion, annuity present/future value and dated benefit/tax rules.
- **Reference headings / topics observed:** Result; Annual Schedule; Roth IRA Contributions; Roth IRA Distribution Details; Pros of Roth IRA; Cons of Roth IRA; Converting Traditional IRAs into Roth IRAs
- **Derivation/specification:**
  1. Each year `y` from `0` to `retirementAge - currentAge - 1` (`age = currentAge + y`):
     - `contrib = maximizeContribution === "yes" ? (age >= 50 ? 8600 : 7500) : annualContribution` (2026 IRS limit $7,500 + $1,100 catch-up; 2025 limit $7,000 + $1,000).
     - Roth IRA (tax-free): `rothBalance = rothBalance * (1 + r) + contrib`.
     - Taxable comparison account: `taxableReturn = r * (1 - marginalTaxRate / 100)`, `taxableBalance = taxableBalance * (1 + taxableReturn) + contrib`.
  2. `taxSavingsAdvantage = rothEndingBalance - taxableEndingBalance`.
- **Authoritative primary source(s):** IRS Publication 590-A & 590-B; IRS Notice 2024-80 (2025) & Notice 2025-67 (2026).
- **Worked examples (verified):**
  1. **Ordinary:** `$30,000` balance, `$7,000/yr`, `6.5%` return, age `30` to `65`, `22%` tax rate → Roth balance `$1,140,110.48` vs Taxable `$810,871.81`, tax savings `$329,238.67`.
  2. **Boundary (0% return):** `$10,000` balance, `$5,000/yr`, `0%` return, `10` years → Roth `$60,000.00`, Taxable `$60,000.00`, tax advantage `$0.00`.
  3. **Error:** `retirementAge <= currentAge` → rejected with inline error.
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

- **UX archetype:** `scenario`
- **Subsection UX guidance:** Treat outputs as scenario estimates; rule-based projections need jurisdiction, effective year, source and a refresh owner.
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
