import type { Metadata } from "next";
import Link from "next/link";
import { BigNumberCalculator } from "@/components/big-number-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Big Number Calculator" },
  description:
    "Perform exact arbitrary-precision integer addition, subtraction, multiplication, integer division, modulo, and bounded powers using BigInt arithmetic.",
  alternates: { canonical: "/big-number-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Big Number Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Exact BigInt big-number integer calculator supporting addition, subtraction, multiplication, division, modulo, and bounded exponentiation.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function BigNumberCalculatorPage() {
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
        <span aria-current="page">Big Number Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Big Number Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="big-number-calculator.html"
        mobileRailAtContentBreak>
        <BigNumberCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Exact BigInt arithmetic beyond 53-bit limits</h2>
            <p>
              Standard 64-bit floating-point numbers lose integer precision above{" "}
              <code>2⁵³ − 1 = 9,007,199,254,740,991</code>. This calculator evaluates every
              operation in arbitrary-precision <code>BigInt</code> integer arithmetic so every
              single digit remains exact.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Exact +, −, and ×</h3>
                  <p>
                    Addition, subtraction, and multiplication preserve all digits regardless of
                    length—for instance, multiplying two 20-digit integers produces the exact
                    40-digit product without scientific rounding.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Integer division (÷) &amp; modulo (mod)</h3>
                  <p>
                    Division returns the exact integer quotient truncated toward zero alongside the
                    remainder <code>A mod B</code>, satisfying <code>A = (A ÷ B) × B + (A mod B)</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Bounded binary exponentiation (A^B)</h3>
                  <p>
                    Powers are computed via <code>O(log B)</code> binary exponentiation for integer
                    exponents <code>0 ≤ B ≤ 1,000</code>, preventing browser memory exhaustion.
                  </p>
                  <code>2^100 = 1,267,650,600,228,229,401,496,703,205,376</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">QUICK EXAMPLE</p>
              <h2>20-digit × 20-digit product</h2>
              <div className="example-equation">
                <span>12345678901234567890 × 98765432109876543210</span>
                <strong>= 1,219,326,311,370,217,952,237,463,801,111,263,526,900</strong>
              </div>
              <p>
                All 40 digits are exact; standard floating-point arithmetic would round away the
                bottom 24 digits.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Operands must be whole integers up to 32 characters (no decimals).</li>
                <li>Division and modulo reject a zero divisor inline.</li>
                <li>Power exponents are bounded to integers from 0 to 1,000.</li>
                <li>By discrete convention, <code>0^0 = 1</code>.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="big-number-calculator.html" />

        <section className="seo-guide" aria-labelledby="big-number-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">BIG NUMBER GUIDE</p>
            <h2 id="big-number-guide-heading">Why 64-bit floats lose digits &amp; when to use BigInt</h2>
          </div>

          <div className="seo-guide__section">
            <h3>The 16-digit ceiling of standard calculators</h3>
            <p>
              Most web calculators and spreadsheets store numbers as IEEE 754 doubles, which only
              hold 53 bits of significand (about 15–17 decimal digits). Beyond that threshold, adding{" "}
              <code>1</code> to an integer can silently produce the same number.{" "}
              <code>BigInt</code> allocates as many machine words as needed so cryptography,
              combinatorics, and number-theory checks stay 100% exact.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related tools for magnitude &amp; divisibility</h3>
            <p>
              Need compact magnitude in powers of ten instead of every exact digit? Try our{" "}
              <Link href="/scientific-notation-calculator.html">Scientific Notation Calculator</Link>.
              To find shared divisors or multiples of large integers, visit the{" "}
              <Link href="/gcf-calculator.html">GCF Calculator</Link> or{" "}
              <Link href="/lcm-calculator.html">LCM Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why are decimals not accepted in Big Number mode?</summary>
                <p>
                  This calculator operates in exact <code>BigInt</code> integer arithmetic. For
                  fractional arithmetic without floating-point drift, use the{" "}
                  <Link href="/fraction-calculator.html">Fraction Calculator</Link> or{" "}
                  <Link href="/rounding-calculator.html">Rounding Calculator</Link>.
                </p>
              </details>
              <details>
                <summary>Why is the power exponent capped at 1,000?</summary>
                <p>
                  Raising a 32-digit integer to an unbounded exponent could generate millions of
                  digits and freeze your browser tab. Capping <code>B ≤ 1,000</code> keeps every
                  calculation instant.
                </p>
              </details>
              <details>
                <summary>How does integer division handle remainders?</summary>
                <p>
                  Integer division (<code>÷</code>) returns the quotient truncated toward zero and
                  displays the exact remainder (<code>A mod B</code>) in the summary stats beside
                  it.
                </p>
              </details>
              <details>
                <summary>Are negative integers supported?</summary>
                <p>
                  Yes. Prefix either operand with <code>-</code> for addition, subtraction,
                  multiplication, division, modulo, or as the base of a power.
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
