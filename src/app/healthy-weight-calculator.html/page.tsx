import type { Metadata } from "next";
import Link from "next/link";
import { HealthyWeightCalculator } from "@/components/healthy-weight-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Healthy Weight Calculator" },
  description:
    "Find your CDC and WHO healthy adult weight range from your height using the standard 18.5–24.9 BMI bounds, plus full weight thresholds in pounds and kilograms.",
  alternates: { canonical: "/healthy-weight-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Healthy Weight Calculator",
  applicationCategory: "HealthApplication",
  operatingSystem: "Any",
  description:
    "Calculate your CDC/WHO healthy adult weight range (BMI 18.5–24.9) and category thresholds from height.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function HealthyWeightCalculatorPage() {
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
        <span aria-current="page">Healthy Weight Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Healthy Weight Calculator</h1>
      <PageAdRailLayout categoryId="health" currentPath="healthy-weight-calculator.html"
        mobileRailAtContentBreak>
        <HealthyWeightCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Deriving healthy weight from CDC/WHO BMI bounds</h2>
            <p>
              Both the Centers for Disease Control and Prevention (CDC) and the World Health
              Organization (WHO) define a healthy adult BMI range as <strong>18.5 to 24.9 kg/m²</strong>.
              Rearranging the BMI equation solves for weight directly from height.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Metric Healthy Weight Formula</h3>
                  <p>Convert height in centimeters to meters (<em>height ÷ 100</em>) and square it:</p>
                  <code>
                    Min Weight (kg) = 18.5 × (Height in m)² · Max Weight (kg) = 24.9 × (Height in m)²
                  </code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>US Units Conversion</h3>
                  <p>Using total inches (<em>feet × 12 + inches</em>) and the US BMI factor 703:</p>
                  <code>Weight (lbs) = BMI × (Height in inches)² ÷ 703</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Height: 5 ft 10 in (1.778 m)</h2>
              <div className="example-equation">
                <span>1.778² = 3.1613 m²</span>
                <span>18.5 × 3.1613 = 58.5 kg · 24.9 × 3.1613 = 78.7 kg</span>
                <strong>128.9 – 173.5 lbs (58.5 – 78.7 kg)</strong>
              </div>
              <p>
                The midpoint at BMI 21.7 corresponds to 151.2 lbs (68.6 kg).
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>
                  Applies to adults aged 20 and older; children and teens use age- and sex-specific
                  CDC percentile growth charts.
                </li>
                <li>
                  BMI-based weight ranges are population screening bands, not individual medical
                  diagnoses.
                </li>
                <li>All calculations run locally in your browser; nothing is stored or shared.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="health" currentPath="healthy-weight-calculator.html" />

        <section className="seo-guide" aria-labelledby="hw-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">HEALTHY WEIGHT GUIDE</p>
            <h2 id="hw-guide-heading">
              Interpreting your healthy weight range and planning next steps
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why a range is more useful than a single target weight</h3>
            <p>
              Unlike single-number formulas, the 18.5–24.9 BMI band spans roughly 35–45 pounds for an
              average-height adult. That flexibility accounts for natural differences in skeletal
              frame size, muscle mass, and hydration. To compare this range with classic clinical
              equations, see our <Link href="/ideal-weight-calculator.html">Ideal Weight Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Looking beyond scale weight</h3>
            <p>
              Muscle tissue is denser than adipose tissue, so athletic individuals may sit above the
              24.9 BMI boundary with low body fat. Conversely, waist circumference and body-fat
              estimates provide important context—check your current status with the{" "}
              <Link href="/bmi-calculator.html">BMI Calculator</Link> and{" "}
              <Link href="/body-fat-calculator.html">Body Fat Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Planning gradual, sustainable weight management</h3>
            <p>
              For safe, evidence-based calorie planning, estimate your daily maintenance energy on
              the <Link href="/tdee-calculator.html">TDEE Calculator</Link> and set balanced meal
              targets with the <Link href="/calorie-calculator.html">Calorie Calculator</Link>.
              Always consult a qualified healthcare professional before starting an aggressive
              weight-loss or weight-gain program.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>How is the healthy weight range calculated?</summary>
                <p>
                  It multiplies your height in meters squared by 18.5 (the lower CDC/WHO Healthy
                  Weight BMI cutoff) and 24.9 (the upper cutoff).
                </p>
              </details>
              <details>
                <summary>Does age or sex change the CDC healthy BMI range?</summary>
                <p>
                  For adults aged 20 and older, the standard CDC and WHO healthy BMI band of
                  18.5–24.9 is the same regardless of age or sex, though clinicians may interpret
                  individual targets differently for older adults or athletes.
                </p>
              </details>
              <details>
                <summary>What is the midpoint weight shown in the results?</summary>
                <p>
                  The midpoint corresponds to a BMI of 21.7 kg/m², halfway between 18.5 and 24.9,
                  shown purely as a reference center of the healthy band.
                </p>
              </details>
              <details>
                <summary>Can I use this calculator for children or teenagers?</summary>
                <p>
                  No. For ages 2 to 19, pediatricians evaluate healthy weight using CDC age- and
                  sex-specific BMI-for-age percentile charts rather than fixed adult cutoffs.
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
            <span className="tool-card__icon tool-card__icon--green" aria-hidden="true">♥</span>
            <div>
              <strong>Fitness &amp; Health Calculators</strong>
              <p>Explore BMI, ideal weight, body fat, BMR, and calorie calculators.</p>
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
          <span aria-hidden="true">◎</span> Your height is calculated locally in this browser and is
          never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
