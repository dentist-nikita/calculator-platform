import type { Metadata } from "next";
import Link from "next/link";
import { CashBackOrLowInterestCalculator } from "@/components/cash-back-or-low-interest-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Cash Back or Low Interest Calculator" },
  description:
    "Compare a dealer cash back auto rebate with standard APR against promotional low-interest financing to see which offer has the lower monthly payment and total cost.",
  alternates: { canonical: "/cash-back-or-low-interest-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Cash Back or Low Interest Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Auto financing incentive calculator comparing cash back rebates plus standard APR against low-APR dealer financing.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function CashBackOrLowInterestCalculatorPage() {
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
        <span aria-current="page">Cash Back or Low Interest Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Cash Back or Low Interest Calculator</h1>
      <PageAdRailLayout
        categoryId="financial"
        currentPath="cash-back-or-low-interest-calculator.html"
        mobileRailAtContentBreak>
        <CashBackOrLowInterestCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Comparing a cash rebate against a lower APR</h2>
            <p>
              Automakers often make buyers choose between a <strong>cash back rebate</strong>{" "}
              (paired with a standard loan rate) and <strong>promotional low-APR financing</strong>{" "}
              (with $0 rebate). Because both affect your loan principal and interest differently,
              comparing total out-of-pocket cost reveals the true winner.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Cash Back Offer Principal</h3>
                  <p>
                    The rebate reduces your financed principal (and in many states, taxable price):
                  </p>
                  <code>Loan = Price − Cash Back − Down Payment − Trade-in (+ Financed Tax/Fees)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Low-Interest Offer Principal</h3>
                  <p>
                    You finance the full price minus down payment and trade-in, but at the lower
                    promotional APR:
                  </p>
                  <code>M = L × [r(1 + r)^n] ÷ [(1 + r)^n − 1]</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Total Cost Comparison</h3>
                  <p>
                    We compare <code>Upfront Cash + Trade-in + Total Loan Payments</code> across
                    both offers to determine the exact net savings.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$50,000 car · $1,000 rebate at 5% vs. 2% APR</h2>
              <div className="example-equation">
                <span>60 mos · $10k down · 7% tax · $2k fees</span>
                <span>Cash Back: $820.14/mo ($49,208 total)</span>
                <strong>Low APR (2%): $787.01/mo — saves $2,086</strong>
              </div>
              <p>
                On a $40,000+ financed balance over 60 months, dropping the rate by 3 percentage
                points saves far more in interest than a $1,000 upfront rebate.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Assumes you hold the loan for the full term without refinancing or paying off early.</li>
                <li>Models sales tax on price minus trade-in and rebate; some US states tax the pre-rebate price.</li>
                <li>Does not model opportunity cost of investing monthly payment differences.</li>
                <li>Planning estimate only, not a dealer financing contract.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="cash-back-or-low-interest-calculator.html" />

        <section className="seo-guide" aria-labelledby="cbli-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">AUTO FINANCING GUIDE</p>
            <h2 id="cbli-guide-heading">When to take cash back vs. 0%–2% financing</h2>
          </div>

          <div className="seo-guide__section">
            <h3>How loan size and payoff speed change the answer</h3>
            <p>
              Low-interest financing usually wins on larger loans and longer terms (48–72 months)
              when the rate gap is 2% or more. Cash back often wins on smaller loans, shorter terms,
              or when you can immediately refinance the standard-rate loan at a credit union. You
              can also model a single purchase loan with our{" "}
              <Link href="/auto-loan-calculator.html">Auto Loan Calculator</Link> or compare buying
              versus leasing with our{" "}
              <Link href="/auto-lease-calculator.html">Auto Lease Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Can I take the cash back rebate and refinance with my own bank?</summary>
                <p>
                  Often yes, provided the dealer contract has no prepayment penalty. Taking the
                  rebate to lower the principal and then refinancing at a lower credit-union APR can
                  combine the best of both offers.
                </p>
              </details>
              <details>
                <summary>Are manufacturer cash rebates taxed?</summary>
                <p>
                  Sales tax rules vary by state. Some states calculate sales tax after subtracting the
                  manufacturer rebate, while others tax the full negotiated vehicle price.
                </p>
              </details>
              <details>
                <summary>What if I plan to pay off the car loan early?</summary>
                <p>
                  If you pay off the loan much earlier than the full term, total interest savings
                  from a low APR shrink, making the upfront cash back rebate relatively more
                  valuable.
                </p>
              </details>
              <details>
                <summary>Is my vehicle price or trade-in data stored?</summary>
                <p>
                  No. All calculations run locally in your browser and are never transmitted to any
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
              <p>Browse auto loan, auto lease, loan payoff, and interest calculators.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your auto financing inputs are calculated in this browser and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
