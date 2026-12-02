# Investment Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Investment](README.md)

## Identity and discovery

- **Calculator ID:** `investment`
- **Display name:** Investment Calculator
- **Primary category / parent navigation:** Finance → Investment
- **Code catalog ID:** `investment`
- **Lifecycle status:** `draft`
- **Risk tier:** B (empirical/scientific model — primary source, applicability range, model version, domain review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/investment-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/investment-calculator.html](https://www.calculator.net/investment-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Investment Calculator task under Finance → Investment.
- **Primary query intent hypothesis:** `investment calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Investment Calculator` (reference H1: `Investment Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Finance → Investment → Investment Calculator; related tools in `Investment`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `ctargetamountv` | Your Target | Observed (confirm) | text | Confirm unit/locale | `1000000` | Inline error, no silent clamp | Local-only by default |
| `cstartingprinciplev` | Starting Amount | Observed (confirm) | text | Confirm unit/locale | `20000` | Inline error, no silent clamp | Local-only by default |
| `cyearsv` | After | Observed (confirm) | text | Confirm unit/locale | `10` | Inline error, no silent clamp | Local-only by default |
| `cinterestratev` | Return Rate | Observed (confirm) | text | Confirm unit/locale | `6` | Inline error, no silent clamp | Local-only by default |
| `ccompound` | Compound | Observed (confirm) | select (annually, semiannually, quarterly, monthly, semimonthly, biweekly (+3 more)) | Confirm unit/locale | `annually` | Inline error, no silent clamp | Local-only by default |
| `ccontributeamountv` | Additional Contribution | Observed (confirm) | text | Confirm unit/locale | `1000` | Inline error, no silent clamp | Local-only by default |
| `cadditionat1` | beginning | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `beginning` | Inline error, no silent clamp | Local-only by default |
| `ciadditionat1` | month | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `monthly` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Compound interest with periodic contributions (ordinary annuity / annuity due) and Effective Annual Rate (Regulation DD, 12 CFR Part 1030).
- **Derivation/specification:**
  - Effective Annual Rate: `EAR = (1 + r / n)^n - 1` (or `e^r - 1` for continuous compounding), where `r = returnRate / 100` and `n` is compounding periods per year.
  - Equivalent monthly rate: `r_m = (1 + EAR)^(1/12) - 1` (0 when `r = 0`).
  - Year-by-year simulation over `1..years`:
    - Monthly contributions: 12 monthly steps per year; if `contributionTiming === "beginning"`, `balance = (balance + C) * (1 + r_m)`, else `balance = balance * (1 + r_m) + C`.
    - Annual contributions: 1 annual step per year; if `contributionTiming === "beginning"`, `balance = (balance + C) * (1 + EAR)`, else `balance = balance * (1 + EAR) + C`.
- **Bounds (`en-US`):** `startingAmount` `0..100,000,000` (default `20000`), `years` integer `0..100` (default `10`), `returnRate` `0..100%` (default `6`), `compoundingFrequency` (`annually` default), `additionalContribution` `0..100,000,000` (default `1000`), `contributionFrequency` (`monthly` | `annually`, default `monthly`), `contributionTiming` (`beginning` | `end`, default `end`).
- **Worked examples:**
  1. **Ordinary:** `$20,000` starting, `6%` compounded annually, `10` years, `$1,000/mo` at `end` -> Ending Balance `$198,290.39` (`$140,000.00` total principal & deposits, `$58,290.39` total interest, `6.000%` APY).
  2. **Boundary (0% return, 0 years):** `$20,000` starting, `0%` rate, `0` years -> Ending Balance `$20,000.00`, `$0.00` interest.
  3. **Invalid:** Negative or non-numeric `returnRate` (e.g. `"-5"` or `"abc"`) -> `{ ok: false, field: "returnRate", error: "Return rate must be a non-negative number." }`.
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
