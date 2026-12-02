# Engine Horsepower Calculator Specification

**Status:** implemented-local  
**Section:** [Others](../README.md)  
**Subsection:** [Transportation](README.md)

## Identity and discovery

- **Calculator ID:** `engine-horsepower`
- **Display name:** Engine Horsepower Calculator
- **Primary category / parent navigation:** Others → Transportation
- **Code catalog ID:** `transportation`
- **Lifecycle status:** `draft`
- **Risk tier:** B (empirical/scientific model — primary source, applicability range, model version, domain review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/engine-horsepower-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/engine-horsepower-calculator.html](https://www.calculator.net/engine-horsepower-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Engine Horsepower Calculator task under Others → Transportation.
- **Primary query intent hypothesis:** `engine horsepower calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Engine Horsepower Calculator` (reference H1: `Engine Horsepower Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Others → Transportation → Engine Horsepower Calculator; related tools in `Transportation`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `v1weight` | Vehicle Weight: | Observed (confirm) | text | Confirm unit/locale | `5000` | Inline error, no silent clamp | Local-only by default |
| `v1weightunit` | Vehicle Weight: | Observed (confirm) | select (pound, ton, kilogram) | Confirm unit/locale | `pound` | Inline error, no silent clamp | Local-only by default |
| `v1time` | Time to Finish Quarter Mile (ET): | Observed (confirm) | text | Confirm unit/locale | `20` | Inline error, no silent clamp | Local-only by default |
| `v1timeunit` | Time to Finish Quarter Mile (ET): | Observed (confirm) | select (second, minute, hour, day) | Confirm unit/locale | `second` | Inline error, no silent clamp | Local-only by default |
| `v2weight` | Vehicle Weight: | Observed (confirm) | text | Confirm unit/locale | `5000` | Inline error, no silent clamp | Local-only by default |
| `v2weightunit` | Vehicle Weight: | Observed (confirm) | select (pound, ton, kilogram) | Confirm unit/locale | `pound` | Inline error, no silent clamp | Local-only by default |
| `v2speed` | Speed When Finishing Quarter Mile: | Observed (confirm) | text | Confirm unit/locale | `70` | Inline error, no silent clamp | Local-only by default |
| `v2speedunit` | Speed When Finishing Quarter Mile: | Observed (confirm) | select (miles per hour, kilometers per hour, meters per second) | Confirm unit/locale | `miles per hour` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Fuel cost/consumption and efficiency conversions, distance/mileage, tire geometry, and empirical horsepower estimates.
- **Reference headings / topics observed:** The Elapsed Time (ET) Method; The Trap-Speed Method; Precautions; What Is Horsepower?; Measuring Horsepower; Gross or Net Horsepower; Horsepower Versus Torque; Horsepower and Performance
- **Derivation/specification:** Empirical quarter-mile wheel horsepower: ET method $\text{WHP} = W / (\text{ET} / 5.825)^3$; Trap-speed method $\text{WHP} = W \times (V / 234)^3$ ($W$ in lb, $\text{ET}$ in s, $V$ in mph). Crank estimates assume 15% manual / 18% automatic drivetrain loss.
- **Authoritative primary source(s):** Roger Huntington / NHRA empirical quarter-mile horsepower equations.
- **Worked examples:** (1) $3500\text{ lb}$, $13.5\text{ s ET} \implies 281.2\text{ whp}$ ($330.8\text{ crank hp}$); (2) $3500\text{ lb}$, $102\text{ mph} \implies 289.9\text{ whp}$; (3) Error: $\text{ET} = 1\text{ s}$ rejected.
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
