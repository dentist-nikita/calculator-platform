import type { Metadata } from "next";
import Link from "next/link";
import { RentCalculator } from "@/components/rent-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Rent Calculator - How Much Rent Can I Afford?" },
  description:
    "Estimate how much monthly rent you can afford based on your pre-tax income and existing monthly debt using the 30% housing and 28/36 DTI guidelines.",
  alternates: { canonical: "/rent-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Rent Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Rent affordability calculator applying the 30% gross income rule and 36% back-end debt-to-income ceiling.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function RentCalculatorPage() {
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
        <span aria-current="page">Rent Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Rent Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="rent-calculator.html"
        mobileRailAtContentBreak>
        <RentCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How affordable rent is calculated</h2>
            <p>
              Housing affordability benchmarks balance your gross monthly income against existing debt
              obligations so rent does not crowd out taxes, utilities, groceries, or savings.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>30% Gross Income Guideline</h3>
                  <p>
                    The widely used U.S. Department of Housing and Urban Development (HUD) benchmark
                    recommends spending no more than 30% of gross monthly income on rent and basic
                    housing costs.
                  </p>
                  <code>Rent_30% = 0.30 × GrossMonthlyIncome</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>36% Debt-to-Income (DTI) Ceiling</h3>
                  <p>
                    When you carry student loans, auto payments, or credit card minimums, total monthly
                    debt plus rent should generally stay at or below 36% of gross income:
                  </p>
                  <code>Rent_DTI = max(0, 0.36 × GrossMonthlyIncome − MonthlyDebt)</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Recommended Target</h3>
                  <p>
                    The calculator takes the lower of the 30% guideline and your 36% DTI ceiling, while
                    also displaying a conservative 25%–28% range for stronger savings flexibility.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$80,000/yr income · $0 debt</h2>
              <div className="example-equation">
                <span>$6,666.67 / mo gross</span>
                <span>30% housing guideline</span>
                <strong>= $2,000.00 / mo</strong>
              </div>
              <p>
                With $0 in monthly debt, the recommended max rent is $2,000/mo, with a comfortable
                25%–28% target between $1,666.67 and $1,866.67 per month.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Uses gross (pre-tax) income, matching how most US landlords evaluate 3x rent-to-income requirements.</li>
                <li>Does not deduct federal/state income taxes, utilities, renters insurance, or parking fees.</li>
                <li>In high-cost cities, renters sometimes stretch to 40% of gross income if debt is zero.</li>
                <li>Calculations run locally in your browser; no income or debt figures leave your device.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="rent-calculator.html" />

        <section className="seo-guide" aria-labelledby="rent-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">RENTER&apos;S GUIDE</p>
            <h2 id="rent-guide-heading">Understanding landlord income rules, utilities, and rent vs. buy</h2>
          </div>

          <div className="seo-guide__section">
            <h3>The 40x rent rule and 30% guideline</h3>
            <p>
              Many US property managers require annual gross income of at least 36× to 40× the monthly
              rent (roughly 2.5× to 3× monthly rent). For example, a $2,000/month apartment typically
              requires $6,000/month ($72,000/year) to $6,667/month ($80,000/year) in gross income.
              If you have significant monthly debt, check your overall debt load with our{" "}
              <Link href="/debt-ratio-calculator.html">Debt-to-Income Ratio Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Budgeting beyond base rent</h3>
            <p>
              Remember to factor in electricity, gas, internet, trash, parking, pet rent, and renters
              insurance when comparing apartments. If you are weighing whether to renew a lease or
              purchase a home, compare long-term costs with the{" "}
              <Link href="/real-estate-calculator.html">Real Estate Calculator</Link> and{" "}
              <Link href="/down-payment-calculator.html">Down Payment Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Should I calculate rent affordability on gross or net income?</summary>
                <p>
                  Landlords and the standard 30% HUD benchmark use gross (pre-tax) income. However, if
                  you live in a high-tax state or contribute heavily to retirement, targeting 25% of
                  gross income (or 30% of take-home pay) provides a safer cash-flow cushion.
                </p>
              </details>
              <details>
                <summary>How does existing debt affect how much rent I can afford?</summary>
                <p>
                  Under the 36% back-end debt-to-income rule, every dollar of monthly car, student loan,
                  or credit card payments reduces the amount of rent you can comfortably carry without
                  straining your monthly budget.
                </p>
              </details>
              <details>
                <summary>What if I share an apartment with a roommate or partner?</summary>
                <p>
                  Enter your combined household pre-tax income and combined monthly debt payments to
                  estimate your total affordable rent, then divide the result according to your split
                  agreement.
                </p>
              </details>
              <details>
                <summary>Are utilities included in the 30% rent rule?</summary>
                <p>
                  Historically, the 30% benchmark covers rent plus essential utilities (heat, water,
                  electricity). If utilities are billed separately, aim slightly below the 30% cap on
                  base rent alone.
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
              <p>Explore mortgage, affordability, debt-to-income, and budgeting tools.</p>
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
