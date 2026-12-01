# Page SEO, Formula, Input and Security Register

**Status:** Planning register, 1 December 2026. Pair this with the [Calculator.net example page audit](calculator-net-example-page-audit.md), which is the source for each row's reference fields, formula family, inferred intent and UX. The audit remains the detailed calculator-by-calculator mapping; this register defines the publication/implementation record each canonical page must complete.

## Per-page record required before indexing or API exposure

Maintain one versioned record per canonical calculator ID, linked to both its page and API/MCP schema:

| Record field | Required content |
|---|---|
| Identity and SEO | Stable ID, canonical URL, locale, one researched primary intent/query, related query cluster, title/H1/meta description, index/noindex state, sitemap decision, unique-intent/keyword-overlap decision. |
| Calculator requirements | User task, core and conditional fields, modes, units, defaults, outputs, empty/error states and accessible interaction pattern. The reference audit's fields are observations, not copied requirements. |
| Formula and data | Formula/rule, variable definitions, derivation or method, precision/rounding, edge cases, source/license, version/effective date, worked fixture, limitations, reviewer and re-review trigger. |
| API constraints | For every input: type, required/conditional state, allowlisted enum/unit, allowed range/domain, precision/scale, string/item maximum, normalization, missing/invalid behavior and privacy classification. State request/output/time ceilings and stable errors. |
| SEO page content | Task-specific first paragraph, field/unit help, method/formula explanation, reproducible example, assumptions, evidence/source/reviewer/update date as appropriate, related calculators, category/family links and relevant full-product link. No filler quota. |
| Technical SEO | Server-rendered title/H1/description/canonical/breadcrumbs; crawlable text links; robots/indexation; sitemap; language/region; valid structured data only if eligible; mobile accessibility/performance; redirect/error behavior. |
| Security/release | Threat/risk tier; server validation; privacy treatment; rate/abuse limit; whether public REST and free AI tools can expose it; required qualified review; owner/editor and release status. |

The 40 example tools and 4 hubs in the reference audit each already have task/field/formula/intent/UX candidates. Their formulas remain inferred pending source research. For each selected tool, convert that row into the record above before implementation. The hub entries are content/index pages, not calculation API operations.

## Shared title and content policy

The page `<title>` and visible H1 must use the exact calculator task name users search for (for example, **Calorie Calculator**), not a site slogan or an expanded marketing phrase. The exact name must appear in the search result title candidate and at the destination page heading. Use a stable, lowercase, hyphenated `.html` path with the task name (for example, `/calorie-calculator.html`); set the canonical to that path. The home page may have its own title and a compact calculator, while the detailed task page remains the canonical search landing page. Descriptions summarize actual supported inputs/outputs, not generic SEO claims. Validate final wording with query/SERP research. Each page explains its own formula/data and avoids duplicating a sibling page's core intent. Internal links follow user tasks and product fit; do not force unrelated cross-sells.

## Draft title/H1 map for each reference page

These are naming hypotheses, not final title tags or verified target keywords. The reference audit holds each page's input requirements, formula family, query intent and UX notes; match by canonical reference slug below. Complete and approve a researched keyword/query map, final description and canonical URL before publishing.

| Reference page | Draft title and H1 |
|---|---|
| `financial-calculator.html` | Financial Calculators — Browse Tools by Goal |
| `mortgage-calculator.html` | Mortgage Payment Calculator — Payment and Cost Breakdown |
| `loan-calculator.html` | Loan Calculator — Payments, Interest and Schedule |
| `auto-loan-calculator.html` | Auto Loan Calculator — Monthly Payment and Amount Financed |
| `interest-calculator.html` | Interest Calculator — Balance Growth and Savings Scenario |
| `compound-interest-calculator.html` | Compound Interest Calculator — Growth and Compounding |
| `payment-calculator.html` | Loan Payment Calculator — Solve Payment or Loan Term |
| `retirement-calculator.html` | Retirement Calculator — Savings and Withdrawal Scenarios |
| `amortization-calculator.html` | Amortization Calculator — Payment Schedule and Interest |
| `investment-calculator.html` | Investment Calculator — Growth with Contributions |
| `inflation-calculator.html` | Inflation Calculator — Compare Purchasing Power Over Time |
| `finance-calculator.html` | Financial Calculator — Solve Present Value, Payment or Rate |
| `tax-calculator.html` | Income Tax Calculator — Estimate Tax for a Selected Year |
| `salary-calculator.html` | Salary Calculator — Convert Pay by Time Period |
| `interest-rate-calculator.html` | Interest Rate Calculator — Infer Rate from Payment |
| `sales-tax-calculator.html` | Sales Tax Calculator — Add or Remove Tax |
| `fitness-and-health-calculator.html` | Health and Fitness Calculators — Browse Tools by Task |
| `bmi-calculator.html` | BMI Calculator — Calculate Body Mass Index |
| `calorie-calculator.html` | Calorie Calculator |
| `body-fat-calculator.html` | Body Fat Calculator — Measurement-Based Estimate |
| `bmr-calculator.html` | BMR Calculator — Estimate Basal Metabolic Rate |
| `ideal-weight-calculator.html` | Ideal Weight Calculator — Compare Reference Ranges |
| `pace-calculator.html` | Pace Calculator — Running Pace, Splits and Finish Time |
| `pregnancy-calculator.html` | Pregnancy Calculator — Estimate Gestational Dates |
| `pregnancy-conception-calculator.html` | Conception Calculator — Estimate Conception Timing |
| `due-date-calculator.html` | Due Date Calculator — Estimate by Dating Method |
| `math-calculator.html` | Math Calculators — Browse Tools for Common Problems |
| `scientific-calculator.html` | Scientific Calculator — Evaluate Expressions Online |
| `fraction-calculator.html` | Fraction Calculator — Add, Subtract, Multiply or Divide |
| `percent-calculator.html` | Percentage Calculator |
| `random-number-generator.html` | Random Number Generator — Generate Values in a Range |
| `triangle-calculator.html` | Triangle Calculator — Solve Sides and Angles |
| `standard-deviation-calculator.html` | Standard Deviation Calculator — Sample or Population |
| `other-calculator.html` | Everyday Calculators — Browse Date, Time, Home and Utility Tools |
| `age-calculator.html` | Age Calculator — Calculate Age Between Dates |
| `date-calculator.html` | Date Calculator — Find Date Differences or Add Days |
| `time-calculator.html` | Time Calculator — Add or Subtract Durations |
| `hours-calculator.html` | Hours Calculator — Find Time Between Start and End |
| `gpa-calculator.html` | GPA Calculator — Calculate or Plan Grade Point Average |
| `grade-calculator.html` | Grade Calculator — Calculate Current Grade or Final Score Needed |
| `concrete-calculator.html` | Concrete Calculator — Estimate Volume by Shape |
| `ip-subnet-calculator.html` | IP Subnet Calculator — Calculate IPv4 and IPv6 Networks |
| `password-generator.html` | Password Generator — Create a Random Password Locally |
| `conversion-calculator.html` | Conversion Calculator — Convert Compatible Measurement Units |

## Page-family SEO strategy mapping

These page-level strategy patterns refine the per-row SEO plan in the reference audit. Each listed calculator retains its own canonical page and exact query map; shared content is not copied wholesale.

| Page(s) | Distinct search intent and content angle | Differentiation and useful internal links |
|---|---|---|
| Financial hub | Find/browse financial calculators; explain family groupings and link only to published, reviewed tools. | Finance, tax/pay, retirement, investment groups; crawlable tool descriptions and search. |
| Mortgage | Monthly house payment and total ownership-cost scenario. | Separate principal/interest from tax, insurance, PMI, HOA; link loan, payment and amortization. |
| Loan | General loan payment/interest under selected loan model. | Name model and compounding/payment frequency; link auto, mortgage and amortization without cannibalizing their query. |
| Auto loan | Vehicle amount financed and payments. | Explain trade-in/down payment/tax/fees; link general loan/payment and sales tax. |
| Interest | Growth of balance over time with optional deposits/tax/inflation. | Show nominal/real result and schedule; link compound growth, investment and inflation. |
| Compound interest | Growth from principal/rate/time, plus distinct equivalent-rate mode if implemented. | Make growth vs rate conversion explicit; link Interest Calculator for richer deposit/tax scenario. |
| Payment | Solve payment or term for fixed-rate loan. | Explicit solve-for UX; link mortgage, loan and amortization. |
| Retirement | Savings accumulation or retirement withdrawal scenario. | Scenario/sensitivity and assumptions; link investment, inflation and finance/TVM. |
| Amortization | Payment-by-payment principal/interest/balance schedule. | Show timing, extra principal and total interest; link mortgage, loan and payment. |
| Investment | Constant-return growth/recurring-contribution scenario. | Clearly hypothetical; link interest, retirement and inflation. |
| Inflation | Historical CPI purchasing-power conversion vs hypothetical future rate. | Separate sourced historical series from scenario; link investment and salary. |
| Finance | General time-value-of-money solve for PV/FV/PMT/rate/periods. | Explain sign/payment timing conventions; link payment, investment, loan and retirement. |
| Income tax | Jurisdiction/tax-year-specific estimate. | Official sources, included/excluded taxes and qualified review; link salary/paycheck only where locale supports it. |
| Salary | Convert gross pay by time period/work schedule. | State hours/weeks/holidays assumptions and gross-vs-net boundary; link tax/paycheck if available. |
| Interest rate | Infer rate from amount, term and payment. | Explain rate/APR and excluded fees; link loan and payment. |
| Sales tax | Add/remove tax or derive rate. | Separate manual arithmetic and region lookup; link tax-inclusive conversion and finance. |
| Health hub | Browse health/fitness tools with careful scope and review information. | Group health, fitness and pregnancy; use source/review transparency, not result claims. |
| BMI | Compute BMI and explain population-specific interpretation. | Screening limits and age scope; link BMR/calorie/body-fat carefully. |
| Calorie | Estimate daily energy needs using selected equation/activity assumptions. | Method selector and uncertainty; link BMR and optional Meal Planner product (see cross-product plan). |
| Body fat | Estimate body-fat percentage using named measurements/method. | Measurement instructions and formula variability; link BMI/ideal weight. |
| BMR | Estimate basal metabolic rate by named equation. | Separate BMR from total daily expenditure; link calorie calculator. |
| Ideal weight | Compare height-based reference equations/ranges. | Name methods and scope; link BMI, with careful non-prescriptive language. |
| Pace | Solve pace, splits or finish-time estimate. | Distinguish modes and units; link time and fitness tools. |
| Pregnancy | Estimate gestational timing from selected dating method. | Method and uncertainty; link conception and due-date pages; sensitive data is not tracked. |
| Conception | Estimate conception/fertile timing from LMP/cycle inputs. | Describe cycle assumptions and uncertainty; link pregnancy/due-date pages. |
| Due date | Estimate expected date using LMP, conception, ultrasound or IVF basis. | Basis-specific method; link pregnancy/conception, not diagnosis. |
| Math hub | Browse math tools, with a usable basic calculator and crawlable groups. | Math/statistics/geometry links; explain functions and task types. |
| Scientific | Evaluate typed expression under explicit angle/precedence rules. | Help for supported functions and examples; link fraction/percentage/statistics. |
| Fraction | Exact fraction arithmetic, simplification and conversion. | Preserve rational exactness; link percentage and scientific calculator. |
| Percentage | Solve distinct “what percent”, change and difference tasks. | Show denominator/formula by mode; link finance/tax only when relevant. |
| Random number | Generate within explicit bound/type/count constraints. | Disclose randomness quality and security scope; link password tool only with safe distinction. |
| Triangle | Solve valid triangle from supported side/angle inputs. | Diagram, feasibility and angle units; link geometry/conversion. |
| Standard deviation | Compute sample or population statistics from a dataset. | Explain denominator and steps; link mean/statistics tools. |
| Other/category directory | Discover tools across dated tasks, construction, computing and utility; avoid vague copy. | Provide meaningful subgroups and strong crawl paths instead of a keyword-stuffed catch-all. |
| Age | Age between birth and selected as-of dates. | Explain date/month boundary; link date/time. |
| Date | Date difference, arithmetic or business-day mode. | Expose inclusive and holiday rules; link age/hours. |
| Time | Add/subtract durations or supported date-time mode. | Explain duration vs calendar time; link hours/date. |
| Hours | Elapsed shift hours across selected times/dates. | State overnight/timezone/break rules; link time calculator and future timesheet product. |
| GPA | Credit-weighted GPA under selected grading scale. | Show editable scale and cumulative/term behavior; link grade calculator. |
| Grade | Weighted/current grade or score needed to reach target. | Distinguish points, percentages and weights; link GPA. |
| Concrete | Concrete volume by selected shape and dimensions. | Diagram/formula/waste and ordering units; link area/unit conversion. |
| Subnet | IPv4/IPv6 network calculations from address and prefix. | Explain CIDR/network/host outputs and limits; link conversion/network utilities. |
| Password | Generate random credentials locally. | Explain crypto RNG and never collect generated secret; link subnet only as separate developer-tools group. |
| Conversion | Convert a quantity between compatible units. | Explain factor exactness/precision; link specific conversion pages when user intent is distinct. |

## Related full products and adjacent products

The [cross-product strategy](cross-product-and-adjacent-products.md) governs contextual links and experiments. A related product link is included only where it solves the next user task, is clearly labeled as a separate product, and does not interrupt the calculator result. It is not an SEO doorway link.

