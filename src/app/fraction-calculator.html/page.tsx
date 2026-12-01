import type { Metadata } from "next";
import Link from "next/link";
import { FractionCalculator } from "@/components/fraction-calculator";
import { PageAdRailLayout } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Fraction Calculator" },
  description:
    "Add, subtract, multiply, and divide proper, improper, and mixed fractions with exact integer GCD reduction, mixed-number output, and decimal equivalent.",
  alternates: { canonical: "/fraction-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Fraction Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Exact BigInt fraction and mixed-number calculator with Euclidean GCD simplification and decimal conversion.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function FractionCalculatorPage() {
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
        <span aria-current="page">Fraction Calculator</span>
      </nav>

      <header className="page-intro page-intro--tool">
        <div>
          <p className="eyebrow">MATH · BASIC MATH</p>
          <h1>Fraction Calculator</h1>
          <p>
            Add, subtract, multiply, or divide fractions and mixed numbers, or simplify any
            fraction to lowest terms with exact integer GCD reduction.
          </p>
        </div>
        <span className="intro-mark" aria-hidden="true">
          a/b
        </span>
      </header>
      <PageAdRailLayout categoryId="math" currentPath="fraction-calculator.html">

      <FractionCalculator />

      <div className="content-grid">
        <article className="content-card">
          <p className="eyebrow">HOW IT WORKS</p>
          <h2>Exact fraction arithmetic &amp; GCD reduction</h2>
          <p>
            All numerator and denominator operations run in exact arbitrary-precision integer
            arithmetic so intermediate products never suffer floating-point rounding drift.
          </p>
          <div className="method-list">
            <section>
              <span className="method-number">01</span>
              <div>
                <h3>Addition &amp; Subtraction</h3>
                <p>
                  Convert both operands to a common denominator by cross-multiplying numerators and
                  denominators, then add or subtract:
                </p>
                <code>(a/b) ± (c/d) = (a×d ± c×b) ÷ (b×d)</code>
              </div>
            </section>
            <section>
              <span className="method-number">02</span>
              <div>
                <h3>Multiplication &amp; Division</h3>
                <p>
                  Multiply numerators and denominators directly. For division, multiply by the
                  reciprocal of the second fraction (provided its numerator is not zero):
                </p>
                <code>(a/b) ÷ (c/d) = (a×d) ÷ (b×c)</code>
              </div>
            </section>
            <section>
              <span className="method-number">03</span>
              <div>
                <h3>Simplification via Euclidean GCD</h3>
                <p>
                  Divide both the normalized numerator and positive denominator by their greatest
                  common divisor <code>gcd(|N|, D)</code>, then extract any whole part for the
                  mixed-number form.
                </p>
                <code>217/98 ÷ 7 = 31/14 = 2 3/14</code>
              </div>
            </section>
          </div>
        </article>

        <aside className="side-column">
          <section className="example-card">
            <p className="eyebrow">QUICK EXAMPLE</p>
            <h2>2/7 + 3/8</h2>
            <div className="example-equation">
              <span>(2×8 + 3×7) ÷ (7×8)</span>
              <span>= (16 + 21) ÷ 56</span>
              <strong>= 37/56</strong>
            </div>
            <p>
              Because <code>gcd(37, 56) = 1</code>, <code>37/56</code> is already in lowest terms
              (<code>≈ 0.6607142857</code>).
            </p>
          </section>

          <section className="notes-card">
            <h2>Assumptions &amp; limits</h2>
            <ul>
              <li>Enter whole integers between −1,000,000,000,000 and 1,000,000,000,000.</li>
              <li>Denominators must not be zero; division by zero is rejected inline.</li>
              <li>
                In mixed-number mode, place any negative sign on the whole number (for example,{" "}
                <code>−2 3/4</code> means <code>−11/4</code>).
              </li>
              <li>
                Terminating decimals are shown exactly; repeating decimals are rounded to 10
                decimal places and marked with <code>≈</code>.
              </li>
            </ul>
          </section>
        </aside>
      </div>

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
