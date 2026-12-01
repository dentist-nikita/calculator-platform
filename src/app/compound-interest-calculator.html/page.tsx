import type { Metadata } from "next";
import Link from "next/link";
import { CompoundInterestCalculator } from "@/components/compound-interest-calculator";
import { PageAdRailLayout } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Compound Interest Calculator" },
  description:
    "Calculate compound interest growth with optional monthly contributions, or convert interest rates (APR) between compounding frequencies and effective annual yield (APY).",
  alternates: { canonical: "/compound-interest-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Compound Interest Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Compound interest growth calculator with optional monthly contributions and equivalent-rate (APY) converter across compounding frequencies.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function CompoundInterestCalculatorPage() {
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
        <span aria-current="page">Compound Interest Calculator</span>
      </nav>

      <header className="page-intro page-intro--tool">
        <div>
          <p className="eyebrow">FINANCE · INVESTMENT</p>
          <h1>Compound Interest Calculator</h1>
          <p>
            Project investment growth with compound interest and optional monthly contributions, or
            convert nominal interest rates (APR) between compounding frequencies and APY.
          </p>
        </div>
        <span className="intro-mark" aria-hidden="true">%</span>
      </header>
      <PageAdRailLayout categoryId="financial" currentPath="compound-interest-calculator.html">

      <CompoundInterestCalculator />

      <div className="content-grid">
        <article className="content-card">
          <p className="eyebrow">HOW IT WORKS</p>
          <h2>Compound interest &amp; APY formulas</h2>
          <p>
            Compound interest earns returns on both your initial principal and previously
            accumulated interest. More frequent compounding increases the effective annual yield
            (APY) for a given nominal APR.
          </p>
          <div className="method-list">
            <section>
              <span className="method-number">01</span>
              <div>
                <h3>Lump-Sum Compound Growth</h3>
                <p>
                  For principal <em>P</em>, nominal rate <em>r</em>, compounding periods per year{" "}
                  <em>n</em>, and years <em>t</em>:
                </p>
                <code>FV = P × (1 + r ÷ n)^(n × t)</code>
              </div>
            </section>
            <section>
              <span className="method-number">02</span>
              <div>
                <h3>Effective Annual Yield (APY)</h3>
                <p>
                  Per Regulation DD (12 CFR Part 1030), APY normalizes any compounding frequency
                  into an equivalent 1-year rate:
                </p>
                <code>APY = (1 + r ÷ n)^n − 1 (or e^r − 1 continuously)</code>
              </div>
            </section>
            <section>
              <span className="method-number">03</span>
              <div>
                <h3>Equivalent Rate Conversion</h3>
                <p>
                  To express an APY in a target compounding frequency with <em>n_out</em> periods
                  per year:
                </p>
                <code>r_target = n_out × [(1 + APY)^(1 ÷ n_out) − 1]</code>
              </div>
            </section>
          </div>
        </article>

        <aside className="side-column">
          <section className="example-card">
            <p className="eyebrow">WORKED EXAMPLE</p>
            <h2>$10,000 + $200/mo · 6% APR</h2>
            <div className="example-equation">
              <span>$10,000 initial · $200/mo</span>
              <span>6.0% APR monthly · 10 yr</span>
              <strong>= $50,969.84 balance</strong>
            </div>
            <p>
              Total deposits equal $34,000.00 and compound interest adds $16,969.84. A 6.0%
              monthly APR corresponds to an effective APY of 6.16778%.
            </p>
          </section>

          <section className="notes-card">
            <h2>Assumptions &amp; limits</h2>
            <ul>
              <li>Assumes a constant nominal interest rate over the entire investment horizon.</li>
              <li>Monthly contributions are modeled at the end of each month.</li>
              <li>Results are deterministic planning projections and do not guarantee market returns.</li>
              <li>Calculations run locally in your browser; no inputs are sent to any server.</li>
            </ul>
          </section>
        </aside>
      </div>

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
            <p>Browse mortgage, interest, investment, retirement, and loan calculators.</p>
          </div>
          <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
            View tools <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <p className="privacy-note">
        <span aria-hidden="true">◎</span> Your financial inputs are calculated in this browser and
        are never sent to a server or ad network.
      </p>
      </PageAdRailLayout>
    </div>
  );
}
