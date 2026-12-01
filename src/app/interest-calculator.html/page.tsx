import type { Metadata } from "next";
import Link from "next/link";
import { InterestCalculator } from "@/components/interest-calculator";
import { PageAdRailLayout } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Interest Calculator" },
  description:
    "Calculate ending investment balance, compound interest, tax drag, inflation-adjusted purchasing power, and annual accumulation schedule with periodic contributions.",
  alternates: { canonical: "/interest-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Interest Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Investment interest calculator with annual and monthly contributions, beginning/end timing, compounding frequency, marginal tax rate, inflation adjustment, and annual schedule.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function InterestCalculatorPage() {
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
        <span aria-current="page">Interest Calculator</span>
      </nav>

      <header className="page-intro page-intro--tool">
        <div>
          <p className="eyebrow">FINANCE · INVESTMENT</p>
          <h1>Interest Calculator</h1>
          <p>
            Estimate your ending investment balance, net interest after taxes, inflation-adjusted
            purchasing power, and year-by-year accumulation schedule.
          </p>
        </div>
        <span className="intro-mark" aria-hidden="true">$</span>
      </header>
      <PageAdRailLayout categoryId="financial" currentPath="interest-calculator.html">

      <InterestCalculator />

      <div className="content-grid">
        <article className="content-card">
          <p className="eyebrow">HOW IT WORKS</p>
          <h2>Interest accumulation, taxes &amp; inflation</h2>
          <p>
            Your balance grows each month based on the effective monthly interest rate derived from
            your nominal APR and compounding frequency, adjusted for contribution timing and
            optional tax drag.
          </p>
          <div className="method-list">
            <section>
              <span className="method-number">01</span>
              <div>
                <h3>Beginning vs. End-of-Period Timing</h3>
                <p>
                  Contributing at the beginning of each period (annuity due) earns interest on the
                  new deposit immediately, producing higher ending balances than end-of-period
                  deposits.
                </p>
              </div>
            </section>
            <section>
              <span className="method-number">02</span>
              <div>
                <h3>After-Tax Interest</h3>
                <p>
                  When a marginal tax rate <em>τ</em> is entered, each period&apos;s net interest
                  reinvested is reduced to:
                </p>
                <code>Net Interest = Gross Interest × (1 − τ)</code>
              </div>
            </section>
            <section>
              <span className="method-number">03</span>
              <div>
                <h3>Inflation-Adjusted Purchasing Power</h3>
                <p>
                  To express future nominal dollars in today&apos;s purchasing power at annual
                  inflation rate <em>π</em> over <em>t</em> years:
                </p>
                <code>Real Value = Ending Balance ÷ (1 + π)^t</code>
              </div>
            </section>
          </div>
        </article>

        <aside className="side-column">
          <section className="example-card">
            <p className="eyebrow">WORKED EXAMPLE</p>
            <h2>$20,000 + $5,000/yr · 5% APR</h2>
            <div className="example-equation">
              <span>$20,000 initial · $5,000/yr</span>
              <span>5.0% annual · 5 yr · 3% inflation</span>
              <strong>= $54,535.20 balance</strong>
            </div>
            <p>
              Total deposits equal $45,000.00 and compound interest adds $9,535.20. Adjusted for 3%
              annual inflation, the ending balance has $47,042.54 in today&apos;s purchasing power.
            </p>
          </section>

          <section className="notes-card">
            <h2>Assumptions &amp; limits</h2>
            <ul>
              <li>Assumes constant interest, tax, and inflation rates across the full horizon.</li>
              <li>Tax rate is modeled as an immediate drag on interest earned rather than deferred capital gains.</li>
              <li>Results are planning projections, not tax or investment advice.</li>
              <li>Calculations run locally in your browser; no financial inputs are sent to any server.</li>
            </ul>
          </section>
        </aside>
      </div>

      <section className="seo-guide" aria-labelledby="interest-guide-heading">
        <div className="seo-guide__header">
          <p className="eyebrow">DOMAIN GUIDE &amp; FAQ</p>
          <h2 id="interest-guide-heading">
            Contribution timing, tax drag, and inflation-adjusted returns
          </h2>
        </div>

        <div className="seo-guide__section">
          <h3>Beginning vs. end-of-period contribution timing</h3>
          <p>
            The <strong>Contribution Timing</strong> selector controls when your{" "}
            <strong>Annual Contribution ($/yr)</strong> and{" "}
            <strong>Monthly Contribution ($/mo)</strong> enter the account:
          </p>
          <ul>
            <li>
              <strong>Beginning of period (annuity due):</strong> Deposits are credited at the start
              of each month or year, so each contribution earns interest immediately during that
              period.
            </li>
            <li>
              <strong>End of period (ordinary annuity):</strong> Deposits are credited at the close
              of each period and begin earning interest in the following period.
            </li>
          </ul>
          <p>
            Over multi-year horizons, beginning-of-period deposits produce a higher ending balance
            even though your total principal contributed is identical.
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>How marginal tax drag reduces compounding</h3>
          <p>
            Entering a <strong>Tax Rate (%)</strong> models a taxable account where interest earned
            is taxed each period before it can be reinvested (
            <code>Net Interest = Gross Interest × (1 − Tax Rate)</code>). Because less interest
            stays in the balance to compound, tax drag reduces growth year after year rather than
            only at withdrawal. Leaving the tax rate at <code>0</code> approximates a
            tax-advantaged account such as a Roth IRA or 401(k).
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>Nominal balance vs. inflation-adjusted purchasing power</h3>
          <p>
            Your ending balance shows future nominal dollars, while{" "}
            <strong>Purchasing Power</strong> discounts that total by your{" "}
            <strong>Inflation Rate (%)</strong> over the full time horizon (
            <code>Real Value = Ending Balance ÷ (1 + Inflation)^Years</code>). Comparing both
            numbers helps you see what your future savings can actually buy in today&apos;s
            dollars.
          </p>
          <p>
            To convert nominal interest rates between compounding frequencies and APY, use our{" "}
            <Link href="/compound-interest-calculator.html">Compound Interest Calculator</Link>. To
            measure how inflation affects specific dollar amounts over time, visit the{" "}
            <Link href="/inflation-calculator.html">Inflation Calculator</Link>.
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>Frequently asked questions</h3>
          <div className="faq-list">
            <details>
              <summary>Can I combine annual and monthly contributions?</summary>
              <p>
                Yes. You can enter an Annual Contribution, a Monthly Contribution, or both at the
                same time. Both contribution streams follow your selected Beginning or End timing
                setting.
              </p>
            </details>
            <details>
              <summary>Why does tax drag have a larger impact over longer horizons?</summary>
              <p>
                Each year&apos;s tax reduces the interest reinvested into your principal, which
                lowers the base earning interest in every future period. Over 15 to 30 years, that
                lost compounding adds up substantially.
              </p>
            </details>
            <details>
              <summary>What inflation rate should I enter?</summary>
              <p>
                Long-term U.S. consumer inflation has historically averaged roughly 2.5% to 3% per
                year. Entering <code>0</code> shows unadjusted nominal dollars, while <code>3</code>{" "}
                provides a practical baseline for real purchasing power.
              </p>
            </details>
            <details>
              <summary>What if my interest rate is lower than the inflation rate?</summary>
              <p>
                Your nominal balance will still rise, but your inflation-adjusted purchasing power
                will lag behind your total deposits—meaning the account loses real buying power over
                time.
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
            <p>Browse mortgage, compound interest, investment, retirement, and loan calculators.</p>
          </div>
          <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
            View tools <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <p className="privacy-note">
        <span aria-hidden="true">◎</span> Your financial inputs are calculated in this browser and
        are never sent to a server or ad network.
      </p>
      </PageAdRailLayout>
    </div>
  );
}
