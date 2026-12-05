import type { Metadata } from "next";
import Link from "next/link";
import { DebtRatioCalculator } from "@/components/debt-ratio-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Debt-to-Income (DTI) Ratio Calculator" },
  description:
    "Calculate your front-end and back-end debt-to-income (DTI) ratio from monthly or annual income, housing costs, and recurring debts with lender benchmark ratings.",
  alternates: { canonical: "/debt-ratio-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Debt-to-Income (DTI) Ratio Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Debt-to-income ratio calculator computing front-end housing DTI, back-end total DTI, remaining pre-tax cash flow, and underwriting status tiers.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function DebtRatioCalculatorPage() {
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
        <span aria-current="page">Debt-to-Income Ratio Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Debt-to-Income (DTI) Ratio Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="debt-ratio-calculator.html"
        mobileRailAtContentBreak>
        <DebtRatioCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Front-end vs. back-end DTI ratios</h2>
            <p>
              Lenders use your debt-to-income (DTI) ratio to measure how much of your gross monthly
              income is already committed to recurring debt obligations. Every income and debt item
              can be entered on a monthly or annual basis and is normalized to monthly equivalents.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Normalize Income &amp; Debts to Monthly</h3>
                  <p>
                    Annual inputs are divided by 12 while monthly inputs are used directly. Gross
                    monthly income sums salary, pension/Social Security, investment, and other
                    verifiable income.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Front-End (Housing) DTI</h3>
                  <p>
                    Measures housing costs alone (rent or mortgage, property tax, homeowners
                    insurance, and HOA dues) as a share of gross monthly income:
                  </p>
                  <code>Front-End DTI = (Monthly Housing Debt ÷ Gross Monthly Income) × 100</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Back-End (Total) DTI</h3>
                  <p>
                    Combines housing costs with credit card minimums, auto loans, student loans, and
                    other recurring liabilities:
                  </p>
                  <code>Back-End DTI = (Total Monthly Debt ÷ Gross Monthly Income) × 100</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$60,000/yr salary · $1,200 rent · $450 debt</h2>
              <div className="example-equation">
                <span>$5,000/mo gross income</span>
                <span>$1,650/mo total debt</span>
                <strong>= 33.0% Back-End DTI</strong>
              </div>
              <p>
                Housing costs of $1,200/mo produce a 24.0% front-end DTI. Adding $200/mo in credit
                cards and a $250/mo auto loan brings total monthly debt to $1,650, or a 33.0%
                back-end DTI—rated <strong>Good</strong> (below the 36% conventional benchmark).
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Uses gross (pre-tax) income, matching CFPB and mortgage lender conventions.</li>
                <li>Status tiers: Good (≤36%), Fair (36.1%–43%), High (43.1%–50%), Very High (&gt;50%).</li>
                <li>Excludes variable living expenses such as groceries, utilities, and childcare.</li>
                <li>All calculations run locally in your browser; no financial figures are stored.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="debt-ratio-calculator.html" />

        <section className="seo-guide" aria-labelledby="dti-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">DTI RATIO GUIDE</p>
            <h2 id="dti-guide-heading">What lenders look for and how to lower your DTI</h2>
          </div>

          <div className="seo-guide__section">
            <h3>What counts as debt in a DTI calculation?</h3>
            <p>
              Mortgage underwriters count recurring obligations that appear on your credit report or
              are legally binding: rent or mortgage principal and interest, property taxes,
              homeowners insurance, HOA dues, minimum credit card payments, auto loans, student
              loans, personal loans, and court-ordered support. Everyday bills like utilities, cell
              phone plans, and groceries are not included in standard DTI.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Standard DTI thresholds across loan programs</h3>
            <ul>
              <li>
                <strong>36% or lower (Good):</strong> Ideal target for conventional mortgages and
                broad lender approval with competitive pricing.
              </li>
              <li>
                <strong>37% to 43% (Fair):</strong> Generally within Qualified Mortgage (QM) and
                standard FHA guidelines when credit and reserves are solid.
              </li>
              <li>
                <strong>44% to 50% (High):</strong> May require strong compensating factors such as
                high credit scores, larger down payments, or automated underwriting approval.
              </li>
              <li>
                <strong>Above 50% (Very High):</strong> Most conventional and government-backed
                mortgage programs will require paying down debt or increasing income first.
              </li>
            </ul>
          </div>

          <div className="seo-guide__section">
            <h3>Turn your DTI into a home-buying budget</h3>
            <p>
              Want to see what purchase price fits your income and debts? Open our{" "}
              <Link href="/house-affordability-calculator.html">House Affordability Calculator</Link>
              , estimate monthly escrow payments in the{" "}
              <Link href="/mortgage-calculator.html">Mortgage Calculator</Link>, or check how a{" "}
              <Link href="/refinance-calculator.html">Refinance Calculator</Link> scenario could
              reduce your monthly housing obligation.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Does DTI use gross income or net (take-home) income?</summary>
                <p>
                  Lenders always calculate DTI using <strong>gross income</strong> (before taxes and
                  payroll deductions). However, keeping your back-end DTI below 36% of gross income
                  helps ensure comfortable room in your after-tax budget.
                </p>
              </details>
              <details>
                <summary>Should I enter my full credit card balance or minimum payment?</summary>
                <p>
                  Enter your <strong>minimum required monthly payment</strong>, because DTI measures
                  monthly cash-flow obligations rather than total revolving balances.
                </p>
              </details>
              <details>
                <summary>Can I mix monthly and annual inputs?</summary>
                <p>
                  Yes. Each input has its own <strong>/ mo</strong> or <strong>/ yr</strong>{" "}
                  selector—so you can enter an annual salary, annual property tax, and monthly auto
                  or credit card payments at the same time.
                </p>
              </details>
              <details>
                <summary>What is the fastest way to lower my DTI ratio?</summary>
                <p>
                  Paying off small installment loans or reducing revolving credit card minimum
                  payments lowers the numerator immediately, while documenting additional
                  verifiable income (such as a co-borrower or side income) raises the denominator.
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
              <p>Browse house affordability, mortgage, refinance, loan, and rent vs. buy tools.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your financial inputs are calculated in this browser
          and are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
