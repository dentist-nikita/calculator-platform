import type { Metadata } from "next";
import Link from "next/link";
import { RootCalculator } from "@/components/root-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Root Calculator" },
  description:
    "Compute principal square roots, real cube roots, and general nth roots with instant exactness checks, fractional exponent equivalents, and negative odd-root support.",
  alternates: { canonical: "/root-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Root Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Calculate principal square roots, cube roots, and general nth roots in real numbers with exact integer verification.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function RootCalculatorPage() {
  return (
    <div className="page-shell inner-page calculator-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/math">Math</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Root Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Root Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="root-calculator.html"
        mobileRailAtContentBreak>
        <RootCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Principal square, cube &amp; nth roots</h2>
            <p>
              An <em>n</em>th root of a number <code>x</code> is a value <code>r</code> such that{" "}
              <code>rⁿ = x</code>. In real arithmetic, roots correspond to raising the radicand to
              the reciprocal fractional exponent <code>1/n</code>.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Non-negative radicands</h3>
                  <p>
                    For any <code>x ≥ 0</code> and positive integer <code>n</code>, the principal
                    real root is unique and non-negative:
                  </p>
                  <code>ⁿ√x = x^(1/n)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Negative radicands &amp; root parity</h3>
                  <p>
                    When <code>x &lt; 0</code> and <code>n</code> is odd (such as cube roots), a
                    unique real root exists and carries the negative sign. When <code>n</code> is
                    even, no real root exists.
                  </p>
                  <code>∛(−27) = −(27^(1/3)) = −3</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Exactness verification</h3>
                  <p>
                    After computing the root in double-precision arithmetic, the calculator checks
                    whether <code>round(r)ⁿ === x</code> so perfect squares, cubes, and powers are
                    labeled exact.
                  </p>
                  <code>⁴√81 = 3 (exact because 3⁴ = 81)</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">QUICK EXAMPLE</p>
              <h2>⁴√81 and ∛(−27)</h2>
              <div className="example-equation">
                <span>⁴√81 = 81^(1/4)</span>
                <strong>= 3 (exact)</strong>
                <span>∛(−27) = −(27^(1/3))</span>
                <strong>= −3 (exact)</strong>
              </div>
              <p>
                Because <code>3⁴ = 81</code> and <code>(−3)³ = −27</code>, both roots are exact
                integers with zero rounding error.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Radicands must be finite real numbers between −10¹⁵ and 10¹⁵.</li>
                <li>Root index <code>n</code> in nth-root mode must be an integer from 1 to 1,000.</li>
                <li>Even roots of negative numbers are rejected because they require complex numbers.</li>
                <li>Non-integer roots are rounded up to 10 decimal places for display.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="root-calculator.html" />

        <section className="seo-guide" aria-labelledby="root-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">ROOT GUIDE</p>
            <h2 id="root-guide-heading">Understanding principal roots, fractional exponents &amp; negative inputs</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Principal root vs. both square roots</h3>
            <p>
              Every positive number has two real square roots (for example, both <code>12</code>{" "}
              and <code>−12</code> square to <code>144</code>). By mathematical convention, the
              radical symbol <code>√144</code> denotes the <strong>principal</strong> (non-negative)
              root <code>12</code>. If you are solving a quadratic equation <code>x² = 144</code>,
              remember to consider both <code>±12</code>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Why odd roots accept negative numbers</h3>
            <p>
              Multiplying a negative number by itself an odd number of times keeps the result
              negative (<code>(−2)⁵ = −32</code>). By contrast, multiplying any real number by
              itself an even number of times always yields a non-negative result, so{" "}
              <code>√(−16)</code> or <code>⁴√(−16)</code> has no solution on the real number line.
            </p>
            <p>
              Need to raise a number to a positive, negative, or fractional power? Try our{" "}
              <Link href="/exponent-calculator.html">Exponent Calculator</Link> or solve second-degree
              equations with the <Link href="/quadratic-formula-calculator.html">Quadratic Formula Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is the square root of 0?</summary>
                <p>
                  The principal square root (and any positive integer root) of <code>0</code> is{" "}
                  <code>0</code>, because <code>0ⁿ = 0</code> for every integer <code>n ≥ 1</code>.
                </p>
              </details>
              <details>
                <summary>Why does the calculator reject √(−16)?</summary>
                <p>
                  This tool computes real-valued roots. Even roots of negative numbers produce
                  imaginary or complex numbers (such as <code>4i</code>), which are outside the real
                  number domain.
                </p>
              </details>
              <details>
                <summary>How are roots related to fractional exponents?</summary>
                <p>
                  Taking the <code>n</code>th root of <code>x</code> is equivalent to raising{" "}
                  <code>x</code> to the power <code>1/n</code>. For example,{" "}
                  <code>⁴√81 = 81^(0.25) = 3</code>.
                </p>
              </details>
              <details>
                <summary>Can I enter decimals or scientific notation as the radicand?</summary>
                <p>
                  Yes. You can enter integers, decimals (such as <code>0.0625</code>), or
                  scientific notation (such as <code>1.44e6</code>) up to <code>±1e15</code>.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="related-section" aria-labelledby="related-heading">
          <div className="section-heading section-heading--simple">
            <div>
              <p className="eyebrow">KEEP EXPLORING</p>
              <h2 id="related-heading">Related math tools</h2>
            </div>
          </div>
          <div className="related-card">
            <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">
              ∑
            </span>
            <div>
              <strong>Math Calculators</strong>
              <p>Browse the math tools currently available.</p>
            </div>
            <Link href="/math" aria-label="Browse math calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your inputs are calculated in this browser and are not
          sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
