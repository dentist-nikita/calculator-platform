import type { Metadata } from "next";
import Link from "next/link";
import { AnnuityCalculator } from "@/components/annuity-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Annuity Calculator" },
  description:
    "Project the future value of a deferred annuity with starting principal, annual and monthly additions, beginning or end timing, and an annual growth schedule.",
  alternates: { canonical: "/annuity-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Annuity Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "US deferred annuity accumulation calculator modeling compound growth, beginning- vs. end-of-period additions, and an annual schedule.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function AnnuityCalculatorPage() {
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
        <span aria-current="page">Annuity Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Annuity Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="annuity-calculator.html"
        mobileRailAtContentBreak>
        <AnnuityCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How deferred annuity accumulation compounds over time</h2>
            <p>
              During the accumulation phase of a deferred annuity, your initial principal and ongoing
              contributions grow tax-deferred at a compounded rate. Whether you deposit funds at the
              beginning or end of each period changes how quickly interest compounds.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Effective Monthly Compounding</h3>
                  <p>
                    Your nominal annual growth rate is converted to an equivalent monthly compounding
                    factor so annual and monthly contributions can be modeled together accurately.
                  </p>
                  <code>r_m = (1 + r_annual)^(1/12) − 1</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Annuity Due vs. Ordinary Annuity Timing</h3>
                  <p>
                    Selecting <strong>Add at beginning of period</strong> credits your addition before
                    monthly growth (annuity due), while <strong>Add at end of period</strong> applies
                    interest first and adds the contribution afterward (ordinary annuity).
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Principal vs. Compound Earnings</h3>
                  <p>
                    Total interest earned equals your ending balance minus your starting principal and
                    cumulative additions, letting you see how much of your final nest egg comes from
                    compounding.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$20,000 start · $10,000/yr · 10 yrs</h2>
              <div className="example-equation">
                <span>6.0% annual growth · Beginning</span>
                <span>$120,000 total contributed</span>
                <strong>= $175,532.94</strong>
              </div>
              <p>
                Starting with $20,000 and adding $10,000 at the beginning of each year for 10 years at
                6% annual growth produces $55,532.94 in compound interest.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Models tax-deferred accumulation before annuitization; surrender charges and mortality/expense fees are not deducted.</li>
                <li>Supports horizons from 1 to 80 years and annual growth rates from 0% to 50%.</li>
                <li>Assumes a constant annual growth rate; variable and indexed annuities fluctuate with market or cap rules.</li>
                <li>Calculations run locally in your browser; no personal financial data is transmitted.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="annuity-calculator.html" />

        <section className="seo-guide" aria-labelledby="annuity-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">ACCUMULATION GUIDE</p>
            <h2 id="annuity-guide-heading">Planning annuity growth and future retirement income</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Timing contributions: beginning vs. end of period</h3>
            <p>
              Funding an annuity at the start of each year or month gives every contribution an extra
              compounding period compared with year-end deposits. Over 20 to 30 years, that single timing
              shift can add thousands of dollars without increasing your out-of-pocket savings. Once you
              reach retirement, you can model how your accumulated balance translates into monthly income
              using our <Link href="/annuity-payout-calculator.html">Annuity Payout Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Comparing annuities with retirement accounts</h3>
            <p>
              Unlike a 401(k) or traditional IRA, non-qualified annuities have no IRS annual contribution
              cap, making them useful after maxing out employer-sponsored plans. However, annuity
              contracts often carry administrative fees and surrender schedules, so compare net returns
              after fees against our <Link href="/pension-calculator.html">Pension Calculator</Link> and
              standard retirement accounts.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is the difference between a deferred and an immediate annuity?</summary>
                <p>
                  A deferred annuity accumulates value over years before payouts begin, which is what this
                  calculator models. An immediate annuity converts a lump sum into regular income payments
                  starting within 12 months of purchase.
                </p>
              </details>
              <details>
                <summary>Can I enter both annual and monthly additions?</summary>
                <p>
                  Yes. If you contribute a regular monthly amount plus an annual bonus or lump-sum top-up,
                  enter both values and the calculator will combine them on the selected timing schedule.
                </p>
              </details>
              <details>
                <summary>Are annuity gains taxed during the accumulation phase?</summary>
                <p>
                  No. Earnings inside a deferred annuity grow tax-deferred until you withdraw funds or
                  annuitize, at which point earnings are generally taxed as ordinary income.
                </p>
              </details>
              <details>
                <summary>How does a 0% growth rate behave?</summary>
                <p>
                  At a 0% annual growth rate, the ending balance equals your starting principal plus the
                  sum of all annual and monthly additions, with $0.00 in interest earned.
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
              <strong>Retirement &amp; Annuity Calculators</strong>
              <p>Explore annuity payouts, pension elections, Required Minimum Distributions, and retirement planning tools.</p>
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
