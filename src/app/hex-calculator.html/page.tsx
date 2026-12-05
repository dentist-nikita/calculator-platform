import type { Metadata } from "next";
import Link from "next/link";
import { HexCalculator } from "@/components/hex-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Hex Calculator" },
  description:
    "Add, subtract, multiply, or divide hexadecimal values and convert between hex, decimal, binary, and octal.",
  alternates: { canonical: "/hex-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Hex Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Perform exact hexadecimal arithmetic and convert between base 16, base 10, base 2, and base 8.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function HexCalculatorPage() {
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
        <span aria-current="page">Hex Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Hex Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="hex-calculator.html"
        mobileRailAtContentBreak>
        <HexCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Base-16 arithmetic and nibble representation</h2>
            <p>
              Hexadecimal (base 16) uses digits <code>0–9</code> and letters <code>A–F</code>{" "}
              (representing values 10 through 15). Each hex digit encodes exactly 4 binary bits (one
              nibble).
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Hexadecimal Arithmetic</h3>
                  <p>
                    Addition, subtraction, multiplication, and integer division operate on exact{" "}
                    <code>BigInt</code> integers and display results in hex, decimal, binary, and
                    octal simultaneously.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Optional 0x Prefix</h3>
                  <p>
                    Inputs accept uppercase or lowercase hex digits with an optional{" "}
                    <code>0x</code> prefix or leading minus sign.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>0x8AB + 0xB78</h2>
              <div className="example-equation">
                <span>8AB₁₆ = 2,219₁₀ · B78₁₆ = 2,936₁₀</span>
                <span>2,219 + 2,936 = 5,155₁₀</span>
                <strong>0x1423 (1010000100011₂)</strong>
              </div>
              <p>
                Notice how <code>B + 8 = 19₁₀ = 13₁₆</code> (write 3, carry 1), matching the
                rightmost digit.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Inputs accept up to 32 characters (case-insensitive A–F).</li>
                <li>Division by 0 is rejected with an inline validation error.</li>
                <li>Division reports integer quotient and remainder.</li>
                <li>All calculations run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="hex-calculator.html" />

        <section className="seo-guide" aria-labelledby="hex-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">HEXADECIMAL GUIDE</p>
            <h2 id="hex-guide-heading">
              Why computing uses hexadecimal for memory, colors, and bytes
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>One byte = two hex digits</h3>
            <p>
              Because an 8-bit byte ranges from 0 to 255, it is written compactly as{" "}
              <code>00</code> to <code>FF</code> in hexadecimal—making hex ideal for RGB color
              codes, MAC addresses, and memory offsets. Need bit-level arithmetic? Try our{" "}
              <Link href="/binary-calculator.html">Binary Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What do the letters A through F mean in hex?</summary>
                <p>
                  In base 16, <code>A = 10</code>, <code>B = 11</code>, <code>C = 12</code>,{" "}
                  <code>D = 13</code>, <code>E = 14</code>, and <code>F = 15</code>.
                </p>
              </details>
              <details>
                <summary>Can I type lowercase letters or 0x prefixes?</summary>
                <p>
                  Yes. Both <code>8ab</code> and <code>0x8AB</code> are accepted and normalized to
                  uppercase hexadecimal in the result.
                </p>
              </details>
              <details>
                <summary>How do I convert decimal to hex?</summary>
                <p>
                  Switch to the <strong>Base Converter</strong> tab, choose Decimal (Base 10), and
                  enter your integer to see its exact hex, binary, and octal equivalents.
                </p>
              </details>
              <details>
                <summary>Does hex division support fractions?</summary>
                <p>
                  Integer division returns the exact integer quotient and remainder so bit patterns
                  remain exact.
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
            <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">0x</span>
            <div>
              <strong>Math Calculators</strong>
              <p>Explore binary, exponent, and logarithm calculators.</p>
            </div>
            <Link href="/math" aria-label="Browse math calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> All hexadecimal operations run locally in this browser.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
