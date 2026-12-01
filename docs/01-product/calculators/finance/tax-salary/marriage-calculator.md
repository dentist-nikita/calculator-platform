# Marriage Tax Calculator Specification

**Status:** draft / planned  
**Section:** [Finance](../README.md)  
**Subsection:** [Tax and Salary](README.md)

## Identity and discovery

- **Calculator ID:** `marriage`
- **Display name:** Marriage Tax Calculator
- **Primary category / parent navigation:** Finance → Tax and Salary
- **Code catalog ID:** `tax-salary`
- **Lifecycle status:** `draft`
- **Risk tier:** C (changing rules/data — named jurisdiction & effective period, official source, refresh owner/cadence)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/marriage-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/marriage-calculator.html](https://www.calculator.net/marriage-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Marriage Tax Calculator task under Finance → Tax and Salary.
- **Primary query intent hypothesis:** `marriage tax calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Marriage Tax Calculator` (reference H1: `Marriage Tax Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Finance → Tax and Salary → Marriage Tax Calculator; related tools in `Tax and Salary`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `csalaryincome` | Salary+Business Income | Observed (confirm) | text | Confirm unit/locale | `65000` | Inline error, no silent clamp | Local-only by default |
| `csalaryincome2` | Salary+Business Income | Observed (confirm) | text | Confirm unit/locale | `45000` | Inline error, no silent clamp | Local-only by default |
| `cinterestincome` | Interest+Dividends Income | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cinterestincome2` | Interest+Dividends Income | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `crentalincome` | Rental, Royalty, Passive Income | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `crentalincome2` | Rental, Royalty, Passive Income | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cshortcapitalgain` | Short Term Capital Gain | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cshortcapitalgain2` | Short Term Capital Gain | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `clongcapitalgain` | Long Term Capital Gain | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `clongcapitalgain2` | Long Term Capital Gain | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cqualifieddividends` | Qualified Dividends | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cqualifieddividends2` | Qualified Dividends | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `c401k` | 401K, IRA... Savings | Observed (confirm) | text | Confirm unit/locale | `10000` | Inline error, no silent clamp | Local-only by default |
| `c401k2` | 401K, IRA... Savings | Observed (confirm) | text | Confirm unit/locale | `6000` | Inline error, no silent clamp | Local-only by default |
| `cfilestatus` | File Status (Before Marriage) | Observed (confirm) | select (Single, Qualified Widow, Head of Household) | Confirm unit/locale | `Single` | Inline error, no silent clamp | Local-only by default |
| `cfilestatus2` | SingleQualified WidowHead of Household | Observed (confirm) | select (Single, Qualified Widow, Head of Household) | Confirm unit/locale | `Single` | Inline error, no silent clamp | Local-only by default |
| `callowance` | No. of Dependents | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `callowance2` | No. of Dependents | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cstandarddeduction1` | yes | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `yes` | Inline error, no silent clamp | Local-only by default |
| `ctotaldeduction` | Deductions: Mortgage Interest Charitable Donations Student Loan Interest, $2,500 | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cstandarddeduction21` | yes | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `yes` | Inline error, no silent clamp | Local-only by default |
| `ctotaldeduction2` | Use Standard Deduction? yes no Total Deductions: | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cstatetax` | State+City Tax Rate | Observed (confirm) | text | Confirm unit/locale | `5` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Progressive tax brackets, payroll calculations and take-home pay using dated jurisdictional rules.
- **Reference headings / topics observed:** Benefits of Filing Jointly as Married Spouses; Married Filing Separately; The Marriage Penalty
- **Derivation/specification:** Exact equation/algorithm to be documented and verified prior to implementation.
- **Authoritative primary source(s):** Pending source citation and license check.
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
