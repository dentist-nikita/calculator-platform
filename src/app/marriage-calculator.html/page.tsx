import type { Metadata } from "next";
import Link from "next/link";
import { MarriageCalculator } from "@/components/marriage-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Marriage Tax Calculator" },
  description:
    "Estimate your 2025 or 2026 marriage tax bonus or penalty by comparing Married Filing Jointly against filing separately as Single or Head of Household.",
  alternates: { canonical: "/marriage-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Marriage Tax Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "US federal and state marriage tax bonus/penalty calculator for 2025 and 2026 modeling ordinary brackets, qualified dividends/LTCG, NIIT, Additional Medicare Tax, and Child Tax Credit.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function MarriageCalculatorPage() {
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
        <span aria-current="page">Marriage Tax Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Marriage Tax Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="marriage-calculator.html"
        mobileRailAtContentBreak>
        <MarriageCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Why marriage can trigger a tax bonus or a tax penalty</h2>
            <p>
              When two people marry, their incomes are combined on a Married Filing Jointly (MFJ)
              return. Whether that lowers or raises your combined tax bill depends on how your incomes
              compare, your deductions, and which bracket thresholds compress at higher incomes.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>2025 &amp; 2026 Federal Brackets &amp; Deductions</h3>
                  <p>
                    Applies IRS ordinary income brackets, standard deductions ($32,200 MFJ / $16,100
                    Single in 2026), and stacked long-term capital gains / qualified dividend brackets
                    to both separate and joint returns.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Surtaxes &amp; Child Tax Credit Phaseouts</h3>
                  <p>
                    Models the 3.8% Net Investment Income Tax (NIIT) and 0.9% Additional Medicare Tax
                    (which start at $200,000 Single vs. $250,000 MFJ) as well as the $2,000/child Child
                    Tax Credit phaseout ($200,000 Single vs. $400,000 MFJ).
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Net Marriage Bonus or Penalty</h3>
                  <p>
                    Subtracts combined separate tax (Spouse 1 + Spouse 2) from Married Filing Jointly
                    tax. A negative difference is a marriage bonus (savings); a positive difference is a
                    marriage penalty.
                  </p>
                  <code>ΔTax = Tax(MFJ) − [Tax(Spouse 1) + Tax(Spouse 2)]</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$85k + $65k · 2026 · 5% State</h2>
              <div className="example-equation">
                <span>$10,000 pre-tax savings combined</span>
                <span>$32,200 MFJ standard deduction</span>
                <strong>= Bonus / Neutral</strong>
              </div>
              <p>
                For most low- to middle-income couples, MFJ brackets and standard deductions are double
                the Single amounts, so filing jointly either saves tax (when incomes differ) or is
                nearly tax-neutral.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Models federal income tax, stacked LTCG, NIIT, Additional Medicare Tax, CTC, and a flat effective state/local tax rate.</li>
                <li>Does not model FICA/Social Security payroll taxes, EITC, AMT, or state-specific marriage penalties/credits.</li>
                <li>Educational estimate only—consult a CPA or tax software for your exact return.</li>
                <li>Calculations run locally in your browser; no personal income data is transmitted.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="marriage-calculator.html" />

        <section className="seo-guide" aria-labelledby="marriage-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">TAX PLANNING GUIDE</p>
            <h2 id="marriage-guide-heading">When couples see a marriage bonus vs. a marriage penalty</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Income disparity creates a marriage bonus</h3>
            <p>
              When one spouse earns significantly more than the other (or one spouse does not work),
              filing jointly pulls the higher earner&apos;s income into the unused lower brackets and
              doubled standard deduction of the lower-earning spouse. Pre-tax contributions to a 401(k)
              or traditional IRA can further reduce AGI—compare your overall retirement strategy with our{" "}
              <Link href="/annuity-calculator.html">Annuity Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>High-earning dual-income couples and surtax cliffs</h3>
            <p>
              Two high earners with similar salaries can face a marriage penalty because the top 35% and
              37% federal brackets, the 3.8% NIIT ($250,000 MFJ vs. $200,000 Single), and the 0.9%
              Additional Medicare Tax ($250,000 MFJ vs. $200,000 Single) do not double for married
              couples. Head of Household filers with dependents can also lose the larger HoH standard
              deduction upon marrying.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>If we marry on December 31, can we still file as Single?</summary>
                <p>
                  No. Under IRS rules, your marital status on December 31 determines your filing status
                  for the entire tax year. If you are legally married on December 31, you must file as
                  Married Filing Jointly or Married Filing Separately.
                </p>
              </details>
              <details>
                <summary>Is Married Filing Separately the same as filing as Single?</summary>
                <p>
                  No. Married Filing Separately (MFS) has stricter phaseouts and generally cannot claim
                  certain credits. This calculator compares Married Filing Jointly against your pre-marriage
                  status (Single or Head of Household) to measure the tax impact of getting married.
                </p>
              </details>
              <details>
                <summary>How do itemized deductions work when comparing joint vs. separate?</summary>
                <p>
                  If either spouse itemizes, the joint return uses the greater of the MFJ standard
                  deduction or the combined itemized deductions. Note that SALT deduction caps apply at the
                  return level.
                </p>
              </details>
              <details>
                <summary>Why are 2025 and 2026 brackets slightly different?</summary>
                <p>
                  The IRS adjusts federal tax brackets and standard deductions annually for inflation. Use
                  the Tax Year toggle at the top of the calculator to compare 2025 vs. 2026 parameters.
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
              <strong>Tax, Salary &amp; Retirement Calculators</strong>
              <p>Explore income tax, salary, pension, RMD, and retirement planning calculators.</p>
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
