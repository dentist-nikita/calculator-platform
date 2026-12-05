import type { Metadata } from "next";
import Link from "next/link";
import { RomanNumeralConverter } from "@/components/roman-numeral-converter";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Roman Numeral Converter" },
  description:
    "Convert integers (1–3,999) to canonical Roman numerals, decode Roman numerals back to Arabic numbers, or convert calendar dates to Roman numerals.",
  alternates: { canonical: "/roman-numeral-converter.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Roman Numeral Converter",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Bidirectional converter between integers (1–3,999) and canonical subtractive Roman numerals, plus date conversion.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function RomanNumeralConverterPage() {
  return (
    <div className="page-shell inner-page calculator-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/other-calculator.html">Other Calculators</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Roman Numeral Converter</span>
      </nav>

      <h1 className="calculator-page__title">Roman Numeral Converter</h1>
      <PageAdRailLayout categoryId="other" currentPath="roman-numeral-converter.html"
        mobileRailAtContentBreak>
        <RomanNumeralConverter />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Canonical subtractive Roman numerals (1–3,999)</h2>
            <p>
              Roman numerals combine seven basic symbols (<code>I=1, V=5, X=10, L=50, C=100, D=500, M=1000</code>)
              using additive and subtractive rules.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Subtractive Notation</h3>
                  <p>
                    Six standard subtractive pairs prevent four identical symbols in a row:
                  </p>
                  <code>IV (4) · IX (9) · XL (40) · XC (90) · CD (400) · CM (900)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Canonical Validation</h3>
                  <p>
                    When decoding Roman numerals, the converter verifies canonical form so invalid
                    strings like <code>IIII</code> or <code>IC</code> are flagged clearly.
                  </p>
                  <code>1994 = M (1000) + CM (900) + XC (90) + IV (4) = MCMXCIV</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Convert 1994 to Roman Numerals</h2>
              <div className="example-equation">
                <span>1000 = M · 900 = CM</span>
                <span>90 = XC · 4 = IV</span>
                <strong>1994 = MCMXCIV</strong>
              </div>
              <p>
                Breaking 1994 into place-value components produces M + CM + XC + IV, or MCMXCIV.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Supports standard integers from 1 (I) through 3,999 (MMMCMXCIX).</li>
                <li>Zero and negative numbers have no standard Roman numeral representation.</li>
                <li>All calculations run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="roman-numeral-converter.html" />

        <section className="seo-guide" aria-labelledby="roman-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">ROMAN NUMERAL GUIDE</p>
            <h2 id="roman-guide-heading">
              Reading Roman numerals on clocks, monuments, and dates
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Related converters</h3>
            <p>
              For number-base conversions in binary, octal, or hexadecimal, try our{" "}
              <Link href="/binary-calculator.html">Binary Calculator</Link> or{" "}
              <Link href="/hex-calculator.html">Hex Calculator</Link>. For measurement units, visit
              the <Link href="/conversion-calculator.html">Conversion Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why is 3,999 the maximum standard Roman numeral?</summary>
                <p>
                  In standard notation without overline bars (vinculum), <code>M</code> (1,000) may
                  repeat at most three times, making <code>MMMCMXCIX</code> (3,999) the largest
                  canonical numeral.
                </p>
              </details>
              <details>
                <summary>Why is 99 written as XCIX instead of IC?</summary>
                <p>
                  Subtractive pairs only allow <code>I</code> before <code>V</code> or{" "}
                  <code>X</code>, <code>X</code> before <code>L</code> or <code>C</code>, and{" "}
                  <code>C</code> before <code>D</code> or <code>M</code>. Thus 99 is 90 (XC) + 9 (IX).
                </p>
              </details>
              <details>
                <summary>Is there a Roman numeral for zero?</summary>
                <p>
                  No. Ancient Roman numerals had no symbol for zero; medieval scholars occasionally
                  used the Latin word <em>nulla</em>.
                </p>
              </details>
              <details>
                <summary>Is any input stored?</summary>
                <p>
                  No. All conversions run locally in your browser.
                </p>
              </details>
            </div>
          </div>
        </section>
      </PageAdRailLayout>
    </div>
  );
}
