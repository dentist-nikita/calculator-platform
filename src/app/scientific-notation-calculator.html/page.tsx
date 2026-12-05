import type { Metadata } from "next";
import Link from "next/link";
import { ScientificNotationCalculator } from "@/components/scientific-notation-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Scientific Notation Calculator" },
  description:
    "Convert between decimal, scientific notation, E-notation, and engineering notation, and add, subtract, multiply, or divide numbers in m × 10^n form.",
  alternates: { canonical: "/scientific-notation-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Scientific Notation Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Convert between decimal, scientific notation, E-notation, and engineering notation and perform arithmetic in normalized powers of ten.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function ScientificNotationCalculatorPage() {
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
        <span aria-current="page">Scientific Notation Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Scientific Notation Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="scientific-notation-calculator.html"
        mobileRailAtContentBreak>
        <ScientificNotationCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Normalized scientific, E-notation &amp; engineering forms</h2>
            <p>
              Every non-zero real number can be written uniquely in{" "}
              <strong>normalized scientific notation</strong> as <code>m × 10^e</code>, where the
              mantissa satisfies <code>1 ≤ |m| &lt; 10</code> and the exponent <code>e</code> is an
              integer.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Scientific vs. E-notation</h3>
                  <p>
                    E-notation replaces <code>× 10^</code> with the letter <code>e</code> or{" "}
                    <code>E</code> for compact entry in spreadsheets and programming languages:
                  </p>
                  <code>1.568938 × 10^6 = 1.568938e+6</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Engineering notation</h3>
                  <p>
                    Engineering notation shifts the decimal so the exponent is always a multiple of{" "}
                    <code>3</code> (<code>10³, 10⁶, 10⁻⁹</code>), matching SI prefixes like kilo,
                    mega, and nano, with <code>1 ≤ |m| &lt; 1,000</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Exponent arithmetic</h3>
                  <p>
                    Multiplication adds exponents and division subtracts exponents before
                    re-normalizing; addition and subtraction align both operands to the larger
                    exponent first:
                  </p>
                  <code>(1.23 × 10⁷) × (3.45 × 10²) = 4.2435 × 10⁹</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">QUICK EXAMPLE</p>
              <h2>Converting 1,568,938</h2>
              <div className="example-equation">
                <span>Move decimal 6 places left → 1.568938</span>
                <strong>Scientific: 1.568938 × 10^6</strong>
                <strong>E-notation: 1.568938e+6</strong>
              </div>
              <p>
                Because <code>6</code> is already a multiple of <code>3</code>, the engineering
                notation is also <code>1.568938 × 10^6</code>.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Exponents are bounded between −1,000 and 1,000.</li>
                <li>Mantissas display up to 12 significant digits.</li>
                <li>Standard decimal expansion is shown for exponents within ±15.</li>
                <li>Division by zero is rejected inline.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="scientific-notation-calculator.html" />

        <section className="seo-guide" aria-labelledby="sci-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">SCIENTIFIC NOTATION GUIDE</p>
            <h2 id="sci-guide-heading">Converting formats, SI prefixes &amp; significant digits</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why engineering notation uses multiples of 3</h3>
            <p>
              Scientists often prefer normalized scientific notation (<code>4.2 × 10^4</code>),
              whereas engineers prefer exponents divisible by <code>3</code> (<code>42 × 10^3</code>)
              because they map directly to metric SI units: thousand (<code>10^3</code>, kilo),
              million (<code>10^6</code>, mega), micro (<code>10^-6</code>), and nano (
              <code>10^-9</code>).
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>When to switch to exact integer arithmetic</h3>
            <p>
              Scientific notation keeps 12 significant digits for compact magnitude comparisons. If
              you need every single digit of a massive integer without rounding, use our{" "}
              <Link href="/big-number-calculator.html">Big Number Calculator</Link>, or round
              decimals to a fixed place value with the{" "}
              <Link href="/rounding-calculator.html">Rounding Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What formats can I paste into Convert mode?</summary>
                <p>
                  You can enter standard decimals (<code>0.00045</code>), E-notation (
                  <code>-5E-9</code>), or explicit powers of ten (<code>4.2 × 10^4</code> or{" "}
                  <code>4.2 * 10^4</code>).
                </p>
              </details>
              <details>
                <summary>Why is 0 written as 0 × 10^0?</summary>
                <p>
                  Zero has no representation with <code>1 ≤ |m| &lt; 10</code>, so{" "}
                  <code>0 × 10^0</code> is the standard convention.
                </p>
              </details>
              <details>
                <summary>Why is Decimal Form omitted for exponents above 15?</summary>
                <p>
                  Numbers like <code>1.2 × 10^500</code> would require hundreds of trailing zeros
                  and exceed compact display width, so only scientific, E-notation, and engineering
                  forms are shown.
                </p>
              </details>
              <details>
                <summary>Does E-notation mean Euler&apos;s number e ≈ 2.71828?</summary>
                <p>
                  No. In E-notation (such as <code>1.23e+7</code>), the letter <code>e</code> stands
                  for &ldquo;exponent of 10&rdquo; (<code>× 10^7</code>), not Euler&apos;s constant.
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
