# VA Mortgage Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Mortgage and Real Estate](README.md)

## Identity and discovery

- **Calculator ID:** `va-mortgage`
- **Display name:** VA Mortgage Calculator
- **Primary category / parent navigation:** Finance → Mortgage and Real Estate
- **Code catalog ID:** `mortgage-real-estate`
- **Lifecycle status:** `draft`
- **Risk tier:** C (changing rules/data — named jurisdiction & effective period, official source, refresh owner/cadence)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/va-mortgage-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/va-mortgage-calculator.html](https://www.calculator.net/va-mortgage-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** VA Mortgage Calculator task under Finance → Mortgage and Real Estate.
- **Primary query intent hypothesis:** `va mortgage calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `VA Mortgage Calculator` (reference H1: `VA Mortgage Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Finance → Mortgage and Real Estate → VA Mortgage Calculator; related tools in `Mortgage and Real Estate`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `homePrice` | Home Price | Required | decimal `(0, 100000000]` | USD (`en-US`) | `500000` | Inline error, no silent clamp | Local-only by default |
| `downPayment` | Down Payment | Required | decimal `[0, 100)` (`%`) or `[0, homePrice)` (`$`) | `%` or USD | `0` | Inline error, no silent clamp | Local-only by default |
| `downPaymentUnit` | Down Payment Unit | Required | enum (`percent`, `amount`) | — | `percent` | Inline error, no silent clamp | Local-only by default |
| `loanTermYears` | Loan Term | Required | integer `[1, 50]` | years | `30` | Inline error, no silent clamp | Local-only by default |
| `interestRate` | Interest Rate (APR) | Required | decimal `[0, 100]` | `%` | `6.5` | Inline error, no silent clamp | Local-only by default |
| `firstTimeUse` | VA Loan Use | Required | enum (`first`, `subsequent`) | — | `first` | Inline error, no silent clamp | Local-only by default |
| `fundingFeeExempt` | VA Funding Fee Exempt | Required | enum (`no`, `yes`) | — | `no` | Inline error, no silent clamp | Local-only by default |
| `fundingFeeOption` | Funding Fee Payment | Required | enum (`financed`, `upfront`) | — | `financed` | Inline error, no silent clamp | Local-only by default |
| `propertyTax` | Property Taxes (Annual) | Optional | decimal `[0, 25]` (`%`) or `[0, 10000000]` (`$`) | `%` or USD/yr | `1.2` | Inline error, no silent clamp | Local-only by default |
| `propertyTaxUnit` | Property Tax Unit | Optional | enum (`percent`, `amount`) | — | `percent` | Inline error, no silent clamp | Local-only by default |
| `homeInsurance` | Home Insurance (Annual) | Optional | decimal `[0, 1000000]` | USD/yr | `2400` | Inline error, no silent clamp | Local-only by default |
| `hoaMonthly` | HOA Fee (Monthly) | Optional | decimal `[0, 100000]` | USD/mo | `0` | Inline error, no silent clamp | Local-only by default |
| `otherCostsAnnual` | Other Annual Costs | Optional | decimal `[0, 1000000]` | USD/yr | `0` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Time value of money, amortization, APR/fee normalization, cash-flow comparison, affordability and rental-property scenarios.
- **Reference headings / topics observed:** Monthly Pay: $3,441.02; Amortization schedule; VA Funding Fee; Other Common Fees Paid at Closing; Pros and Cons of VA Loans; Prepayment; House Affordability
- **Derivation/specification:**
  1. `baseLoanAmount = homePrice - downPaymentAmount`.
  2. VA Funding Fee Rate (purchase/construction, effective April 7, 2023): `0%` if exempt; otherwise for first-time use: `2.15%` (<5% down), `1.50%` (5% to <10% down), `1.25%` (>=10% down); for subsequent use: `3.30%` (<5% down), `1.50%` (5% to <10% down), `1.25%` (>=10% down).
  3. `fundingFeeAmount = baseLoanAmount * (fundingFeeRate / 100)`.
  4. `totalLoanAmount = fundingFeeOption === "financed" ? baseLoanAmount + fundingFeeAmount : baseLoanAmount`.
  5. Monthly P&I: `M = L * (r * (1 + r)^n) / ((1 + r)^n - 1)` where `r = interestRate / 100 / 12`, `n = loanTermYears * 12` (or `L / n` when `r = 0`).
  6. Total Monthly Payment = `M + monthlyPropertyTax + monthlyHomeInsurance + hoaMonthly + monthlyOtherCosts`.
- **Authoritative primary source(s):** U.S. Department of Veterans Affairs (VA.gov) — VA Funding Fee and Loan Closing Costs; CFPB fixed-rate mortgage amortization.
- **Worked examples (verified):**
  1. **Ordinary:** `$500,000` home, `0%` down, `30` yr, `6.5%` APR, first-time use, non-exempt, financed, `1.2%` tax, `$2,400/yr` insurance → Funding fee `$10,750` (`2.15%`), total loan `$510,750`, Monthly P&I `$3,228.29`, Total monthly `$3,928.29`.
  2. **Subsequent use with 10% down:** `$400,000` home, `10%` down (`$40,000`), `30` yr, `6%` APR, subsequent use, financed → Base loan `$360,000`, Funding fee `$4,500` (`1.25%`), total loan `$364,500`, Monthly P&I `$2,185.36`.
  3. **Boundary (0% APR, exempt):** `$500,000` home, `0%` down, `30` yr, `0%` APR, exempt → Funding fee `$0`, Monthly P&I `$1,388.89`.
  4. **Error:** `downPayment >= homePrice` → rejected with inline error.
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
- **Subsection UX guidance:** Separate loan principal/interest from taxes, insurance, fees, maintenance, and assumptions; FHA/VA programs require jurisdiction and dated eligibility/rule sources.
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
