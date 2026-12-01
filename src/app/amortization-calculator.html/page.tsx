import type { Metadata } from "next";
import Link from "next/link";
import { AmortizationCalculator } from "@/components/amortization-calculator";
import { PageAdRailLayout } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Amortization Calculator" },
  description:
    "Calculate your monthly loan payment, total interest, payoff timeline, and full annual and monthly amortization schedule with optional extra principal payments.",
  alternates: { canonical: "/amortization-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Amortization Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Fixed-rate loan amortization calculator with optional extra monthly, yearly, and one-time principal payments plus annual and monthly schedules.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function AmortizationCalculatorPage() {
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
        <span aria-current="page">Amortization Calculator</span>
      </nav>

      <header className="page-intro page-intro--tool">
        <div>
          <p className="eyebrow">FINANCE · MORTGAGE &amp; REAL ESTATE</p>
          <h1>Amortization Calculator</h1>
          <p>
            See how each monthly payment splits between principal and interest over time, and test
            how extra principal payments reduce total interest and shorten payoff.
          </p>
        </div>
        <span className="intro-mark" aria-hidden="true">$</span>
      </header>
      <PageAdRailLayout categoryId="financial" currentPath="amortization-calculator.html">

      <AmortizationCalculator />

      <div className="content-grid">
        <article className="content-card">
          <p className="eyebrow">HOW IT WORKS</p>
          <h2>Understanding loan amortization</h2>
          <p>
            In an amortized loan, your scheduled monthly payment stays constant while the split
            between interest and principal shifts every month. Early payments are weighted toward
            interest; later payments retire principal faster as the remaining balance shrinks.
          </p>
          <div className="method-list">
            <section>
              <span className="method-number">01</span>
              <div>
                <h3>Scheduled Monthly Payment</h3>
                <p>
                  For loan amount <em>L</em>, monthly rate <em>r = APR ÷ 12</em>, and{" "}
                  <em>n = years × 12 + months</em> payments:
                </p>
                <code>M = L × [r(1 + r)^n] ÷ [(1 + r)^n − 1]</code>
              </div>
            </section>
            <section>
              <span className="method-number">02</span>
              <div>
                <h3>Monthly Principal &amp; Interest Split</h3>
                <p>
                  Each month, interest equals <code>Balance × r</code> and scheduled principal equals{" "}
                  <code>M − Interest</code>, reducing the balance for the next period.
                </p>
              </div>
            </section>
            <section>
              <span className="method-number">03</span>
              <div>
                <h3>Extra Principal Acceleration</h3>
                <p>
                  Optional extra monthly, annual (every 12th month), or one-time payments directly
                  reduce principal without changing the required monthly payment, cutting future
                  interest charges.
                </p>
              </div>
            </section>
          </div>
        </article>

        <aside className="side-column">
          <section className="example-card">
            <p className="eyebrow">WORKED EXAMPLE</p>
            <h2>$200,000 loan · 15 years · 6%</h2>
            <div className="example-equation">
              <span>180 monthly payments</span>
              <span>6.0% APR</span>
              <strong>= $1,687.71 / mo</strong>
            </div>
            <p>
              Total interest without extra payments is $103,788.46 (total paid: $303,788.46). Adding
              $200/month in extra principal cuts 30 months off the loan and saves over $18,000 in
              interest.
            </p>
          </section>

          <section className="notes-card">
            <h2>Assumptions &amp; limits</h2>
            <ul>
              <li>Assumes a fixed interest rate with monthly compounding (US conventional standard).</li>
              <li>Supports terms from 1 month up to 50 years (600 months).</li>
              <li>Does not include escrow items such as property taxes, insurance, or HOA dues.</li>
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
            <p>Browse mortgage, loan, auto loan, investment, and retirement calculators.</p>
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
