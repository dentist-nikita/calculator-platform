# API and MCP Integration Plan

## Source of truth

Pure TypeScript calculation definitions and JSON schemas are canonical. Derive or validate both MCP input schema and OpenAPI request/response contracts against those definitions. If a server language adapter is introduced, run the same golden fixtures against it. Do not let client-specific behavior fork formulas.

## Public REST API (proposed)

This is a post-web-launch milestone, not a requirement for the website-only MVP or custom-domain launch. Public calculation calls remain free subject to published fair-use/rate limits. Do not add a paid API tier without a separate owner-approved product decision. Remote endpoint implementation and AI marketplace/client listings are distinct release items.

- `GET /v1/calculators` — canonical ID, name, summary, categories and supported version.
- `GET /v1/calculators/{id}` — input schema, units, formula description, source, version, examples and limitations.
- `POST /v1/calculators/{id}/calculate` — typed inputs; returns numeric result(s), units, display precision, formula/version, assumptions, source links and warnings.

Inputs have strict allowlisted fields, bounded string/number sizes and explicit units. Errors include a stable code and actionable field path, not stack traces. Read-only calculation endpoints are idempotent. No bulk arbitrary formula endpoint.

## Input validation and abuse limits

These are API guardrails for the initial contract, not substitutes for per-calculator mathematical domains. Every calculator definition must publish field-level type, required/conditional status, unit, min/max or enum, precision, length, array/item limit, default behavior, and rejection behavior. The web client, REST API, and MCP adapter must consume the same versioned schema. Never silently clamp, coerce an unsupported unit, parse ambiguous locale formats, or substitute missing values. Reject non-finite numbers, overflow, malformed encodings and values outside documented domains before calculation.

Initial request ceilings: 32 KiB JSON body; 32 named input fields; 256 characters per ordinary text field; 4,096 characters for explicitly supported expression/dataset fields; at most 500 dataset items or schedule rows; and at most 10 returned scenarios. These ceilings can be tightened by a calculator definition. Large numeric values must be represented safely (decimal strings or bounded decimal types where binary floating point is unsuitable); define precision and rounding explicitly. Dates must be valid ISO 8601 values and within the calculator's published supported range. Enumerations and units are allowlists. Numeric bounds are calculator-specific and must be justified in its formula spec (e.g., positive principal, bounded rate, permitted term, valid age/height/weight range), not one site-wide arbitrary range.

Public API and MCP adapters enforce the same checks server-side even when the browser performs local validation. Add per-IP and global rate/concurrency limits, timeouts, output-size caps, anomaly monitoring and abuse response; avoid relying on IP as authentication. Return a stable `invalid_input`, `out_of_range`, `unsupported_locale`, `unsupported_mode` or `rate_limited` code with a field path and safe message. Never echo sensitive submitted values into error messages or logs. Health/financial inputs stay out of analytics, ad signals, traces and default logs. Versioned schemas must not widen bounds or change defaults silently.

The page audit records candidate fields, not final accepted values. Implementation is blocked for a tool until its spec defines these constraints for every field and its tests/fixtures cover boundaries, malformed inputs, unit conversion, overflow and conditional modes.

### Expression calculator exception

The Scientific Calculator accepts a mathematical expression, but this does not authorize arbitrary code or formula evaluation. If implemented, parse expressions with a bounded, reviewed parser for a fixed grammar and allowlisted mathematical functions/operators; never use JavaScript `eval`, `Function`, Python `eval`, shell or a general-purpose execution engine. Bound input length, token count, nesting depth, numeric magnitude and compute time; reject unsupported syntax explicitly. The browser and server use the same parser and schema. If these limits and parser review cannot be demonstrated, defer the Scientific Calculator from public API/MCP exposure (and do not publish the website expression mode until its browser safety is also reviewed).

## MCP server (proposed)

- Streamable HTTP transport for hosted integrations; local stdio adapter may be packaged for developers if it adds useful setup value.
- Tools: `list_sections` and `search_calculators` for catalog discovery, `get_calculator_definition` for typed inputs and formula/source metadata, then `calculate` for AI-exposed tools (or a carefully selected generated set of named tools after tool-selection evaluation).
- Tool discovery filters by query, category, locale, risk/availability and supported version. Do not send the full 100+ catalog as an unranked tool list. A calculation cannot be called for a tool whose catalog status is not AI-exposed.
- Return human-readable text and structured content fields; include result value, unit, display string, calculator ID/version, assumptions, source and limitations.
- Set conservative timeouts, payload bounds, quotas, rate limits, request IDs, redacted observability, and clear error classification.
- No account/private data scopes in the MVP. No user-history, payment, admin, ad, browser-control or arbitrary network tools.
- Consider MCP Apps UI only after headless tools work; use portable MCP Apps UI patterns for calculator input/result inspection and capability detection. ChatGPT-only extensions are optional.

## OpenAPI and AI clients

The OpenAPI description is the fallback for GPT Actions/custom tools or client platforms that accept API schemas but not MCP. Validate schema size/operation naming, auth requirements and output limits against the current host-specific integration docs. MCP is the preferred common integration where supported. Reconfirm every client’s transport/auth/UI behavior at release because client support changes.

## Compatibility test matrix

| Client | Planned connection | Minimum proof before listing |
|---|---|---|
| ChatGPT / OpenAI | Remote MCP plugin/app; optional MCP Apps UI | Discovery, schema validation, sample calculations, privacy/review checklist, account/marketplace path confirmed |
| Codex | MCP plugin/server with skills or optional UI | Tools discover/call and output is useful without UI |
| Claude | Remote MCP where current client supports required transport | Connect, enumerate tools, call and errors checked |
| Gemini | MCP or API integration supported by selected Gemini client surface | Verify current support per target app; do not assume one client’s feature applies to all |
| VS Code / GitHub Copilot | Remote HTTP MCP endpoint or documented configuration | Trust, tool selection, approvals and result display checked |
| Other clients | MCP or OpenAPI | Test advertised transport and authentication against a maintained matrix |

## Versioning and deprecation

Version paths and schemas. Never silently change a formula result or unit. Formula revisions create a new calculator version with effective date and migration note. Keep old API versions for a documented support period or return an explicit deprecated response. Web pages disclose current version and correction history where material.
