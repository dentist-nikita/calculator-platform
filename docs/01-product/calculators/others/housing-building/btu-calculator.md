# BTU Calculator Specification

**Status:** implemented-local  
**Section:** [Others](../README.md)  
**Subsection:** [Housing/Building](README.md)

## Identity and discovery

- **Calculator ID:** `btu`
- **Display name:** BTU Calculator
- **Primary category / parent navigation:** Others → Housing/Building
- **Code catalog ID:** `housing-building`
- **Lifecycle status:** `draft`
- **Risk tier:** B (empirical/scientific model — primary source, applicability range, model version, domain review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/btu-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/btu-calculator.html](https://www.calculator.net/btu-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** BTU Calculator task under Others → Housing/Building.
- **Primary query intent hypothesis:** `btu calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `BTU Calculator` (reference H1: `BTU Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Others → Housing/Building → BTU Calculator; related tools in `Housing/Building`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `roomsize1` | Size | Observed (confirm) | text | Confirm unit/locale | `18` | Inline error, no silent clamp | Local-only by default |
| `roomsize1unit` | Size | Observed (confirm) | select (square feet, square meters) | Confirm unit/locale | `square meters` | Inline error, no silent clamp | Local-only by default |
| `ceilingheight1` | Room Ceiling Height | Observed (confirm) | text | Confirm unit/locale | `3` | Inline error, no silent clamp | Local-only by default |
| `ceilingheight1unit` | Room Ceiling Height | Observed (confirm) | select (feet, meters) | Confirm unit/locale | `meters` | Inline error, no silent clamp | Local-only by default |
| `people1` | Number of People Inside Regularly | Observed (confirm) | text | Confirm unit/locale | `2` | Inline error, no silent clamp | Local-only by default |
| `roomtype1` | Type | Observed (confirm) | select (Bedroom, Living Room, Kitchen, Entire House, Entire First Floor, Entire Second Floor or Above) | Confirm unit/locale | `Bedroom` | Inline error, no silent clamp | Local-only by default |
| `insulation1` | Insulation Condition | Observed (confirm) | select (Good (very few leakages or windows), Average, Poor (many leakages or windows)) | Confirm unit/locale | `Average` | Inline error, no silent clamp | Local-only by default |
| `sunexposure1` | Sun Exposure | Observed (confirm) | select (Heavily shaded, Average, Very sunny) | Confirm unit/locale | `Average` | Inline error, no silent clamp | Local-only by default |
| `climate1` | Climate | Observed (confirm) | select (Cold (e.g. Boston), Average, Hot (e.g. Houston)) | Confirm unit/locale | `Average` | Inline error, no silent clamp | Local-only by default |
| `roomwidth` | Room/House Width | Observed (confirm) | text | Confirm unit/locale | `5` | Inline error, no silent clamp | Local-only by default |
| `roomwidthunit` | Room/House Width | Observed (confirm) | select (feet, meters) | Confirm unit/locale | `meters` | Inline error, no silent clamp | Local-only by default |
| `roomlength` | Room/House Length | Observed (confirm) | text | Confirm unit/locale | `5` | Inline error, no silent clamp | Local-only by default |
| `roomlengthunit` | Room/House Length | Observed (confirm) | select (feet, meters) | Confirm unit/locale | `meters` | Inline error, no silent clamp | Local-only by default |
| `ceilingheight` | Ceiling Height | Observed (confirm) | text | Confirm unit/locale | `3` | Inline error, no silent clamp | Local-only by default |
| `ceilingheightunit` | Ceiling Height | Observed (confirm) | select (feet, meters) | Confirm unit/locale | `meters` | Inline error, no silent clamp | Local-only by default |
| `insulation` | Insulation Condition | Observed (confirm) | select (good (very few leakages or windows), normal, poor (many leakages or windows)) | Confirm unit/locale | `normal` | Inline error, no silent clamp | Local-only by default |
| `temperature` | Desired Temperature Increase or Decrease | Observed (confirm) | text | Confirm unit/locale | `25` | Inline error, no silent clamp | Local-only by default |
| `temperatureunit` | Desired Temperature Increase or Decrease | Observed (confirm) | select (Fahrenheit, Celsius) | Confirm unit/locale | `Celsius` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Geometric quantities (area, volume, rise/run), material-yield and coverage assumptions, package rounding, and HVAC/BTU sizing.
- **Reference headings / topics observed:** AC BTU Calculator; General Purpose AC or Heating BTU Calculator; What is a BTU?; Size and Ceiling Height; Insulation Condition; Desired Temperature Increase or Decrease; Other Factors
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

- **UX archetype:** `quick-input`
- **Subsection UX guidance:** Show dimensions and units, allow waste factor and package size; building/code uses require location context and qualified review.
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
