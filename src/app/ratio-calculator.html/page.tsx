import type { Metadata } from "next";
import Link from "next/link";
import { RatioCalculator } from "@/components/ratio-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Ratio Calculator" },
  description:
    "Solve proportions (A:B = C:D) for any missing term, simplify integer ratios to lowest terms, and enlarge or shrink ratios by any factor.",
  alternates: { canonical: "/ratio-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Ratio Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Solve A:B = C:D proportions, simplify ratios, and scale ratios up or down locally.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function RatioCalculatorPage() {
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
        <span aria-current="page">Ratio Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Ratio Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="ratio-calculator.html"
        mobileRailAtContentBreak>
        <RatioCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Cross-multiplication, GCD simplification, and scaling</h2>
            <p>
              A ratio compares two quantities <em>A : B</em>. Two equal ratios form a proportion{" "}
              <code>A : B = C : D</code>, where the cross-products are equal.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Solving Proportions</h3>
                  <p>
                    Using cross-multiplication (<code>A × D = B × C</code>), any missing term can be
                    found from the other three—for example, <code>D = (B × C) ÷ A</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Simplifying &amp; Scaling</h3>
                  <p>
                    Integer ratios are reduced by their greatest common divisor (GCD). Scaling
                    multiplies (enlarges) or divides (shrinks) both terms by the same positive
                    factor so the proportion stays unchanged.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>3 : 4 = 600 : D</h2>
              <div className="example-equation">
                <span>D = (4 × 600) ÷ 3 = 2,400 ÷ 3</span>
                <span>Unit ratio: 1 : 1.3333 · Decimal: 0.75</span>
                <strong>D = 800 (3 : 4 = 600 : 800)</strong>
              </div>
              <p>
                In scaling mode, shrinking <code>250 : 280</code> by 2.5 yields{" "}
                <code>100 : 112</code> (simplified integer ratio <code>25 : 28</code>).
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Zero denominators in cross-multiplication are rejected with an inline error.</li>
                <li>Simplify &amp; Scale mode requires positive terms and a positive scale factor.</li>
                <li>GCD simplification applies when both terms are integers; unit ratio (1 : x) is always shown.</li>
                <li>All calculations run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="ratio-calculator.html" />

        <section className="seo-guide" aria-labelledby="ratio-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">PROPORTION GUIDE</p>
            <h2 id="ratio-guide-heading">
              Aspect ratios, recipes, and map scales in everyday math
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Keeping proportions intact when resizing</h3>
            <p>
              Whether you are resizing a 16:9 video frame, scaling a recipe, or converting a map
              scale, multiplying or dividing both sides of a ratio by the same factor preserves its
              relative balance. To convert ratios into percentages or fractions, see our{" "}
              <Link href="/percent-calculator.html">Percentage Calculator</Link> and{" "}
              <Link href="/fraction-calculator.html">Fraction Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>How do I simplify a ratio like 250 : 280?</summary>
                <p>
                  Divide both numbers by their greatest common divisor (10). That gives{" "}
                  <code>25 : 28</code>, which has no common factor greater than 1.
                </p>
              </details>
              <details>
                <summary>What is a unit ratio?</summary>
                <p>
                  A unit ratio expresses the relationship with the first term normalized to 1 (
                  <code>1 : B/A</code>), making it easy to compare ratios with different bases.
                </p>
              </details>
              <details>
                <summary>Can I solve for A, B, or C instead of D?</summary>
                <p>
                  Yes. Use the &ldquo;Solve for term&rdquo; dropdown in proportion mode to solve
                  for any of the four positions.
                </p>
              </details>
              <details>
                <summary>How are part percentages calculated from A : B?</summary>
                <p>
                  The total is <code>A + B</code>, so part A is <code>A ÷ (A + B) × 100%</code> and
                  part B is <code>B ÷ (A + B) × 100%</code>.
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
            <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">:</span>
            <div>
              <strong>Math Calculators</strong>
              <p>Explore fraction, percentage, and scientific calculators.</p>
            </div>
            <Link href="/math" aria-label="Browse math calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your ratio calculations run locally in this browser.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
