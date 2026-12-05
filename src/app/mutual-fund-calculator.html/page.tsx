import type { Metadata } from "next";
import Link from "next/link";
import { MutualFundCalculator } from "@/components/mutual-fund-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Mutual Fund Calculator" },
  description:
    "Calculate mutual fund ending balance, total contributions, and the dollar impact of front-end sales charges, deferred loads, and annual expense ratios.",
  alternates: { canonical: "/mutual-fund-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Mutual Fund Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Mutual fund investment calculator comparing gross vs. net returns after front-end loads, deferred sales charges, and operating expense ratios.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function MutualFundCalculatorPage() {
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
        <span aria-current="page">Mutual Fund Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Mutual Fund Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="mutual-fund-calculator.html"
        mobileRailAtContentBreak>
        <MutualFundCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How mutual fund loads and expense ratios affect returns</h2>
            <p>
              Mutual fund fees reduce your ending wealth in two ways: transaction loads shrink the
              capital that enters or exits the fund, while the annual expense ratio lowers your
              compounding rate every year you hold the shares.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Front-End Sales Charge (Load)</h3>
                  <p>
                    Deducted immediately from your initial investment and each subsequent
                    contribution: <code>Net Invested = Contribution × (1 − Front Load %)</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Annual Operating Expense Ratio</h3>
                  <p>
                    Reduces your effective annual return from <code>r</code> to{" "}
                    <code>r − Expense Ratio</code>, compounding monthly at{" "}
                    <code>(r − Expense Ratio) ÷ 12</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Deferred Sales Charge &amp; Total Fee Drag</h3>
                  <p>
                    Any back-end load is applied to the ending balance upon redemption. Total fee
                    drag equals <code>Gross Ending Balance − Net Ending Balance</code>.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$20,000 start + $1,000/mo · 5 yr · 5% return</h2>
              <div className="example-equation">
                <span>$80,000 contributed · 2% front load · 0.5% ER</span>
                <span>Gross (no fees) = $93,675.29</span>
                <strong>Net = $90,552.71 (Drag: $3,122.58)</strong>
              </div>
              <p>
                With a 2% front-end load ($1,600) and 0.50% annual expense ratio, total fees and
                lost compounding reduce the 5-year ending balance by over $3,100 compared to a
                zero-fee fund.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Assumes constant gross annual return compounded monthly at <code>r ÷ 12</code>.</li>
                <li>Does not model dividend tax drag in taxable brokerage accounts or load breakpoints.</li>
                <li>Actual mutual fund returns fluctuate; projections are not guarantees.</li>
                <li>All calculations run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="mutual-fund-calculator.html" />

        <section className="seo-guide" aria-labelledby="mf-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">MUTUAL FUND FEE GUIDE</p>
            <h2 id="mf-guide-heading">Evaluating no-load index funds vs. loaded funds</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why small expense ratio differences compound over decades</h3>
            <p>
              A 0.75% difference in annual expense ratio may look minor in a single year, but over
              20 or 30 years it compounds into tens of thousands of dollars of lost growth. Use the
              optional fee section above to test how switching from a 1.0% loaded fund to a 0.05%
              no-load index fund changes your net balance.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Explore related investment and retirement tools</h3>
            <p>
              Comparing tax-advantaged accounts? Model employer matching in our{" "}
              <Link href="/401k-calculator.html">401K Calculator</Link>, check tax-free growth in
              the <Link href="/roth-ira-calculator.html">Roth IRA Calculator</Link>, or measure
              historical portfolio performance in the{" "}
              <Link href="/average-return-calculator.html">Average Return Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is a front-end load vs. a no-load mutual fund?</summary>
                <p>
                  A front-end load is a commission (often 2% to 5.75%) deducted from each purchase
                  of Class A shares. No-load mutual funds charge 0% sales commission when you buy
                  or sell shares directly.
                </p>
              </details>
              <details>
                <summary>What does the operating expense ratio cover?</summary>
                <p>
                  The expense ratio covers ongoing fund management, administrative costs, custodial
                  services, and any 12b-1 marketing fees. It is deducted daily from the fund&apos;s
                  net asset value (NAV).
                </p>
              </details>
              <details>
                <summary>What is a deferred sales charge (CDSC)?</summary>
                <p>
                  A contingent deferred sales charge is a back-end fee charged when you sell shares
                  within a set number of years after purchase, common in Class B or C shares.
                </p>
              </details>
              <details>
                <summary>Are mutual fund capital gains and dividends taxed?</summary>
                <p>
                  In a taxable brokerage account, mutual funds distribute dividends and realized
                  capital gains annually, which are generally taxable even if reinvested. Inside an
                  IRA or 401(k), growth is tax-deferred or tax-free.
                </p>
              </details>
            </div>
          </div>
        </section>
      </PageAdRailLayout>
    </div>
  );
}
