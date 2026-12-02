# One Rep Max Calculator Specification

**Status:** implemented-local  
**Section:** [Health and Fitness](../README.md)  
**Subsection:** [Fitness](README.md)

## Identity and discovery

- **Calculator ID:** `one-rep-max`
- **Display name:** One Rep Max Calculator
- **Primary category / parent navigation:** Health and Fitness → Fitness
- **Code catalog ID:** `fitness`
- **Lifecycle status:** `draft`
- **Risk tier:** B (empirical/scientific model — primary source, applicability range, model version, domain review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/one-rep-max-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/one-rep-max-calculator.html](https://www.calculator.net/one-rep-max-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** One Rep Max Calculator task under Health and Fitness → Fitness.
- **Primary query intent hypothesis:** `one rep max calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `One Rep Max Calculator` (reference H1: `One Rep Max Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Health and Fitness → Fitness → One Rep Max Calculator; related tools in `Fitness`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `clift` | Weight Lifted | Observed (confirm) | text | Confirm unit/locale | `100` | Inline error, no silent clamp | Local-only by default |
| `cliftunit` | Weight Lifted | Observed (confirm) | select (kilograms, pounds) | Confirm unit/locale | `kilograms` | Inline error, no silent clamp | Local-only by default |
| `crepeat` | Repeated | Observed (confirm) | text | Confirm unit/locale | `5` | Inline error, no silent clamp | Local-only by default |
| `coutunit` | Kilogram | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `kg` | Inline error, no silent clamp | Local-only by default |
| `cformula` | Epley | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `e` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Anthropometric equations and reference ranges (BMI, body-fat, BMR, ideal/healthy weight); activity/metabolic estimates; pace = time / distance; 1RM and heart-rate zones.
- **Reference headings / topics observed:** How to use this calculator to save (and improve) your 1RM; Why one rep max is important; How to measure one rep max; How to directly measure one rep max; How to estimate one rep max; How to use one rep max; How to improve one rep max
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


## Verified Implementation Contract (en-US)

- **Engine:** `src/lib/calculators/one-rep-max-calculator.ts` (`calculateOneRepMax`)
- **Inputs & Bounds:** `unit` (`lbs` | `kg`), `formula` (`epley` | `brzycki` | `lombardi`), `weight` (1–2000 lbs or 1–1000 kg), `reps` (integer 1–30).
- **Formulas (`r = 1` returns `w`; for `r > 1`):**
  - Epley (1985): `w × (1 + r / 30)`
  - Brzycki (1993): `w × (36 / (37 - r))`
  - Lombardi (1989): `w × r^0.10`
- **Worked Examples:**
  1. **Ordinary (225 lbs × 5 reps):** Epley `262.5 lbs`, Brzycki `253.125 lbs`, Lombardi `264.3 lbs`.
  2. **Boundary (140 kg × 1 rep):** All formulas return `140 kg`.
  3. **Error (`reps = "5.5"`):** returns `{ ok: false, field: "reps", error: "Repetitions must be a whole number from 1 to 30." }`.
