# Social Security Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Retirement](README.md)

## Identity and discovery

- **Calculator ID:** `social-security`
- **Display name:** Social Security Calculator
- **Primary category / parent navigation:** Finance → Retirement
- **Code catalog ID:** `retirement`
- **Lifecycle status:** `draft`
- **Risk tier:** D (consequential/sensitive — qualified professional sign-off, risk review, safe-result copy, privacy assessment)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/social-security-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/social-security-calculator.html](https://www.calculator.net/social-security-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Social Security Calculator task under Finance → Retirement.
- **Primary query intent hypothesis:** `social security calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Social Security Calculator` (reference H1: `Social Security Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Finance → Retirement → Social Security Calculator; related tools in `Retirement`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `fraMonthlyBenefit` | Monthly Benefit at FRA (Age 67) | Required | decimal `(0, 100000]` | USD/mo (`en-US`) | `2500` | Inline error, no silent clamp | Local-only by default |
| `claimAge1` | Claiming Age A | Required | integer `[62, 70]` | years | `62` | Inline error, no silent clamp | Local-only by default |
| `claimAge2` | Claiming Age B | Required | integer `[62, 70]` | years | `70` | Inline error, no silent clamp | Local-only by default |
| `lifeExpectancy` | Life Expectancy | Required | integer `[max(claimAge1, claimAge2), 115]` | years | `85` | Inline error, no silent clamp | Local-only by default |
| `colaRate` | Annual COLA | Optional | decimal `[0, 15]` | `%/yr` | `2.5` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Savings accumulation, withdrawals/depletion, annuity present/future value and dated benefit/tax rules.
- **Reference headings / topics observed:** Determine the ideal application age; Compare two application ages; Social Security in the U.S.; Cost-of-Living Adjustment; Social Security Tax; Social Security for Retirement; Social Security for the Disabled; Social Security for Spouses and Survivors
- **Derivation/specification:**
  1. Full Retirement Age (FRA) = `67` (for birth years 1960+).
  2. Early claiming reduction (`claimAge < 67`, `m = (67 - claimAge) * 12` months early): `5/9%` per month for the first `36` months (`min(m, 36)`) plus `5/12%` per month beyond `36` (`max(0, m - 36)`). At age `62` (`60` months early): `20% + 10% = 30%` reduction → `70%` of FRA benefit.
  3. Delayed retirement credit (`claimAge > 67`, `y = claimAge - 67` years delayed): `+8%` per year (`+2/3%` per month). At age `70`: `+24%` → `124%` of FRA benefit.
  4. Cumulative lifetime benefits from `claimAge` through `lifeExpectancy` apply annual COLA compounding from age 62 (`(1 + colaRate / 100)^(age - 62)`).
- **Authoritative primary source(s):** U.S. Social Security Administration (SSA.gov) — Early or Late Retirement Benefits & Delayed Retirement Credits.
- **Worked examples (verified):**
  1. **Ordinary (0% COLA):** `$2,500` FRA benefit, Age `62` (`$1,750/mo`) vs. Age `70` (`$3,100/mo`), life expectancy `85` → Age `62` cumulative (23 yrs) = `$483,000`; Age `70` cumulative (15 yrs) = `$558,000`; break-even at age `81`.
  2. **FRA (Age 67):** Factor = `100%` → `$2,500/mo`.
  3. **Error:** `claimAge1 = 61` (outside `62–70`) → rejected with inline error.
- **Source rights/license/attribution:** Verify public-domain / open-standard / licensed dataset terms before use.
- **Jurisdiction, effective date, dataset version:** N/A or model-versioned
- **Required refresh cadence / event trigger:** On formula/source errata or scheduled review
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
- **AI-safe input subset:** Exclude sensitive/personal inputs by default.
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
