# Rental Property Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Mortgage and Real Estate](README.md)

## Identity and discovery

- **Calculator ID:** `rental-property`
- **Display name:** Rental Property Calculator
- **Primary category / parent navigation:** Finance → Mortgage and Real Estate
- **Code catalog ID:** `mortgage-real-estate`
- **Lifecycle status:** `draft`
- **Risk tier:** B (empirical/scientific model — primary source, applicability range, model version, domain review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/rental-property-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/rental-property-calculator.html](https://www.calculator.net/rental-property-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Rental Property Calculator task under Finance → Mortgage and Real Estate.
- **Primary query intent hypothesis:** `rental property calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Rental Property Calculator` (reference H1: `Rental Property Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Finance → Mortgage and Real Estate → Rental Property Calculator; related tools in `Mortgage and Real Estate`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `cprice` | Purchase Price | Observed (confirm) | text | Confirm unit/locale | `200000` | Inline error, no silent clamp | Local-only by default |
| `cuseloan` | Yes | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `yes` | Inline error, no silent clamp | Local-only by default |
| `cdownpayment` | Down Payment | Observed (confirm) | text | Confirm unit/locale | `20` | Inline error, no silent clamp | Local-only by default |
| `cinterest` | Interest Rate | Observed (confirm) | text | Confirm unit/locale | `6` | Inline error, no silent clamp | Local-only by default |
| `cloanterm` | Loan Term | Observed (confirm) | text | Confirm unit/locale | `30` | Inline error, no silent clamp | Local-only by default |
| `cothercost` | Closing Cost | Observed (confirm) | text | Confirm unit/locale | `6000` | Inline error, no silent clamp | Local-only by default |
| `cneedrepair` | Yes | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `yes` | Inline error, no silent clamp | Local-only by default |
| `crepaircost` | Repair Cost | Observed (confirm) | text | Confirm unit/locale | `20000` | Inline error, no silent clamp | Local-only by default |
| `cafterrepairvalue` | Value after Repairs | Observed (confirm) | text | Confirm unit/locale | `260000` | Inline error, no silent clamp | Local-only by default |
| `ctax` | Property Tax | Observed (confirm) | text | Confirm unit/locale | `3000` | Inline error, no silent clamp | Local-only by default |
| `ctaxincrease` | Property Tax | Observed (confirm) | text | Confirm unit/locale | `3` | Inline error, no silent clamp | Local-only by default |
| `cinsurance` | Total Insurance | Observed (confirm) | text | Confirm unit/locale | `1200` | Inline error, no silent clamp | Local-only by default |
| `cinsuranceincrease` | Total Insurance | Observed (confirm) | text | Confirm unit/locale | `3` | Inline error, no silent clamp | Local-only by default |
| `choa` | HOA Fee | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `choaincrease` | HOA Fee | Observed (confirm) | text | Confirm unit/locale | `3` | Inline error, no silent clamp | Local-only by default |
| `cmaintenance` | Maintenance | Observed (confirm) | text | Confirm unit/locale | `2000` | Inline error, no silent clamp | Local-only by default |
| `cmaintenanceincrease` | Maintenance | Observed (confirm) | text | Confirm unit/locale | `3` | Inline error, no silent clamp | Local-only by default |
| `cother` | Other Costs | Observed (confirm) | text | Confirm unit/locale | `500` | Inline error, no silent clamp | Local-only by default |
| `cotherincrease` | Other Costs | Observed (confirm) | text | Confirm unit/locale | `3` | Inline error, no silent clamp | Local-only by default |
| `crent` | Monthly Rent | Observed (confirm) | text | Confirm unit/locale | `2000` | Inline error, no silent clamp | Local-only by default |
| `crentincrease` | Monthly Rent | Observed (confirm) | text | Confirm unit/locale | `3` | Inline error, no silent clamp | Local-only by default |
| `cotherincome` | Other Monthly Income | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cotherincomeincrease` | Other Monthly Income | Observed (confirm) | text | Confirm unit/locale | `3` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Time value of money, amortization, APR/fee normalization, cash-flow comparison, affordability and rental-property scenarios.
- **Reference headings / topics observed:** Rental Property Investments; General Guidelines; Internal Rate of Return; Capitalization Rate; Cash Flow Return on Investment; Things to Keep in Mind; Other Types of Real Estate Investments
- **Derivation/specification:** Exact equation/algorithm to be documented and verified prior to implementation.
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

## Verified Implementation Contract (`en-US`, v1.0.0)

- **Authoritative Source:** Standard real estate investment cash-flow, Cap Rate, Cash-on-Cash Return, and Internal Rate of Return (NPV = 0) definitions.
- **Inputs & Bounds:** `purchasePrice` (`200000`), `useLoan` (`true`), `downPaymentPercent` (`20%`), `interestRate` (`6%`), `loanTermYears` (`1..40`, `30`), `closingCost` (`6000`), `monthlyRent` (`2000`), `vacancyRate` (`5%`), operating expenses (`propertyTaxAnnual: 3000`, `insuranceAnnual: 1200`, `maintenanceAnnual: 2000`, `hoaAnnual: 0`, `otherExpensesAnnual: 500`), growth rates (`3%`), `holdingYears` (`1..40`, `20`), `sellingCostPercent` (`8%`).
- **Formulas:** `EGI = GrossRent * (1 - Vacancy%)`; `NOI = EGI - OpEx`; `CapRate = NOI / PurchasePrice`; `CashOnCash = (NOI - DebtService) / TotalInitialCash`; `IRR` solves `NPV(IRR) = 0` across `t = 0..holdingYears`.
- **Worked Examples:**
  1. **Ordinary (Leveraged):** `$200,000` price, `20%` down (`$46,000` cash), `$2,000/mo` rent, `5%` vacancy -> Year 1 NOI `$16,100`, Cap Rate `8.05%`, Monthly P&I `$959.28`, IRR `> 10%`.
  2. **All-Cash + Repairs:** `useLoan = false`, `$20,000` repairs, `$260,000` ARV -> `$226,000` initial cash, `$0` debt service, ARV Cap Rate `6.19%`.
  3. **Error:** `purchasePrice = 0` or `holdingYears = 50` -> inline validation error.
