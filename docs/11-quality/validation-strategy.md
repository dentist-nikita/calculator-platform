# Validation Strategy

## Calculation validation

- Golden fixtures: canonical examples, boundary cases, zero/negative behavior, invalid input, precision and unit conversion.
- Independent verification: compare selected cases with a trusted reference implementation or hand-reviewed derivation; record reviewer/source/date.
- Metamorphic/property checks where relevant (e.g. unit-conversion equivalence, inverse/monotonic behavior within stated assumptions).
- API/MCP/website parity: identical structured result for the same schema and engine version.
- Regression policy: formula change requires updated provenance and intentional fixture review, never a snapshot-only acceptance.

## Product and SEO checks

- Build output contains unique titles, H1, canonical URLs, indexable copy and no accidental `noindex` on public pages.
- Sitemap contains only canonical indexable routes and correct last-modified semantics; robots and redirects verified.
- Keyboard/screen-reader, contrast, labels/errors, zoom/reflow and mobile flows reviewed.
- Real-user performance measured on representative mobile connections; ads/third-party scripts measured separately if enabled.
- Structured data validated only for applicable types; never promises a rich result.

## Reliability/security checks

- API/MCP schema fuzzing, input bounds, rate limits, timeout behavior, errors without stack/secret leakage, log redaction and abuse controls.
- Load test cached/static delivery and dynamic origin separately. Test expected rate, peak rate, sudden surge, cold start, dependency timeout, recovery and spend ceilings.
- Verify health checks, deployment rollback, CDN invalidation, alert routing and incident runbook.
- Check AI clients for tool discovery, ambiguity handling, result citations/version, host capability fallback and refusal to invent missing values.

## Launch acceptance evidence

Retain formula review records, calculation fixture report, accessibility/performance review, sitemap and Search Console validation, security/privacy review, deployment and rollback evidence, domain/TLS checks, monitoring/alerts, support contact, API/MCP compatibility notes, and explicit owner release authorization.
