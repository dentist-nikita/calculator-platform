# Pythagorean Theorem Calculator Specification

**Status:** implemented-local  
**Section:** [Maths](../README.md)  
**Subsection:** [Geometry](README.md)

## Identity and discovery

- **Calculator ID:** `pythagorean-theorem`
- **Display name:** Pythagorean Theorem Calculator
- **Primary category / parent navigation:** Maths → Geometry
- **Code catalog ID:** `geometry`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/pythagorean-theorem-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/pythagorean-theorem-calculator.html](https://www.calculator.net/pythagorean-theorem-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Pythagorean Theorem Calculator task under Maths → Geometry.
- **Primary query intent hypothesis:** `pythagorean theorem calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Pythagorean Theorem Calculator` (reference H1: `Pythagorean Theorem Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Maths → Geometry → Pythagorean Theorem Calculator; related tools in `Geometry`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `solveFor` | Side to solve (`c`, `a`, `b`) | Always | select | `en-US` | `c` | Must be `c`, `a`, or `b` | Local-only by default |
| `a` | Leg `a` | When `solveFor !== "a"` | text numeric `> 0`, `<= 1e12`, max 32 chars | Linear units | `3` | Finite positive number; `< c` when solving `b` | Local-only by default |
| `b` | Leg `b` | When `solveFor !== "b"` | text numeric `> 0`, `<= 1e12`, max 32 chars | Linear units | `4` | Finite positive number; `< c` when solving `a` | Local-only by default |
| `c` | Hypotenuse `c` | When `solveFor !== "c"` | text numeric `> 0`, `<= 1e12`, max 32 chars | Linear units | `5` | Finite positive number; `> known leg` | Local-only by default |

## Formula, data, and results

- **Formula/model family and named method:** Euclidean Pythagorean Theorem ($a^2 + b^2 = c^2$).
- **Derivation/specification:**
  - Solve $c = \sqrt{a^2 + b^2}$
  - Solve $a = \sqrt{c^2 - b^2}$ ($c > b$)
  - Solve $b = \sqrt{c^2 - a^2}$ ($c > a$)
  - Derived: Area $K = \frac{1}{2}ab$, Perimeter $P = a + b + c$, Altitude to hypotenuse $h = \frac{ab}{c}$, $\alpha = \arctan(a/b) \cdot \frac{180}{\pi}$, $\beta = 90^\circ - \alpha$.
- **Authoritative primary source(s):** Euclid's *Elements* (Book I, Proposition 47); NIST DLMF.
- **Worked examples:**
  1. **Solve $c$ ($a=3, b=4$):** $c = 5$, $K = 6$, $P = 12$, $h = 2.4$.
  2. **Solve $a$ ($b=12, c=13$):** $a = 5$, $K = 30$, $P = 30$.
  3. **Invalid ($a=5, c=5$ when solving $b$):** Rejected with inline error `"Hypotenuse c must be greater than leg a."`.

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
