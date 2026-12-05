import type { Metadata } from "next";
import Link from "next/link";
import { BinaryCalculator } from "@/components/binary-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Binary Calculator" },
  description:
    "Add, subtract, multiply, or divide binary numbers and convert integers between binary, decimal, octal, and hexadecimal.",
  alternates: { canonical: "/binary-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Binary Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Perform exact binary arithmetic and convert between binary, decimal, octal, and hexadecimal.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function BinaryCalculatorPage() {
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
        <span aria-current="page">Binary Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Binary Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="binary-calculator.html"
        mobileRailAtContentBreak>
        <BinaryCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Base-2 arithmetic and positional place values</h2>
            <p>
              Binary (base 2) represents numbers using only two digits: <code>0</code> and{" "}
              <code>1</code>. Each bit position corresponds to a power of 2, starting from 2⁰ on the
              right.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Binary Addition &amp; Subtraction</h3>
                  <p>
                    Addition follows four rules: <code>0+0=0</code>, <code>0+1=1</code>,{" "}
                    <code>1+0=1</code>, and <code>1+1=10</code> (0 with a carry of 1).
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Exact BigInt Arithmetic &amp; Conversion</h3>
                  <p>
                    All operations use arbitrary-precision integer arithmetic (<code>BigInt</code>)
                    so 32-bit or 64-bit values never suffer from floating-point rounding.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>10101010₂ + 11001100₂</h2>
              <div className="example-equation">
                <span>10101010₂ = 170₁₀ · 11001100₂ = 204₁₀</span>
                <span>170 + 204 = 374₁₀</span>
                <strong>101110110₂ (0x176 · 566₈)</strong>
              </div>
              <p>
                Integer division also reports both the binary quotient and the exact remainder.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Inputs accept up to 32 characters (with optional leading minus sign).</li>
                <li>Division by 0 is blocked with an inline validation error.</li>
                <li>Division returns integer quotient and remainder (truncating toward zero).</li>
                <li>All calculations run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="binary-calculator.html" />

        <section className="seo-guide" aria-labelledby="binary-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">NUMBER SYSTEMS GUIDE</p>
            <h2 id="binary-guide-heading">
              Converting between binary, decimal, octal, and hexadecimal
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Grouping bits for fast hex and octal conversion</h3>
            <p>
              Because 16 = 2⁴ and 8 = 2³, converting binary to hexadecimal or octal is a direct
              grouping operation: group binary digits in fours from the right for hex (for example,{" "}
              <code>1010 1010</code> = <code>AA</code>), or in threes for octal. For hexadecimal
              arithmetic, switch to our <Link href="/hex-calculator.html">Hex Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>How do I convert binary to decimal by hand?</summary>
                <p>
                  Multiply each bit by 2ⁿ where <em>n</em> is its 0-based position from the right,
                  then sum the products. For example, <code>1011₂ = 8 + 0 + 2 + 1 = 11₁₀</code>.
                </p>
              </details>
              <details>
                <summary>Does this calculator support negative binary numbers?</summary>
                <p>
                  Yes. Prefix a binary value with <code>-</code> (sign-magnitude) to perform signed
                  integer arithmetic and conversions.
                </p>
              </details>
              <details>
                <summary>What happens when I divide two binary numbers?</summary>
                <p>
                  Integer division computes the binary quotient and also shows the exact remainder
                  in both binary and decimal.
                </p>
              </details>
              <details>
                <summary>Why use BigInt instead of standard JavaScript numbers?</summary>
                <p>
                  Standard floating-point numbers lose integer precision above 2⁵³ − 1, whereas{" "}
                  <code>BigInt</code> keeps every bit exact.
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
            <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">01</span>
            <div>
              <strong>Math Calculators</strong>
              <p>Explore hexadecimal, exponent, and logarithm calculators.</p>
            </div>
            <Link href="/math" aria-label="Browse math calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> All binary operations and conversions run locally in
          your browser.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
