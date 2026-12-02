# Circle Calculator Specification

**Status:** implemented-local  
**Section:** [Maths](../README.md)  
**Subsection:** [Geometry](README.md)

## Identity and discovery

- **Calculator ID:** `circle`
- **Display name:** Circle Calculator
- **Primary category / parent navigation:** Maths → Geometry
- **Code catalog ID:** `geometry`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/circle-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/circle-calculator.html](https://www.calculator.net/circle-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Circle Calculator task under Maths → Geometry.
- **Primary query intent hypothesis:** `circle calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Circle Calculator` (reference H1: `Circle Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Maths → Geometry → Circle Calculator; related tools in `Geometry`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `knownParam` | Known value (`radius`, `diameter`, `circumference`, `area`) | Always | select | `en-US` | `radius` | Must be one of 4 modes | Local-only by default |
| `value` | Value of the selected parameter | Always | text numeric `> 0`, `<= 1e12`, max 32 chars | Linear units or square units (`area`) | `5` | Finite positive number required; inline error | Local-only by default |

- **Modes / solve-for options:** Solve all four circle properties (`radius`, `diameter`, `circumference`, `area`) from any single known parameter.
- **Defaults and assumptions exposed to user:** Uses IEEE 754 double-precision `Math.PI` ($\pi \approx 3.141592653589793$).
- **Unit conversion rules:** Input and output share consistent linear units $u$ (and $u^2$ for area).
- **Input combinations that are invalid or ambiguous:** Reject empty, non-numeric, `<= 0`, non-finite, or `> 1e12` values.

## Formula, data, and results

- **Formula/model family and named method:** Euclidean circle geometry ($D = 2r$, $C = 2\pi r$, $A = \pi r^2$).
- **Derivation/specification:**
  - From $r$: $D = 2r$, $C = 2\pi r$, $A = \pi r^2$
  - From $D$: $r = D / 2$
  - From $C$: $r = C / (2\pi)$
  - From $A$: $r = \sqrt{A / \pi}$
- **Authoritative primary source(s):** NIST Digital Library of Mathematical Functions (DLMF) / standard Euclidean geometry.
- **Intermediate precision:** IEEE 754 double-precision; rounded only for display.
- **Worked examples:**
  1. **Ordinary (Radius = 5):** $D = 10$, $C = 10\pi \approx 31.4159$, $A = 25\pi \approx 78.5398$.
  2. **From Area (Area = 100):** $r = \sqrt{100/\pi} \approx 5.6419$, $D \approx 11.2838$, $C \approx 35.4491$.
  3. **Boundary / Error (Value = 0 or -4):** Rejected with inline error `"Value must be greater than 0."`.

## UX and accessibility

- **UX archetype:** `quick-input`
- **Subsection UX guidance:** Diagrams with labeled dimensions, unit consistency, angle mode visible, and shape feasibility checks.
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
