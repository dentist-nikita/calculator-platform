import type { Metadata } from "next";
import Link from "next/link";
import { MortgageCalculator } from "@/components/mortgage-calculator";
import { PageAdRailLayout } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Mortgage Calculator" },
  description:
    "Calculate your monthly mortgage payment, principal and interest breakdown, optional property taxes, insurance, PMI, HOA, extra payment savings, and full amortization schedule.",
  alternates: { canonical: "/mortgage-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Mortgage Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "US fixed-rate mortgage payment and amortization calculator with optional property taxes, home insurance, PMI, HOA, and extra principal payments.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function MortgageCalculatorPage() {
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
        <span aria-current="page">Mortgage Calculator</span>
      </nav>

      <header className="page-intro page-intro--tool">
        <div>
          <p className="eyebrow">FINANCE · MORTGAGE &amp; REAL ESTATE</p>
          <h1>Mortgage Calculator</h1>
          <p>
            Estimate your monthly principal and interest payment, include optional property taxes,
            insurance, PMI, and HOA costs, and explore how extra payments shorten your loan term.
          </p>
        </div>
        <span className="intro-mark" aria-hidden="true">$</span>
      </header>
      <PageAdRailLayout categoryId="financial" currentPath="mortgage-calculator.html">

      <MortgageCalculator />

      <div className="content-grid">
        <article className="content-card">
          <p className="eyebrow">HOW IT WORKS</p>
          <h2>Fixed-rate mortgage payment formula</h2>
          <p>
            A standard US fixed-rate mortgage amortizes the loan principal over equal monthly
            payments. Each payment covers accrued monthly interest first, with the remainder
            reducing your principal balance.
          </p>
          <div className="method-list">
            <section>
              <span className="method-number">01</span>
              <div>
                <h3>Principal &amp; Interest (P&amp;I)</h3>
                <p>
                  For loan amount <em>L</em>, monthly interest rate <em>r = APR ÷ 12</em>, and{" "}
                  <em>n = years × 12</em> payments:
                </p>
                <code>M = L × [r(1 + r)^n] ÷ [(1 + r)^n − 1]</code>
              </div>
            </section>
            <section>
              <span className="method-number">02</span>
              <div>
                <h3>Escrow &amp; Ownership Costs</h3>
                <p>
                  Property taxes, homeowners insurance, PMI, and HOA dues are added separately from
                  loan amortization so you can compare pure loan cost against total monthly cash
                  outflow.
                </p>
              </div>
            </section>
            <section>
              <span className="method-number">03</span>
              <div>
                <h3>Extra Principal Payments</h3>
                <p>
                  Extra monthly, annual, or one-time payments go directly toward reducing principal,
                  which lowers future monthly interest charges and shortens the payoff timeline.
                </p>
              </div>
            </section>
          </div>
        </article>

        <aside className="side-column">
          <section className="example-card">
            <p className="eyebrow">WORKED EXAMPLE</p>
            <h2>$400,000 home · 20% down</h2>
            <div className="example-equation">
              <span>$320,000 loan</span>
              <span>6.0% APR · 30 yr</span>
              <strong>= $1,918.56 / mo P&amp;I</strong>
            </div>
            <p>
              Total interest over 360 months is $370,682.19. Adding $200/month in extra principal
              cuts roughly 5.5 years off the loan and saves over $79,000 in interest.
            </p>
          </section>

          <section className="notes-card">
            <h2>Assumptions &amp; limits</h2>
            <ul>
              <li>Assumes a fixed interest rate with monthly compounding (US conventional standard).</li>
              <li>PMI (when entered) automatically stops once remaining principal reaches 80% of home price.</li>
              <li>Results are planning scenarios, not a lender commitment or financial advice.</li>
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
            <p>Browse mortgage, loan, investment, retirement, and tax calculators.</p>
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
