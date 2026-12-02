# FHA Loan Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Mortgage and Real Estate](README.md)

## Identity and discovery

- **Calculator ID:** `fha-loan`
- **Display name:** FHA Loan Calculator
- **Primary category / parent navigation:** Finance → Mortgage and Real Estate
- **Code catalog ID:** `mortgage-real-estate`
- **Lifecycle status:** `draft`
- **Risk tier:** C (changing rules/data — named jurisdiction & effective period, official source, refresh owner/cadence)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/fha-loan-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/fha-loan-calculator.html](https://www.calculator.net/fha-loan-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** FHA Loan Calculator task under Finance → Mortgage and Real Estate.
- **Primary query intent hypothesis:** `fha loan calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `FHA Loan Calculator` (reference H1: `FHA Loan Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Finance → Mortgage and Real Estate → FHA Loan Calculator; related tools in `Mortgage and Real Estate`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `chouseprice` | Home Price | Observed (confirm) | text | Confirm unit/locale | `500000` | Inline error, no silent clamp | Local-only by default |
| `cdownpayment` | Down Payment | Observed (confirm) | text | Confirm unit/locale | `3.5` | Inline error, no silent clamp | Local-only by default |
| `cdownpaymentunit` | Down Payment | Observed (confirm) | select (%, $) | Confirm unit/locale | `%` | Inline error, no silent clamp | Local-only by default |
| `cloanterm` | Loan Term | Observed (confirm) | text | Confirm unit/locale | `30` | Inline error, no silent clamp | Local-only by default |
| `cinterestrate` | Interest Rate | Observed (confirm) | text | Confirm unit/locale | `7.125` | Inline error, no silent clamp | Local-only by default |
| `cupfrontmip` | Upfront FHA MIP | Observed (confirm) | text | Confirm unit/locale | `1.75` | Inline error, no silent clamp | Local-only by default |
| `cannualmip` | Annual FHA MIP | Observed (confirm) | text | Confirm unit/locale | `0.55` | Inline error, no silent clamp | Local-only by default |
| `cmipduration` | Annual FHAMIP Duration | Observed (confirm) | select (Loan Term, 11 Years, 5 Years, 78% LTV, No Annual MIP) | Confirm unit/locale | `Loan Term` | Inline error, no silent clamp | Local-only by default |
| `caddoptional` | Include Optionals Below | Observed (confirm) | checkbox | Confirm unit/locale | `1` | Inline error, no silent clamp | Local-only by default |
| `cpropertytaxes` | Property Taxes | Observed (confirm) | text | Confirm unit/locale | `1.2` | Inline error, no silent clamp | Local-only by default |
| `cpropertytaxesunit` | Property Taxes | Observed (confirm) | select (%, $) | Confirm unit/locale | `%` | Inline error, no silent clamp | Local-only by default |
| `chomeins` | Home Insurance | Observed (confirm) | text | Confirm unit/locale | `2500` | Inline error, no silent clamp | Local-only by default |
| `choa` | HOA Fee | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cothercost` | Other Costs | Observed (confirm) | text | Confirm unit/locale | `5000` | Inline error, no silent clamp | Local-only by default |
| `cstartmonth` | Start Date | Observed (confirm) | select (Jan, Feb, Mar, Apr, May, Jun (+6 more)) | Confirm unit/locale | `Dec` | Inline error, no silent clamp | Local-only by default |
| `cstartyear` | Start Date | Observed (confirm) | text | Confirm unit/locale | `2026` | Inline error, no silent clamp | Local-only by default |
| `cpropertytaxesincrease` | Property Taxes Increase | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `chomeinsincrease` | Home Insurance Increase | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `choainsincrease` | HOA Fee Increase | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cothercostincrease` | Other Costs Increase | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cextramonthly` | Extra Payments | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cextramonthlystartmonth` | Extra Payments | Observed (confirm) | select (Jan, Feb, Mar, Apr, May, Jun (+6 more)) | Confirm unit/locale | `Dec` | Inline error, no silent clamp | Local-only by default |
| `cextramonthlystartyear` | Extra Payments | Observed (confirm) | text | Confirm unit/locale | `2026` | Inline error, no silent clamp | Local-only by default |
| `cextrayearly` | Extra Monthly Pay from JanFebMarAprMayJunJulAugSepOctNovDec | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cextrayearlystartmonth` | Extra Monthly Pay from JanFebMarAprMayJunJulAugSepOctNovDec | Observed (confirm) | select (Jan, Feb, Mar, Apr, May, Jun (+6 more)) | Confirm unit/locale | `Dec` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Time value of money, amortization, APR/fee normalization, cash-flow comparison, affordability and rental-property scenarios.
- **Reference headings / topics observed:** Monthly Pay: $3,309.64; Amortization schedule; Mortgage Insurance Premiums; 2026 FHA Annual MIP Rates; Pros and Cons of FHA Loans; Home Affordability; Prepayment; FHA 203K Loans
- **Derivation/specification:**
  - `baseLoanAmount = homePrice - downPaymentAmount` (requires `downPaymentPercent >= 3.5%`)
  - `upfrontMipAmount = baseLoanAmount * (upfrontMipPercent / 100)`
  - `totalLoanAmount = financeUpfrontMip ? baseLoanAmount + upfrontMipAmount : baseLoanAmount`
  - Fixed-rate monthly P&I amortization on `totalLoanAmount`; `monthlyMip = (baseLoanAmount * (annualMipPercent / 100)) / 12` for 132 months if `LTV <= 90%` (Auto HUD rule) or full term otherwise.
- **Authoritative primary source(s):** HUD Mortgagee Letter 2023-05 (1.75% UFMIP; 0.50%–0.55% annual MIP; 11-year vs. full-term duration).
- **Worked examples:**
  1. **Ordinary ($400,000, 3.5% down, 30 yr, 6.5% APR, 1.75% financed UFMIP, 0.55% MIP):** Base $386,000, UFMIP $6,755, Total Loan $392,755, P&I $2,482.48, MIP $176.92, Escrow $550.00 → $3,209.40/mo.
  2. **10% down (LTV 90%):** Annual MIP drops off after 132 months (11 years).
  3. **Boundary (0% APR, unfinanced UFMIP):** Total Loan $386,000, P&I $1,072.22/mo, $0 interest.
  4. **Error:** Down payment < 3.5% or home price ≤ 0 → inline error.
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
