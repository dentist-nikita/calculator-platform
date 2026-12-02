# Horsepower Calculator Specification

**Status:** implemented-local  
**Section:** [Others](../README.md)  
**Subsection:** [Transportation](README.md)

## Identity and discovery

- **Calculator ID:** `horsepower`
- **Display name:** Horsepower Calculator
- **Primary category / parent navigation:** Others → Transportation
- **Code catalog ID:** `transportation`
- **Lifecycle status:** `draft`
- **Risk tier:** B (empirical/scientific model — primary source, applicability range, model version, domain review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/horsepower-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/horsepower-calculator.html](https://www.calculator.net/horsepower-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Horsepower Calculator task under Others → Transportation.
- **Primary query intent hypothesis:** `horsepower calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Horsepower Calculator` (reference H1: `Horsepower Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Others → Transportation → Horsepower Calculator; related tools in `Transportation`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `force` | Force: | Observed (confirm) | text | Confirm unit/locale | `10` | Inline error, no silent clamp | Local-only by default |
| `forceunit` | Force: | Observed (confirm) | select (newton, kilonewton, pound-force, kilogram-force) | Confirm unit/locale | `newton` | Inline error, no silent clamp | Local-only by default |
| `distance` | Distance: | Observed (confirm) | text | Confirm unit/locale | `3` | Inline error, no silent clamp | Local-only by default |
| `distanceunit` | Distance: | Observed (confirm) | select (meter, kilometer, mile, yard) | Confirm unit/locale | `meter` | Inline error, no silent clamp | Local-only by default |
| `time` | Time: | Observed (confirm) | text | Confirm unit/locale | `2` | Inline error, no silent clamp | Local-only by default |
| `timeunit` | Time: | Observed (confirm) | select (second, minute, hour, day) | Confirm unit/locale | `second` | Inline error, no silent clamp | Local-only by default |
| `convertamount` | Convert To: | Observed (confirm) | text | Confirm unit/locale | `1` | Inline error, no silent clamp | Local-only by default |
| `convertfrom` | Convert To: | Observed (confirm) | select (Watt, Kilowatt, Mechanical Horsepower, Metric Horsepower, Electrical Horsepower, Boiler Horsepower (+1 more)) | Confirm unit/locale | `Mechanical Horsepower` | Inline error, no silent clamp | Local-only by default |
| `convertto` | Watt Kilowatt Mechanical Horsepower Metric Horsepower Electrical Horsepower Boil | Observed (confirm) | select (Watt, Kilowatt, Mechanical Horsepower, Metric Horsepower, Electrical Horsepower, Boiler Horsepower (+1 more)) | Confirm unit/locale | `Watt` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Fuel cost/consumption and efficiency conversions, distance/mileage, tire geometry, and empirical horsepower estimates.
- **Reference headings / topics observed:** Horsepower Calculation Based on Definition; Horsepower Converter; Horsepower; Watt; BTU; Different Horsepowers
- **Derivation/specification:** Rotational mode: $P(\text{W}) = \tau(\text{N}\cdot\text{m}) \times 2\pi \times \text{RPM} / 60$ ($\text{HP} = \tau(\text{lb-ft}) \times \text{RPM} / 5252.113$). Linear mode: $P(\text{W}) = F(\text{N}) \times d(\text{m}) / t(\text{s})$. $1\text{ mechanical hp} = 745.69987158\text{ W}$.
- **Authoritative primary source(s):** NIST / SI & SAE J1349 mechanical power definitions.
- **Worked examples:** (1) $350\text{ lb-ft}$ at $5252.11\text{ RPM} \implies 350.00\text{ hp}$; (2) $550\text{ lbf}$ over $1\text{ ft}$ in $1\text{ s} \implies 1.00\text{ hp}$ ($745.7\text{ W}$); (3) Error: $t = 0$ rejected.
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
- **Subsection UX guidance:** Country-specific fuel units/currency; distinguish rated vs real-world efficiency and empirical estimates vs dyno measurements.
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
