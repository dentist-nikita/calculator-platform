import type { Metadata } from "next";
import Link from "next/link";
import { NumberSequenceCalculator } from "@/components/number-sequence-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Number Sequence Calculator" },
  description:
    "Calculate the n-th term and cumulative sum of arithmetic, geometric, and Fibonacci number sequences with a step-by-step term table.",
  alternates: { canonical: "/number-sequence-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Number Sequence Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Compute the n-th term, cumulative sum, and term list for arithmetic, geometric, and Fibonacci sequences.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function NumberSequenceCalculatorPage() {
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
        <span aria-current="page">Number Sequence Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Number Sequence Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="number-sequence-calculator.html"
        mobileRailAtContentBreak>
        <NumberSequenceCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Arithmetic, geometric, and Fibonacci formulas</h2>
            <p>
              A number sequence is an ordered list of terms defined by a starting value and a
              recurrence rule. Switching modes applies the closed-form or exact integer recurrence
              for each sequence family.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Arithmetic Sequence</h3>
                  <p>
                    Each term increases by a constant common difference <em>d</em>:
                  </p>
                  <code>aₙ = a₁ + (n − 1)d · Sₙ = (n ÷ 2)(a₁ + aₙ)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Geometric Sequence</h3>
                  <p>
                    Each term is multiplied by a constant common ratio <em>r</em>:
                  </p>
                  <code>aₙ = a₁ · rⁿ⁻¹ · Sₙ = a₁(1 − rⁿ) ÷ (1 − r) for r ≠ 1</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Fibonacci Sequence</h3>
                  <p>
                    Starting from <em>F₀ = 0</em> and <em>F₁ = 1</em>, every subsequent term equals
                    the sum of the two preceding terms using exact <code>BigInt</code> arithmetic:
                  </p>
                  <code>Fₙ = Fₙ₋₁ + Fₙ₋₂</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Arithmetic: a₁ = 2, d = 5, n = 20</h2>
              <div className="example-equation">
                <span>a₂₀ = 2 + (20 − 1) × 5 = 97</span>
                <span>S₂₀ = (20 ÷ 2) × (2 + 97)</span>
                <strong>a₂₀ = 97 · S₂₀ = 990</strong>
              </div>
              <p>
                The 20th term is 97, and adding all 20 terms from 2 through 97 gives 990.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Arithmetic and Fibonacci support up to n = 500; geometric supports n = 200.</li>
                <li>Fibonacci uses 0-based indexing (F₀ = 0, F₁ = 1, F₁₀ = 55) with exact integers.</li>
                <li>Geometric sequences overflow protection rejects non-finite results.</li>
                <li>All calculations run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="number-sequence-calculator.html" />

        <section className="seo-guide" aria-labelledby="seq-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">SEQUENCE GUIDE</p>
            <h2 id="seq-guide-heading">Choosing the right sequence model</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Linear growth vs. exponential scaling</h3>
            <p>
              <strong>Arithmetic sequences</strong> model constant step changes such as fixed
              savings deposits or linear seating rows. <strong>Geometric sequences</strong> model
              multiplicative growth or decay—closely related to compound interest and exponential
              rates. You can explore general powers and roots with our{" "}
              <Link href="/scientific-calculator.html">Scientific Calculator</Link> or descriptive
              summaries in the <Link href="/statistics-calculator.html">Statistics Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Can the common difference or ratio be negative?</summary>
                <p>
                  Yes. A negative common difference produces a decreasing arithmetic sequence, and a
                  negative common ratio produces a geometric sequence that alternates in sign.
                </p>
              </details>
              <details>
                <summary>What happens in a geometric sequence when r = 1?</summary>
                <p>
                  Every term equals a₁, and the sum of n terms simplifies to n × a₁ instead of
                  dividing by (1 − r).
                </p>
              </details>
              <details>
                <summary>Is Fibonacci 0-indexed or 1-indexed here?</summary>
                <p>
                  It uses standard 0-based indexing where F₀ = 0, F₁ = 1, F₂ = 1, and F₁₀ = 55.
                </p>
              </details>
              <details>
                <summary>Why are only the first 25 rows shown in the table?</summary>
                <p>
                  Limiting the preview table to 25 rows keeps the page fast and readable while still
                  computing the exact n-th term and full sum for any allowed n.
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
            <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">∑</span>
            <div>
              <strong>Math Calculators</strong>
              <p>Browse statistics, probability, and scientific calculators.</p>
            </div>
            <Link href="/math" aria-label="Browse math calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> All sequence calculations run locally in your browser.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
