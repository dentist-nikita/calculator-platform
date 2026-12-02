# Factor Calculator Specification

**Status:** implemented-local  
**Section:** [Maths](../README.md)  
**Subsection:** [Basic Math](README.md)

## Identity and discovery

- **Calculator ID:** `factor`
- **Display name:** Factor Calculator
- **Primary category / parent navigation:** Maths → Basic Math
- **Code catalog ID:** `basic-math`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/factor-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/factor-calculator.html](https://www.calculator.net/factor-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Factor Calculator task under Maths → Basic Math.
- **Primary query intent hypothesis:** `factor calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Factor Calculator` (reference H1: `Factor Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Maths → Basic Math → Factor Calculator; related tools in `Basic Math`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `number` | Positive integer (`n`) | Always | Integer `1 <= n <= 10,000,000`, max 32 chars | `en-US` | `120` | Reject `< 1`, `> 10,000,000`, decimals, or non-numeric | Local-only by default |

- **Modes / solve-for options:** Single mode computing positive factors, factor pairs, and prime factorization.
- **Defaults and assumptions exposed to user:** Positive integer divisors only; `1` is neither prime nor composite (empty prime factorization).
- **Unit conversion rules:** Exact integer division; no floating-point rounding.
- **Input combinations that are invalid or ambiguous:** Reject `0`, negative integers, decimals, and integers above `10,000,000` to guarantee `< 50 ms` client-side execution.

## Formula, data, and results

- **Formula/model family and named method:** Arithmetic operators, percentages, fractions, ratios, rounding, exponents, roots, logarithms, base conversions, and symbolic algebra.
- **Reference headings / topics observed:** What is a factor?
- **Derivation/specification:** Enumerate positive divisors by trial division up to $\lfloor \sqrt{n} \rfloor$ to collect factor pairs $(d, n/d)$, and compute prime factorization via trial division by $2$ and odd divisors up to $\sqrt{n}$.
- **Authoritative primary source(s):** Fundamental Theorem of Arithmetic (Euclid's *Elements*, Book IX, Proposition 14); NIST DLMF §27.2.
- **Source rights/license/attribution:** Public mathematical definition.
- **Jurisdiction, effective date, dataset version:** N/A (universal mathematical definition)
- **Required refresh cadence / event trigger:** On formula/source errata or scheduled review
- **Intermediate precision:** Exact safe integer arithmetic (`1 <= n <= 10,000,000`).
- **Rounding and display policy:** Exact integers formatted with `en-US` grouping separators.
- **Outputs:** `factors`, `factorPairs`, `primeFactors`, `isPrime`, `factorCount`.
- **Assumptions, known limitations and unsupported cases:** Bounded to `1..10,000,000` for guaranteed sub-50 ms responsiveness.
- **Warnings/disclaimers:** Standard assumption disclosure.
- **Worked examples:**
  1. Ordinary: `n = 120` → 16 factors, 8 pairs, prime factorization `2^3 × 3 × 5`.
  2. Prime: `n = 97` → 2 factors (`1, 97`), `isPrime = true`.
  3. Boundary (`n = 1`): `factors = [1]`, `factorPairs = [[1, 1]]`, `primeFactors = []`, `isPrime = false`.
  4. Error (`n = 0` or `n = 10000001`): inline error on `number`.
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
