# Speed Calculator Specification

**Status:** implemented-local  
**Section:** [Others](../README.md)  
**Subsection:** [Various Measurements/Units](README.md)

## Identity and discovery

- **Calculator ID:** `speed`
- **Display name:** Speed Calculator
- **Primary category / parent navigation:** Others → Various Measurements/Units
- **Code catalog ID:** `measurements-units`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/speed-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/speed-calculator.html](https://www.calculator.net/speed-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Speed Calculator task under Others → Various Measurements/Units.
- **Primary query intent hypothesis:** `speed calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Speed Calculator` (reference H1: `Speed Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Others → Various Measurements/Units → Speed Calculator; related tools in `Various Measurements/Units`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `cspeed` | Speed | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `cspeedunit` | Speed | Observed (confirm) | select (meters/second [m/s], kilometers/hour [km/h], miles/hour [mph], knots [kn], feet/second [ft/s], kilometers/minute [km/min] (+20 more)) | Confirm unit/locale | `meters/second [m/s]` | Inline error, no silent clamp | Local-only by default |
| `cdistance` | Distance | Observed (confirm) | text | Confirm unit/locale | `100` | Inline error, no silent clamp | Local-only by default |
| `cdistanceunit` | Distance | Observed (confirm) | select (millimeters [mm], centimeters [cm], meters [m], kilometers [km], inches [in], feet [ft] (+4 more)) | Confirm unit/locale | `meters [m]` | Inline error, no silent clamp | Local-only by default |
| `ctimeh` | Time | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `ctimem` | hour | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `ctimes` | min | Observed (confirm) | text | Confirm unit/locale | `20` | Inline error, no silent clamp | Local-only by default |
| `fromVal` | Amount | Observed (confirm) | text | Confirm unit/locale | `1` | Inline error, no silent clamp | Local-only by default |
| `calFrom` | From | Observed (confirm) | select (meters/second [m/s], kilometers/hour [km/h], miles/hour [mph], knots [kn], feet/second [ft/s], kilometers/minute [km/min] (+20 more)) | Confirm unit/locale | `miles/hour [mph]` | Inline error, no silent clamp | Local-only by default |
| `calTo` | To | Observed (confirm) | select (meters/second [m/s], kilometers/hour [km/h], miles/hour [mph], knots [kn], feet/second [ft/s], kilometers/minute [km/min] (+20 more)) | Confirm unit/locale | `meters/second [m/s]` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** NIST/BIPM unit conversion and dimensional analysis, density = mass/volume, speed = distance/time, molarity, molecular weight, and Roman numerals.
- **Reference headings / topics observed:** Speed Converter; Speed, distance, and time
- **Derivation/specification:**
  - Solves `v = d / t`, `d = v × t`, or `t = d / v` via SI meters and seconds (`1 mph = 1.609344 km/h`, `1 knot = 1.852 km/h`). Requires `d > 0`, `v > 0`, `t > 0`.
- **Authoritative primary source(s):** NIST SP 811; BIPM SI Brochure (`1 nmi = 1852 m`).
- **Worked examples (verified):**
  1. Ordinary: `d = 120 mi`, `t = 2 hr` → `60 mph` (`96.56064 km/h`, `26.8224 m/s`).
  2. Ordinary (time): `d = 100 nmi`, `v = 50 knots` → `2h 0m 0.0s`.
  3. Error: `0h 0m 0s` or `speed = 0` → rejected.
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
