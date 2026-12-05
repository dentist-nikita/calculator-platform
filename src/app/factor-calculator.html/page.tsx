import type { Metadata } from "next";
import Link from "next/link";
import { FactorCalculator } from "@/components/factor-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Factor Calculator" },
  description:
    "List all positive factors, factor pairs, prime factorization, and prime/composite classification for any positive integer up to 10,000,000.",
  alternates: { canonical: "/factor-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Factor Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Find all positive divisors, factor pairs, and the prime factorization of a positive integer.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function FactorCalculatorPage() {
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
        <span aria-current="page">Factor Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Factor Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="factor-calculator.html"
        mobileRailAtContentBreak>
        <FactorCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Finding factor pairs &amp; prime factorization</h2>
            <p>
              A positive integer <code>d</code> is a <strong>factor</strong> (or divisor) of{" "}
              <code>n</code> if dividing <code>n</code> by <code>d</code> leaves a remainder of{" "}
              <code>0</code>.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Symmetric factor pairs up to √n</h3>
                  <p>
                    Whenever <code>d</code> divides <code>n</code>, its partner <code>n ÷ d</code>{" "}
                    also divides <code>n</code>. Checking integers from <code>1</code> up to{" "}
                    <code>⌊√n⌋</code> finds every factor pair without scanning all the way to{" "}
                    <code>n</code>.
                  </p>
                  <code>120 = 1×120 = 2×60 = 3×40 = 4×30 = 5×24 = 6×20 = 8×15 = 10×12</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Prime factorization</h3>
                  <p>
                    By the Fundamental Theorem of Arithmetic, every integer greater than{" "}
                    <code>1</code> has a unique prime-power decomposition:
                  </p>
                  <code>120 = 2³ × 3 × 5</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Counting total factors from exponents</h3>
                  <p>
                    If <code>n = p₁^a₁ × p₂^a₂ × …</code>, the total number of positive factors is{" "}
                    <code>(a₁ + 1)(a₂ + 1)…</code>. For <code>120</code>,{" "}
                    <code>(3 + 1)(1 + 1)(1 + 1) = 16</code>.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">QUICK EXAMPLE</p>
              <h2>Factors of 120</h2>
              <div className="example-equation">
                <span>120 ÷ 2 = 60 → 60 ÷ 2 = 30 → 30 ÷ 2 = 15 → 15 ÷ 3 = 5</span>
                <strong>Prime form: 2³ × 3 × 5</strong>
                <strong>16 factors, 8 factor pairs</strong>
              </div>
              <p>
                Every divisor of 120 is formed by choosing exponents for 2 (0–3), 3 (0–1), and 5
                (0–1).
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Accepts positive integers from 1 to 10,000,000.</li>
                <li>Lists positive divisors only (negative divisors are omitted).</li>
                <li>The number 1 is classified as a unit (neither prime nor composite).</li>
                <li>All factorization runs locally in the browser in under 50 ms.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="factor-calculator.html" />

        <section className="seo-guide" aria-labelledby="factor-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">FACTOR GUIDE</p>
            <h2 id="factor-guide-heading">Factors, prime vs. composite numbers &amp; divisor pairs</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Prime vs. composite vs. unit</h3>
            <p>
              An integer greater than <code>1</code> with exactly two positive factors (<code>1</code>{" "}
              and itself) is <strong>prime</strong> (such as <code>2</code>, <code>17</code>, or{" "}
              <code>97</code>). An integer greater than <code>1</code> with more than two positive
              factors is <strong>composite</strong>. The number <code>1</code> has only one positive
              factor and is neither prime nor composite.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Why perfect squares have an odd number of factors</h3>
            <p>
              Most factor pairs consist of two distinct integers <code>(d, n/d)</code>, giving an
              even total factor count. When <code>n</code> is a perfect square (such as{" "}
              <code>36</code>), the pair <code>(6, 6)</code> repeats the same integer, so{" "}
              <code>36</code> has an odd number of distinct factors (<code>9</code>).
            </p>
            <p>
              Comparing divisors across two or more integers? Use our{" "}
              <Link href="/gcf-calculator.html">GCF Calculator</Link> or{" "}
              <Link href="/lcm-calculator.html">LCM Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why is 1 not considered a prime number?</summary>
                <p>
                  Excluding <code>1</code> from the primes preserves the uniqueness of prime
                  factorization (otherwise <code>12</code> could be written as <code>2² × 3</code>,{" "}
                  <code>1 × 2² × 3</code>, <code>1² × 2² × 3</code>, and so on).
                </p>
              </details>
              <details>
                <summary>What is the difference between a factor and a prime factor?</summary>
                <p>
                  A <strong>factor</strong> is any integer that divides <code>n</code> evenly (for{" "}
                  <code>12</code>: <code>1, 2, 3, 4, 6, 12</code>). A <strong>prime factor</strong>{" "}
                  is a factor that is also prime (for <code>12</code>: <code>2</code> and{" "}
                  <code>3</code>).
                </p>
              </details>
              <details>
                <summary>Why is the input capped at 10,000,000?</summary>
                <p>
                  Bounding <code>n ≤ 10,000,000</code> ensures trial division up to{" "}
                  <code>√n ≤ 3,162</code> completes instantaneously on any device without freezing
                  the browser tab.
                </p>
              </details>
              <details>
                <summary>How do I view all factor pairs?</summary>
                <p>
                  Expand the collapsible <strong>View all factor pairs</strong> section directly
                  below the calculator result panel to see every <code>(A, B)</code> pair in a
                  table.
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
