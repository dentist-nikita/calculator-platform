# Voltage Drop Calculator Specification

**Status:** implemented-local  
**Section:** [Others](../README.md)  
**Subsection:** [Electronics/Circuits](README.md)

## Identity and discovery

- **Calculator ID:** `voltage-drop`
- **Display name:** Voltage Drop Calculator
- **Primary category / parent navigation:** Others → Electronics/Circuits
- **Code catalog ID:** `electronics-circuits`
- **Lifecycle status:** `draft`
- **Risk tier:** D (consequential/sensitive — qualified professional sign-off, risk review, safe-result copy, privacy assessment)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/voltage-drop-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/voltage-drop-calculator.html](https://www.calculator.net/voltage-drop-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Voltage Drop Calculator task under Others → Electronics/Circuits.
- **Primary query intent hypothesis:** `voltage drop calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Voltage Drop Calculator` (reference H1: `Voltage Drop Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Others → Electronics/Circuits → Voltage Drop Calculator; related tools in `Electronics/Circuits`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `necmaterial` | Wire material | Observed (confirm) | select (Copper, Aluminum) | Confirm unit/locale | `Copper` | Inline error, no silent clamp | Local-only by default |
| `necwiresize` | Wire size | Observed (confirm) | select (14 AWG, 12 AWG, 10 AWG, 8 AWG, 6 AWG, 4 AWG (+15 more)) | Confirm unit/locale | `3 AWG` | Inline error, no silent clamp | Local-only by default |
| `necconduit` | Material of conduit | Observed (confirm) | select (PVC, Aluminum, Steel) | Confirm unit/locale | `Steel` | Inline error, no silent clamp | Local-only by default |
| `necpf` | Power factor (PF) | Observed (confirm) | text | Confirm unit/locale | `0.85` | Inline error, no silent clamp | Local-only by default |
| `material` | Wire material | Observed (confirm) | select (Copper, Aluminum, Silver, Gold) | Confirm unit/locale | `Copper` | Inline error, no silent clamp | Local-only by default |
| `wiresize` | Wire size | Observed (confirm) | select (600 kcmil, 500 kcmil, 400 kcmil, 350 kcmil, 300 kcmil, 250 kcmil (+44 more)) | Confirm unit/locale | `1 AWG (83.7 kcmil)` | Inline error, no silent clamp | Local-only by default |
| `resistance` | Wire impendence or resistance | Observed (confirm) | text | Confirm unit/locale | `1.2` | Inline error, no silent clamp | Local-only by default |
| `resistanceunit` | Wire impendence or resistance | Observed (confirm) | select (Ω/km, Ω/m, mΩ/m, Ω/1000ft, Ω/ft, mΩ/ft) | Confirm unit/locale | `Ω/km` | Inline error, no silent clamp | Local-only by default |
| `voltage` | Voltage | Observed (confirm) | text | Confirm unit/locale | `120` | Inline error, no silent clamp | Local-only by default |
| `phase` | Phase | Observed (confirm) | select (DC, AC single phase, AC 3-phase) | Confirm unit/locale | `AC single phase` | Inline error, no silent clamp | Local-only by default |
| `noofconductor` | Number of conductors | Observed (confirm) | select (single set of conductors, 2 conductors per phase in parallel, 3 conductors per phase in parallel, 4 conductors per phase in parallel, 5 conductors per phase in parallel, 6 conductors per phase in parallel (+3 more)) | Confirm unit/locale | `single set of conductors` | Inline error, no silent clamp | Local-only by default |
| `distance` | Distance (one-way) | Observed (confirm) | text | Confirm unit/locale | `500` | Inline error, no silent clamp | Local-only by default |
| `distanceunit` | Distance (one-way) | Observed (confirm) | select (feet, meters, miles, kilometers) | Confirm unit/locale | `meters` | Inline error, no silent clamp | Local-only by default |
| `amperes` | Load current | Observed (confirm) | text | Confirm unit/locale | `1` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Ohm's law and circuit equations with stated DC/AC, series/parallel, material, temperature, conductor, and phase assumptions.
- **Reference headings / topics observed:** Voltage drop calculation; Typical AWG wire sizes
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

- **UX archetype:** `quick-input`
- **Subsection UX guidance:** Specify AC/DC and phase assumptions; wiring/voltage-drop tools require safety disclaimers and are no substitute for licensed design.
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

## Locked Implementation Contract (en-US, v1.0.0)

- **Authoritative Source:** NFPA 70 / National Electrical Code (NEC) Chapter 9 Table 8 (uncoated conductor DC resistance at 75°C in Ω/1,000 ft) and NEC 210.19(A) / 215.2(A) Informational Notes (3% max branch circuit, 5% max combined feeder + branch).
- **Inputs:**
  - `phase`: `"dc"` | `"single-phase"` | `"three-phase"`, default `"single-phase"`
  - `material`: `"copper"` | `"aluminum"`, default `"copper"`
  - `wireSize`: AWG `"14"` through `"4/0"`, default `"12"`
  - `voltage`: Source voltage (`0 < V <= 100000`), default `"120"` V
  - `current`: Load current (`0 < I <= 10000`), default `"20"` A
  - `distance`: One-way wire length (`0 < L <= 100000`), default `"100"`
  - `distanceUnit`: `"feet"` | `"meters"` (`1 ft = 0.3048 m`), default `"feet"`
- **Formulas:**
  - Convert one-way length to feet: `L_ft = distanceUnit === "feet" ? distance : distance / 0.3048`
  - Look up `R_1000` (Ω per 1,000 ft at 75°C) from NEC Chapter 9 Table 8 for `(material, wireSize)`
  - Multiplier `M = phase === "three-phase" ? Math.sqrt(3) : 2`
  - `voltageDropV = (M * L_ft * current * R_1000) / 1000`
  - `voltageDropPct = (voltageDropV / voltage) * 100`
  - `voltageAtLoadV = voltage - voltageDropV` (clamped to `>= 0` only for display? No—report exact `voltage - voltageDropV` and flag if `voltageDropV >= voltage`)
- **Worked Examples:**
  1. **Ordinary (120V 20A 12 AWG Copper, 100 ft, 1-phase AC):** `R_1000 = 1.93 Ω/1000ft` → `V_drop = 2 * 100 * 20 * 1.93 / 1000 = 7.72 V`, `6.43%`, `V_load = 112.28 V` (Exceeds 5% NEC guidance).
  2. **Boundary (480V 50A 6 AWG Copper, 200 ft, 3-phase AC):** `R_1000 = 0.491 Ω/1000ft` → `V_drop = √3 * 200 * 50 * 0.491 / 1000 = 8.50 V`, `1.77%`, `V_load = 471.50 V` (Within 3% NEC branch guidance).
  3. **Invalid input:** `voltage = "0"` → `{ ok: false, field: "voltage", error: "Voltage must be greater than 0." }`.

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
