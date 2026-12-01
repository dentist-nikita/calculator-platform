# Dependencies and Risk Map

## External dependencies

- Owner selection of launch coverage policy, target geography/language, brand and domain.
- Formula sources and reuse rights; domain experts for high-impact topics.
- Domain registrar, static/CDN deployment and remote API/MCP provider selection; account/billing authorization.
- Search Console and analytics property setup; privacy assessment and notices.
- OpenAI/other-client MCP review, marketplace rules and availability at submission time.

## Principal risks

| Risk | Impact | Mitigation / gate |
|---|---|---|
| Wrong formula, unsupported assumptions or outdated rules | User harm, trust and legal risk | Source/version metadata, golden examples, qualified review, correction workflow |
| Thin or duplicated pages | Indexing/ranking loss | Distinct-intent mapping, editorial review, publish fewer pages |
| Search traffic concentration | Unstable acquisition | Direct/educational/embed distribution; monitor first-party cohorts |
| Public AI endpoint abuse / cost surge | Outage or unexpected spend | Strict schemas, rate limiting, quotas, bot protection, budget alarms, stateless scaling |
| AI misstates or alters result | Incorrect guidance | Deterministic tool is authoritative; structured result with units/provenance; explicit model instructions |
| Privacy leakage through logs/ads/analytics | User trust/compliance | Local compute, no raw-input telemetry, redaction, minimal data and consent gates |
| CDN/cache misconfiguration | Stale or cross-user data | Immutable assets; no shared caching of user-specific responses; purge/runbook |
| Ads slow/obscure calculator | Lower task completion and SEO quality | Deferred, reversible test; performance and completion guardrails |
| Domain or brand conflict | Rework or launch delay | Availability/trademark checks before purchase or external promotion |
| AI marketplace changes/rejection | Integration launch delay | Portable MCP and API docs; treat directory placement as optional distribution |

## Capacity and cost uncertainty

Traffic scenarios are engineering inputs, not competitor facts. Set launch targets, expected request mix, edge cache assumptions, dynamic-tool share, max spend, recovery objective and peak test after audience and integration decisions. Database and load-balancer capacity are tested independently if those services are adopted.
