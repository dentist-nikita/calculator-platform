import type { Metadata } from "next";
import Link from "next/link";
import { BudgetCalculator } from "@/components/budget-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Budget Calculator" },
  description:
    "Build a monthly and annual household budget with after-tax income, housing, transportation, and debt payments. Tracks savings rate, housing ratio, and DTI.",
  alternates: { canonical: "/budget-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Budget Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Personal and household budget calculator tracking net income, monthly expenses, surplus/deficit, savings rate, housing ratio, and debt-to-income ratio.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function BudgetCalculatorPage() {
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
        <span aria-current="page">Budget Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Budget Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="budget-calculator.html"
        mobileRailAtContentBreak>
        <BudgetCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How monthly cash flow, savings rate, and DTI are calculated</h2>
            <p>
              Combining monthly bills and annual expenses into a single normalized view shows how
              much cash flow remains after taxes and fixed obligations. Each item can be entered on
              a monthly or annual basis.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>After-Tax Net Income</h3>
                  <p>
                    <code>Net Income = Gross Income × (1 − Effective Tax Rate ÷ 100)</code>,
                    divided by 12 for monthly take-home pay.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Savings Rate</h3>
                  <p>
                    <code>(Net Monthly Income − Total Monthly Expenses) ÷ Net Monthly Income</code>.
                    A positive surplus indicates monthly savings capacity.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Housing &amp; Debt-to-Income (DTI) Ratios</h3>
                  <p>
                    Lenders typically benchmark housing costs below <code>28%</code> of gross income
                    and non-mortgage + housing debt below <code>36%</code>.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$83,000 gross · 28% tax · $2,375/mo expenses</h2>
              <div className="example-equation">
                <span>$4,980/mo net − $2,375/mo expenses</span>
                <strong>= $2,605.00 / mo surplus</strong>
              </div>
              <p>
                With $83,000 gross income and a 28% effective tax rate, monthly take-home pay is
                $4,980. Covering $1,667 in housing, $458 in transport, and $250 in debt leaves a
                52.3% savings rate.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Effective tax rate applies uniformly across all entered gross income.</li>
                <li>Does not separate pre-tax 401(k)/HSA deductions unless adjusted in income.</li>
                <li>DTI here reflects non-mortgage consumer debt (auto, credit card, student, other).</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="budget-calculator.html" />

        <section className="seo-guide" aria-labelledby="budget-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">PERSONAL FINANCE GUIDE</p>
            <h2 id="budget-guide-heading">Applying the 50/30/20 rule and managing debt ratios</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Turn monthly surplus into long-term goals</h3>
            <p>
              Once you identify your monthly surplus, you can allocate it toward paying down high-APR
              balances in the{" "}
              <Link href="/student-loan-calculator.html">Student Loan Calculator</Link> or{" "}
              <Link href="/personal-loan-calculator.html">Personal Loan Calculator</Link>, or fund
              education goals in the{" "}
              <Link href="/college-cost-calculator.html">College Cost Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is a healthy savings rate?</summary>
                <p>
                  The popular 50/30/20 guideline targets 20% of after-tax income for savings and
                  extra debt repayment, 50% for essential needs, and 30% for discretionary wants.
                </p>
              </details>
              <details>
                <summary>Why can I toggle between /mo and /yr on every field?</summary>
                <p>
                  Many expenses like property taxes, auto insurance, and annual maintenance happen
                  once or twice a year, while rent and utilities are monthly. Mixing frequencies
                  avoids manual division errors.
                </p>
              </details>
              <details>
                <summary>What is a good housing-to-income ratio?</summary>
                <p>
                  Traditional underwriting uses the 28% front-end rule—keeping rent or mortgage PITI
                  at or below 28% of gross monthly income.
                </p>
              </details>
              <details>
                <summary>What happens if my expenses exceed my net income?</summary>
                <p>
                  The primary result switches to <strong>Monthly Deficit</strong>, showing the exact
                  monthly shortfall you need to close by trimming expenses or increasing income.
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
              <p>Compare Personal Loan, Student Loan, College Cost, and Commission tools.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your budget figures remain 100% private in this browser
          and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
