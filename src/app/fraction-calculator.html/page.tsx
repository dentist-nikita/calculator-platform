import type { Metadata } from "next";
import Link from "next/link";
import { FractionCalculator } from "@/components/fraction-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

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

      <h1 className="calculator-page__title">Fraction Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="fraction-calculator.html"
        mobileRailAtContentBreak>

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
      <PageAdRailMobileInline categoryId="math" currentPath="fraction-calculator.html" />

      <section className="seo-guide" aria-labelledby="fraction-guide-heading">
        <div className="seo-guide__header">
          <p className="eyebrow">FRACTION GUIDE</p>
          <h2 id="fraction-guide-heading">Proper, improper &amp; mixed numbers, GCD reduction &amp; decimals</h2>
        </div>

        <div className="seo-guide__section">
          <h3>Proper fractions vs. improper fractions vs. mixed numbers</h3>
          <p>
            A <strong>proper fraction</strong> has a numerator smaller in magnitude than its
            denominator (such as <code>3/8</code>). An <strong>improper fraction</strong> has a
            numerator greater than or equal to its denominator (such as <code>31/14</code>). Use{" "}
            <strong>Mixed numbers</strong> mode to enter a whole integer alongside a fractional part
            (such as <code>2 3/14</code>); for negative mixed numbers, place the minus sign on the
            whole number (<code>−2 3/4</code> equals <code>−11/4</code>).
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>How Euclidean GCD reduction simplifies fractions</h3>
          <p>
            Every result—whether from <strong>Fraction arithmetic</strong>,{" "}
            <strong>Mixed numbers</strong>, or <strong>Simplify fraction</strong> mode—is reduced
            to lowest terms using the Euclidean greatest common divisor (<code>GCD</code>)
            algorithm. By dividing both numerator and denominator by <code>gcd(|N|, D)</code>, a
            fraction like <code>21/98</code> simplifies cleanly to <code>3/14</code> without
            floating-point rounding.
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>Dividing fractions, zero denominators &amp; decimal conversion</h3>
          <ul>
            <li>
              <strong>Reciprocal multiplication:</strong> Dividing <code>a/b</code> by{" "}
              <code>c/d</code> is identical to multiplying <code>a/b × d/c</code>. Both
              denominators (<code>b</code> and <code>d</code>) must be non-zero, and when dividing,
              the second fraction&apos;s value (<code>c</code>) cannot be zero.
            </li>
            <li>
              <strong>Decimal equivalents:</strong> After reduction, a fraction produces an exact
              terminating decimal whenever the simplified denominator&apos;s prime factors are only{" "}
              <code>2</code> and <code>5</code> (for example, <code>3/8 = 0.375</code>). Other
              denominators produce repeating decimals, which are rounded to 10 decimal places and
              prefixed with <code>≈</code>.
            </li>
          </ul>
          <p>
            Want to express a fraction as a percentage or compare proportional parts? Use our{" "}
            <Link href="/percent-calculator.html">Percentage Calculator</Link> or{" "}
            <Link href="/ratio-calculator.html">Ratio Calculator</Link>. To find common denominators
            manually across multiple integers, visit the{" "}
            <Link href="/lcm-calculator.html">LCM Calculator</Link>.
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>Frequently asked questions</h3>
          <div className="faq-list">
            <details>
              <summary>How do I enter a negative mixed number?</summary>
              <p>
                Put the negative sign on the <strong>Whole</strong> field only (for example,{" "}
                <code>-2</code> in Whole, <code>3</code> in Numerator, and <code>4</code> in
                Denominator represents <code>−2 3/4 = −11/4</code>).
              </p>
            </details>
            <details>
              <summary>Why is dividing by 0/5 rejected?</summary>
              <p>
                Even though <code>0/5</code> is a valid fraction equal to <code>0</code>, dividing
                by it requires taking its reciprocal (<code>5/0</code>), which is undefined.
              </p>
            </details>
            <details>
              <summary>When does a fraction convert to an exact decimal vs. an approximation?</summary>
              <p>
                In lowest terms, denominators made only of factors of 2 and 5 (like 2, 4, 5, 8, 10,
                20) terminate exactly. Fractions with factors like 3, 7, or 11 repeat infinitely and
                are displayed with <code>≈</code>.
              </p>
            </details>
            <details>
              <summary>What happens if I enter an improper fraction in Simplify fraction mode?</summary>
              <p>
                The calculator reduces the improper fraction by its GCD and displays both the
                simplified improper fraction and its equivalent mixed number and decimal.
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
