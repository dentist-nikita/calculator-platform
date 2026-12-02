# 401K Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Retirement](README.md)

## Identity and discovery

- **Calculator ID:** `401k`
- **Display name:** 401K Calculator
- **Primary category / parent navigation:** Finance → Retirement
- **Code catalog ID:** `retirement`
- **Lifecycle status:** `draft`
- **Risk tier:** C (changing rules/data — named jurisdiction & effective period, official source, refresh owner/cadence)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/401k-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/401k-calculator.html](https://www.calculator.net/401k-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** 401K Calculator task under Finance → Retirement.
- **Primary query intent hypothesis:** `401k calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `401K Calculator` (reference H1: `401K Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Finance → Retirement → 401K Calculator; related tools in `Retirement`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `currentAge` | Current Age | Required | integer `[18, 99]` | years | `30` | Inline error, no silent clamp | Local-only by default |
| `retirementAge` | Expected Retirement Age | Required | integer `(currentAge, 100]` | years | `65` | Inline error, no silent clamp | Local-only by default |
| `annualSalary` | Current Annual Salary | Required | decimal `(0, 100000000]` | USD (`en-US`) | `75000` | Inline error, no silent clamp | Local-only by default |
| `currentBalance` | Current 401(k) Balance | Required | decimal `[0, 100000000]` | USD | `35000` | Inline error, no silent clamp | Local-only by default |
| `contributionPercent` | Employee Contribution | Required | decimal `[0, 100]` | `%` of salary | `10` | Inline error, no silent clamp | Local-only by default |
| `employerMatchPercent` | Employer Match | Required | decimal `[0, 200]` | `%` of matched contribution | `50` | Inline error, no silent clamp | Local-only by default |
| `employerMatchLimitPercent` | Employer Match Cap | Required | decimal `[0, 100]` | `%` of salary | `6` | Inline error, no silent clamp | Local-only by default |
| `salaryGrowthRate` | Expected Salary Increase | Optional | decimal `[0, 30]` | `%/yr` | `3` | Inline error, no silent clamp | Local-only by default |
| `annualReturnRate` | Expected Annual Return | Optional | decimal `[0, 50]` | `%/yr` | `6.5` | Inline error, no silent clamp | Local-only by default |
| `inflationRate` | Expected Inflation Rate | Optional | decimal `[0, 30]` | `%/yr` | `2.5` | Inline error, no silent clamp | Local-only by default |
| `enforceIrsLimit` | Apply IRS Deferral Limit | Optional | enum (`yes`, `no`) | — | `yes` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Savings accumulation, withdrawals/depletion, annuity present/future value and dated benefit/tax rules.
- **Reference headings / topics observed:** 401(k) Early Withdrawal Costs Calculator; Maximize Employer 401(k) Match Calculator; 401(k) Information; General Pros and Cons of a 401(k); A 401(k) is a Defined Contribution Plan; 401(k) Investments; Employer Match; Early Withdrawal
- **Derivation/specification:**
  1. For each year `y` from `0` to `retirementAge - currentAge - 1` (`age = currentAge + y`):
     - `salary = annualSalary * (1 + salaryGrowthRate / 100)^y`
     - `rawEmployee = salary * (contributionPercent / 100)`
     - If `enforceIrsLimit === "yes"`, `employee = Math.min(rawEmployee, age >= 50 ? 24500 + 8000 : 24500)` (2026 IRS elective deferral limit $24,500 + $8,000 catch-up; 2025 reference: $23,500 + $7,500).
     - `employer = Math.min(employee, salary * (employerMatchLimitPercent / 100)) * (employerMatchPercent / 100)`.
     - Monthly compounding: `B = B * (1 + r / 12) + (employee + employer) / 12` for 12 months.
  2. Purchasing power: `realBalance = endingBalance / (1 + inflationRate / 100)^years`.
- **Authoritative primary source(s):** IRS Notice 2024-80 (2025 limits) & IRS Notice 2025-67 (2026 limits); IRS Publication 560.
- **Worked examples (verified):**
  1. **Ordinary:** Age `30` to `65`, `$75,000` salary, `$35,000` balance, `10%` employee, `50%` match up to `6%`, `3%` salary growth, `6.5%` return, `2.5%` inflation → Ending balance `~$1,945,000+` nominal (`~$820,000+` real).
  2. **Boundary (0% return, 0% growth, 0% inflation):** `$0` balance, `$100,000` salary, `10%` employee, `0%` match, `10` years → Exact `$100,000.00`.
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
