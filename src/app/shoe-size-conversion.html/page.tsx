import type { Metadata } from "next";
import Link from "next/link";
import { ShoeSizeConversion } from "@/components/shoe-size-conversion";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Shoe Size Conversion" },
  description:
    "Convert US Men's, Women's, and Youth shoe sizes to UK, EU, and Mondopoint (cm) using ISO/TS 19407 reference tables.",
  alternates: { canonical: "/shoe-size-conversion.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Shoe Size Conversion",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Convert US, UK, EU, and Mondopoint (cm) shoe sizes for Men's, Women's, and Youth footwear.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function ShoeSizeConversionPage() {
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
        <span aria-current="page">Shoe Size Conversion</span>
      </nav>

      <h1 className="calculator-page__title">Shoe Size Conversion</h1>
      <PageAdRailLayout categoryId="other" currentPath="shoe-size-conversion.html"
        mobileRailAtContentBreak>
        <ShoeSizeConversion />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>ISO/TS 19407 Mondopoint, US, UK, and EU sizing</h2>
            <p>
              International footwear sizing is anchored to foot length in{" "}
              <strong>Mondopoint (cm/mm)</strong> per ISO/TS 19407, while regional systems (US, UK,
              EU) use distinct last offsets and step increments.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Mondopoint (cm) Anchor</h3>
                  <p>
                    Mondopoint measures actual foot length from heel to longest toe in centimeters
                    (or millimeters), making it the most reliable cross-brand reference.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>US Men&apos;s vs. Women&apos;s vs. Youth</h3>
                  <p>
                    In US sizing, Women&apos;s sizes run about <strong>1.5 sizes higher</strong>{" "}
                    than Men&apos;s for the same foot length (e.g., Men&apos;s 7 ≈ Women&apos;s 8.5
                    at 25.0 cm). Youth sizes 1Y–7Y align with Men&apos;s 1–7.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>UK &amp; EU (Continental) Offsets</h3>
                  <p>
                    UK sizes typically run 1 size below US Men&apos;s (and 2 sizes below US
                    Women&apos;s), while EU sizes use Paris points (⅔ cm increments).
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Men&apos;s US 9 → UK, EU, cm</h2>
              <div className="example-equation">
                <span>US Men&apos;s 9 = 27.0 cm Mondopoint</span>
                <strong>UK 8 · EU 42.5 · 27.0 cm (10.63 in)</strong>
              </div>
              <p>
                For the same 27.0 cm foot length, US Women&apos;s equivalent is size 10.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Reference conversions follow standard ISO/TS 19407 and Brannock tables.</li>
                <li>Athletic, dress, and European brands can vary by ±0.5 size or by width (D/EE).</li>
                <li>Matches non-table decimals to the nearest standard half-size.</li>
                <li>All lookups run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="shoe-size-conversion.html" />

        <section className="seo-guide" aria-labelledby="shoe-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">FOOTWEAR SIZING GUIDE</p>
            <h2 id="shoe-guide-heading">Measuring foot length accurately at home</h2>
          </div>

          <div className="seo-guide__section">
            <h3>How to measure Mondopoint (cm)</h3>
            <p>
              Stand with your heel lightly touching a wall on a sheet of paper, mark the tip of your
              longest toe, and measure the distance in centimeters. Measure both feet and use the
              larger measurement. You can also check apparel sizing with our{" "}
              <Link href="/bra-size-calculator.html">Bra Size Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is the difference between US Men&apos;s and US Women&apos;s sizes?</summary>
                <p>
                  A US Women&apos;s size is generally 1.5 sizes larger than a US Men&apos;s size for
                  the same foot length (e.g., Men&apos;s 8 ≈ Women&apos;s 9.5).
                </p>
              </details>
              <details>
                <summary>Why do EU sizes jump between whole and half numbers?</summary>
                <p>
                  EU sizes are based on Paris points (6.67 mm per unit), whereas US/UK sizes step by
                  ⅓ inch (8.47 mm) per whole size, so exact mappings alternate between whole and
                  half EU numbers.
                </p>
              </details>
              <details>
                <summary>Is UK sizing the same for men and women?</summary>
                <p>
                  Yes—standard UK adult sizing uses a single unified scale based on foot length,
                  unlike the US system which offsets Women&apos;s sizes by 1.5.
                </p>
              </details>
              <details>
                <summary>Which system is most accurate when buying online?</summary>
                <p>
                  Checking your foot length in centimeters (Mondopoint / JP) against the
                  brand&apos;s specific size chart is the most reliable method.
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
              <p>Explore Bra Size, Golf Handicap, Sleep Calculator, and more.</p>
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
