# Heat Index Calculator Specification

**Status:** implemented-local  
**Section:** [Others](../README.md)  
**Subsection:** [Weather](README.md)

## Identity and discovery

- **Calculator ID:** `heat-index`
- **Display name:** Heat Index Calculator
- **Primary category / parent navigation:** Others → Weather
- **Code catalog ID:** `weather`
- **Lifecycle status:** `draft`
- **Risk tier:** B (empirical/scientific model — primary source, applicability range, model version, domain review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/heat-index-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/heat-index-calculator.html](https://www.calculator.net/heat-index-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Heat Index Calculator task under Others → Weather.
- **Primary query intent hypothesis:** `heat index calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Heat Index Calculator` (reference H1: `Heat Index Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Others → Weather → Heat Index Calculator; related tools in `Weather`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `airtemperature` | Air Temperature | Observed (confirm) | text | Confirm unit/locale | `30` | Inline error, no silent clamp | Local-only by default |
| `airtemperatureunit` | Air Temperature | Observed (confirm) | select (Fahrenheit °F, Celsius °C, Kelvin) | Confirm unit/locale | `Celsius °C` | Inline error, no silent clamp | Local-only by default |
| `humidity` | Relative Humidity | Observed (confirm) | text | Confirm unit/locale | `70` | Inline error, no silent clamp | Local-only by default |
| `airtemperature2` | Air Temperature | Observed (confirm) | text | Confirm unit/locale | `30` | Inline error, no silent clamp | Local-only by default |
| `airtemperatureunit2` | Air Temperature | Observed (confirm) | select (Fahrenheit °F, Celsius °C, Kelvin) | Confirm unit/locale | `Celsius °C` | Inline error, no silent clamp | Local-only by default |
| `dewpoint` | Dew Point Temperature | Observed (confirm) | text | Confirm unit/locale | `22` | Inline error, no silent clamp | Local-only by default |
| `dewpointunit` | Dew Point Temperature | Observed (confirm) | select (Fahrenheit °F, Celsius °C, Kelvin) | Confirm unit/locale | `Celsius °C` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Empirical meteorological equations (NWS Wind Chill, NWS Heat Index, Dew Point) with strict valid temperature/humidity/wind domains.
- **Reference headings / topics observed:** Use Relative Humidity; Use Dew Point Temperature; What is Heat Index?; How to Calculate Heat Index?; Potential effects of heat index
- **Derivation/specification:** NWS Rothfusz (1990) 9-term polynomial regression over $T$ (°F) and $RH$ (%), with Steadman high-humidity adjustment for $RH > 85\%$ and $80 \le T \le 87^\circ\text{F}$; dew point mode derives $RH$ via Magnus-Tetens. Valid strictly for $T \ge 80^\circ\text{F}$ ($26.7^\circ\text{C}$) and $RH \ge 40\%$.
- **Authoritative primary source(s):** U.S. National Weather Service (NWS) / NOAA Rothfusz Regression (1990).
- **Worked examples:** (1) $90^\circ\text{F}$, $65\%\text{ RH} \implies 102.7^\circ\text{F}$ (Extreme Caution); (2) $82^\circ\text{F}$, $90\%\text{ RH} \implies 92.0^\circ\text{F}$; (3) Error: $T = 75^\circ\text{F}$ or $RH = 35\%$ rejected.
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
- **Subsection UX guidance:** State applicable temperature/humidity/wind ranges, formula version and source; do not extrapolate outside validity ranges.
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
