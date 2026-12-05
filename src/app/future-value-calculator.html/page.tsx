import type { Metadata } from "next";
import Link from "next/link";
import { FutureValueCalculator } from "@/components/future-value-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Future Value Calculator" },
  description:
    "Calculate the future value (FV) of a starting investment and periodic deposits with beginning-of-period or end-of-period timing and a period-by-period schedule.",
  alternates: { canonical: "/future-value-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Future Value Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Time value of money calculator computing future value (FV) from present value, periodic deposits, number of periods, interest rate, and deposit timing.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function FutureValueCalculatorPage() {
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
        <span aria-current="page">Future Value Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Future Value Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="future-value-calculator.html"
        mobileRailAtContentBreak>
        <FutureValueCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How future value (FV) compounds over time</h2>
            <p>
              Future value measures how much an asset or series of cash flows will be worth at a
              specified future date given a constant periodic rate of return. It combines the
              compounding of your starting principal with the compounding of each periodic deposit.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Lump-Sum Future Value</h3>
                  <p>
                    Your starting amount <code>PV</code> compounds over <code>N</code> periods at
                    rate <code>r = I/Y ÷ 100</code>: <code>FV_PV = PV × (1 + r)^N</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Periodic Deposits (Ordinary vs. Annuity Due)</h3>
                  <p>
                    For end-of-period deposits: <code>FV_PMT = PMT × [((1 + r)^N − 1) ÷ r]</code>.
                    For beginning-of-period deposits, multiply by <code>(1 + r)</code> because each
                    deposit earns one extra period of interest.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Total Future Value &amp; Interest</h3>
                  <p>
                    Total future value is <code>FV = FV_PV + FV_PMT</code>. Total interest earned is{" "}
                    <code>FV − (PV + PMT × N)</code>.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>PV = $1,000 · PMT = $100 · N = 10 · 6%</h2>
              <div className="example-equation">
                <span>$1,000 × 1.06^10 = $1,790.85</span>
                <span>$100/yr (beginning) = $1,397.16</span>
                <strong>FV = $3,188.01</strong>
              </div>
              <p>
                Starting with $1,000 and adding $100 at the beginning of each of 10 periods at 6%
                per period yields $3,188.01 ($2,000.00 principal + $1,188.01 interest).
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Assumes a constant interest rate per period and identical periodic deposits.</li>
                <li>If using monthly periods, divide your annual rate by 12 for <code>I/Y</code>.</li>
                <li>Does not deduct investment fees, taxes, or inflation.</li>
                <li>Calculations execute 100% locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="future-value-calculator.html" />

        <section className="seo-guide" aria-labelledby="fv-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">TIME VALUE OF MONEY GUIDE</p>
            <h2 id="fv-guide-heading">Using future value for savings and investment goals</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Matching your period unit to your interest rate</h3>
            <p>
              The most common mistake in time-value-of-money math is mixing annual rates with monthly
              periods. If <strong>N</strong> represents months (for example, 60 months for 5 years),
              enter the monthly interest rate (annual rate ÷ 12) in <strong>I/Y</strong> and your
              monthly contribution in <strong>PMT</strong>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Working backward or adding inflation</h3>
            <p>
              Need to know what a future goal is worth in today&apos;s dollars? Use our{" "}
              <Link href="/present-value-calculator.html">Present Value Calculator</Link>. For
              multi-year portfolio projections with annual and monthly contributions, try the{" "}
              <Link href="/investment-calculator.html">Investment Calculator</Link> or{" "}
              <Link href="/compound-interest-calculator.html">Compound Interest Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is the difference between beginning and end of period deposits?</summary>
                <p>
                  Beginning-of-period deposits (an annuity due) are invested at the start of each
                  period and earn interest immediately. End-of-period deposits (an ordinary annuity)
                  are added at the close of each period, earning one fewer period of compounding.
                </p>
              </details>
              <details>
                <summary>What happens when the interest rate is 0%?</summary>
                <p>
                  At a 0% rate, no compounding occurs, so the future value equals your starting
                  amount plus the sum of all periodic deposits (<code>PV + PMT × N</code>).
                </p>
              </details>
              <details>
                <summary>Can I use this for monthly compounding?</summary>
                <p>
                  Yes. Set N to the total number of months, PMT to your monthly deposit, and I/Y to
                  your annual rate divided by 12 (for example, 0.5% per month for 6% APR).
                </p>
              </details>
              <details>
                <summary>How does inflation affect future value?</summary>
                <p>
                  This calculator shows nominal future value. To estimate real purchasing power,
                  subtract expected inflation from your nominal return rate or discount the result
                  using our Present Value Calculator.
                </p>
              </details>
            </div>
          </div>
        </section>
      </PageAdRailLayout>
    </div>
  );
}
