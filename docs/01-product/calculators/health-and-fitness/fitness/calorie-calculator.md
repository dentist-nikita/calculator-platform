# Calorie Calculator Specification

**Status:** draft / planned  
**Section:** [Health and Fitness](../README.md)  
**Subsection:** [Fitness](README.md)

## Identity and discovery

- **Calculator ID:** `calorie`
- **Display name:** Calorie Calculator
- **Primary category / parent navigation:** Health and Fitness → Fitness
- **Code catalog ID:** `fitness`
- **Lifecycle status:** `draft`
- **Risk tier:** B (empirical/scientific model — primary source, applicability range, model version, domain review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/calorie-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/calorie-calculator.html](https://www.calculator.net/calorie-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Calorie Calculator task under Health and Fitness → Fitness.
- **Primary query intent hypothesis:** `calorie calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Calorie Calculator` (reference H1: `Calorie Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Health and Fitness → Fitness → Calorie Calculator; related tools in `Fitness`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `cage` | Age | Observed (confirm) | text | Confirm unit/locale | `25` | Inline error, no silent clamp | Local-only by default |
| `csex` | male | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `m` | Inline error, no silent clamp | Local-only by default |
| `cheightfeet` | Height | Observed (confirm) | text | Confirm unit/locale | `5` | Inline error, no silent clamp | Local-only by default |
| `cheightinch` | feet | Observed (confirm) | text | Confirm unit/locale | `10` | Inline error, no silent clamp | Local-only by default |
| `cpound` | Weight | Observed (confirm) | text | Confirm unit/locale | `165` | Inline error, no silent clamp | Local-only by default |
| `cheightmeter` | Height | Observed (confirm) | text | Confirm unit/locale | `180` | Inline error, no silent clamp | Local-only by default |
| `ckg` | Weight | Observed (confirm) | text | Confirm unit/locale | `65` | Inline error, no silent clamp | Local-only by default |
| `cactivity` | Activity | Observed (confirm) | select (Basal Metabolic Rate (BMR), Sedentary: little or no exercise, Light: exercise 1-3 times/week, Moderate: exercise 4-5 times/week, Active: daily exercise or intense exercise 3-4 times/week, Very Active: intense exercise 6-7 times/week (+1 more)) | Confirm unit/locale | `Moderate: exercise 4-5 times/week` | Inline error, no silent clamp | Local-only by default |
| `coutunit` | Calories | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `c` | Inline error, no silent clamp | Local-only by default |
| `cformula` | Mifflin St Jeor | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `m` | Inline error, no silent clamp | Local-only by default |
| `cfatpct` | Basal Metabolic Rate (BMR) Sedentary: little or no exercise Light: exercise 1-3 | Observed (confirm) | text | Confirm unit/locale | `20` | Inline error, no silent clamp | Local-only by default |
| `cinevalue` | + Settings Results unit: Calories Kilojoules BMR estimation formula: Mifflin St | Observed (confirm) | text | Confirm unit/locale | `1` | Inline error, no silent clamp | Local-only by default |
| `cineunit` | + Settings Results unit: Calories Kilojoules BMR estimation formula: Mifflin St | Observed (confirm) | select (Calorie [Nutritional, kcal], calorie [cal], Kilojoules [kJ], joules [J]) | Confirm unit/locale | `Calorie [Nutritional, kcal]` | Inline error, no silent clamp | Local-only by default |
| `couteunit` | 4.1868 | Observed (confirm) | select (Calorie [Nutritional, kcal], calorie [cal], Kilojoules [kJ], joules [J]) | Confirm unit/locale | `Kilojoules [kJ]` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Anthropometric equations and reference ranges (BMI, body-fat, BMR, ideal/healthy weight); activity/metabolic estimates; pace = time / distance; 1RM and heart-rate zones.
- **Reference headings / topics observed:** Food Energy Converter; Calorie Counting as a Means for Weight Loss; Zigzag Calorie Cycling; How Many Calories Do You Need?; Calories: Different Kinds and Their Effects; Calories in Common Foods; 2000, 1500, and 1200 Calorie Sample Meal Plans; Calories Burned from Common Exercises:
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
