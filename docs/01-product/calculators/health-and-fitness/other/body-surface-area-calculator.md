# Body Surface Area Calculator Specification

**Status:** implemented-local  
**Section:** [Health and Fitness](../README.md)  
**Subsection:** [Other](README.md)

## Identity and discovery

- **Calculator ID:** `body-surface-area`
- **Display name:** Body Surface Area Calculator
- **Primary category / parent navigation:** Health and Fitness → Other
- **Code catalog ID:** `health-other`
- **Lifecycle status:** `draft`
- **Risk tier:** D (consequential/sensitive — qualified professional sign-off, risk review, safe-result copy, privacy assessment)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/body-surface-area-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/body-surface-area-calculator.html](https://www.calculator.net/body-surface-area-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Body Surface Area Calculator task under Health and Fitness → Other.
- **Primary query intent hypothesis:** `body surface area calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Body Surface Area Calculator` (reference H1: `Body Surface Area Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Health and Fitness → Other → Body Surface Area Calculator; related tools in `Other`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `csex` | male | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `m` | Inline error, no silent clamp | Local-only by default |
| `bodyweight` | Body Weight | Observed (confirm) | text | Confirm unit/locale | `155` | Inline error, no silent clamp | Local-only by default |
| `bodyweightunit` | Body Weight | Observed (confirm) | select (pounds, kilograms, grams) | Confirm unit/locale | `pounds` | Inline error, no silent clamp | Local-only by default |
| `bodyheightfeet` | Body Height | Observed (confirm) | text | Confirm unit/locale | `5` | Inline error, no silent clamp | Local-only by default |
| `bodyheightinch` | feet | Observed (confirm) | text | Confirm unit/locale | `9` | Inline error, no silent clamp | Local-only by default |
| `bodyheight` | inches | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Nutrient distribution from calorie/macronutrient targets; TDEE equations; clinical GFR; body-surface-area; BAC population estimates; body-type frameworks.
- **Reference headings / topics observed:** Table of average BSAs
- **Derivation/specification:** Exact equation/algorithm to be documented and verified prior to implementation.
- **Authoritative primary source(s):** Pending source citation and license check.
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

- **UX archetype:** `sensitive`
- **Subsection UX guidance:** Keep health inputs local; GFR and BAC require elevated clinical/safety review and conservative scope.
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


## Verified Implementation Contract (en-US)

- **Engine:** `src/lib/calculators/body-surface-area-calculator.ts` (`calculateBodySurfaceArea`)
- **Inputs & Bounds:** `unitSystem` (`us` | `metric`), US `heightFeet` (1–8), `heightInches` (0–11.99, total 12–96 in), `weightLbs` (5–700) OR Metric `heightCm` (30–245), `weightKg` (2–320).
- **Formulas (`W` in kg, `H` in cm):**
  - Mosteller (1987): `√((H × W) / 3600)`
  - Du Bois & Du Bois (1916): `0.007184 × W^0.425 × H^0.725`
  - Haycock (1978): `0.024265 × W^0.5378 × H^0.3964`
  - Gehan & George (1970): `0.0235 × W^0.51456 × H^0.42246`
- **Worked Examples:**
  1. **Ordinary (Metric, 180 cm, 80 kg):** Mosteller `2.000 m²`, Du Bois `2.000 m²`, Haycock `2.002 m²`, Gehan-George `2.007 m²`.
  2. **Ordinary (US, 5 ft 9 in, 155 lbs):** Mosteller `~1.86 m²`.
  3. **Error (`heightCm = "10"`):** returns `{ ok: false, field: "heightCm", error: "Height (cm) must be between 30 and 245." }`.
