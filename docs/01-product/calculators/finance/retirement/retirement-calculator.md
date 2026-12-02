# Retirement Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Retirement](README.md)

## Identity and discovery

- **Calculator ID:** `retirement`
- **Display name:** Retirement Calculator
- **Primary category / parent navigation:** Finance → Retirement
- **Code catalog ID:** `retirement`
- **Lifecycle status:** `draft`
- **Risk tier:** D (consequential/sensitive — qualified professional sign-off, risk review, safe-result copy, privacy assessment)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/retirement-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/retirement-calculator.html](https://www.calculator.net/retirement-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Retirement Calculator task under Finance → Retirement.
- **Primary query intent hypothesis:** `retirement calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Retirement Calculator` (reference H1: `Retirement Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Finance → Retirement → Retirement Calculator; related tools in `Retirement`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `currentAge` | Current Age | Required | integer `[18, 95]` | years | `35` | Inline error, no silent clamp | Local-only by default |
| `retirementAge` | Planned Retirement Age | Required | integer `(currentAge, 100]` | years | `67` | Inline error, no silent clamp | Local-only by default |
| `lifeExpectancy` | Life Expectancy | Required | integer `(retirementAge, 120]` | years | `88` | Inline error, no silent clamp | Local-only by default |
| `currentSavings` | Current Retirement Savings | Required | decimal `[0, 100000000]` | USD (`en-US`) | `50000` | Inline error, no silent clamp | Local-only by default |
| `monthlyContribution` | Monthly Savings Contribution | Required | decimal `[0, 1000000]` | USD/mo | `800` | Inline error, no silent clamp | Local-only by default |
| `desiredMonthlyIncome` | Desired Monthly Income (Today's $) | Required | decimal `(0, 1000000]` | USD/mo | `4500` | Inline error, no silent clamp | Local-only by default |
| `otherMonthlyIncome` | Other Monthly Retirement Income (Today's $) | Optional | decimal `[0, 1000000]` | USD/mo | `1800` | Inline error, no silent clamp | Local-only by default |
| `preRetirementReturn` | Pre-Retirement Annual Return | Optional | decimal `[0, 50]` | `%/yr` | `7` | Inline error, no silent clamp | Local-only by default |
| `postRetirementReturn` | Post-Retirement Annual Return | Optional | decimal `[0, 50]` | `%/yr` | `5` | Inline error, no silent clamp | Local-only by default |
| `inflationRate` | Expected Annual Inflation Rate | Optional | decimal `[0, 30]` | `%/yr` | `2.5` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Savings accumulation, withdrawals/depletion, annuity present/future value and dated benefit/tax rules.
- **Reference headings / topics observed:** How much do you need to retire?; How can you save for retirement?; How much can you withdraw after retirement?; How long can your money last?; What is Retirement?; Why Retire?; How Much to Save for Retirement; 10% Rule
- **Derivation/specification:**
  1. **Accumulation (`n = (retirementAge - currentAge) * 12` months):** Monthly compounding at `rPre = preRetirementReturn / 100 / 12` from `currentSavings` with `monthlyContribution`. Inflation-adjusted balance at retirement = `nominalBalance / (1 + inflationRate / 100)^(retirementAge - currentAge)`.
  2. **Withdrawal (`retirementAge` to `lifeExpectancy`):** Net portfolio need in today's dollars = `max(0, desiredMonthlyIncome - otherMonthlyIncome)`. Each retirement month `m` adjusts the withdrawal for cumulative inflation and compounds remaining balance at `rPost = postRetirementReturn / 100 / 12`. Tracks `depletionAge` if balance reaches `$0` before `lifeExpectancy`.
- **Authoritative primary source(s):** Standard time-value-of-money accumulation & inflation-adjusted annuity depletion principles (CFPB / FINRA).
- **Worked examples (verified):**
  1. **Ordinary:** Age `35`→`67`, life exp `88`, `$50,000` savings, `$800/mo`, `$4,500/mo` desired, `$1,800/mo` other income, `7%` pre / `5%` post / `2.5%` inflation → Projected nest egg `~$1.60M` nominal (`~$728k` in today's dollars), lasts through age `88+`.
  2. **Boundary (0% return, 0% inflation):** `$100,000` savings, `$0/mo` contribution, `$1,000/mo` net need → Depletes in exactly `100` months (`8` years `4` months).
  3. **Error:** `lifeExpectancy <= retirementAge` → rejected with inline error.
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
