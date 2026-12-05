import type { Metadata } from "next";
import Link from "next/link";
import { TakeHomePayCalculator } from "@/components/take-home-pay-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Take-Home-Paycheck Calculator" },
  description:
    "Calculate your net US take-home paycheck after 2025 or 2026 federal income tax, Social Security (6.2%), Medicare (1.45% + 0.9%), optional state/local tax, and pre-tax 401(k)/HSA deductions.",
  alternates: { canonical: "/take-home-pay-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Take-Home-Paycheck Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "US gross-to-net paycheck estimator with 2025/2026 IRS federal brackets, SSA Social Security wage base, Medicare, state/local tax, and pre-tax payroll deductions.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function TakeHomePayCalculatorPage() {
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
        <span aria-current="page">Take-Home-Paycheck Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Take-Home-Paycheck Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="take-home-pay-calculator.html"
        mobileRailAtContentBreak>
        <TakeHomePayCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Gross-to-net US paycheck formula</h2>
            <p>
              Your net paycheck equals gross pay minus pre-tax retirement/health deductions, federal
              income tax, FICA payroll taxes (Social Security and Medicare), and any state or local
              income taxes.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Federal Income Tax</h3>
                  <p>
                    Pre-tax 401(k) and Section 125 HSA/health deductions reduce your federal
                    adjusted gross income. After subtracting the standard deduction for your filing
                    status, progressive 2025 or 2026 IRS brackets apply.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>FICA (Social Security &amp; Medicare)</h3>
                  <p>
                    Social Security is 6.2% on FICA wages up to the annual SSA wage base ($184,500
                    for 2026; $176,100 for 2025). Medicare is 1.45% on all FICA wages plus 0.9%
                    Additional Medicare Tax above $200,000 ($250,000 MFJ / $125,000 MFS).
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Pay Frequency Division</h3>
                  <p>
                    Annual net pay is divided by 52 (weekly), 26 (bi-weekly), 24 (semi-monthly), 12
                    (monthly), or 1 (annual) to show your per-paycheck take-home amount.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$80,000 salary · Bi-weekly (2026)</h2>
              <div className="example-equation">
                <span>$80,000 − $4,000 401(k) − $1,200 HSA</span>
                <span>− $7,626 fed − $6,028.20 FICA − $3,366 state</span>
                <strong>= $57,779.80 / yr ($2,222.30 / paycheck)</strong>
              </div>
              <p>
                Out of $3,076.92 gross per bi-weekly paycheck, 72.22% is take-home pay after
                pre-tax savings and 21.28% total effective taxes.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Uses IRS Rev. Proc. 2024-40 (2025) / 2025-32 (2026) and SSA OASDI wage bases.</li>
                <li>Section 125 HSA/health deductions reduce FICA wages; traditional 401(k) reduces federal/state taxable income only.</li>
                <li>State and local taxes are modeled as flat effective percentages for quick estimation.</li>
                <li>Planning estimate only—actual W-2 withholding depends on Form W-4 and local rules.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="take-home-pay-calculator.html" />

        <section className="seo-guide" aria-labelledby="paycheck-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">PAYCHECK PLANNING GUIDE</p>
            <h2 id="paycheck-guide-heading">How pre-tax deductions and pay frequency shape take-home pay</h2>
          </div>

          <div className="seo-guide__section">
            <h3>401(k) vs. HSA/Health payroll tax treatment</h3>
            <p>
              Traditional <strong>401(k) Contribution (%)</strong> lowers your federal and most
              state income taxes, but remains subject to Social Security and Medicare (FICA). By
              contrast, employer-sponsored <strong>HSA / Health ($/yr)</strong> premiums under a
              Section 125 cafeteria plan reduce both income tax and FICA wages.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Bi-weekly (26) vs. semi-monthly (24) paychecks</h3>
            <p>
              Bi-weekly pay divides your annual salary into 26 paychecks (every other week, creating
              two &ldquo;three-paycheck&rdquo; months per year), while semi-monthly pay divides
              salary into 24 equal paychecks (twice per month). To model full annual tax liability
              with credits and itemized deductions, use our{" "}
              <Link href="/tax-calculator.html">Income Tax Calculator</Link> or convert hourly wages
              with the <Link href="/salary-calculator.html">Salary Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why is Social Security capped at $184,500 in 2026?</summary>
                <p>
                  The Social Security Administration sets an annual maximum taxable earnings limit
                  ($184,500 for 2026; $176,100 for 2025). Earnings above this cap are not subject
                  to the 6.2% OASDI payroll tax.
                </p>
              </details>
              <details>
                <summary>When does the 0.9% Additional Medicare Tax apply?</summary>
                <p>
                  Medicare&apos;s base 1.45% rate has no wage cap. An extra 0.9% applies to FICA
                  wages above $200,000 for Single/Head of Household, $250,000 for Married Filing
                  Jointly, or $125,000 for Married Filing Separately.
                </p>
              </details>
              <details>
                <summary>Does contributing to a 401(k) reduce my paycheck dollar-for-dollar?</summary>
                <p>
                  No. Because traditional 401(k) contributions are pre-tax for federal income tax,
                  every $100 contributed reduces your take-home pay by less than $100 (for example,
                  $78 if you are in the 22% federal bracket).
                </p>
              </details>
              <details>
                <summary>Are my salary and tax numbers kept private?</summary>
                <p>
                  Yes. All paycheck math runs locally in your browser; nothing is transmitted or
                  stored.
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
              <p>Browse tax, salary, mortgage, loan, and retirement calculators.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your salary and payroll inputs are calculated in this browser and are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
