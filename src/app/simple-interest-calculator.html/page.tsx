import type { Metadata } from "next";
import Link from "next/link";
import { SimpleInterestCalculator } from "@/components/simple-interest-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Simple Interest Calculator" },
  description:
    "Calculate simple interest, ending balance, principal, interest rate, or term using I = P × r × t with an annual interest schedule.",
  alternates: { canonical: "/simple-interest-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Simple Interest Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Simple interest calculator solving for end balance, principal, interest rate, or term with per-year or per-month rate options.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function SimpleInterestCalculatorPage() {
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
        <span aria-current="page">Simple Interest Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Simple Interest Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="simple-interest-calculator.html"
        mobileRailAtContentBreak>
        <SimpleInterestCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Simple interest formula (I = P × r × t)</h2>
            <p>
              Unlike compound interest, simple interest is calculated strictly on the original
              principal <em>P</em>—earned interest never earns additional interest.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Interest &amp; End Balance</h3>
                  <p>For principal <em>P</em>, annual decimal rate <em>r</em>, and years <em>t</em>:</p>
                  <code>I = P × r × t · A = P + I = P × (1 + r × t)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Solving for Principal, Rate, or Term</h3>
                  <p>Rearranging the linear identity solves any missing parameter directly:</p>
                  <code>P = A ÷ (1 + r × t) · r = (A − P) ÷ (P × t) · t = (A − P) ÷ (P × r)</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$20,000 · 3%/yr · 10 years</h2>
              <div className="example-equation">
                <span>I = $20,000 × 0.03 × 10</span>
                <span>= $6,000.00 interest</span>
                <strong>End balance = $26,000.00</strong>
              </div>
              <p>
                Each year earns a flat $600.00 (3% of $20,000), accumulating $6,000.00 over 10
                years.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Interest accrues only on the initial principal with no compounding.</li>
                <li>Monthly rate inputs are annualized as 12 × monthly rate.</li>
                <li>Calculations run locally in your browser; no inputs are transmitted.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="simple-interest-calculator.html" />

        <section className="seo-guide" aria-labelledby="si-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">DOMAIN GUIDE &amp; FAQ</p>
            <h2 id="si-guide-heading">Simple interest vs. compound interest</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Where simple interest is used in practice</h3>
            <p>
              Simple interest is commonly used for short-term personal notes, Treasury bills,
              certain auto loans (where interest accrues daily on the remaining principal balance),
              and non-compounding promissory notes. Savings accounts and CDs typically use{" "}
              <Link href="/compound-interest-calculator.html">compound interest</Link> instead.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>How much less does simple interest earn than compound interest?</summary>
                <p>
                  On $20,000 at 3% for 10 years, simple interest earns $6,000.00 ($26,000.00
                  balance), whereas annual compounding earns $6,878.33 ($26,878.33 balance).
                </p>
              </details>
              <details>
                <summary>Can I enter a monthly interest rate?</summary>
                <p>
                  Yes. Change Rate Basis to &ldquo;Per month&rdquo; and enter the monthly rate (for
                  example, 0.5% per month equals 6% per year).
                </p>
              </details>
              <details>
                <summary>What if I enter 0% interest?</summary>
                <p>
                  Total simple interest is $0.00 and the end balance equals the principal.
                </p>
              </details>
              <details>
                <summary>Why must End Balance be at least Principal when solving for Rate or Term?</summary>
                <p>
                  This calculator models non-negative interest rates (0% or higher), so the ending
                  balance cannot be lower than the starting principal.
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
              <p>Compare simple interest, compound interest, CDs, and TVM calculators.</p>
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
