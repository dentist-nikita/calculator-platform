import type { Metadata } from "next";
import Link from "next/link";
import { RoiCalculator } from "@/components/roi-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "ROI Calculator" },
  description:
    "Calculate Return on Investment (ROI), net investment gain or loss, and annualized ROI (CAGR) using either exact calendar dates or an investment length in years.",
  alternates: { canonical: "/roi-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "ROI Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Return on Investment (ROI) and Compound Annual Growth Rate (CAGR) calculator supporting exact date ranges and year durations.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function RoiCalculatorPage() {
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
        <span aria-current="page">ROI Calculator</span>
      </nav>

      <h1 className="calculator-page__title">ROI Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="roi-calculator.html"
        mobileRailAtContentBreak>
        <RoiCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Simple ROI vs. Annualized ROI (CAGR)</h2>
            <p>
              Return on Investment (ROI) measures how much profit or loss an investment generated
              relative to its initial cost. Adding the holding period lets you convert that total
              return into an annualized rate so investments of different durations can be compared
              fairly.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Net Investment Gain</h3>
                  <p>
                    Subtract the initial capital from the ending value returned:
                  </p>
                  <code>Gain = Amount Returned − Amount Invested</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Simple ROI (%)</h3>
                  <p>
                    Divide net gain by the amount invested and multiply by 100:
                  </p>
                  <code>ROI (%) = [(Returned − Invested) ÷ Invested] × 100</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Annualized ROI (CAGR)</h3>
                  <p>
                    Using holding duration <em>t</em> in years (or exact UTC calendar days divided by
                    365 in date mode):
                  </p>
                  <code>Annualized ROI (%) = [(Returned ÷ Invested)^(1 ÷ t) − 1] × 100</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$1,000 invested · $2,000 returned · 2.5 yr</h2>
              <div className="example-equation">
                <span>Gain = $1,000.00</span>
                <span>Simple ROI = 100.00%</span>
                <strong>Annualized ROI = 31.95%</strong>
              </div>
              <p>
                Doubling your money produces a 100% simple ROI regardless of time. Over 2.5 years,
                that equals a 31.95% compound annual growth rate; over 4.08 years, it drops to
                18.49% per year.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Amount Invested must be greater than $0 (up to $1,000,000,000); Amount Returned can be $0 or higher.</li>
                <li>Date mode validates real calendar dates (rejecting invalid dates like Feb 30) and divides exact UTC day count by 365.</li>
                <li>Assumes a single lump-sum investment and ending value without intermediate cash flows.</li>
                <li>Calculations run locally in your browser; no portfolio data is sent off-device.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="roi-calculator.html" />

        <section className="seo-guide" aria-labelledby="roi-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">INVESTOR&apos;S GUIDE</p>
            <h2 id="roi-guide-heading">Interpreting ROI and comparing investments across time</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why simple ROI alone can be misleading</h3>
            <p>
              A 50% return earned in 1 year is far stronger than a 50% return earned over 10 years,
              even though both have identical <strong>Simple ROI</strong>. Always check{" "}
              <strong>Annualized ROI</strong> (also known as Compound Annual Growth Rate, or CAGR)
              when comparing opportunities with different holding periods.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Using exact dates vs. investment length</h3>
            <p>
              Select <strong>Investment Length</strong> when modeling hypothetical scenarios in
              years (such as 2.5 years). Switch to <strong>Exact Dates</strong> when evaluating a
              completed trade or real estate hold between a specific <strong>Start Date</strong> and{" "}
              <strong>End Date</strong>; the engine computes the exact day span and converts it to
              years using a 365-day year convention.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Planning future growth and profit margins</h3>
            <p>
              If you want to project future wealth with recurring monthly or annual contributions,
              try our <Link href="/investment-calculator.html">Investment Calculator</Link> or{" "}
              <Link href="/compound-interest-calculator.html">Compound Interest Calculator</Link>.
              For business pricing and unit economics rather than capital investments, use the{" "}
              <Link href="/margin-calculator.html">Margin Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Can ROI be negative?</summary>
                <p>
                  Yes. If the Amount Returned is less than the Amount Invested, both net gain and ROI
                  are negative. A total loss ($0 returned) produces a −100.00% simple and annualized
                  ROI.
                </p>
              </details>
              <details>
                <summary>Does ROI include taxes, fees, or inflation?</summary>
                <p>
                  Only if you net them out of your inputs. For an after-fee, after-tax ROI, enter
                  your total cost (including purchase fees) as Amount Invested and your net proceeds
                  after selling costs and taxes as Amount Returned.
                </p>
              </details>
              <details>
                <summary>Why is annualized ROI larger than simple ROI for holds under 1 year?</summary>
                <p>
                  Annualized ROI scales the return to a full 12-month pace. A 10% gain in 6 months
                  compounds to a 21.00% annualized rate if repeated for a full year.
                </p>
              </details>
              <details>
                <summary>When should I use IRR instead of simple ROI?</summary>
                <p>
                  Use simple/annualized ROI for a single upfront investment and single payout. If you
                  make multiple deposits or withdrawals at irregular dates, Internal Rate of Return
                  (IRR) or time-weighted return is more appropriate.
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
              <p>Browse loan, mortgage, amortization, investment, and tax calculators.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your investment inputs are calculated in this browser
          and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
