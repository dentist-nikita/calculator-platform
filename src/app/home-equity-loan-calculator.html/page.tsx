import type { Metadata } from "next";
import Link from "next/link";
import { HomeEquityLoanCalculator } from "@/components/home-equity-loan-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Home Equity Loan Calculator" },
  description:
    "Calculate your fixed monthly home equity loan payment, total interest, Regulation Z effective APR with closing costs, maximum borrowable equity by LTV, and full amortization schedule.",
  alternates: { canonical: "/home-equity-loan-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Home Equity Loan Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Fixed-rate US home equity loan calculator with closing-cost APR adjustment, combined LTV borrowing limit check, and amortization schedule.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function HomeEquityLoanCalculatorPage() {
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
        <span aria-current="page">Home Equity Loan Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Home Equity Loan Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="home-equity-loan-calculator.html"
        mobileRailAtContentBreak>
        <HomeEquityLoanCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Home equity loan payment &amp; APR formula</h2>
            <p>
              A home equity loan is a fixed-rate, lump-sum second mortgage repaid in equal monthly
              installments over a set term. Lenders also evaluate your Combined Loan-to-Value
              (CLTV) ratio against your home&apos;s market value.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Fixed Monthly Payment (P&amp;I)</h3>
                  <p>
                    Using principal <em>L</em>, monthly rate <em>r = APR ÷ 12</em>, and{" "}
                    <em>n = years × 12</em> payments:
                  </p>
                  <code>M = L × [r(1 + r)^n] ÷ [(1 + r)^n − 1]</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Effective APR with Closing Costs</h3>
                  <p>
                    Under CFPB Regulation Z, origination and closing fees reduce the net amount
                    financed (or increase the financed balance). Solving for the rate where the
                    present value of all monthly payments equals net proceeds yields the true APR.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Maximum Borrowable Equity (CLTV)</h3>
                  <p>
                    Most US lenders cap combined mortgages at 80%–85% of appraised home value:
                  </p>
                  <code>Max Equity = (Home Value × Max LTV%) − Primary Mortgage Balance</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$150,000 loan · 8.00% · 15 years</h2>
              <div className="example-equation">
                <span>L = $150,000 · n = 180 mos</span>
                <span>r = 0.08 ÷ 12 = 0.006667</span>
                <strong>= $1,433.48 / mo</strong>
              </div>
              <p>
                Total interest is $108,026.07. With $7,500 in closing costs deducted from proceeds,
                net cash received is $142,500 and the effective APR rises to 8.79%.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Models a fixed-rate, fully amortizing second mortgage with level monthly payments.</li>
                <li>Lender CLTV limits (typically 80%–85%) depend on credit score, occupancy, and property type.</li>
                <li>Property taxes, homeowners insurance, and potential prepayment penalties are excluded.</li>
                <li>Planning estimate only, not a formal lender Loan Estimate or commitment.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="home-equity-loan-calculator.html" />

        <section className="seo-guide" aria-labelledby="heloan-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">HOME EQUITY GUIDE</p>
            <h2 id="heloan-guide-heading">Home equity loans vs. HELOCs and cash-out refinances</h2>
          </div>

          <div className="seo-guide__section">
            <h3>When a fixed home equity loan makes sense</h3>
            <p>
              Because a home equity loan delivers a single lump sum at a fixed interest rate, it is
              often used for large one-time expenses such as a kitchen remodel, roof replacement, or
              debt consolidation where predictable monthly payments matter. If you prefer a
              revolving credit line you can draw from over time, compare with our{" "}
              <Link href="/heloc-calculator.html">HELOC Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Comparing with a cash-out refinance</h3>
            <p>
              If your existing first mortgage has a low interest rate, keeping that first mortgage
              intact and adding a home equity loan often costs less overall than replacing the
              entire balance at a higher rate. You can model replacing your primary loan with our{" "}
              <Link href="/refinance-calculator.html">Refinance Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>How much equity do I need for a home equity loan?</summary>
                <p>
                  Most lenders require you to retain at least 15% to 20% equity in your home after
                  adding the new loan (meaning an 80% to 85% maximum combined loan-to-value ratio).
                </p>
              </details>
              <details>
                <summary>Why is the effective APR higher than the interest rate?</summary>
                <p>
                  The interest rate only reflects the cost of borrowing the principal, whereas APR
                  incorporates lender origination and closing fees spread over the loan term.
                </p>
              </details>
              <details>
                <summary>What is the difference between deducting and financing closing costs?</summary>
                <p>
                  Deducting closing costs reduces the cash you receive at closing while keeping your
                  monthly payment based on the stated loan amount. Financing closing costs adds them
                  to your loan balance, increasing your monthly payment and total interest.
                </p>
              </details>
              <details>
                <summary>Is my home value and mortgage balance saved?</summary>
                <p>
                  No. All calculations run strictly inside your browser and are never transmitted or
                  stored on any server.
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
              <p>Explore HELOC, mortgage, refinance, amortization, and debt payoff calculators.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your home equity inputs are calculated locally in this browser and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
