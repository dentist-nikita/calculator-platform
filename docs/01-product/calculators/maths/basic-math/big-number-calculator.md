# Big Number Calculator Specification

**Status:** implemented-local  
**Section:** [Maths](../README.md)  
**Subsection:** [Basic Math](README.md)

## Identity and discovery

- **Calculator ID:** `big-number`
- **Display name:** Big Number Calculator
- **Primary category / parent navigation:** Maths → Basic Math
- **Code catalog ID:** `basic-math`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/big-number-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/big-number-calculator.html](https://www.calculator.net/big-number-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Big Number Calculator task under Maths → Basic Math.
- **Primary query intent hypothesis:** `big number calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Big Number Calculator` (reference H1: `Big Number Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Maths → Basic Math → Big Number Calculator; related tools in `Basic Math`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `operandA` | First integer (`A`) | Always | Whole integer string, max 32 chars | `en-US` | `12345678901234567890` | Reject empty, decimals, or >32 chars | Local-only by default |
| `operator` | Operation | Always | `+ \| - \| * \| / \| mod \| pow` | `en-US` | `*` | Invalid operator rejected | Local-only by default |
| `operandB` | Second integer (`B`) | Always | Whole integer string, max 32 chars (`0 <= B <= 1000` for `pow`) | `en-US` | `98765432109876543210` | Reject `0` divisor for `/` and `mod`; reject `B < 0` or `B > 1000` for `pow` | Local-only by default |

- **Modes / solve-for options:** Six exact `BigInt(...)` integer operations: addition (`+`), subtraction (`−`), multiplication (`×`), integer division (`/`), modulo (`mod`), and bounded power (`pow`).
- **Defaults and assumptions exposed to user:** Integer division `/` truncates toward zero and displays the exact remainder; `0^0` evaluates to `1` by discrete integer convention.
- **Unit conversion rules:** Exact `BigInt(...)` integer arithmetic; zero floating-point rounding.
- **Input combinations that are invalid or ambiguous:** Reject zero divisors for `/` and `mod`, negative or `> 1000` exponents for `pow`, decimals, and inputs over 32 characters.

## Formula, data, and results

- **Formula/model family and named method:** Arithmetic operators, percentages, fractions, ratios, rounding, exponents, roots, logarithms, base conversions, and symbolic algebra.
- **Reference headings / topics observed:** None captured
- **Derivation/specification:** Arbitrary-precision integer arithmetic in `BigInt(...)`: $A + B$, $A - B$, $A \times B$, truncating quotient $A \div B$ with remainder $A \bmod B$, and binary exponentiation $A^B$ for $0 \le B \le 1000$.
- **Authoritative primary source(s):** ECMAScript `BigInt` specification (ECMA-262 §21.2); Donald Knuth, *The Art of Computer Programming*, Vol. 2 (Algorithm A / binary exponentiation).
- **Source rights/license/attribution:** Open ECMAScript / public mathematical definitions.
- **Jurisdiction, effective date, dataset version:** N/A (universal mathematical definition)
- **Required refresh cadence / event trigger:** On formula/source errata or scheduled review
- **Intermediate precision:** Exact arbitrary-precision `BigInt(...)` integers.
- **Rounding and display policy:** Exact integer digits (grouped with `en-US` commas); zero rounding.
- **Outputs:** `value`, `rawString`, `formatted`, `digitCount`, `quotient`, `remainder`.
- **Assumptions, known limitations and unsupported cases:** Operands capped at 32 characters; `pow` exponent bounded to `0..1000`.
- **Warnings/disclaimers:** Standard assumption disclosure.
- **Worked examples:**
  1. Ordinary (`*`): `12345678901234567890 * 98765432109876543210` → `1219326311370217952237463801111263526900`.
  2. Division & modulo (`/`): `100000000000000000007 / 97` → quotient `1030927835051546391`, remainder `80`.
  3. Bounded power (`pow`): `2^100` → `1267650600228229401496703205376`; `0^0` → `1`.
  4. Error (division by zero or `pow > 1000`): `operandB = "0"` with `/` or `operandB = "1001"` with `pow` → inline error on `operandB`.
- **Correction/contact route:** Page-level "Report an issue" link to editorial/calculation triage.

## UX and accessibility

- **UX archetype:** `quick-input`
- **Subsection UX guidance:** Formula-first simple inputs, inline result, explicit denominator/base, and bounded allowlisted parsing (no eval).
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
