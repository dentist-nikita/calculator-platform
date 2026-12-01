# Site and Calculator UX Direction

## Decision: minimal visual style, complete basic interface

Use restrained visual design and light chrome, but do not make the site a bare form or a list of links. “Minimal” is a styling choice; the product still needs a clear navigation system, recognizable page hierarchy, accessible forms, result presentation, and enough method/source content to make each tool understandable and trustworthy.

The user-provided Calculator.net pages provide concrete input examples in the [sample page audit](../01-product/calculator-net-example-page-audit.md). We should model required inputs and conditional groups tool by tool rather than force every tool into the same form. The site can keep Calculator.net-like broad category access while using concise descriptions and better search/filtering in hub pages.

Google does not recommend word count as a ranking target. Its guidance asks whether content substantially helps the user and explicitly identifies interactive tools/calculators as possible main content. It also recommends an overall good page experience, including mobile usability, distinguishable main content, good Core Web Vitals, and avoiding excessive interfering ads. Therefore: keep the interface fast and uncluttered while keeping each page useful and complete. [Helpful content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), [page experience guidance](https://developers.google.com/search/docs/appearance/page-experience).

## Site-wide base UI

- Compact header with logo/name, global calculator search, and primary navigation to the top-level categories.
- Homepage: place a usable advanced/scientific-style calculator first, followed by links to the Financial, Fitness & Health, Math, and Other tabs and curated calculator links under each category. Do not feature the Percentage Calculator widget on the homepage; it remains a linked calculator under Math. Keep search available in global navigation without displacing the calculator.
- Category hub: readable title/one-paragraph scope, optional subcategory groups, searchable/filterable tool list, contextual links and a crawlable static list.
- Calculator page: breadcrumb, exact task title, small direct-use description, calculator card, result block, method/formula/assumptions, worked example, references/review metadata, related tools, report-an-issue link.
- Footer: About, methodology, contact, privacy, terms, accessibility, API/MCP docs and category index.
- Mobile: inputs/results in a single clear column; navigation/search easy to reach; ads (if later enabled) never separate the input from result or obscure actions.

## Calculator page template

1. **Title and task summary:** state what is calculated and what important assumptions are supported.
2. **Input panel:** logically grouped fields, visible units, short examples or inline help, validation beside the field, primary Calculate/Update action (live calculation only when safe and predictable).
3. **Results:** lead with the answer, unit and precision; show supporting values, schedule/chart/table only when they clarify the output; label estimate vs exact result.
4. **Method:** named formula or rule, variable explanations, calculation version/effective date, source and reviewer where appropriate.
5. **Assumptions and limits:** explain omitted factors and boundaries. Make regulated/sensitive scope visible before users over-rely on output.
6. **Example and related tools:** one reproducible case with expected output; link to genuinely adjacent tasks.
7. **Page metadata:** unique title/H1/description, canonical URL, breadcrumb/navigation semantics, crawlable HTML, localized units, accessibility labels.

## Interaction components by tool family

| Family | UI components | Result experience | Key checks |
|---|---|---|---|
| Basic math/conversion | Compact input row, operator/unit selects, swap/reset, decimal-format control | Immediate single result, optional steps | zero/negative values, exact vs approximate units, locale decimals |
| Multi-input finance scenario | Grouped sections, rate/term/frequency selectors, optional “more costs” disclosure | Payment summary + totals + schedule/chart, compare scenarios | payment timing, APR/nominal distinction, effective date/region, fee assumptions |
| Tax/payroll | Region/year/status selectors, income frequency, detailed income/deduction groups | Estimated take-home/tax breakdown, downloadable/print summary when useful | dated official rules, unsupported profile, never imply filing determination |
| Health/body | Metric/US toggle, minimal inputs, contextual age/population, privacy note | Clear number/range + careful interpretation and source | screening vs diagnosis, inclusive ranges, avoid shame/alarm, sensitive-data handling |
| Pregnancy/date/time | Date controls, due-date method, local zone/calendars | calendar interval and date range, alternative method if needed | month-end, leap day, timezone/DST, LMP vs conception assumptions |
| Geometry/construction | Diagram-led dimensions, shape/material selections, waste/coverage inputs | Quantity, unit, round-up order quantity, material table | feasible dimensions, exact units, waste assumptions, estimation limit |
| Statistics/science | Guided definition of parameters, distribution/method selectors, precision options | Result plus formula/method, interpretation, optional distribution/chart | sample vs population, assumptions, domain, numerical precision |
| Electrical/engineering | Circuit/system diagram, topology/phase/material/unit selectors | Current/voltage/power breakdown or calculated spec | standards, safety limits, non-professional-use boundaries |
| Networking/digital utility | Focused text/number field, validation, paste/copy controls | Parsed/encoded output or subnet table | local-only behavior for secrets, bit/byte distinction, input length limits |
| Generator/random | Local options (count/range/length/character groups), regenerate/copy | Output with copy control | cryptographic randomness for secrets/security; disclose limits for games |
| Grade/payroll/timecard | Editable rows with weights, periods, break/overtime settings | Totals and editable breakdown | institution/employer rules are configurable, jurisdiction-based labor rules |

## Visual direction

Use a clean, compact layout with familiar typography, generous field spacing, restrained color, high contrast, clear focus states, and consistent panels. The calculator is the main visual element. Use color for status only in addition to text/icon. Avoid ad-first layout, distracting animation, hidden-only explanatory content, forced sign-up, modal promotions, and layout shifts. A basic design system should define typography, spacing, input states, result levels, notices, tables, charts, buttons and responsive breakpoints before building many pages.

## Minimal-vs-basic evaluation

Compare two prototypes using real tasks: (A) calculator-only form with almost no contextual UI; (B) compact navigation plus task copy, inputs/result, method/assumptions and related links. Measure time-to-first-result, completion/error rate, navigation success, mobile usability, screen-reader/keyboard issues, and qualitative trust. Keep whichever is both fast and clear; the PRD baseline is B because it supports the multi-category library and transparent methods.
