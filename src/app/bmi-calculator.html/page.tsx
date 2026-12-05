import type { Metadata } from "next";
import Link from "next/link";
import { BmiCalculator } from "@/components/bmi-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "BMI Calculator" },
  description:
    "Calculate adult Body Mass Index (BMI), BMI Prime, Ponderal Index, and healthy weight range in US or metric units with CDC and WHO weight-status categories.",
  alternates: { canonical: "/bmi-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "BMI Calculator",
  applicationCategory: "HealthApplication",
  operatingSystem: "Any",
  description:
    "Calculate adult Body Mass Index (BMI), BMI Prime, Ponderal Index, and healthy weight range in US or metric units.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function BmiCalculatorPage() {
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
        <span aria-current="page">BMI Calculator</span>
      </nav>

      <h1 className="calculator-page__title">BMI Calculator</h1>
      <PageAdRailLayout categoryId="health" currentPath="bmi-calculator.html"
        mobileRailAtContentBreak>
        <BmiCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Body Mass Index formulas &amp; screening categories</h2>
            <p>
              Body Mass Index (BMI) is a height-to-weight screening ratio used by the Centers for
              Disease Control and Prevention (CDC) and the World Health Organization (WHO) to
              categorize adult weight status at the population level.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>US Units Formula</h3>
                  <p>
                    Using total height in inches (<em>feet × 12 + inches</em>) and weight in
                    pounds, multiply the ratio by the standard conversion factor of 703:
                  </p>
                  <code>BMI = (weight in lbs ÷ (height in inches)²) × 703</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Metric Units Formula</h3>
                  <p>
                    Using weight in kilograms and height in meters (<em>height in cm ÷ 100</em>):
                  </p>
                  <code>BMI = weight in kg ÷ (height in meters)²</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>BMI Prime &amp; Healthy Weight Range</h3>
                  <p>
                    BMI Prime divides your BMI by 25.0 (the upper boundary of the CDC Healthy Weight
                    range). The healthy weight range solves the BMI formula for 18.5 and 24.9 at
                    your height.
                  </p>
                  <code>BMI Prime = BMI ÷ 25 · Healthy Range = (18.5 to 24.9) × (height in m)²</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>5 ft 10 in · 160 lbs</h2>
              <div className="example-equation">
                <span>160 lbs ÷ (70 in)² × 703</span>
                <span>= 22.96</span>
                <strong>BMI 23.0 · Healthy Weight</strong>
              </div>
              <p>
                At 5 ft 10 in (177.8 cm), BMI Prime is 0.92 and the CDC healthy weight range (BMI
                18.5–24.9) spans 128.9–173.5 lbs (58.5–78.7 kg).
              </p>
            </section>

            <section className="notes-card">
              <h2>CDC screening &amp; limits</h2>
              <ul>
                <li>
                  Per CDC guidance, BMI is a screening tool, not a diagnostic measure of body
                  fatness or the individual health of a person.
                </li>
                <li>
                  Standard adult cutoffs apply to adults aged 20 and older; children and teens
                  require age- and sex-specific CDC growth-chart percentiles.
                </li>
                <li>
                  BMI does not distinguish between lean muscle mass, bone density, and body fat.
                </li>
                <li>All measurements stay in your browser; nothing is transmitted or stored.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="health" currentPath="bmi-calculator.html" />

        <section className="seo-guide" aria-labelledby="bmi-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">BMI GUIDE</p>
            <h2 id="bmi-guide-heading">Understanding adult BMI categories, limits, and next steps</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why CDC classifies BMI as a screening tool—not a diagnosis</h3>
            <p>
              Although <strong>BMI</strong> correlates with body fat at the population level, it
              cannot directly measure body fat percentage or fat distribution. Muscular athletes may
              register an Overweight BMI despite low body fat, while older adults who have lost
              muscle mass can fall inside the Healthy Weight range while carrying higher visceral
              fat. For a fuller picture alongside <strong>Height</strong> and{" "}
              <strong>Weight</strong>, pair this screening check with our{" "}
              <Link href="/body-fat-calculator.html">Body Fat Calculator</Link> and consult a
              qualified healthcare clinician for any medical evaluation.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>CDC vs. WHO adult weight-status thresholds</h3>
            <p>
              Both the CDC and WHO use identical core adult cutoffs: below 18.5 is{" "}
              <strong>Underweight</strong>, 18.5–24.9 is <strong>Healthy Weight</strong>,
              25.0–29.9 is <strong>Overweight</strong>, and 30.0 or higher is{" "}
              <strong>Obesity</strong> (subdivided into Class I: 30.0–34.9, Class II: 35.0–39.9,
              and Class III: ≥ 40.0). The WHO classification additionally subdivides Underweight into
              Mild (17.0–18.4), Moderate (16.0–16.9), and Severe Thinness (&lt; 16.0).
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Planning nutrition and energy targets safely</h3>
            <p>
              If you are using your healthy weight range to plan gradual weight management, estimate
              your resting energy with our <Link href="/bmr-calculator.html">BMR Calculator</Link>,
              calculate daily maintenance calories on the{" "}
              <Link href="/tdee-calculator.html">TDEE Calculator</Link>, or set daily calorie and
              macronutrient targets with the{" "}
              <Link href="/calorie-calculator.html">Calorie Calculator</Link> and{" "}
              <Link href="/macro-calculator.html">Macro Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Does BMI diagnose body fatness or health risk?</summary>
                <p>
                  No. As the CDC notes, BMI is a simple height-to-weight screening metric, not a
                  medical diagnosis. A clinician considers waist circumference, body composition,
                  blood pressure, lab markers, and family history alongside BMI.
                </p>
              </details>
              <details>
                <summary>What is BMI Prime and how do I read it?</summary>
                <p>
                  <strong>BMI Prime</strong> is your BMI divided by 25.0. A value below 1.00 places
                  you below the Overweight threshold, with 0.74 to 0.996 corresponding to the
                  18.5–24.9 Healthy Weight band.
                </p>
              </details>
              <details>
                <summary>What is the Ponderal Index?</summary>
                <p>
                  The <strong>Ponderal Index</strong> divides weight (kg) by height cubed (m³)
                  instead of height squared. Because it scales cubically with height, it can be less
                  skewed for very tall or very short adults.
                </p>
              </details>
              <details>
                <summary>Can I use this BMI calculator for children or teenagers?</summary>
                <p>
                  The adult categories shown here apply to adults aged 20 and older. For ages 2 to
                  19, pediatricians interpret BMI using CDC age- and sex-specific percentile growth
                  charts rather than fixed adult cutoffs.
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
              <p>Explore body fat, BMR, TDEE, calorie, macro, and pace calculators.</p>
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
          <span aria-hidden="true">◎</span> Your height and weight are calculated locally in this
          browser and are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
