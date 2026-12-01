# Cross-Product Links and Adjacent Product Opportunities

**Status:** Opportunity plan, not approved scope or implementation. Review evidence before building a second product.

## Link calculator intent to a full product

The calculator site can introduce a relevant full product at the point where a user's task naturally expands. Example: the Calorie Calculator may link to the separate [Meal Planner](../../../meal-planner/README.md) for users who want ongoing food logging and manually assembled meal plans after estimating energy needs. Keep the calculation useful without signup and avoid implying that a calorie estimate is a personalized prescription.

Link rules:

- Add a clearly labeled, optional “Continue with…” link below results/explanation, never between inputs and answer.
- State that the destination is a separate product, what it does, and whether it needs an account; avoid misleading one-click data transfer.
- Do not transfer health, financial, or other entered values by URL/query string, analytics, ads or cross-app tracking. Any future import requires explicit user action, consent and a reviewed data contract.
- Keep the calculator's canonical page focused on its own task. Cross-link only when the destination materially advances that task; avoid sitewide keyword anchors or doorway pages.
- Measure aggregate link clicks and downstream task completion with privacy-reviewed analytics, without recording field values.
- Agree brand ownership, privacy notices, accessibility, support routing, uptime responsibility and analytics boundaries across the properties.

## Adjacent product hypotheses

| Priority to validate | Product hypothesis | Calculator entry points | Why it may fit / evidence gate |
|---|---|---|---|
| 1 | Meal Planner (existing separate project) | Calorie, BMI only where safe, conversion/serving tools | Strongest adjacency to energy and food tasks. The current Meal Planner is manually assembled and uses India-first nutrition data; do not promise auto-generated plans or unsupported regional data. Validate user demand and safe hand-off first. |
| 2 | Running and training log/planner | Pace, time, fitness and body tools | Natural follow-up from pace calculation; validate retention demand and qualified safety scope before recommendations. |
| 3 | Student grade and study planner | GPA, Grade, date/time and scientific tools | A coherent school workflow beyond one-off calculations; validate target users and grading-system variation. |
| 4 | Home project estimator/planner | Concrete, area, unit conversion, paint/material tools | Could extend quantity estimates to saved projects, shopping lists and quotes; needs region/material data and clear estimate liability. |
| 5 | Personal finance scenario workspace | Loan, mortgage, salary, inflation, retirement tools | Saves scenarios across finance tasks, but raises privacy, account-security and regulatory requirements. Keep calculators stateless until demand proves this is worth it. |
| 6 | Developer/network utility workspace | Subnet, conversion, random/password and time tools | Could group repeat developer tasks; distinguish secure local generation from server calls and avoid storing secrets. |

Do not start all of these as separate websites. First observe calculator discovery, repeat usage, exit/click paths and requests. Prefer a feature inside a related product when the workflow and audience overlap; spin out a separate app only when it has an independent audience, repeated workflow, value proposition, support model and sustainable acquisition channel. Score ideas on observed demand, distinct task frequency, formula/data readiness, privacy/risk, differentiation, implementation/maintenance cost and cross-sell fit. Record a decision and owner before expanding scope.

