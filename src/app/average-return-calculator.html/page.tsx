import type { Metadata } from "next";
import Link from "next/link";
import { AverageReturnCalculator } from "@/components/average-return-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Average Return Calculator" },
  description:
    "Calculate arithmetic mean, geometric mean (CAGR), cumulative return, and money-weighted annualized return (XIRR) across periodic returns or dated cash flows.",
  alternates: { canonical: "/average-return-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Average Return Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Investment return calculator computing arithmetic mean, geometric mean (CAGR), cumulative return, and money-weighted XIRR for dated deposits and withdrawals.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function AverageReturnCalculatorPage() {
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
        <span aria-current="page">Average Return Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Average Return Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="average-return-calculator.html"
        mobileRailAtContentBreak>
        <AverageReturnCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Arithmetic mean vs. geometric mean (CAGR) vs. XIRR</h2>
            <p>
              Investment returns compound multiplicatively, not additively. That is why a simple
              arithmetic average overstates multi-year performance whenever returns fluctuate, and
              why accounts with mid-year deposits or withdrawals require a money-weighted return
              (XIRR).
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Arithmetic Mean Return</h3>
                  <p>
                    The simple average of periodic returns: <code>(r_1 + r_2 + … + r_n) ÷ n</code>.
                    Useful for estimating a single-period expected return, but ignores compounding
                    volatility drag.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Geometric Mean (CAGR)</h3>
                  <p>
                    The true compound annualized growth rate:{" "}
                    <code>[(1 + r_1)(1 + r_2)…(1 + r_n)]^(1/n) − 1</code>. Always less than or
                    equal to the arithmetic mean.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Cash-Flow Return (XIRR)</h3>
                  <p>
                    Accounts for the exact calendar dates of deposits and withdrawals using Actual/365
                    day counts to solve the money-weighted annualized return.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>5-year returns: +10%, −5%, +15%, +8%, +12%</h2>
              <div className="example-equation">
                <span>Arithmetic mean = 8.00%</span>
                <span>Cumulative = +45.36% ($14,536.26 on $10k)</span>
                <strong>Geometric (CAGR) = 7.77%</strong>
              </div>
              <p>
                Because of the −5% drawdown in Period 2, the true compound annualized growth rate is
                7.77% rather than the 8.00% arithmetic average.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Periodic mode requires each period return to be greater than −100%.</li>
                <li>Cash-flow mode uses Actual/365 day count between calendar dates.</li>
                <li>Past investment returns do not guarantee future performance.</li>
                <li>Calculations run 100% locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="average-return-calculator.html" />

        <section className="seo-guide" aria-labelledby="ar-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">RETURN MEASUREMENT GUIDE</p>
            <h2 id="ar-guide-heading">Choosing the right return metric for your portfolio</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Time-weighted vs. money-weighted return</h3>
            <p>
              Use <strong>Periodic Returns (Geometric Mean / CAGR)</strong> to evaluate a fund or
              strategy independent of when you added or withdrew cash. Use{" "}
              <strong>Cash-Flow Return (XIRR)</strong> to measure your personal dollar-weighted
              experience across dated deposits and withdrawals.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related return and investment calculators</h3>
            <p>
              Need to evaluate project cash flows by year? Try our{" "}
              <Link href="/irr-calculator.html">IRR Calculator</Link>. Want to measure total
              percentage gain on a single trade? Use the{" "}
              <Link href="/roi-calculator.html">ROI Calculator</Link>, or project future portfolio
              value in the{" "}
              <Link href="/investment-calculator.html">Investment Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why is geometric mean always lower than or equal to arithmetic mean?</summary>
                <p>
                  Losses require a larger percentage gain to recover—a 50% drop followed by a 50%
                  gain leaves you at 75% of your starting balance (0% arithmetic, −13.4% geometric).
                  Only when all period returns are identical do the two averages match.
                </p>
              </details>
              <details>
                <summary>What is XIRR in portfolio tracking?</summary>
                <p>
                  XIRR (Extended Internal Rate of Return) is the annualized rate of return for
                  irregularly timed deposits and withdrawals, matching the standard spreadsheet XIRR
                  function.
                </p>
              </details>
              <details>
                <summary>How is cumulative return calculated?</summary>
                <p>
                  Cumulative return multiplies every period&apos;s growth factor{" "}
                  <code>(1 + r_i)</code> together and subtracts 1, showing the total percentage
                  change over the entire span.
                </p>
              </details>
              <details>
                <summary>Can I leave unused deposit/withdrawal rows blank?</summary>
                <p>
                  Yes. In Cash-Flow mode, any row with an empty amount is ignored, or you can remove
                  rows with the × button.
                </p>
              </details>
            </div>
          </div>
        </section>
      </PageAdRailLayout>
    </div>
  );
}
