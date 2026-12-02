# Height Calculator Specification

**Status:** implemented-local  
**Section:** [Others](../README.md)  
**Subsection:** [Various Measurements/Units](README.md)

## Identity and discovery

- **Calculator ID:** `height`
- **Display name:** Height Calculator
- **Primary category / parent navigation:** Others → Various Measurements/Units
- **Code catalog ID:** `measurements-units`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/height-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/height-calculator.html](https://www.calculator.net/height-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Height Calculator task under Others → Various Measurements/Units.
- **Primary query intent hypothesis:** `height calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Height Calculator` (reference H1: `Height Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Others → Various Measurements/Units → Height Calculator; related tools in `Various Measurements/Units`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `cage` | Child's Age | Observed (confirm) | text | Confirm unit/locale | `5.2` | Inline error, no silent clamp | Local-only by default |
| `csex` | male | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `m` | Inline error, no silent clamp | Local-only by default |
| `cheightfeet` | Child's Height | Observed (confirm) | text | Confirm unit/locale | `3` | Inline error, no silent clamp | Local-only by default |
| `cheightinch` | feet | Observed (confirm) | text | Confirm unit/locale | `8` | Inline error, no silent clamp | Local-only by default |
| `cpound` | Child's Weight | Observed (confirm) | text | Confirm unit/locale | `40` | Inline error, no silent clamp | Local-only by default |
| `mcheightfeet` | Mother's Height | Observed (confirm) | text | Confirm unit/locale | `5` | Inline error, no silent clamp | Local-only by default |
| `mcheightinch` | feet | Observed (confirm) | text | Confirm unit/locale | `5` | Inline error, no silent clamp | Local-only by default |
| `fcheightfeet` | Father's Height | Observed (confirm) | text | Confirm unit/locale | `5` | Inline error, no silent clamp | Local-only by default |
| `fcheightinch` | feet | Observed (confirm) | text | Confirm unit/locale | `10` | Inline error, no silent clamp | Local-only by default |
| `cheightmeter` | Child's Height | Observed (confirm) | text | Confirm unit/locale | `112` | Inline error, no silent clamp | Local-only by default |
| `ckg` | Child's Weight | Observed (confirm) | text | Confirm unit/locale | `18` | Inline error, no silent clamp | Local-only by default |
| `mcheightmeter` | Mother's Height | Observed (confirm) | text | Confirm unit/locale | `164` | Inline error, no silent clamp | Local-only by default |
| `fcheightmeter` | Father's Height | Observed (confirm) | text | Confirm unit/locale | `178` | Inline error, no silent clamp | Local-only by default |
| `mcheightfeet2` | Mother's Height | Observed (confirm) | text | Confirm unit/locale | `5` | Inline error, no silent clamp | Local-only by default |
| `mcheightinch2` | feet | Observed (confirm) | text | Confirm unit/locale | `2` | Inline error, no silent clamp | Local-only by default |
| `fcheightfeet2` | Father's Height | Observed (confirm) | text | Confirm unit/locale | `5` | Inline error, no silent clamp | Local-only by default |
| `fcheightinch2` | feet | Observed (confirm) | text | Confirm unit/locale | `10` | Inline error, no silent clamp | Local-only by default |
| `mcheightmeter2` | Mother's Height | Observed (confirm) | text | Confirm unit/locale | `164` | Inline error, no silent clamp | Local-only by default |
| `fcheightmeter2` | Father's Height | Observed (confirm) | text | Confirm unit/locale | `178` | Inline error, no silent clamp | Local-only by default |
| `convertfeet` | US unit convert to metric unit: | Observed (confirm) | text | Confirm unit/locale | `5` | Inline error, no silent clamp | Local-only by default |
| `convertinch` | feet | Observed (confirm) | text | Confirm unit/locale | `5` | Inline error, no silent clamp | Local-only by default |
| `convertcm` | Metric unit convert to US unit: | Observed (confirm) | text | Confirm unit/locale | `178` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** NIST/BIPM unit conversion and dimensional analysis, density = mass/volume, speed = distance/time, molarity, molecular weight, and Roman numerals.
- **Reference headings / topics observed:** Predicting Based on the Parents' Heights Only; Height Converter; How tall will I be?; Predicting a child's adult height; How to get taller?
- **Derivation/specification:**
  - Converter mode: `cm = (feet × 12 + inches) × 2.54`, `m = cm / 100`, `totalInches = cm / 2.54` (NIST/BIPM exact `1 in = 2.54 cm`, `1 ft = 30.48 cm`; `feet` in `[0, 9]`, `inches` in `[0, 11.99]`, `cm` in `[0.1, 300]`, total height `> 0`).
  - Child predictor mode (Tanner 1970 mid-parental target height): `Boy = (Mother_cm + Father_cm + 13) / 2`, `Girl = (Mother_cm + Father_cm − 13) / 2`, with typical `±8.5 cm (±3.3 in)` statistical range and estimate disclaimer.
- **Authoritative primary source(s):** NIST SP 811 (`1 in = 2.54 cm`); Tanner JM, Goldstein H, Whitehouse RH (1970) mid-parental height method.
- **Worked examples (verified):**
  1. Ordinary: `5 ft 10 in` → `177.8 cm` (`1.778 m`, `70 in`).
  2. Ordinary (predictor): Boy, Mother `165 cm`, Father `178 cm` → `178.0 cm` (`169.5 – 186.5 cm`).
  3. Boundary: `0 ft 1 in` → `2.54 cm`.
  4. Error: `0 ft 0 in` → rejected (`Height must be greater than 0.`); `12 in` → rejected (`inches must be between 0 and 11.99`).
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

- **UX archetype:** `quick-input`
- **Subsection UX guidance:** Choose both unit systems, preserve significant digits, distinguish exact vs approximate factors, and avoid confusing mass with weight/force.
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
