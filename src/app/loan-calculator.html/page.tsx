import type { Metadata } from "next";
import Link from "next/link";
import { LoanCalculator } from "@/components/loan-calculator";
import { PageAdRailLayout } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Loan Calculator" },
  description:
    "Calculate periodic payments, total interest, maturity lump sum, or bond present value for amortized loans, deferred-payment loans, and predetermined-maturity bonds.",
  alternates: { canonical: "/loan-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Loan Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "US loan calculator supporting amortized periodic loans, deferred lump-sum loans, and bond present-value calculations with configurable compounding and payment frequencies.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function LoanCalculatorPage() {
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
        <span aria-current="page">Loan Calculator</span>
      </nav>

      <header className="page-intro page-intro--tool">
        <div>
          <p className="eyebrow">FINANCE · LOANS &amp; COMPOUNDING</p>
          <h1>Loan Calculator</h1>
          <p>
            Compare fixed-rate amortized loans, deferred lump-sum loans, and predetermined-maturity
            bonds across custom compounding and payment schedules.
          </p>
        </div>
        <span className="intro-mark" aria-hidden="true">$</span>
      </header>
      <PageAdRailLayout categoryId="financial" currentPath="loan-calculator.html">

      <LoanCalculator />

      <div className="content-grid">
        <article className="content-card">
          <p className="eyebrow">HOW IT WORKS</p>
          <h2>Three core loan repayment structures</h2>
          <p>
            Loan cost depends on both how often interest compounds and how often payments are made.
            When compounding and payment frequencies differ, we convert the nominal APR to an
            effective annual rate first before solving for each period.
          </p>
          <div className="method-list">
            <section>
              <span className="method-number">01</span>
              <div>
                <h3>Amortized Loan (Periodic Payments)</h3>
                <p>
                  Equal payments cover accrued interest first and reduce principal over <em>N</em>{" "}
                  scheduled periods at effective periodic rate <em>i</em>:
                </p>
                <code>P = L × [i(1 + i)^N] ÷ [(1 + i)^N − 1]</code>
              </div>
            </section>
            <section>
              <span className="method-number">02</span>
              <div>
                <h3>Deferred Payment Loan (Lump Sum at Maturity)</h3>
                <p>
                  No periodic payments are made; interest compounds at frequency <em>c</em> over{" "}
                  <em>T</em> years until a single balloon payment is due:
                </p>
                <code>A = L × (1 + r ÷ c)^(c × T)</code>
              </div>
            </section>
            <section>
              <span className="method-number">03</span>
              <div>
                <h3>Bond (Predetermined Amount Due)</h3>
                <p>
                  Discounts a known maturity obligation <em>FV</em> back to today&apos;s initial loan
                  proceeds or bond price:
                </p>
                <code>PV = FV ÷ (1 + r ÷ c)^(c × T)</code>
              </div>
            </section>
          </div>
        </article>

        <aside className="side-column">
          <section className="example-card">
            <p className="eyebrow">WORKED EXAMPLE</p>
            <h2>$100,000 loan · 10 years · 6%</h2>
            <div className="example-equation">
              <span>Monthly compounding &amp; payback</span>
              <span>120 payments</span>
              <strong>= $1,110.21 / mo</strong>
            </div>
            <p>
              Total payments equal $133,224.60, with $33,224.60 in total interest. Under a deferred
              lump-sum structure compounded annually, the maturity balance grows to $179,084.77.
            </p>
          </section>

          <section className="notes-card">
            <h2>Assumptions &amp; limits</h2>
            <ul>
              <li>Assumes a fixed nominal interest rate over the entire loan term.</li>
              <li>Supports terms from 1 month up to 100 years (1,200 months).</li>
              <li>Per-payment schedules display up to 1,200 periods; annual summaries cover all years.</li>
              <li>Calculations run locally in your browser; no financial inputs leave your device.</li>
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
            <p>Browse mortgage, auto loan, amortization, investment, and retirement calculators.</p>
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
