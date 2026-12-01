# Calculator Specification Template

Copy this file for each calculator before implementation. The Calculator.net fields in [`calculator-net-example-page-audit.md`](calculator-net-example-page-audit.md) are observations and starting points only; confirm required/optional/conditional inputs against the approved formula and target locale.

## Identity and discovery

- **Calculator ID:**
- **Display name:**
- **Primary category / parent navigation:**
- **Related categories:**
- **Lifecycle status:** `draft | research | review | published | needs-review | retired`
- **Risk tier:** `A | B | C | D` (see catalog map)
- **Supported geography/language:**
- **Canonical URL:**
- **Owner / reviewer:**

## User task and SEO hypothesis

- **Job the user is trying to complete:**
- **Primary query intent hypothesis:**
- **Related query phrasing / aliases:**
- **Search evidence and date:** (keyword research, Search Console once live; do not treat competitor estimates as first-party facts)
- **Title tag / H1 / summary draft:**
- **Page content that makes this tool distinct:** (method, source, example, limitations, units, data effective date)
- **Internal links:** category, related calculators, authoritative sources
- **Indexation/canonical policy:**
- **Structured data, if appropriate:** type and validation; omit if no accurate type applies

## Inputs

For each input specify:

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| | | Always / selected mode / optional | | | | | |

- **Modes / solve-for options:**
- **Defaults and assumptions exposed to user:**
- **Unit conversion rules:**
- **Input combinations that are invalid or ambiguous:**

## Formula, data, and results

- **Formula/model family and named method:**
- **Derivation/specification:**
- **Authoritative primary source(s):**
- **Source rights/license/attribution:**
- **Jurisdiction, effective date, dataset version:**
- **Required refresh cadence / event trigger:**
- **Intermediate precision:**
- **Rounding and display policy:**
- **Outputs:** numeric value, unit, display value, breakdown/schedule/chart
- **Assumptions, known limitations and unsupported cases:**
- **Warnings/disclaimers:**
- **Worked examples:** inputs → expected outputs and explanation
- **Correction/contact route:**

## UX and accessibility

- **UX archetype:** quick input / scenario / schedule / date-time / reference / science-statistics / sensitive / generator
- **Layout:** core fields, progressive disclosure, diagram/table/chart, result hierarchy
- **Mobile behavior:**
- **Keyboard and screen reader behavior:**
- **Error and empty states:**
- **Print/share/export needs:**
- **Optional data/ads/analytics dependencies:** (must not block calculation)

## Implementation and quality contract

- **Calculation package/function:**
- **Input/output schema version:**
- **Golden fixtures:** ordinary, boundary, invalid, locale/unit, precision cases
- **Expression parser constraints (if applicable):** allowlisted grammar/functions, maximum input length/token count/nesting depth/numeric magnitude/compute time; parser library/reviewer; explicitly no language `eval`/code execution
- **Independent verification:** reference implementation, hand derivation or expert review
- **Browser/API/MCP parity cases:**
- **Performance limits:**
- **Owner, review date, next review trigger:**

## AI exposure

- **MCP/API status:** `available | available-with-scope | not-exposed | retired`
- **Required disambiguation questions:**
- **AI-safe input subset:**
- **Structured output fields:** result, unit, formula version, source, assumptions, limitations, warnings
- **Client-specific UI need:** none / optional MCP Apps component / documented API fallback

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

