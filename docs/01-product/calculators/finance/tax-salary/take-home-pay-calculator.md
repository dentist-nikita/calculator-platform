# Take-Home-Paycheck Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Tax and Salary](README.md)

## Identity and discovery

- **Calculator ID:** `take-home-pay`
- **Display name:** Take-Home-Paycheck Calculator
- **Primary category / parent navigation:** Finance → Tax and Salary
- **Code catalog ID:** `tax-salary`
- **Lifecycle status:** `draft`
- **Risk tier:** C (changing rules/data — named jurisdiction & effective period, official source, refresh owner/cadence)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/take-home-pay-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/take-home-pay-calculator.html](https://www.calculator.net/take-home-pay-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Take-Home-Paycheck Calculator task under Finance → Tax and Salary.
- **Primary query intent hypothesis:** `take-home-paycheck calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Take-Home-Paycheck Calculator` (reference H1: `Take-Home-Paycheck Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Finance → Tax and Salary → Take-Home-Paycheck Calculator; related tools in `Tax and Salary`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `cannualincome` | Your job income (salary) | Observed (confirm) | text | Confirm unit/locale | `80000` | Inline error, no silent clamp | Local-only by default |
| `cpayfrequency` | Pay frequency | Observed (confirm) | select (Daily, Weekly, Bi-weekly, Semi-monthly, Monthly, Quarterly (+2 more)) | Confirm unit/locale | `Bi-weekly` | Inline error, no silent clamp | Local-only by default |
| `cfilestatus` | File status | Observed (confirm) | select (Single, Filing Jointly or Qualified Widow, Married Filing Separately, Head of Household) | Confirm unit/locale | `Single` | Inline error, no silent clamp | Local-only by default |
| `cchildren` | Number of children under age 17 | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cotherdep` | Number of other dependents | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cnonjobincome` | Other income (not from jobs) | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `chelddeduction` | Pretax deductions withheld | Observed (confirm) | text | Confirm unit/locale | `6000` | Inline error, no silent clamp | Local-only by default |
| `cnothelddeduction` | Deductions not withheld | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `citemdeduction` | Itemized deductions | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `chasotherjobincome` | Yes | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `yes` | Inline error, no silent clamp | Local-only by default |
| `cjobincome2` | Income #2 | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cjobincome3` | Income #3 | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cstatetax` | State income tax rate | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `ccitytax` | City income tax rate | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cage65` | Yes | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `yes` | Inline error, no silent clamp | Local-only by default |
| `cspouse65` | Yes | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `yes` | Inline error, no silent clamp | Local-only by default |
| `ctips` | Qualified tips income | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `covertime` | Qualified overtime compensation | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cloaninterest` | Qualified passenger vehicle loan interest | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cgifts` | Cash gifts to charities | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cselfemployed` | Yes | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `yes` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Progressive tax brackets, payroll calculations and take-home pay using dated jurisdictional rules.
- **Reference headings / topics observed:** Income Tax; FICA Tax; Take Home Pay; How to Increase a Take Home Paycheck; 2026 Tax Brackets; 2025 Tax Brackets; 2024 Tax Brackets; 2023 Tax Brackets
- **Derivation/specification:**
  - `federalAgi = max(0, annualGross - preTax401kAnnual - preTaxHsaHealth)`
  - `federalTaxableIncome = max(0, federalAgi - standardDeduction(taxYear, filingStatus))`
  - `ficaWages = max(0, annualGross - preTaxHsaHealth)`
  - `socialSecurityTax = min(ficaWages, wageBase(taxYear)) * 0.062`
  - `medicareTax = ficaWages * 0.0145 + max(0, ficaWages - addMedicareThreshold(filingStatus)) * 0.009`
  - `annualNet = annualGross - preTax401kAnnual - preTaxHsaHealth - federalIncomeTax - socialSecurityTax - medicareTax - stateTax - localTax`
- **Authoritative primary source(s):** IRS Rev. Proc. 2024-40 (2025) & 2025-32 (2026); SSA OASDI Wage Base ($176,100 for 2025; $184,500 for 2026).
- **Worked examples:**
  1. **Ordinary ($80,000, 2026 Single, Bi-weekly, 5% 401k, $1,200 HSA, 4.5% state):** Federal $7,626.00, SS $4,885.60, Medicare $1,142.60, State $3,366.00 → Annual Net $57,779.80 ($2,222.30/paycheck).
  2. **High earner ($250,000, 2026 Single):** SS capped at $11,439.00; Additional Medicare $450.00.
  3. **Boundary ($0 gross):** $0 net, 0% effective rate.
  4. **Error:** Combined pre-tax deductions > gross or state tax > 25% → inline error.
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
