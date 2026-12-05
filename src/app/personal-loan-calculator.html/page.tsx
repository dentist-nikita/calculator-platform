import type { Metadata } from "next";
import Link from "next/link";
import { PersonalLoanCalculator } from "@/components/personal-loan-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Personal Loan Calculator" },
  description:
    "Calculate monthly personal loan payments, total interest, origination fee impact (deducted or financed), net proceeds, and true Regulation Z effective APR.",
  alternates: { canonical: "/personal-loan-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Personal Loan Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Personal loan payment and APR calculator modeling origination fees, credit insurance, net proceeds, and annual amortization.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function PersonalLoanCalculatorPage() {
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
        <span aria-current="page">Personal Loan Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Personal Loan Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="personal-loan-calculator.html"
        mobileRailAtContentBreak>
        <PersonalLoanCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How personal loan payments and origination fees work</h2>
            <p>
              Unsecured personal loans use fixed monthly amortization, but many lenders charge an
              origination fee of 1% to 8%. Modeling whether that fee is deducted from your payout or
              added to your loan balance shows your true cost of borrowing.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Fixed Monthly Amortization</h3>
                  <p>
                    With monthly rate <code>r = Interest Rate ÷ 1200</code> over <code>n</code>{" "}
                    months, monthly P&amp;I is <code>P × r × (1 + r)^n ÷ ((1 + r)^n − 1)</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Deducted vs. Financed Origination Fee</h3>
                  <p>
                    A <strong>deducted</strong> fee reduces the cash you receive at funding, whereas
                    an <strong>added</strong> fee increases the principal balance you pay interest
                    on.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>True Effective APR</h3>
                  <p>
                    Following Regulation Z principles, effective APR equates your net cash proceeds
                    to the total stream of monthly payments (including fees and optional insurance).
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$15,000 · 9.5% · 3 yr · 3% fee</h2>
              <div className="example-equation">
                <span>$15,000 − $450 fee = $14,550 net</span>
                <strong>= $480.49 / mo (11.72% APR)</strong>
              </div>
              <p>
                Without fees, a $15,000 loan at 9.5% for 36 months costs $480.49/mo and $2,297.78 in
                interest. A 3% deducted origination fee ($450) raises the effective APR to 11.72%.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Assumes fixed interest rate and on-time monthly payments.</li>
                <li>Optional credit insurance is modeled as a flat monthly add-on.</li>
                <li>Always compare the lender&apos;s Truth in Lending APR disclosure before signing.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="personal-loan-calculator.html" />

        <section className="seo-guide" aria-labelledby="pl-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">PERSONAL BORROWING GUIDE</p>
            <h2 id="pl-guide-heading">Comparing personal loans against other financing options</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Check affordability in your monthly budget first</h3>
            <p>
              Before taking on a new fixed monthly payment, verify how it affects your debt-to-income
              ratio in the <Link href="/budget-calculator.html">Budget Calculator</Link>. For
              education-specific borrowing, use the{" "}
              <Link href="/student-loan-calculator.html">Student Loan Calculator</Link>, or for
              commercial financing, check the{" "}
              <Link href="/business-loan-calculator.html">Business Loan Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is an origination fee on a personal loan?</summary>
                <p>
                  An origination fee is a one-time upfront charge (typically 1%–8% of the loan
                  amount) that covers underwriting and processing. Lenders usually deduct it from
                  your loan disbursement.
                </p>
              </details>
              <details>
                <summary>Why should I compare APR instead of just the interest rate?</summary>
                <p>
                  The interest rate only measures the cost of borrowing principal, while APR
                  incorporates origination fees and required charges—making it the best metric for
                  comparing offers from different lenders.
                </p>
              </details>
              <details>
                <summary>Do personal loans have prepayment penalties?</summary>
                <p>
                  Most reputable online personal loan lenders and credit unions do not charge
                  prepayment penalties, allowing you to pay off the balance early to save interest.
                </p>
              </details>
              <details>
                <summary>How long are typical personal loan terms?</summary>
                <p>
                  Most personal loans range from 2 to 7 years (24 to 84 months). Shorter terms
                  carry higher monthly payments but substantially lower total interest.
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
            <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">
              $
            </span>
            <div>
              <strong>Financial Calculators</strong>
              <p>Compare Business Loan, Boat Loan, Student Loan, and Budget tools.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Personal loan calculations run locally in your browser
          and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
