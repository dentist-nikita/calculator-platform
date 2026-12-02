# Estate Tax Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Tax and Salary](README.md)

## Identity and discovery

- **Calculator ID:** `estate-tax`
- **Display name:** Estate Tax Calculator
- **Primary category / parent navigation:** Finance → Tax and Salary
- **Code catalog ID:** `tax-salary`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** C (changing rules/data — IRS Form 706, IRC § 2001(c), 2025 $13.99M IRS Rev. Proc. 2024-40 & 2026 $15.00M federal basic exclusion)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/estate-tax-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/estate-tax-calculator.html](https://www.calculator.net/estate-tax-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Estate Tax Calculator task under Finance → Tax and Salary.
- **Primary query intent hypothesis:** `estate tax calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Estate Tax Calculator` (reference H1: `Estate Tax Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Finance → Tax and Salary → Estate Tax Calculator; related tools in `Tax and Salary`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `residence` | Residence & Other Real Estate | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `stock` | Stocks, Bonds, and Other Investments | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `saving` | Savings, CDs, and Checking Account Balance | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `vehicle` | Vehicles, Boats, and Other Properties | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `retirement` | Retirement Plans | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `lifeinsurance` | Life Insurance Benefit | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `otherasset` | Other Assets | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `debt` | Debts (mortgages, loan, credit cards, etc) | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `funeral` | Funeral, Administration, and Claims Expenses | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `charitable` | Charitable Contributions | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `statetax` | State Inheritance or Estate Taxes | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `lifetimegifted` | Total amount you've gifted tax free in your lifetime | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Progressive tax brackets, payroll calculations and take-home pay using dated jurisdictional rules.
- **Reference headings / topics observed:** U.S. Estate and Gift Tax Exemptions and Tax Rates; Estate Tax; Inheritance Tax; Determining Taxable Value of an Estate; Reducing Estate Tax; Estate Planning
- **Derivation/specification:**
  - `grossEstate = residence + stocks + savings + vehicles + retirement + lifeInsurance + otherAssets`
  - `totalDeductions = debts + funeralAndAdmin + charitable + stateEstateTax`
  - `taxableEstate = max(0, grossEstate - totalDeductions)`
  - `taxBase = taxableEstate + lifetimeGifted`
  - `estimatedFederalEstateTax = max(0, tentativeTax(taxBase) - tentativeTax(exemptionAmount))` using IRC § 2001(c) progressive schedule (18%–40% over $1M) and `exemptionAmount` = `$13,990,000` (2025) or `$15,000,000` (2026).
  - Input bounds: each dollar field `$0` to `$1,000,000,000,000` (blank treated as `$0`, max 32 chars).
- **Authoritative primary source(s):** IRS Form 706, IRC § 2001(c), IRS Rev. Proc. 2024-40 (2025), 2026 $15.00M federal basic exclusion.
- **Worked examples:**
  1. Ordinary (2026): Gross `$18,000,000`, Deductions `$1,000,000`, Lifetime Gifts `$1,000,000` → Tax Base `$18,000,000` → Excess `$3,000,000` → Tax `$1,200,000`.
  2. Ordinary (2025): Same inputs under `$13,990,000` exemption → Excess `$4,010,000` → Tax `$1,604,000`.
  3. Boundary: Tax Base `$5,000,000` (below exemption) → Tax `$0`.
  4. Error: Negative asset input (`-5000`) → inline error on `residence`.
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
- **Subsection UX guidance:** Jurisdiction, tax year, filing status and pay period are required and prominent; keep wage/payroll inputs local and never send to analytics/ads.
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
