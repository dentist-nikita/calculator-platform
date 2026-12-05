import type { Metadata } from "next";
import Link from "next/link";
import { InflationCalculator } from "@/components/inflation-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Inflation Calculator" },
  description:
    "Calculate historical US dollar purchasing power from 1913 to 2025 using official BLS CPI-U annual averages, or project future inflation with a flat annual rate.",
  alternates: { canonical: "/inflation-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Inflation Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "US inflation and purchasing power calculator with official BLS CPI-U annual average index (1913–2025) and forward flat-rate projection mode.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function InflationCalculatorPage() {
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
        <span aria-current="page">Inflation Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Inflation Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="inflation-calculator.html"
        mobileRailAtContentBreak>
        <InflationCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>CPI-U index ratio &amp; compound inflation</h2>
            <p>
              Inflation erodes the purchasing power of a currency over time. In Historical CPI-U
              mode, the calculator compares official U.S. Bureau of Labor Statistics (BLS) Consumer
              Price Index annual averages between two years. In Forward Flat-Rate mode, it
              compounds a constant annual rate.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Historical CPI-U Adjustment</h3>
                  <p>
                    Multiply your starting amount by the ratio of the end year&apos;s CPI-U index
                    to the start year&apos;s CPI-U index (1982–84 = 100):
                  </p>
                  <code>Adjusted Value = Amount × (CPI_end ÷ CPI_start)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Forward Compound Projection</h3>
                  <p>
                    Project future equivalent cost and future purchasing power for an annual rate{" "}
                    <em>r</em> over <em>t</em> years:
                  </p>
                  <code>Future Cost = Amount × (1 + r)^t · Purchasing Power = Amount ÷ (1 + r)^t</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Cumulative &amp; Annualized Rates</h3>
                  <p>
                    Cumulative inflation measures total percentage change across the full span,
                    while the average annual rate expresses the equivalent geometric yearly rate.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$100 in 2015 → 2025 (BLS CPI-U)</h2>
              <div className="example-equation">
                <span>2015 CPI-U: 237.017</span>
                <span>2025 CPI-U: 321.943</span>
                <strong>= $135.83 (+35.83% · 3.11%/yr)</strong>
              </div>
              <p>
                Goods and services that cost $100.00 on average in 2015 cost $135.83 in 2025,
                reflecting a 3.11% compound annual inflation rate.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Historical series uses BLS CPI-U U.S. City Average, All Items, Annual Average (CUUR0000SA0, 1913–2025).</li>
                <li>Annual averages smooth out month-to-month seasonal price swings.</li>
                <li>Forward projections assume a constant annual rate; actual future inflation varies.</li>
                <li>Calculations run locally in your browser with zero external requests.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="inflation-calculator.html" />

        <section className="seo-guide" aria-labelledby="inflation-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">PURCHASING POWER GUIDE</p>
            <h2 id="inflation-guide-heading">Using historical CPI data and forward inflation rates</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Comparing dollars across decades</h3>
            <p>
              Selecting any pair of years from 1913 to 2025 in <strong>Historical US CPI-U</strong>{" "}
              mode works both forward (e.g., 1980 to 2025) and backward (e.g., 2025 to 1980).
              Forward comparisons show how many today&apos;s dollars match past purchasing power;
              backward comparisons show what today&apos;s dollar would have bought in an earlier era.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Planning for inflation in savings and investments</h3>
            <p>
              In <strong>Forward Flat Rate</strong> mode, a 3% annual inflation rate reduces the
              purchasing power of $100 to $74.41 over 10 years. To model investment growth that
              outpaces inflation, pair this tool with our{" "}
              <Link href="/compound-interest-calculator.html">Compound Interest Calculator</Link> or{" "}
              <Link href="/investment-calculator.html">Investment Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What does CPI-U (1982–84 = 100) mean?</summary>
                <p>
                  CPI-U is the Consumer Price Index for All Urban Consumers published by the U.S.
                  Bureau of Labor Statistics. Its reference base period of 1982–1984 is set equal
                  to 100, so an index of 321.943 in 2025 means consumer prices are roughly 3.22
                  times the 1982–1984 average.
                </p>
              </details>
              <details>
                <summary>Why is 2025 the latest historical year in the CPI-U table?</summary>
                <p>
                  Annual average CPI-U (BLS period M13) is finalized after all 12 monthly readings
                  for a calendar year are published. Use Forward Flat Rate mode to project beyond
                  2025.
                </p>
              </details>
              <details>
                <summary>Can inflation be negative (deflation)?</summary>
                <p>
                  Yes. In Historical US CPI-U mode, periods such as 1920–1922, 1930–1933, and 2009
                  show negative cumulative or year-over-year changes reflecting deflation.
                </p>
              </details>
              <details>
                <summary>Does CPI-U measure my personal cost of living?</summary>
                <p>
                  CPI-U tracks a broad national urban basket of goods and services. Your personal
                  inflation rate can be higher or lower depending on housing, healthcare, education,
                  and local prices.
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
              <p>Browse inflation, currency, compound interest, retirement, and tax calculators.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your inflation inputs are calculated in this browser and are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
