# Income Tax Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Tax and Salary](README.md)

## Identity and discovery

- **Calculator ID:** `tax`
- **Display name:** Income Tax Calculator
- **Primary category / parent navigation:** Finance → Tax and Salary
- **Code catalog ID:** `tax-salary`
- **Lifecycle status:** `draft`
- **Risk tier:** C (changing rules/data — named jurisdiction & effective period, official source, refresh owner/cadence)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/tax-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/tax-calculator.html](https://www.calculator.net/tax-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Income Tax Calculator task under Finance → Tax and Salary.
- **Primary query intent hypothesis:** `income tax calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Income Tax Calculator` (reference H1: `Income Tax Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Finance → Tax and Salary → Income Tax Calculator; related tools in `Tax and Salary`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `cfilestatus` | File Status | Observed (confirm) | select (Single, Married Filing Jointly, Married Filing Separately, Head of Household, Qualified Widow) | Confirm unit/locale | `Single` | Inline error, no silent clamp | Local-only by default |
| `callowance` | No. of Young Dependents | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `callowanceold` | No. of Other Dependents | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `ctaxyear` | 2026 (return filed in 2027) | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `2026` | Inline error, no silent clamp | Local-only by default |
| `cage` | Age | Observed (confirm) | text | Confirm unit/locale | `30` | Inline error, no silent clamp | Local-only by default |
| `csalaryincome` | Wages, Tips, Other Compensation | Observed (confirm) | text | Confirm unit/locale | `80000` | Inline error, no silent clamp | Local-only by default |
| `cwithheld` | Federal Income Tax Withheld | Observed (confirm) | text | Confirm unit/locale | `9000` | Inline error, no silent clamp | Local-only by default |
| `csalarystate` | State Income Tax Withheld | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `csalarylocal` | Local Income Tax Withheld | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `chasbusiness` | yes | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `yes` | Inline error, no silent clamp | Local-only by default |
| `cbusinessincome` | Business Income | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cestimatedtax` | Estimated Tax Paid | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cmedicarewage` | Medicare Wages | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cage2` | Age | Observed (confirm) | text | Confirm unit/locale | `30` | Inline error, no silent clamp | Local-only by default |
| `csalaryincome2` | Wages, Tips, Other Compensation | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cwithheld2` | Federal Income Tax Withheld | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `csalarystate2` | State Income Tax Withheld | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `csalarylocal2` | Local Income Tax Withheld | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `chasbusiness2` | yes | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `yes` | Inline error, no silent clamp | Local-only by default |
| `cbusinessincome2` | Business Income | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cestimatedtax2` | Estimated Tax Paid | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cmedicarewage2` | Medicare Wages | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Progressive tax brackets, payroll calculations and take-home pay using dated jurisdictional rules.
- **Reference headings / topics observed:** Taxable Income; Other Taxable Income; Exemptions; Tax Deductions; Standard vs. Itemized Deductions; Tax Credits; Income; Children
- **Derivation/specification:**
  - `AGI = max(0, grossIncome - preTaxDeductions)`
  - `appliedDeduction = deductionMode === "itemized" ? itemizedDeductions : standardDeduction(taxYear, filingStatus)`
  - `taxableIncome = max(0, AGI - appliedDeduction)`
  - Progressive bracket sum across 10%, 12%, 22%, 24%, 32%, 35%, 37% brackets, minus `taxCredits` (floored at $0).
  - `refundOrOwed = taxWithheld - estimatedTax`
- **Authoritative primary source(s):** IRS Rev. Proc. 2024-40 (Tax Year 2025) and IRS Rev. Proc. 2025-32 (Tax Year 2026).
- **Worked examples:**
  1. **Ordinary (2026 Single):** $85,000 gross, $5,000 pre-tax, standard deduction ($16,100) → $63,900 taxable → $8,770.00 tax (22% marginal, 10.32% effective).
  2. **Married Filing Jointly with Credits (2025):** $150,000 gross, $10,000 pre-tax, standard deduction ($30,000), $2,000 credits → $110,000 taxable → $12,028.00 tax.
  3. **Boundary ($0 taxable):** $15,000 gross, $20,000 itemized deduction → $0 taxable, $0 tax, 0% marginal.
  4. **Error:** Pre-tax deductions > gross income or negative numbers → inline validation error.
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
