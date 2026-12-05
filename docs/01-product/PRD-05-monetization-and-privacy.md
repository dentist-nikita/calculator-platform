# PRD-05: Monetization and Privacy

## Monetization sequence

The implementation and operating checklist is maintained in [CalculatorVerse Ads and Monetization Strategy](../09-planning/ads-and-monetization-strategy.md). The owner reports that CalculatorVerse launched on `www.calculatorverse.net` on AWS EC2 on 6 December 2026; confirm deployment/account facts before applying this PRD to production.

1. Launch and validate task success, page quality, repeat usage and organic discovery.
2. If ads are approved, run a limited, reversible display-ad experiment with clear labeling and no obstruction of inputs/results. A visual ad placeholder alone does not serve ads and is not an AdSense prerequisite.
3. Measure page RPM and revenue/session together with page speed, layout shift, consent coverage, bounce/task completion and complaints. Pause placements that harm usability or violate consent requirements.
4. Later options include direct sponsorship, embeddable widgets, API tiers or institutional licensing; do not assume they are proven until validated.

No public competitor estimate is an earnings forecast. Build financial plans from owner-side traffic and actual ad dashboards.

## Privacy by design

- Basic local calculations transmit no field values to our server.
- If API/MCP is called, process only inputs required for that calculation. Use transient handling and avoid request-body logging.
- Analytics events may indicate calculator ID, interaction stage and error class but must not include the typed value or free text.
- Ad systems should receive only data allowed by policy, user consent and applicable law; never pass health/financial inputs as targeting signals.
- Publish clear privacy and retention notices; provide consent/opt-out controls as applicable. Verify requirements for every target region.
- Do not add accounts, saved history, user profiling, or personalized ads in MVP.

## Release gate

Named owner approval, privacy/vendor review, consent behavior, performance testing, ad labeling, complaint route, rollback switch, and support owner are required before ads go live.
