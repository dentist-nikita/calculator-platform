import type { Metadata } from "next";
import Link from "next/link";
import { BodyTypeCalculator } from "@/components/body-type-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Body Type Calculator" },
  description:
    "Determine your body shape (Hourglass, Spoon, Triangle, Inverted Triangle, or Rectangle) and Waist-to-Hip Ratio from bust, waist, high hip, and hip measurements.",
  alternates: { canonical: "/body-type-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Body Type Calculator",
  applicationCategory: "HealthApplication",
  operatingSystem: "Any",
  description:
    "Classify body shape using NCSU FFIT bust, waist, high-hip, and hip thresholds and calculate Waist-to-Hip Ratio.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function BodyTypeCalculatorPage() {
  return (
    <div className="page-shell inner-page calculator-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/fitness-and-health-calculator.html">Fitness &amp; Health Calculators</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Body Type Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Body Type Calculator</h1>
      <PageAdRailLayout categoryId="health" currentPath="body-type-calculator.html"
        mobileRailAtContentBreak>
        <BodyTypeCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>NCSU FFIT body shape &amp; waist-to-hip ratio</h2>
            <p>
              This calculator uses the{" "}
              <strong>Female Figure Identification Technique (FFIT)</strong> developed by apparel
              researchers at North Carolina State University (Simmons et al., 2004) to classify
              body proportions from four circumference measurements.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Bust vs. Hip Balance</h3>
                  <p>
                    Compares bust and full hip measurements in inches to determine whether upper
                    and lower proportions are balanced or weighted toward the top or bottom.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Waist Definition &amp; High-Hip Ratio</h3>
                  <p>
                    Evaluates <code>Bust − Waist</code>, <code>Hip − Waist</code>, and{" "}
                    <code>High Hip ÷ Waist</code> to distinguish Hourglass, Spoon, Triangle,
                    Inverted Triangle, and Rectangle shapes.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Waist-to-Hip Ratio (WHR)</h3>
                  <p>Calculated as:</p>
                  <code>WHR = Waist Circumference ÷ Full Hip Circumference</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>36 in bust · 26 in waist · 33 in high hip · 36 in hip</h2>
              <div className="example-equation">
                <span>Bust − Hip = 0 in (balanced)</span>
                <span>Bust − Waist = 10 in (≥ 9 in)</span>
                <strong>Body Shape: Hourglass (WHR 0.72)</strong>
              </div>
              <p>
                Because bust and hip are equal and the waist is 10 inches narrower, the proportions
                match the classic Hourglass category.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>
                  <strong>Apparel &amp; proportion framework:</strong> Body shape categories are
                  for clothing fit and general proportion awareness, not medical diagnosis.
                </li>
                <li>
                  Measure horizontally with a flexible tape snug against the body without
                  compressing skin.
                </li>
                <li>All measurements stay in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="health" currentPath="body-type-calculator.html" />

        <section className="seo-guide" aria-labelledby="bt-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">BODY PROPORTIONS GUIDE</p>
            <h2 id="bt-guide-heading">How to measure accurately for body shape</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Where to take each of the four measurements</h3>
            <p>
              Measure <strong>bust</strong> across the fullest part of the chest,{" "}
              <strong>waist</strong> at the narrowest natural crease above the navel,{" "}
              <strong>high hip</strong> across the upper iliac crest (about 3–4 inches below the
              waist), and <strong>full hip</strong> around the widest part of the glutes.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related body composition tools</h3>
            <p>
              For body composition and health-risk screening, explore our{" "}
              <Link href="/bmi-calculator.html">BMI Calculator</Link>,{" "}
              <Link href="/body-fat-calculator.html">Body Fat Calculator</Link>, and{" "}
              <Link href="/ideal-weight-calculator.html">Ideal Weight Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is the difference between Spoon and Triangle (Pear) shapes?</summary>
                <p>
                  Both have fuller hips than bust, but a Spoon shape has a more pronounced shelf at
                  the high hip (high-hip-to-waist ratio ≥ 1.193) and a sharper waist indentation.
                </p>
              </details>
              <details>
                <summary>Does body shape determine health risk?</summary>
                <p>
                  No. Body shape categories come from apparel sizing research. For health
                  screening, clinicians look at waist circumference, waist-to-hip ratio, and
                  metabolic markers rather than fashion categories.
                </p>
              </details>
              <details>
                <summary>Can strength training or weight changes alter my body shape?</summary>
                <p>
                  Yes. Muscle hypertrophy in the shoulders, back, or glutes and changes in body fat
                  distribution can shift your bust, waist, and hip ratios over time.
                </p>
              </details>
              <details>
                <summary>Should I measure in inches or centimeters?</summary>
                <p>
                  Either unit works identically—the calculator converts centimeters to inches
                  internally before applying the NCSU FFIT thresholds.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="related-section" aria-labelledby="related-heading">
          <div className="section-heading section-heading--simple">
            <div>
              <p className="eyebrow">KEEP EXPLORING</p>
              <h2 id="related-heading">Related health &amp; fitness tools</h2>
            </div>
          </div>
          <div className="related-card">
            <span className="tool-card__icon tool-card__icon--green" aria-hidden="true">
              ♥
            </span>
            <div>
              <strong>Fitness &amp; Health Calculators</strong>
              <p>Explore BMI, body fat, ideal weight, BMR, and nutrition calculators.</p>
            </div>
            <Link
              href="/fitness-and-health-calculator.html"
              aria-label="Browse fitness and health calculators"
            >
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your body measurements are calculated locally in this
          browser and are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
