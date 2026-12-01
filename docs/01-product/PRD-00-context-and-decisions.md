# PRD-00: Shared Context and Decisions

## Product boundaries

- The website is the primary user experience and must work without an AI assistant.
- The long-term product covers the major calculator families in the catalog map. Delivery is staged by readiness and usefulness, not narrowed to one permanent niche.
- Every calculator represents a distinct user task and has a responsible formula owner/reviewer.
- The website, API, and MCP tools call the same deterministic, versioned calculation core. The AI can parse and explain; it cannot override authoritative numeric output.
- The user owns product direction, launch coverage/locales, domain selection, paid service choices, and public release.

## Calculation contract

Every calculator defines: stable ID and version; input schema; units and locale handling; defaults; validation and bounds; deterministic function; result schema; rounding and display rules; formula derivation; source links/license where relevant; effective date; assumptions/limitations; reviewed examples; error behavior; and responsible reviewer. Store calculation logic separately from UI. Preserve enough metadata to reproduce a result after an update.

## Content contract

Each published page answers the task with a working tool and substantive, human-reviewed context: what the result means, how it is computed, definitions, examples, assumptions, limitations, and references. Similar pages are consolidated unless they serve distinct intents or local rules. Don't publish placeholder, spun, or mass-generated explanatory text.

## Data and privacy

- No account or personal profile is needed for a basic calculation.
- Inputs remain local to the browser unless a user deliberately invokes a remote AI/API capability; then send only necessary inputs, explain the request, and avoid retaining them by default.
- Analytics should not contain free-form or sensitive values. Avoid ad-tech transmission of calculator inputs.
- Define retention, deletion, consent, subprocessors, and privacy notice before activating analytics, ads, accounts, or AI integrations.
- Do not imply legal, financial, clinical or engineering suitability beyond the validated scope of the tool.

## Reliability and accessibility

Core calculations degrade gracefully when analytics or ads fail. No third-party script is required to compute. Pages support keyboard navigation, semantic labels/errors, sufficient contrast, zoom and reduced motion. CI will cover calculation fixtures, schema/API parity, build/indexability and accessibility checks once implementation begins.

## Open owner decisions

| ID | Decision | Default proposed for planning | Gate |
|---|---|---|---|
| D-01 | Launch geographies and languages | Broad multi-category catalog is confirmed; select initial locale(s) and which regulated/rule-based sections are supported | Before formula/content review and domain |
| D-02 | Brand/domain | Owner-selected, availability checked; don't buy without approval | Before public staging |
| D-03 | Catalog coverage and wave-1 tool list | Use 10 parent groups and 18 calculator families; target 25–40 reviewed tools with one representative per family, except an explicitly owner-approved safety/locale/review deferral; then expand toward 100+ | Before implementation |
| D-04 | Formula/source reviewers | Named qualified reviewers for any high-impact topic | Before publishing that topic |
| D-05 | Ad timing | Wait until usage/UX validated | Before ads or ad account setup |
| D-06 | Preview and production hosting vendors | Prove a branch/PR preview deployment on a temporary host first; choose production CDN/static and serverless options separately | Before provisioning; production choice before custom-domain launch |
| D-07 | First AI clients | Web-only initial launch; then portable free-function MCP/OpenAPI endpoints as a separately gated follow-on, starting with ChatGPT and verifying each client's current support; marketplace listings are optional and separate | Before API/MCP endpoint release |
| D-08 | Service level / launch geography | Define after the first category wave and traffic assumptions are set | Before final capacity and cost budget |
| D-09 | Shared engine/API language | Confirmed: shared TypeScript calculation package; Node.js/TypeScript for the planned API/MCP follow-on | Resolved 1 December 2026; record a new decision before changing the engine boundary |
