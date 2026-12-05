import type { Metadata } from "next";
import Link from "next/link";
import { CdCalculator } from "@/components/cd-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "CD Calculator" },
  description:
    "Calculate Certificate of Deposit (CD) maturity balance, effective APY, total interest earned, and after-tax yield with daily, monthly, quarterly, or annual compounding.",
  alternates: { canonical: "/cd-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "CD Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Certificate of Deposit calculator with compounding frequency selection (APY/APR), partial-year terms, marginal tax impact, and an accumulation schedule.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function CdCalculatorPage() {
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
        <span aria-current="page">CD Calculator</span>
      </nav>

      <h1 className="calculator-page__title">CD Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="cd-calculator.html"
        mobileRailAtContentBreak>
        <CdCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How Certificate of Deposit (CD) interest and APY work</h2>
            <p>
              A Certificate of Deposit locks in a fixed interest rate for a set term in exchange for
              higher yields than most standard savings accounts. Your maturity payout depends on the
              initial deposit, compounding frequency, term length, and marginal income tax rate.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Discrete Compounding Formula</h3>
                  <p>
                    For annual, semiannual, quarterly, monthly, or daily compounding with{" "}
                    <code>n</code> periods per year over <code>t</code> years:{" "}
                    <code>A = P × (1 + r ÷ n)^(n × t)</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Effective Annual Yield (APY)</h3>
                  <p>
                    APY converts any nominal APR and compounding frequency into an equivalent
                    one-year return: <code>APY = (1 + r ÷ n)^n − 1</code> (or{" "}
                    <code>e^r − 1</code> for continuous compounding).
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>After-Tax Interest Estimate</h3>
                  <p>
                    CD interest is generally taxed as ordinary income in the year it is credited.
                    Applying your marginal tax rate <code>τ</code> estimates{" "}
                    <code>After-Tax Interest = Pre-Tax Interest × (1 − τ)</code>.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$10,000 CD · 5.00% APY · 3 Years</h2>
              <div className="example-equation">
                <span>$10,000 × (1 + 0.05)^3</span>
                <span>Pre-tax interest = $1,576.25</span>
                <strong>= $11,576.25</strong>
              </div>
              <p>
                At 5.00% APY over 3 years, a $10,000 deposit grows to $11,576.25 before taxes. If
                your marginal tax rate is 22%, estimated taxes total $346.78, leaving $1,229.48 in
                after-tax interest.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Assumes the CD is held to maturity with no early withdrawal penalties.</li>
                <li>When &ldquo;Annually (APY)&rdquo; is selected, the entered rate equals the APY.</li>
                <li>Tax calculation assumes taxes are paid from outside cash rather than deducted from the CD principal.</li>
                <li>All calculations run locally in your browser; no deposit data is stored or transmitted.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="cd-calculator.html" />

        <section className="seo-guide" aria-labelledby="cd-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">CD PLANNING GUIDE</p>
            <h2 id="cd-guide-heading">Comparing APY, CD ladders, and tax impact</h2>
          </div>

          <div className="seo-guide__section">
            <h3>APY vs. APR: compare offers on equal footing</h3>
            <p>
              Banks advertise CDs by their <strong>Annual Percentage Yield (APY)</strong> because APY
              already accounts for compounding frequency. A 4.88% nominal APR compounded monthly
              produces roughly a 5.00% APY. Always compare APY—not nominal APR—when shopping across
              banks or credit unions.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Building a CD ladder and comparing alternatives</h3>
            <p>
              Splitting a lump sum across staggered maturities (for example 1-year, 2-year, and
              3-year CDs) preserves periodic liquidity while capturing longer-term rates. To model
              ongoing monthly deposits, try our{" "}
              <Link href="/compound-interest-calculator.html">Compound Interest Calculator</Link> or
              compare fixed-income yields with the{" "}
              <Link href="/bond-calculator.html">Bond Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is the difference between APY and interest rate (APR)?</summary>
                <p>
                  The interest rate (APR) is the base annual rate before compounding. APY includes
                  the effect of compounding within the year, so APY is higher than APR whenever
                  interest compounds more than once per year.
                </p>
              </details>
              <details>
                <summary>Are CDs FDIC or NCUA insured?</summary>
                <p>
                  CDs issued by FDIC-insured banks or NCUA-insured credit unions are typically
                  insured up to $250,000 per depositor, per insured institution, per ownership
                  category.
                </p>
              </details>
              <details>
                <summary>How is CD interest taxed?</summary>
                <p>
                  In the U.S., CD interest in a taxable account is generally taxed as ordinary
                  income in the year it is credited (reported on Form 1099-INT), even if you do not
                  withdraw it until maturity.
                </p>
              </details>
              <details>
                <summary>What happens if I withdraw from a CD early?</summary>
                <p>
                  Most standard CDs charge an early withdrawal penalty—often 3 to 12 months of
                  interest depending on the term. No-penalty CDs and brokered CDs have different
                  liquidity rules.
                </p>
              </details>
            </div>
          </div>
        </section>
      </PageAdRailLayout>
    </div>
  );
}
