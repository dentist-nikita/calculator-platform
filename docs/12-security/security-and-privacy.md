# Security and Privacy

## Threat model

Public web pages and unauthenticated calculation APIs may be scraped, probed with malformed values, flooded, or used to infer unsupported content. MCP clients can expose tool outputs to model context; prompts and descriptions are not trusted control mechanisms. Third-party ads, analytics and widgets can introduce supply-chain, tracking, XSS, layout, and availability risks.

## Controls

- Browser-side arithmetic for public pages; strict typed allowlists and range checks for API/MCP.
- Maintain one input contract per calculator (required/conditional fields, units, supported range, precision, string/array limits and rejection rules) and enforce it independently at every server boundary. Apply request-body, response-size, timeout, concurrency, rate and spend ceilings; return safe field errors without echoing values.
- No arbitrary code/formula evaluation, code execution, file access, privileged tools or external URL retrieval. The Scientific Calculator may parse only a fixed, bounded, reviewed math-expression grammar with allowlisted operators/functions; never pass user expressions to a language evaluator. If a safe parser cannot be assured, defer the expression feature/tool.
- Current homepage scientific-style parser guardrails: maximum 160 input characters, 64 tokens, 20 nested groups/functions, and absolute magnitude `1e100` for literals/intermediate/results. It supports only decimal/scientific notation, constants `pi`/`e`, parentheses, unary/binary arithmetic (`+ - * / % ^`), and the allowlisted `sin`, `cos`, `tan`, `asin`, `acos`, `atan`, `sqrt`, `abs`, `ln`, `log`, `exp`, `floor`, `ceil`, `round`, `min`, `max`, and `pow` functions. Reject malformed syntax, unknown identifiers/characters, zero division/modulo, invalid domains, and non-finite/out-of-range values. Degree/radian mode is explicit. The parser performs no dynamic code evaluation and sends no expression or result to a server.
- Rate limit by IP/account where appropriate; bot/WAF controls; payload and time budgets; concurrency caps and spend alerts.
- TLS, security headers, dependency scanning, least-privilege service identities, secret manager, production/preview isolation, reviewed updates and rollback.
- Use a restrictive Content Security Policy, HSTS, frame restrictions, MIME sniffing protection, safe referrer policy, CSRF defenses for any state-changing endpoint, secure cookie settings if accounts are ever introduced, and output encoding. No user-generated HTML; sanitize any future rich content with a maintained allowlist.
- Keep calculator pages and static assets at the CDN edge; put API/MCP behind managed edge protection, origin access controls, health checks and autoscaling guardrails. Do not trust forwarded identity headers unless inserted by a configured trusted proxy. Prevent direct-origin bypass.
- Supply-chain gate: pinned/locked dependencies, automated vulnerability/license review, signed/reproducible build artifacts where supported, secret scanning, SBOM and rollback-ready releases. Separate production, preview and development credentials and data.
- Establish abuse playbooks for scraping, denial-of-service, credential abuse, prompt/tool injection reports, vulnerable dependencies and data exposure; log operational events with redaction and bounded retention.
- Redact inputs and identifiers from logs; avoid long retention; no raw input in analytics or ad signals.
- MCP tool outputs contain only requested calculation data; avoid sensitive information and hostile/untrusted content. Ensure result values cannot mutate server authority or permissions.
- Keep site functional if optional analytics, ads, AI integrations or data services are unavailable.

## AI integration security boundary

AI clients receive only the free, explicitly allowlisted calculator/tool surface. Treat client-provided inputs, model instructions, retrieved page text and MCP arguments as untrusted. Validate on the server, use least-privilege read-only tools, cap per-client and anonymous usage, and do not expose customer accounts, saved histories, admin actions, arbitrary URLs, raw SQL, code execution, secrets or paid product entitlements. A tool result is data, never authority. Keep the site and free integration tier usable without sending health or financial values to a model; AI clients may transmit values to their own provider, so disclose that at the integration boundary and offer local/browser calculations where possible.

## Privacy launch gate

Identify target jurisdictions, data flows, analytics/ad/hosting subprocessors, cookies/storage, consent requirements, retention and deletion. Publish accurate privacy terms and contact route before production. A technical scan is not a legal-compliance determination; obtain qualified review where needed.
