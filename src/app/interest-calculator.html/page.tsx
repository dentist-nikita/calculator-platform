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
