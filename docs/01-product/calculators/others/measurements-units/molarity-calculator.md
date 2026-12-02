# Molarity Calculator Specification

**Status:** implemented-local  
**Section:** [Others](../README.md)  
**Subsection:** [Various Measurements/Units](README.md)

## Identity and discovery

- **Calculator ID:** `molarity`
- **Display name:** Molarity Calculator
- **Primary category / parent navigation:** Others → Various Measurements/Units
- **Code catalog ID:** `measurements-units`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/molarity-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/molarity-calculator.html](https://www.calculator.net/molarity-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Molarity Calculator task under Others → Various Measurements/Units.
- **Primary query intent hypothesis:** `molarity calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Molarity Calculator` (reference H1: `Molarity Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Others → Various Measurements/Units → Molarity Calculator; related tools in `Various Measurements/Units`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `cmass` | Mass | Observed (confirm) | text | Confirm unit/locale | `100` | Inline error, no silent clamp | Local-only by default |
| `cmassunit` | Mass | Observed (confirm) | select (t [metric ton], kg [kilogram], g [gram], mg [miligram], μg [microgram], Da [atomic mass unit] (+2 more)) | Confirm unit/locale | `g [gram]` | Inline error, no silent clamp | Local-only by default |
| `cmw` | Molecular Weight | Observed (confirm) | text | Confirm unit/locale | `58.44` | Inline error, no silent clamp | Local-only by default |
| `cmwunit` | Molecular Weight | Observed (confirm) | select (g/mol [gram/mole], kg/mol [kilogram/mole]) | Confirm unit/locale | `g/mol [gram/mole]` | Inline error, no silent clamp | Local-only by default |
| `cvolume` | Volume | Observed (confirm) | text | Confirm unit/locale | `2` | Inline error, no silent clamp | Local-only by default |
| `cvolumeunit` | Volume | Observed (confirm) | select (m³ [cubic meter], cm³ [cubic centimeter], mm³ [cubic milimeter], L [liter], mL [milliliter], gal [US gallon] (+7 more)) | Confirm unit/locale | `L [liter]` | Inline error, no silent clamp | Local-only by default |
| `cconcentration` | Concentration | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `cconcentrationunit` | Concentration | Observed (confirm) | select (M [molar, mole/liter], mM [millimolar, millimole/liter], μM [micromolar, micromole/liter], nM [nanomolar, nanomole/liter], mol/m³ [mole/cubic meter], kg/L [kilogram/liter] (+6 more)) | Confirm unit/locale | `M [molar, mole/liter]` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** NIST/BIPM unit conversion and dimensional analysis, density = mass/volume, speed = distance/time, molarity, molecular weight, and Roman numerals.
- **Reference headings / topics observed:** Measuring molarity using molecular weight; Disambiguation of terminology
- **Derivation/specification:**
  - Solves `C = n / V = m / (M_w × V)`, `m = C × V × M_w`, `V = m / (C × M_w)`, or `M_w = m / (C × V)` across `M, mM, μM, nM, mol/m³` and `g, kg, mg, μg`, `L, mL, μL, m³, gal`. All inputs in `(0, 1e15]`.
- **Authoritative primary source(s):** IUPAC Gold Book (amount concentration / molarity).
- **Worked examples (verified):**
  1. Ordinary: `m = 58.44 g`, `M_w = 58.44 g/mol`, `V = 1 L` → `C = 1.0 M` (`1 mol`).
  2. Ordinary (mass): `C = 10 mM`, `V = 500 mL`, `M_w = 180.156 g/mol` → `900.78 mg`.
  3. Error: `V = 0` or `M_w = -58.44` → rejected.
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
