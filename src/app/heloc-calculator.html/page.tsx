import type { Metadata } from "next";
import Link from "next/link";
import { HelocCalculator } from "@/components/heloc-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "HELOC Calculator" },
  description:
    "Calculate your Home Equity Line of Credit (HELOC) interest-only draw payment, amortizing repayment payment, effective APR with closing costs, max credit line by LTV, and full schedule.",
  alternates: { canonical: "/heloc-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "HELOC Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "US Home Equity Line of Credit (HELOC) calculator modeling interest-only draw periods, amortizing repayment periods, closing costs, annual fees, and LTV limits.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function HelocCalculatorPage() {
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
        <span aria-current="page">HELOC Calculator</span>
      </nav>

      <h1 className="calculator-page__title">HELOC Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="heloc-calculator.html"
        mobileRailAtContentBreak>
        <HelocCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>HELOC draw &amp; repayment period formulas</h2>
            <p>
              A Home Equity Line of Credit (HELOC) operates in two distinct phases: an initial{" "}
              <strong>draw period</strong> (typically interest-only payments) followed by a{" "}
              <strong>repayment period</strong> where principal and interest amortize to zero.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Draw Period (Interest-Only)</h3>
                  <p>
                    During the draw period, minimum monthly payments cover accrued interest on the
                    outstanding balance <em>L</em>:
                  </p>
                  <code>Draw Payment = L × (APR ÷ 12)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Repayment Period (P&amp;I Amortization)</h3>
                  <p>
                    Once the draw period ends, the remaining balance amortizes over{" "}
                    <em>n = repayment years × 12</em> months at <em>r = APR ÷ 12</em>:
                  </p>
                  <code>Repay Payment = L × [r(1 + r)^n] ÷ [(1 + r)^n − 1]</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Available Credit Line (CLTV)</h3>
                  <p>
                    Lenders generally limit total mortgage debt to 80%–85% of your home&apos;s
                    appraised value:
                  </p>
                  <code>Max HELOC = (Home Value × Max LTV%) − Primary Mortgage</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$50,000 draw · 8.00% · 5 yr draw / 15 yr repay</h2>
              <div className="example-equation">
                <span>Draw (yrs 1–5): $50,000 × 8% ÷ 12</span>
                <span>= $333.33 / mo interest-only</span>
                <strong>Repay (yrs 6–20): $477.83 / mo</strong>
              </div>
              <p>
                Draw-period interest totals $20,000.00 and repayment-period interest adds
                $36,008.69, for $56,008.69 in total interest across 20 years.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Assumes the entire entered amount is drawn on day one and the interest rate remains constant.</li>
                <li>Real-world HELOCs typically carry variable rates indexed to the US Prime Rate plus a margin.</li>
                <li>Some lenders charge early-closure or inactivity fees not modeled separately.</li>
                <li>Planning estimate only, not a formal lender credit offer or financial advice.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="heloc-calculator.html" />

        <section className="seo-guide" aria-labelledby="heloc-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">HELOC BORROWING GUIDE</p>
            <h2 id="heloc-guide-heading">Managing draw-to-repayment payment shock</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Preparing for the repayment period</h3>
            <p>
              Because draw-period minimum payments exclude principal, your required monthly payment
              jumps when the repayment period begins. Making voluntary principal payments during the
              draw period reduces both your total interest cost and the payment increase at
              conversion. For a fixed-rate lump sum with level payments from day one, see our{" "}
              <Link href="/home-equity-loan-calculator.html">Home Equity Loan Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What happens when a HELOC draw period ends?</summary>
                <p>
                  You can no longer borrow against the credit line, and the outstanding balance
                  converts to an amortizing principal-and-interest payment schedule over the
                  repayment term.
                </p>
              </details>
              <details>
                <summary>How much can I borrow with a HELOC?</summary>
                <p>
                  Most lenders allow a combined loan-to-value (CLTV) ratio of up to 80% or 85%.
                  Multiply your home&apos;s value by that percentage and subtract your existing
                  mortgage balance to estimate your maximum line.
                </p>
              </details>
              <details>
                <summary>Are HELOC interest rates fixed or variable?</summary>
                <p>
                  Most HELOCs have variable interest rates that adjust with the Prime Rate, though
                  some lenders allow you to lock portions of your balance at a fixed rate.
                </p>
              </details>
              <details>
                <summary>Are my HELOC numbers stored or shared?</summary>
                <p>
                  No. All HELOC calculations run locally in your browser and are never sent to any
                  server.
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
              <p>Browse home equity loan, mortgage, refinance, and debt payoff calculators.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your HELOC inputs are calculated in this browser and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
