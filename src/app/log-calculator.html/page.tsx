import type { Metadata } from "next";
import Link from "next/link";
import { LogCalculator } from "@/components/log-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Log Calculator" },
  description:
    "Calculate common logarithms (base 10), natural logarithms (base e), binary logarithms (base 2), or any custom base > 0 (base ≠ 1).",
  alternates: { canonical: "/log-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Log Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Evaluate base-10, natural (base e), base-2, and custom-base logarithms locally in your browser.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function LogCalculatorPage() {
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
        <span aria-current="page">Log Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Log Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="log-calculator.html"
        mobileRailAtContentBreak>
        <LogCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Logarithms and the change-of-base formula</h2>
            <p>
              The logarithm <code>log_b(x) = y</code> answers: &ldquo;To what power must base{" "}
              <em>b</em> be raised to equal <em>x</em>?&rdquo; Equivalently, <code>bʸ = x</code>.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Common, Natural &amp; Binary Logs</h3>
                  <p>
                    Base 10 (<code>log₁₀</code>), base <em>e</em> (<code>ln</code>), and base 2 (
                    <code>log₂</code>) are evaluated using dedicated IEEE-754 math functions for
                    maximum accuracy.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Change-of-Base Identity</h3>
                  <p>
                    For any custom base <em>b &gt; 0</em> with <em>b ≠ 1</em>, the calculator uses
                    the exact change-of-base identity:
                  </p>
                  <code>log_b(x) = ln(x) ÷ ln(b)</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>log₅(125) and log₁₀(100)</h2>
              <div className="example-equation">
                <span>log₁₀(100) = 2 because 10² = 100</span>
                <span>log₅(125) = ln(125) ÷ ln(5)</span>
                <strong>log₅(125) = 3 (since 5³ = 125)</strong>
              </div>
              <p>
                Every calculation also shows <code>log₁₀(x)</code>, <code>ln(x)</code>, and{" "}
                <code>log₂(x)</code> side by side.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Argument <em>x</em> must be strictly greater than 0 for real logarithms.</li>
                <li>Base <em>b</em> must be strictly greater than 0 and cannot equal 1.</li>
                <li>Supports finite inputs up to 10¹⁵.</li>
                <li>All calculations run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="log-calculator.html" />

        <section className="seo-guide" aria-labelledby="log-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">LOGARITHM GUIDE</p>
            <h2 id="log-guide-heading">
              Essential log laws and when to use base 10, base e, or base 2
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Choosing the right logarithm base</h3>
            <p>
              Use <strong>base 10</strong> for pH, decibels, and Richter scales;{" "}
              <strong>base e</strong> (natural log) for continuous compounding and radioactive decay
              (see our <Link href="/half-life-calculator.html">Half-Life Calculator</Link>); and{" "}
              <strong>base 2</strong> for information entropy and binary tree depth. For the inverse
              operation, use our <Link href="/exponent-calculator.html">Exponent Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why is log(0) or log of a negative number undefined here?</summary>
                <p>
                  No real power of a positive base <em>b</em> can produce 0 or a negative number, so
                  real logarithms require <em>x &gt; 0</em>.
                </p>
              </details>
              <details>
                <summary>Why can&apos;t the logarithm base be 1?</summary>
                <p>
                  Because <code>1ʸ = 1</code> for every exponent <em>y</em>, base 1 cannot uniquely
                  represent any number other than 1, and <code>ln(1) = 0</code> causes division by
                  zero.
                </p>
              </details>
              <details>
                <summary>What is log_b(1) for any valid base?</summary>
                <p>
                  Always 0, because <code>b⁰ = 1</code> for every positive base <em>b</em>.
                </p>
              </details>
              <details>
                <summary>Can a logarithm be negative?</summary>
                <p>
                  Yes. Whenever <code>0 &lt; x &lt; 1</code> (with <em>b &gt; 1</em>),{" "}
                  <code>log_b(x)</code> is negative—for example, <code>log₁₀(0.01) = −2</code>.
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
            <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">ln</span>
            <div>
              <strong>Math Calculators</strong>
              <p>Explore exponent, half-life, and scientific calculators.</p>
            </div>
            <Link href="/math" aria-label="Browse math calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your logarithm values are computed locally in this
          browser.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
