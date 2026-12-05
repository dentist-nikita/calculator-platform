import type { Metadata } from "next";
import Link from "next/link";
import { AnnuityPayoutCalculator } from "@/components/annuity-payout-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Annuity Payout Calculator" },
  description:
    "Calculate your fixed periodic annuity payout over a set number of years, or find out how long your annuity principal will last at a chosen withdrawal amount.",
  alternates: { canonical: "/annuity-payout-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Annuity Payout Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Dual-mode annuity payout calculator solving for periodic payout amount or depletion duration across monthly, quarterly, annual, and biweekly schedules.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function AnnuityPayoutCalculatorPage() {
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
        <span aria-current="page">Annuity Payout Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Annuity Payout Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="annuity-payout-calculator.html"
        mobileRailAtContentBreak>
        <AnnuityPayoutCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How fixed-term and fixed-payout annuity distributions work</h2>
            <p>
              An annuity payout converts a lump-sum principal balance into a stream of regular income
              checks while the remaining balance continues earning interest. You can solve for either the
              payout size or how long the balance will last.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Fixed Payout Length (Solve for Payment)</h3>
                  <p>
                    Given your starting principal, annual return rate, payout frequency <em>m</em>, and
                    total periods <em>N</em>, the calculator computes the exact level payment that
                    depletes the balance to $0 at the end of the term.
                  </p>
                  <code>P = PV × i ÷ [1 − (1 + i)^(−N)]</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Fixed Payout Amount (Solve for Duration)</h3>
                  <p>
                    When you specify a target withdrawal per period, the calculator solves logarithmically
                    for the number of periods until depletion—or flags if your withdrawal is small enough
                    to last indefinitely.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Frequency &amp; Perpetuity Detection</h3>
                  <p>
                    Supports annual, semiannual, quarterly, monthly, semimonthly, and biweekly
                    distributions. If your withdrawal is less than or equal to periodic interest earned,
                    principal never depletes.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$500,000 · 6.0% · 10 yrs monthly</h2>
              <div className="example-equation">
                <span>120 monthly payouts</span>
                <span>$666,123.01 total paid</span>
                <strong>= $5,551.03 / mo</strong>
              </div>
              <p>
                A $500,000 balance earning 6% annually pays out $5,551.03 per month ($66,612.30/year)
                for 10 years, generating $166,123.01 in total interest during decumulation.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Models level ordinary-annuity payouts at the end of each period with constant nominal interest.</li>
                <li>Taxes, inflation, mortality credits, and insurer administrative fees are not deducted.</li>
                <li>Supports principal up to $100,000,000, rates from 0% to 50%, and terms up to 100 years.</li>
                <li>Calculations run locally in your browser; no personal financial data is transmitted.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="annuity-payout-calculator.html" />

        <section className="seo-guide" aria-labelledby="annuity-payout-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">RETIREMENT INCOME GUIDE</p>
            <h2 id="annuity-payout-guide-heading">Balancing payout size against longevity risk</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Fixed-period payouts vs. lifetime annuities</h3>
            <p>
              A period-certain payout guarantees income for a fixed number of years (such as 10, 15, or 20
              years), which is ideal for bridging early retirement until Social Security or a pension
              begins. If you want to compare a lump sum against a guaranteed lifetime pension, try our{" "}
              <Link href="/pension-calculator.html">Pension Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Building your starting principal first</h3>
            <p>
              If you are still saving toward your target nest egg, use our{" "}
              <Link href="/annuity-calculator.html">Annuity Calculator</Link> to estimate how much your
              contributions will grow before retirement, and check our{" "}
              <Link href="/rmd-calculator.html">RMD Calculator</Link> if your funds sit in a traditional
              IRA or 401(k) subject to IRS Required Minimum Distributions.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What happens if my payout is smaller than the interest earned?</summary>
                <p>
                  In Fixed Payout Amount mode, if your periodic withdrawal is less than or equal to the
                  interest earned in that period, your principal will never run out and the calculator
                  reports an indefinite (perpetual) payout horizon.
                </p>
              </details>
              <details>
                <summary>How does payout frequency affect total interest?</summary>
                <p>
                  More frequent payouts (such as monthly or biweekly instead of annually) remove cash from
                  the account slightly earlier during the year, resulting in slightly less total interest
                  earned over the same term.
                </p>
              </details>
              <details>
                <summary>Does this calculator account for inflation?</summary>
                <p>
                  The payouts shown are nominal dollar amounts. To model purchasing power in today&apos;s
                  dollars, you can enter a real (inflation-adjusted) return rate—for example, 3% instead of
                  6% if you assume 3% inflation.
                </p>
              </details>
              <details>
                <summary>How is a 0% interest rate handled?</summary>
                <p>
                  At 0% interest, the periodic payout is simply your starting principal divided evenly by
                  the total number of payout periods, with $0.00 in interest earned.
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
              <p>Explore annuity accumulation, pension elections, RMD schedules, and retirement savings tools.</p>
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
