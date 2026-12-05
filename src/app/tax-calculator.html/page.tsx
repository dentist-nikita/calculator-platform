import type { Metadata } from "next";
import Link from "next/link";
import { TaxCalculator } from "@/components/tax-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Income Tax Calculator" },
  description:
    "Estimate your 2025 or 2026 US federal income tax, effective and marginal tax rates, standard or itemized deduction, tax credits, and refund or balance due.",
  alternates: { canonical: "/tax-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Income Tax Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "US federal income tax estimator using 2025 and 2026 IRS progressive tax brackets and standard deductions.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function TaxCalculatorPage() {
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
        <span aria-current="page">Income Tax Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Income Tax Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="tax-calculator.html"
        mobileRailAtContentBreak>
        <TaxCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Progressive US federal tax brackets</h2>
            <p>
              The United States federal income tax uses a progressive marginal bracket system. Only
              the portion of your taxable income falling inside each bracket is taxed at that
              bracket&apos;s rate—not your entire income.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Adjusted Gross Income (AGI)</h3>
                  <p>
                    Subtract pre-tax contributions such as traditional 401(k), HSA, or pre-tax
                    health insurance from your annual gross income:
                  </p>
                  <code>AGI = Gross Income − Pre-Tax Deductions</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Taxable Income</h3>
                  <p>
                    Subtract either the IRS standard deduction for your filing status and tax year
                    or your itemized deductions (floored at $0):
                  </p>
                  <code>Taxable Income = max(0, AGI − Applied Deduction)</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Bracket Tax, Credits &amp; Withholding</h3>
                  <p>
                    Apply the 10% through 37% marginal brackets slice by slice, subtract tax credits,
                    and compare against federal tax already withheld to estimate a refund or balance
                    due.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>2026 Single · $85,000 gross</h2>
              <div className="example-equation">
                <span>$85,000 − $5,000 pre-tax</span>
                <span>− $16,100 std. deduction</span>
                <strong>= $63,900 taxable · $8,770.00 tax</strong>
              </div>
              <p>
                With $9,000 withheld, the estimated refund is $230.00. The marginal rate is 22%,
                while the effective tax rate on gross income is 10.32%.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Uses IRS Rev. Proc. 2024-40 (2025) and Rev. Proc. 2025-32 (2026) ordinary income brackets.</li>
                <li>Applies to ordinary W-2/earned income; excludes preferential capital gains, AMT, and self-employment tax.</li>
                <li>Does not include Social Security, Medicare (FICA), or state/local income taxes.</li>
                <li>For planning estimates only—consult a qualified tax professional for filing advice.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="tax-calculator.html" />

        <section className="seo-guide" aria-labelledby="tax-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">FEDERAL TAX PLANNING GUIDE</p>
            <h2 id="tax-guide-heading">Understanding marginal vs. effective tax rates</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Standard deduction vs. itemized deductions</h3>
            <p>
              For most filers, the IRS standard deduction ($16,100 Single / $32,200 Married Filing
              Jointly in 2026; $15,000 / $30,000 in 2025) exceeds total Schedule A itemized
              deductions. Expanding <strong>Deductions, credits &amp; withholding</strong> lets you
              test whether itemizing lowers your taxable income.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Deductions vs. tax credits</h3>
            <p>
              <strong>Pre-Tax Deductions</strong> and the standard deduction reduce your{" "}
              <em>taxable income</em>, saving you taxes at your marginal rate.{" "}
              <strong>Tax Credits</strong> reduce your <em>tax bill dollar-for-dollar</em>. To see
              how federal withholding combines with FICA payroll taxes per paycheck, try our{" "}
              <Link href="/take-home-pay-calculator.html">Take-Home-Paycheck Calculator</Link> or
              convert hourly rates with the{" "}
              <Link href="/salary-calculator.html">Salary Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Does moving into a higher tax bracket mean all my income is taxed higher?</summary>
                <p>
                  No. Only the dollars above the bracket threshold are taxed at the higher rate. Your
                  effective tax rate is always lower than your top marginal bracket.
                </p>
              </details>
              <details>
                <summary>What is the difference between 2025 and 2026 IRS brackets?</summary>
                <p>
                  Each year the IRS adjusts bracket thresholds and the standard deduction for
                  inflation. Tax year 2025 (filed in 2026) follows Rev. Proc. 2024-40, while tax year
                  2026 (filed in 2027) follows Rev. Proc. 2025-32.
                </p>
              </details>
              <details>
                <summary>Why is this estimate different from my paycheck withholding?</summary>
                <p>
                  Paychecks also deduct FICA (6.2% Social Security and 1.45% Medicare) and any
                  applicable state or local taxes, which are separate from federal income tax.
                </p>
              </details>
              <details>
                <summary>Is my income data saved or sent anywhere?</summary>
                <p>
                  No. Every calculation runs locally in your browser with zero network requests.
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
              <p>Browse tax, paycheck, mortgage, loan, and retirement calculators.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your income and tax inputs are calculated in this browser and are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
