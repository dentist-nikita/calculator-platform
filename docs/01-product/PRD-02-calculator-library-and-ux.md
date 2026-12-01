# PRD-02: Calculator Library and User Experience

## Site structure

- Home: clear product promise, search/browse, a small set of useful entry points.
- Category hubs: curated tools grouped by real tasks and audience language.
- Calculator detail: breadcrumb, unique title and summary, interactive calculator, result, formula explanation, assumptions, worked example, references, related tools, report-an-issue pathway.
- Utility/legal pages: About, methodology, contact, privacy, terms, accessibility, and integration docs.

The exact Calculator.net examples supplied by the owner are audited in the [sample page audit](calculator-net-example-page-audit.md), including the fields visible on the reference pages. Those observations seed our schemas but do not approve their formulas. Each of the requested tools is represented as a candidate in the master catalog even if we publish tools in waves.

## Calculator interaction requirements

- Each input has a visible label, unit, range/constraint, and help text when needed.
- Validate on submission/change without destructive reset; identify the field and how to correct it.
- Show result with unit, precision/rounding and context; do not show false precision.
- Explain assumptions and allow clear reset, shareable link only when safe, and print where helpful.
- Calculation works client-side and does not wait on API, AI, ads, analytics or authentication.
- Provide an example with fixed input and expected output for comprehension and reproducibility.
- Support responsive layout, keyboard operation, semantic form controls, screen readers, zoom and no-JS fallback where practical.

## Category-specific behavior

Category formulas and interaction requirements are specified in the [catalog and formula/UX map](calculator-catalog-and-formula-ux-map.md). Every calculator must select a suitable UX archetype (quick input, multi-input scenario, schedule/table, date/time, reference lookup, scientific/statistical, sensitive, or generator) and define exact input/output/unit behavior in its calculator specification. Category names alone do not authorize implementation. For example, finance tools must distinguish APR/rates and jurisdiction rules; health tools must state population and screening limits; time tools must resolve timezone/DST rules; engineering tools must state standards/material assumptions; and generators must select security-appropriate randomness.

## Library operations

Each calculator is a versioned content-and-code package with an owner, source/licence, formula reference, tests/fixtures, page metadata, category, jurisdiction/locale, data freshness/review cadence, risk tier, AI exposure flag, and lifecycle state (`draft`, `research`, `review`, `published`, `needs-review`, `retired`). Each published tool has a named calculation owner; a subject specialist is required at risk tiers C/D. Source/rule changes, credible bug reports, dependency/model updates, or a scheduled review trigger revalidation. Formula changes create a new version, preserve the prior result contract where possible, and update effective date/content. Users can report errors from the calculator page; reports are triaged and material corrections are visible. Retired URLs redirect only to a genuinely equivalent tool or return a useful deprecation page.

Complete the [calculator spec template](calculator-spec-template.md) for each launch tool in the [calculators specification tree](calculators/README.md) before implementation; do not treat the reference audit's visible fields as the final required-field contract.

## Embeds and links

MVP may link to canonical pages. Embeddable widgets are a later distribution feature and must include attribution, responsive sizing, accessible controls, a clear origin, documented privacy behavior, and host-page isolation. Avoid third-party iframe scripts until their security and performance are reviewed.
