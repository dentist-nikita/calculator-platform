import type { Metadata } from "next";
import Link from "next/link";
import { GdpCalculator } from "@/components/gdp-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "GDP Calculator" },
  description:
    "Calculate Gross Domestic Product (GDP) using either the Expenditure Approach (C + I + G + X − M) or the Resource Cost-Income Approach.",
  alternates: { canonical: "/gdp-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "GDP Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Macroeconomic GDP calculator supporting both the Expenditure and Resource Cost-Income approaches.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function GdpCalculatorPage() {
  return (
    <div className="page-shell inner-page calculator-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/other-calculator.html">Other Calculators</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">GDP Calculator</span>
      </nav>

      <h1 className="calculator-page__title">GDP Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="gdp-calculator.html"
        mobileRailAtContentBreak>
        <GdpCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Two standard macroeconomic GDP approaches</h2>
            <p>
              Gross Domestic Product measures the total market value of final goods and services
              produced within a country&apos;s borders during a period.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Expenditure Approach</h3>
                  <p>Sums final spending across households, businesses, government, and trade:</p>
                  <code>GDP = C + I + G + (X − M)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Resource Cost-Income Approach</h3>
                  <p>
                    Sums factor incomes (National Income) plus indirect taxes, depreciation, and net
                    income of foreigners:
                  </p>
                  <code>GDP = NI + Indirect Taxes + Depreciation + Net Foreign Income</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Expenditure GDP ($ Billions)</h2>
              <div className="example-equation">
                <span>C = $18,500 · I = $4,800 · G = $4,700</span>
                <span>X = $3,000 · M = $3,800 → NX = −$800</span>
                <strong>GDP = $27,200</strong>
              </div>
              <p>
                A trade deficit (imports exceeding exports by $800B) reduces net exports to −$800B,
                resulting in $27,200B total GDP.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Enter all monetary components in the same scale (e.g., billions of USD).</li>
                <li>
                  Net income of foreigners may be negative when domestic residents earn more abroad
                  than foreigners earn domestically.
                </li>
                <li>All calculations run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="gdp-calculator.html" />

        <section className="seo-guide" aria-labelledby="gdp-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">MACROECONOMICS GUIDE</p>
            <h2 id="gdp-guide-heading">
              Comparing Expenditure GDP, Income GDP, and GNP
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Related calculators</h3>
            <p>
              For unit and currency-scale math or percentage breakdowns, explore our{" "}
              <Link href="/percentage-calculator.html">Percentage Calculator</Link> and{" "}
              <Link href="/inflation-calculator.html">Inflation Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why are imports subtracted in the expenditure formula?</summary>
                <p>
                  Personal consumption, investment, and government spending already include imported
                  goods. Subtracting imports (M) ensures GDP counts only domestic production.
                </p>
              </details>
              <details>
                <summary>What is the difference between GDP and GNP?</summary>
                <p>
                  GDP measures output produced within a country&apos;s geographic borders, while
                  Gross National Product (GNP) measures output produced by a country&apos;s
                  residents regardless of location.
                </p>
              </details>
              <details>
                <summary>Should expenditure and income GDP give the same number?</summary>
                <p>
                  In national accounts theory, yes—every dollar spent is a dollar of income earned.
                  In practice, national statistical agencies report a small statistical discrepancy.
                </p>
              </details>
              <details>
                <summary>Is any financial data stored?</summary>
                <p>
                  No. All calculations are performed locally in your browser.
                </p>
              </details>
            </div>
          </div>
        </section>
      </PageAdRailLayout>
    </div>
  );
}
