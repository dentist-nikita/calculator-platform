# PRD Decision Register

**Status:** Draft opened 1 December 2026 and revised after owner clarification. No domain or provider purchase is authorized by this plan.

## Confirmed owner intent

- Build a product inspired by the breadth/usefulness of Calculator.net without copying it.
- End objective is an SEO-optimized calculator domain running publicly.
- Include integrations for OpenAI tools and other AI assistants.
- Follow the project documentation structure used in the existing projects.
- Cover the major calculator categories and provide sections, formula/source plans, and UX patterns for each type.
- Audit the listed Calculator.net tools for visible inputs, search intent, formula family, page-level SEO/content and appropriate UX.
- Prefer minimal visual styling with a basic, complete, accessible interface rather than a bare calculator-only site.
- UI direction is confirmed: restrained/minimal visual style with complete navigation, search, clear calculator/result UX, and method/source content.
- Maintain a page-level SEO/formula/requirements/input-constraints map and plan app discovery requirements across website and other clients.
- Plan provider-neutral integrations for apps across compatible AI assistants, exposing only free functionality in plugin/tool surfaces.
- Investigate contextual links from calculators to relevant full products and future adjacent apps; do not pass private calculator inputs between products without explicit consent.

## Separate review-agent findings and resolution

The separate review agent found that the earlier niche/5–10-tool scope conflicted with the all-category vision; category-specific formula and UX archetypes, formula ownership/review lifecycle, MCP catalog discovery, and a browser/server engine strategy needed more detail. A second pass audited the 40 tools provided by the owner, recording visible fields and per-page SEO intent hypotheses in [`calculator-net-example-page-audit.md`](calculator-net-example-page-audit.md). The catalog now includes 10 parent navigation groups, 18 calculator families and 100+ candidates, with a proposed 25–40 reviewed tool launch wave covering each family. SEO intent and formula descriptions remain hypotheses requiring keyword validation and independent authoritative formula review. The design baseline is minimal styling with complete navigation and tool-specific content. Public SLOs, production stack boundary, initial locale, and named reviewers remain open.

The final separate review confirmed the count as 40 leaf tools (15 finance, 9 health, 6 math, 10 other) plus 4 category hubs. It flagged the mismatch between an all-family launch gate and safety/locale deferrals; the release documents now permit a family deferral only with explicit owner approval and recorded rationale, with no empty public page. It also confirmed that per-tool formulas and source review remain implementation/publication gates. D-09 was later resolved for the project as a shared TypeScript engine with Node.js API/MCP follow-on; locale and production SLO decisions remain open.

## Confirmed implementation decisions

- **D-09 (1 December 2026):** Use the shared TypeScript calculation engine and Node.js/TypeScript for the planned public API/MCP adapters. Browser calculation remains the primary user path. Revisit only through a recorded architecture decision before API/MCP delivery.
- **First vertical slice:** Percentage Calculator with percent-of-whole, percent-change and percent-difference modes. The broader launch wave remains open.

## Open decisions for owner review

| ID | Decision needed | Why it matters | Planning default |
|---|---|---|---|
| D-01 | Select initial geography/language and category coverage policy | Drives formula sources, regulations, SEO map and data freshness | All-category vision confirmed; phase tools by readiness, not by niche |
| D-02 | Brand direction | Required for product identity, naming and domain comparison | Choose a distinct broad brand; then select a domain under D-14 |
| D-03 | Approve catalog and launch wave | Determines workload, reviewer coverage and public breadth | Use the catalog and owner-provided examples; target 25–40 reviewed tools across approved sections |
| D-04 | Include display ads at launch? | Impacts consent, script weight, policies and UX | Defer until product validates demand |
| D-05 | AI endpoint and client sequence | Determines API costs and launch dependencies | Web-only initial launch; free API/MCP endpoints are a separately gated follow-on; ChatGPT first after compatibility verification, with marketplace listing separately optional |
| D-06 | Production provider/region and budget | Impacts costs, data location and reliability | Static CDN, managed MCP/API; decide before provisioning |
| D-07 | Service target | Capacity design and monitoring | Define availability and latency targets with launch scope |
| D-08 | Domain subject-matter reviewers | Required for accuracy and high-impact claims | Identify before publishing calculators in such domains |
| D-09 | Browser/server engine sharing strategy | Prevents divergence between TypeScript site and FastAPI services | **Resolved 1 Dec 2026:** shared TypeScript calculation package; Node.js API/MCP follow-on. FastAPI remains the separate Software Factory control plane. |
| D-10 | Public API/MCP service SLO and budget | Drives host, autoscaling, load tests and on-call scope | Set with launch request mix and traffic expectations before provisioning |
| D-11 | Sensitive category publication policy | Some health, tax, finance and engineering tools need specialist review | Publish only with named owner, source, privacy and correction path |
| D-13 | Defer a calculator family from first launch? | Locale, safety or reviewer availability may block an otherwise planned representative | Default target is all 18 families; allow an explicit owner-approved deferral with rationale and no empty public/indexed page |
| D-14 | Select brand/domain from the checked shortlist | Needed for public identity and deployment; registry status alone is not trademark or checkout clearance | First registrar-check candidates: `calculateclearly.com` and `calculusbox.com`; confirm registrar availability, price, mark clearance and brand fit before recording choice |

Record decisions with date, rationale, owner, and affected docs. Decisions involving domain purchase, paid services, public launch, or marketplace submission must be explicit.
