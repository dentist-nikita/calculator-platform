# Army Body Fat Calculator Specification

**Status:** implemented-local  
**Section:** [Health and Fitness](../README.md)  
**Subsection:** [Fitness](README.md)

## Identity and discovery

- **Calculator ID:** `army-body-fat`
- **Display name:** Army Body Fat Calculator
- **Primary category / parent navigation:** Health and Fitness → Fitness
- **Code catalog ID:** `fitness`
- **Lifecycle status:** `draft`
- **Risk tier:** C (changing rules/data — named jurisdiction & effective period, official source, refresh owner/cadence)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/army-body-fat-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/army-body-fat-calculator.html](https://www.calculator.net/army-body-fat-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Army Body Fat Calculator task under Health and Fitness → Fitness.
- **Primary query intent hypothesis:** `army body fat calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Army Body Fat Calculator` (reference H1: `Army Body Fat Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Health and Fitness → Fitness → Army Body Fat Calculator; related tools in `Fitness`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `csex` | male | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `m` | Inline error, no silent clamp | Local-only by default |
| `cage` | Age | Observed (confirm) | text | Confirm unit/locale | `21` | Inline error, no silent clamp | Local-only by default |
| `cweight` | Weight | Observed (confirm) | text | Confirm unit/locale | `165` | Inline error, no silent clamp | Local-only by default |
| `cwaistfeet` | Waist | Observed (confirm) | text | Confirm unit/locale | `3` | Inline error, no silent clamp | Local-only by default |
| `cwaistinch` | feet | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Anthropometric equations and reference ranges (BMI, body-fat, BMR, ideal/healthy weight); activity/metabolic estimates; pace = time / distance; 1RM and heart-rate zones.
- **Reference headings / topics observed:** Reference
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

- **UX archetype:** `sensitive`
- **Subsection UX guidance:** Keep health inputs local; name population, units, version/source and known limits; never present screening estimates as diagnosis.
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


## Verified Implementation Contract (en-US)

- **Engine:** `src/lib/calculators/army-body-fat-calculator.ts` (`calculateArmyBodyFat`)
- **Regulation & Effective Date:** US Army Directive 2023-11 / AR 600-9 single-site navel circumference formula (effective June 2023). Informational estimate only.
- **Inputs & Bounds:** `unitSystem` (`us` | `metric`), `sex` (`male` | `female`), `age` (integer 17–80), `weightLbs` (70–500) & `waistInches` (18–80) OR `weightKg` (32–230) & `waistCm` (45–205).
- **Formulas:**
  - Male: `%BF = -26.97 - (0.12 × weightLbs) + (1.99 × waistInches)`
  - Female: `%BF = -9.15 - (0.015 × weightLbs) + (1.27 × waistInches)`
  - Age Standards (Male / Female): 17–20 (20% / 30%), 21–27 (22% / 32%), 28–39 (24% / 34%), 40+ (26% / 36%).
- **Worked Examples:**
  1. **Ordinary (US, Male, Age 21, 165 lbs, 34 in waist):** `-26.97 - 19.8 + 67.66 = 20.89%` (Within 22% limit).
  2. **Boundary (US, Male, Age 40, 180 lbs, 34 in waist):** `26%` limit applies for 40+ age group.
  3. **Error (`age = "21.5"`):** returns `{ ok: false, field: "age", error: "Age must be a whole number between 17 and 80." }`.
