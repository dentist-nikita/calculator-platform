import type { Metadata } from "next";
import Link from "next/link";
import { BraSizeCalculator } from "@/components/bra-size-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Bra Size Calculator" },
  description:
    "Estimate approximate US, UK, and EU (EN 13402) bra sizes and sister sizes locally in your browser from underbust and bust measurements.",
  alternates: { canonical: "/bra-size-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Bra Size Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Calculate approximate US, UK, and EU bra sizes and sister sizes locally from underbust and bust measurements.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function BraSizeCalculatorPage() {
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
        <span aria-current="page">Bra Size Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Bra Size Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="bra-size-calculator.html"
        mobileRailAtContentBreak>
        <BraSizeCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Band size and cup volume calculation</h2>
            <p>
              Standard US and UK bra sizing derives a starting band size from your snug ribcage
              measurement and determines cup letter from the difference between fullest bust and band
              size.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>US / UK Band Size</h3>
                  <p>
                    Round your snug underbust measurement (inches) to the nearest whole number, then
                    add 4 (if even) or 5 (if odd):
                  </p>
                  <code>Band = Underbust (in) + 4 (even) or + 5 (odd)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Cup Size Progression</h3>
                  <p>
                    Each 1-inch difference between bust and band corresponds to one cup step
                    (1&quot; = A, 2&quot; = B, 3&quot; = C, 4&quot; = D, 5&quot; = DD):
                  </p>
                  <code>Cup Difference = Bust (in) − Band Size</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>EU (EN 13402) &amp; Sister Sizes</h3>
                  <p>
                    European sizing rounds underbust in centimeters to the nearest 5 cm (70, 75, 80,
                    etc.). Sister sizes keep cup volume constant when moving one band size up or
                    down.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>30&quot; Underbust · 36&quot; Bust</h2>
              <div className="example-equation">
                <span>Band: 30&quot; (even) + 4 = 34</span>
                <span>Cup diff: 36&quot; − 34 = 2&quot; (B)</span>
                <strong>US 34B · UK 34B · EU 75B</strong>
              </div>
              <p>
                Equivalent sister sizes with the same cup volume are 32C (snugger band) and 36A
                (looser band).
              </p>
            </section>

            <section className="notes-card">
              <h2>Fit &amp; privacy disclaimer</h2>
              <ul>
                <li>
                  <strong>Approximate reference only:</strong> Sizing varies significantly by brand,
                  cup style, underwire shape, and band stretch.
                </li>
                <li>
                  Some modern brands skip the +4 band rule and use your actual underbust rounded to
                  the nearest even number.
                </li>
                <li>All measurements stay in your browser and are never stored or transmitted.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="bra-size-calculator.html" />

        <section className="seo-guide" aria-labelledby="bra-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">SIZING &amp; FIT GUIDE</p>
            <h2 id="bra-guide-heading">Understanding US vs. UK cups and sister sizes</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why US and UK cup letters diverge after DD</h3>
            <p>
              Both US and UK sizing match up through <strong>DD</strong>. Above DD, US brands
              typically use <strong>DDD/F, G, H, I</strong>, whereas UK brands use double letters
              like <strong>E, F, FF, G, GG</strong>. For footwear conversions, see our{" "}
              <Link href="/shoe-size-conversion.html">Shoe Size Conversion</Link> tool.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>How should I measure my underbust and bust?</summary>
                <p>
                  Measure snugly around your ribcage directly under your bust while exhaling
                  normally, then measure loosely around the fullest part of your bust while
                  standing upright.
                </p>
              </details>
              <details>
                <summary>What is a sister size?</summary>
                <p>
                  A sister size holds the same cup volume on an adjacent band size. Going down one
                  band size means going up one cup letter (e.g., 34B → 32C), and vice versa.
                </p>
              </details>
              <details>
                <summary>Why do different brands fit differently in the same size?</summary>
                <p>
                  Fabric elasticity, underwire width, cup depth, and whether a brand uses the +4
                  method or snug-band method all affect fit.
                </p>
              </details>
              <details>
                <summary>Are my measurements saved or shared?</summary>
                <p>
                  No. Calculations run 100% locally in your browser with zero data collection.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="related-section" aria-labelledby="related-heading">
          <div className="section-heading section-heading--simple">
            <div>
              <p className="eyebrow">KEEP EXPLORING</p>
              <h2 id="related-heading">Related everyday utility tools</h2>
            </div>
          </div>
          <div className="related-card">
            <span className="tool-card__icon tool-card__icon--green" aria-hidden="true">
              ★
            </span>
            <div>
              <strong>Other Calculators</strong>
              <p>Explore Shoe Size Conversion, Sleep Calculator, and Golf Handicap tools.</p>
            </div>
            <Link href="/other-calculator.html" aria-label="Browse other calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your inputs are calculated locally in this browser and
          are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
