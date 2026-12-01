import type { Metadata } from "next";
import Link from "next/link";
import { SalaryCalculator } from "@/components/salary-calculator";
import { PageAdRailLayout } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Salary Calculator" },
  description:
    "Convert gross salary or hourly wages across hourly, daily, weekly, bi-weekly, semi-monthly, monthly, quarterly, and annual pay periods with holiday and vacation adjustments.",
  alternates: { canonical: "/salary-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Salary Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Gross pay converter across eight pay frequencies with editable hours/week, days/week, holidays, and vacation days.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function SalaryCalculatorPage() {
  return (
    <div className="page-shell inner-page calculator-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/financial-calculator.html">Financial Calculators</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Salary Calculator</span>
      </nav>

      <header className="page-intro page-intro--tool">
        <div>
          <p className="eyebrow">FINANCE · TAX &amp; SALARY</p>
          <h1>Salary Calculator</h1>
          <p>
            Convert any hourly wage or periodic salary across eight pay frequencies, and compare
            unadjusted full-year earnings against holiday- and vacation-adjusted equivalents.
          </p>
        </div>
        <span className="intro-mark" aria-hidden="true">$</span>
      </header>
      <PageAdRailLayout categoryId="financial" currentPath="salary-calculator.html">

      <SalaryCalculator />

      <div className="content-grid">
        <article className="content-card">
          <p className="eyebrow">HOW IT WORKS</p>
          <h2>Gross pay conversion &amp; time-off adjustment</h2>
          <p>
            The calculator normalizes your input pay rate to an unadjusted 52-week annual gross
            total, then divides by each standard payroll frequency and scales by your actual working
            days after holidays and vacation.
          </p>
          <div className="method-list">
            <section>
              <span className="method-number">01</span>
              <div>
                <h3>Unadjusted 52-Week Equivalents</h3>
                <p>
                  Full-year work time equals <em>52 × hours/week</em> (2,080 hours at 40 hrs/wk)
                  and <em>52 × days/week</em> (260 days at 5 days/wk). Bi-weekly uses 26 periods,
                  semi-monthly uses 24, monthly uses 12, and quarterly uses 4.
                </p>
              </div>
            </section>
            <section>
              <span className="method-number">02</span>
              <div>
                <h3>Holidays &amp; Vacation Adjustment</h3>
                <p>
                  Actual working days equal <em>total workdays − (holidays + vacation days)</em>.
                  Each adjusted figure multiplies the unadjusted amount by{" "}
                  <em>adjusted workdays ÷ total workdays</em>.
                </p>
              </div>
            </section>
            <section>
              <span className="method-number">03</span>
              <div>
                <h3>Gross vs. Take-Home Pay</h3>
                <p>
                  All results represent gross pay before federal, state, and FICA payroll taxes,
                  health insurance premiums, or 401(k) contributions.
                </p>
              </div>
            </section>
          </div>
        </article>

        <aside className="side-column">
          <section className="example-card">
            <p className="eyebrow">WORKED EXAMPLE</p>
            <h2>$50 / hour · 40 hrs/wk · 25 days off</h2>
            <div className="example-equation">
              <span>$50 × 40 hrs × 52 wks</span>
              <strong>= $104,000.00 unadjusted / yr</strong>
            </div>
            <p>
              With 10 holidays and 15 vacation days (235 of 260 workdays worked), the adjusted
              annual equivalent is $94,000.00 ($7,833.33/month).
            </p>
          </section>

          <section className="notes-card">
            <h2>Assumptions &amp; limits</h2>
            <ul>
              <li>Uses a 52-week year (260 weekdays for a 5-day workweek).</li>
              <li>Combined holidays and vacation days must be fewer than total annual workdays.</li>
              <li>Shows gross compensation before taxes, overtime multipliers, or bonuses.</li>
              <li>Calculations run locally in your browser; no salary data is sent to any server.</li>
            </ul>
          </section>
        </aside>
      </div>

      <section className="seo-guide" aria-labelledby="salary-guide-heading">
        <div className="seo-guide__header">
          <p className="eyebrow">COMPENSATION GUIDE</p>
          <h2 id="salary-guide-heading">Understanding gross pay, pay periods, and time off</h2>
        </div>

        <div className="seo-guide__section">
          <h3>Gross pay vs. net (take-home) pay</h3>
          <p>
            Every figure in this calculator reflects <strong>gross compensation</strong>—your total
            earnings before federal and state income taxes, Social Security and Medicare (FICA)
            withholding, health insurance premiums, or 401(k) contributions. Once you know your
            gross annual or periodic pay from the <strong>Salary Amount ($)</strong> and{" "}
            <strong>Pay Frequency</strong> inputs, estimate your actual paycheck deposits with the{" "}
            <Link href="/take-home-pay-calculator.html">Take-Home Pay Calculator</Link> or model
            your annual federal tax liability in the{" "}
            <Link href="/tax-calculator.html">Tax Calculator</Link>.
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>Unadjusted (52-week / 2,080-hour) vs. holiday and vacation-adjusted pay</h3>
          <p>
            The <strong>Unadjusted</strong> column assumes you are paid for every week of a 52-week
            year based on your <strong>Hours per Week</strong> and <strong>Days per Week</strong>{" "}
            (2,080 hours or 260 workdays on a standard 40-hour, 5-day schedule). The{" "}
            <strong>Holidays &amp; Vacation Adjusted</strong> column subtracts{" "}
            <strong>Holidays per Year</strong> and <strong>Vacation Days per Year</strong> from your
            annual workdays. Salaried employees with paid time off (PTO) typically focus on the
            unadjusted figures, while hourly workers, freelancers, and contractors without paid
            leave use the adjusted column to budget for unpaid days off.
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>Bi-weekly (26 paychecks) vs. semi-monthly (24 paychecks)</h3>
          <p>
            Although they sound similar, <strong>bi-weekly</strong> pay runs every two weeks (26
            paychecks per year), whereas <strong>semi-monthly</strong> pay runs twice per month on
            fixed dates such as the 1st and 15th (24 paychecks per year). For the same annual
            salary, each bi-weekly paycheck is slightly smaller than a semi-monthly paycheck—about
            8.3% less per check—but bi-weekly earners receive two &ldquo;three-paycheck
            months&rdquo; each calendar year.
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>Frequently asked questions</h3>
          <div className="faq-list">
            <details>
              <summary>Why does $50 per hour equal $104,000 per year unadjusted?</summary>
              <p>
                A standard full-time schedule of 40 hours per week multiplied by 52 weeks equals
                2,080 paid hours per year. Multiplying $50 by 2,080 hours gives $104,000 in
                unadjusted gross annual pay.
              </p>
            </details>
            <details>
              <summary>When should I use the Holidays &amp; Vacation Adjusted column?</summary>
              <p>
                Use the adjusted column if you are paid hourly without paid holidays or PTO, or if
                you are comparing a salaried offer with paid leave against an hourly contract rate
                where time off is unpaid.
              </p>
            </details>
            <details>
              <summary>What is the difference between bi-weekly and semi-monthly pay?</summary>
              <p>
                Bi-weekly payroll issues 26 paychecks a year (every 14 days), while semi-monthly
                payroll issues 24 paychecks a year (twice each month). Over a full year, both add up
                to the same annual gross salary.
              </p>
            </details>
            <details>
              <summary>Does this salary calculator deduct federal, state, or FICA taxes?</summary>
              <p>
                No. This tool converts gross pay across pay frequencies and time-off schedules. Use a
                take-home pay or income tax calculator to estimate taxes and net paycheck amounts.
              </p>
            </details>
          </div>
        </div>
      </section>

      <section className="related-section" aria-labelledby="related-heading">
        <div className="section-heading section-heading--simple">
          <div>
            <p className="eyebrow">KEEP EXPLORING</p>
            <h2 id="related-heading">Related financial tools</h2>
          </div>
        </div>
        <div className="related-card">
          <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">$</span>
          <div>
            <strong>Financial Calculators</strong>
            <p>Browse mortgage, loan, investment, retirement, and debt payoff calculators.</p>
          </div>
          <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
            View tools <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <p className="privacy-note">
        <span aria-hidden="true">◎</span> Your financial inputs are calculated in this browser and are never sent to a server or ad network.
      </p>
      </PageAdRailLayout>
    </div>
  );
}
