# PRD-04: AI Tools and Integrations

## Product intent

Let a compatible assistant invoke the same deterministic tools the website uses, with explicit inputs, units, result types, formula/version and limitations. AI integration is an additional interface, never the only way to use the product.

## Integration strategy

1. Build a stable calculation catalog and JSON schemas.
2. Publish read-only deterministic calculator functions through versioned OpenAPI REST endpoints and a remote MCP server using Streamable HTTP.
3. For ChatGPT, package the MCP server as an OpenAI plugin/app; add MCP Apps UI only for tasks where a user benefits from inspecting or editing structured inputs/results. Keep tools useful without that UI.
4. For compatible tools (for example Claude, Gemini and VS Code/GitHub Copilot where current MCP support permits), provide the same remote MCP endpoint plus concise setup docs. Offer API/OpenAPI instructions for platforms that do not support MCP.
5. Create provider-specific marketplace submissions only as thin distribution/configuration layers; keep calculation logic provider-neutral.

This is a follow-on milestone after the website engine and contracts stabilize. The static website preview and initial web-only public release can proceed without a remote API/MCP service. The remote endpoint is a separate, explicitly gated deliverable; marketplace or client-directory submissions are later distribution work and do not block endpoint operation.

## Free functionality boundary

AI integrations expose only the same approved free calculator functionality available without an account on the website. Calls are free subject to published fair-use quotas, rate limits and abuse controls; these controls do not create a paid tier. A separately paid API tier would require an explicit owner decision, distinct product/entitlement design, documentation and security review. Plugins do not grant paid subscriptions, remove product limits, access saved/private user data, write to accounts, or invoke admin operations. Define the free subset and anonymous/client quotas in the catalog and API policy before listing. If the website later adds paid features, enforce entitlements server-side so an AI client cannot bypass them. Client/model providers receive arguments needed for a call; disclose that behavior and avoid sending unnecessary sensitive values. Prefer local browser calculation when the caller does not need remote AI interpretation.

## Candidate tool surface

- `list_sections` / `search_calculators` — discover tools by task, category, locale and supported output; return canonical IDs, short summaries, and AI-availability status. Do not expose hundreds of undifferentiated tools to the model at once.
- `get_calculator_definition` — read the schema, formula provenance, examples, version and limitations.
- `calculate` — call a named deterministic function with typed inputs; return structured result and safe explanation.
- Optional focused named tools for common calculations only if client tool selection improves and schemas remain unambiguous. Any subset must be generated from the master catalog and remain under the context/tool limits of each target client.

Every catalog entry has an AI exposure value (`available`, `available-with-scope`, `not-exposed`, `retired`). Tax, health, pregnancy, investment-adjacent and engineering safety tools remain `not-exposed` until formula/source/reviewer and safe response copy gates pass. For ambiguous requests, search and retrieve the definition first, then ask the user for missing jurisdiction, units, time period or assumptions before calculation.

Do not expose generic code execution, arbitrary URL fetching, user-history access, advertising operations, or write actions in MVP.

## AI behavior contract

- Ask a clarifying question when required fields or units are ambiguous; do not silently invent important inputs.
- Validate tool output and display units, assumptions and source/version.
- Never round intermediate calculations beyond the published policy; preserve numeric value and display value separately.
- Make uncertainty or unsupported region/rule visible; fail closed rather than guess.
- Do not claim the model independently verified a formula.

## OpenAI product note (current documentation checked 1 Dec 2026)

Current OpenAI developer materials describe Plugins for ChatGPT and Codex as MCP servers and optional UI; the Apps SDK builds the app experience on MCP, including optional MCP Apps UI. Plan around current MCP/Apps SDK integration and review—not the legacy ChatGPT Plugins API. OpenAI's current review guidance should be rechecked before submission. A public listing is a separate approval and distribution gate, not a guaranteed consequence of implementing MCP.

## Security and privacy

Use least privilege; no auth for public pure calculations unless abuse controls require it. Rate limit by sensible request identity, enforce strict schemas, timeouts and payload bounds, avoid storing raw values, redact logs, return no secrets/internal traces, and monitor abuse. Any accounts/private data added later require authentication and explicit consent. MCP tool descriptions/results are untrusted model context; protect against prompt injection and don't let calculator content grant new permissions.

## Compatibility and lifecycle

Maintain protocol/API compatibility matrix and client smoke cases for OpenAI, Claude, Gemini and Copilot only after verifying supported transport and feature sets. Version schemas; deprecate with notice. No host-specific UI is required for core functionality. Keep capability negotiation and fallbacks per the MCP and client docs.
