import type { Metadata } from "next";
import Link from "next/link";
import { ExponentCalculator } from "@/components/exponent-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Exponent Calculator" },
  description:
    "Calculate powers (aⁿ), solve for an unknown base using roots, or solve for an unknown exponent using logarithms.",
  alternates: { canonical: "/exponent-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Exponent Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Compute powers, bases, and exponents for positive, negative, and fractional real values.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function ExponentCalculatorPage() {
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
        <span aria-current="page">Exponent Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Exponent Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="exponent-calculator.html"
        mobileRailAtContentBreak>
        <ExponentCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Laws of exponents, negative powers, and roots</h2>
            <p>
              In the expression <em>aⁿ = x</em>, <em>a</em> is the base, <em>n</em> is the
              exponent, and <em>x</em> is the power. Switch modes above to solve for any of the
              three variables.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Positive &amp; Negative Exponents</h3>
                  <p>
                    A negative exponent represents the reciprocal of the positive power:
                  </p>
                  <code>a⁻ⁿ = 1 ÷ aⁿ (a ≠ 0)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Solving for Base or Exponent</h3>
                  <p>
                    Solving for the base takes the <em>n</em>th root (<code>a = x^(1/n)</code>),
                    while solving for the exponent uses logarithms (<code>n = ln(x) ÷ ln(a)</code>).
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Base = 2, Exponent = 5</h2>
              <div className="example-equation">
                <span>2⁵ = 2 × 2 × 2 × 2 × 2</span>
                <span>Reciprocal: 2⁻⁵ = 1 ÷ 32</span>
                <strong>2⁵ = 32 (2⁻⁵ = 0.03125)</strong>
              </div>
              <p>
                In reverse, solving 2ⁿ = 1,024 gives n = ln(1024) ÷ ln(2) = 10.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>0 raised to a negative exponent is undefined (division by zero).</li>
                <li>Negative bases with non-integer exponents yield complex numbers and are flagged as non-real.</li>
                <li>Solving for exponent requires base &gt; 0 (base ≠ 1) and result &gt; 0.</li>
                <li>All calculations run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="exponent-calculator.html" />

        <section className="seo-guide" aria-labelledby="exp-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">ALGEBRA GUIDE</p>
            <h2 id="exp-guide-heading">
              Essential exponent rules and connections to logarithms
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Core exponent identities</h3>
            <p>
              When multiplying powers with the same base, add exponents (
              <code>aᵐ × aⁿ = aᵐ⁺ⁿ</code>); when dividing, subtract them (
              <code>aᵐ ÷ aⁿ = aᵐ⁻ⁿ</code>); and when raising a power to a power, multiply (
              <code>(aᵐ)ⁿ = aᵐⁿ</code>). To explore inverse exponential equations, try our{" "}
              <Link href="/log-calculator.html">Log Calculator</Link> or{" "}
              <Link href="/half-life-calculator.html">Half-Life Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is any nonzero number raised to the power of 0?</summary>
                <p>
                  For any nonzero real number <em>a</em>, <code>a⁰ = 1</code>. By algebraic
                  convention in combinatorics and polynomials, <code>0⁰ = 1</code>, though in
                  calculus limits <code>0⁰</code> is an indeterminate form.
                </p>
              </details>
              <details>
                <summary>How do fractional exponents work?</summary>
                <p>
                  A fractional exponent <code>a^(p/q)</code> means taking the <em>q</em>th root of{" "}
                  <em>a</em> raised to the <em>p</em>th power—for instance,{" "}
                  <code>9^(0.5) = √9 = 3</code>.
                </p>
              </details>
              <details>
                <summary>Why can&apos;t a negative base have a decimal exponent here?</summary>
                <p>
                  Raising a negative number to a non-integer power such as <code>(-4)^0.5</code>{" "}
                  produces an imaginary or complex number rather than a real number.
                </p>
              </details>
              <details>
                <summary>What happens when the result exceeds double-precision range?</summary>
                <p>
                  JavaScript IEEE-754 numbers overflow above approximately <code>1.797 × 10³⁰⁸</code>
                  . When that happens, the calculator shows a clear range warning instead of
                  displaying <code>Infinity</code>.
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
            <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">xⁿ</span>
            <div>
              <strong>Math Calculators</strong>
              <p>Browse logarithm, quadratic, and scientific calculators.</p>
            </div>
            <Link href="/math" aria-label="Browse math calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your inputs are calculated locally in this browser and
          never leave your device.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
