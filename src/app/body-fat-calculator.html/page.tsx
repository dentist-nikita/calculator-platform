import type { Metadata } from "next";
import Link from "next/link";
import { BodyFatCalculator } from "@/components/body-fat-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Body Fat Calculator" },
  description:
    "Estimate body fat percentage, fat mass, lean body mass, and ACE category using the U.S. Navy circumference method and a BMI-based comparison.",
  alternates: { canonical: "/body-fat-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Body Fat Calculator",
  applicationCategory: "HealthApplication",
  operatingSystem: "Any",
  description:
    "Estimate body fat percentage, fat mass, and lean body mass using the U.S. Navy circumference equations in US or metric units.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function BodyFatCalculatorPage() {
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
        <span aria-current="page">Body Fat Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Body Fat Calculator</h1>
      <PageAdRailLayout categoryId="health" currentPath="body-fat-calculator.html"
        mobileRailAtContentBreak>
        <BodyFatCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>U.S. Navy circumference &amp; BMI body-fat equations</h2>
            <p>
              Circumference equations estimate body density from height and tape-measure girth
              sites, then convert density into body fat percentage using the Siri equation.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>U.S. Navy Formula — Male</h3>
                  <p>
                    Uses height, neck, and waist circumference (at the navel) in centimeters:
                  </p>
                  <code>
                    495 ÷ (1.0324 − 0.19077 × log₁₀(waist − neck) + 0.15456 × log₁₀(height)) − 450
                  </code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>U.S. Navy Formula — Female</h3>
                  <p>
                    Adds hip circumference at the widest point to account for sex-specific fat
                    distribution:
                  </p>
                  <code>
                    495 ÷ (1.29579 − 0.35004 × log₁₀(waist + hip − neck) + 0.22100 × log₁₀(height)) − 450
                  </code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Fat Mass, Lean Mass &amp; BMI Comparison</h3>
                  <p>
                    Once body fat percentage is estimated, fat mass is{" "}
                    <em>weight × (BF% ÷ 100)</em> and lean mass is <em>weight − fat mass</em>. The
                    Deurenberg BMI equation provides a secondary comparison.
                  </p>
                  <code>BMI BF% = 1.20 × BMI + 0.23 × Age − 10.8 × Sex − 5.4</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>25 yr male · 170 lbs · 5 ft 10 in</h2>
              <div className="example-equation">
                <span>Neck 15.5 in · Waist 34 in</span>
                <span>U.S. Navy Method</span>
                <strong>= 16.7% Body Fat (Fitness)</strong>
              </div>
              <p>
                At 170 lbs total weight, 16.7% body fat equals roughly 28.4 lbs of fat mass and
                141.6 lbs of lean body mass, placing the result in the ACE Fitness range (14%–17.9%
                for men).
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>
                  Tape-measure equations are population-level screening estimates, not clinical
                  scans (such as DEXA) or a medical diagnosis.
                </li>
                <li>
                  Measure neck just below the larynx, male waist at the navel, female waist at the
                  narrowest point, and hips at the widest circumference.
                </li>
                <li>
                  Valid estimates require waist (or waist + hip for women) to exceed neck
                  circumference.
                </li>
                <li>All measurements stay in your browser; nothing is transmitted or stored.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="health" currentPath="body-fat-calculator.html" />

        <section className="seo-guide" aria-labelledby="body-fat-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">BODY COMPOSITION GUIDE</p>
            <h2 id="body-fat-guide-heading">
              How the U.S. Navy method works and how to measure accurately
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why circumference estimates complement BMI</h3>
            <p>
              Standard <Link href="/bmi-calculator.html">BMI</Link> only looks at{" "}
              <strong>Weight</strong> and <strong>Height</strong>, so it cannot tell muscle apart
              from fat. By incorporating <strong>Neck</strong>, <strong>Waist</strong>, and (for
              women) <strong>Hip</strong> circumferences, the U.S. Navy method estimates both your
              body fat percentage and your <strong>Lean Body Mass</strong>—which you can also plug
              into the Katch-McArdle option on our{" "}
              <Link href="/bmr-calculator.html">BMR Calculator</Link> or{" "}
              <Link href="/tdee-calculator.html">TDEE Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Tips for consistent tape-measure readings</h3>
            <ul>
              <li>
                <strong>Use a flexible, non-stretch tape:</strong> Keep the tape level and snug
                against bare skin without compressing soft tissue.
              </li>
              <li>
                <strong>Measure at the same time of day:</strong> Morning measurements before meals
                minimize daily hydration and bloating swings.
              </li>
              <li>
                <strong>Exhale normally:</strong> Take waist measurements at the end of a relaxed
                exhale rather than pulling in your stomach.
              </li>
            </ul>
          </div>

          <div className="seo-guide__section">
            <h3>Connecting body composition to calorie and macro planning</h3>
            <p>
              Once you know your estimated fat mass and lean mass, you can set realistic daily
              calorie targets on our{" "}
              <Link href="/calorie-calculator.html">Calorie Calculator</Link> and allocate protein,
              carbohydrates, and fat with the{" "}
              <Link href="/macro-calculator.html">Macro Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>How accurate is the U.S. Navy body fat formula?</summary>
                <p>
                  For most adults, the U.S. Navy circumference method typically falls within 3%–4% of
                  laboratory methods such as hydrostatic weighing or DEXA when measurements are
                  taken consistently, though individual body shapes can vary.
                </p>
              </details>
              <details>
                <summary>Why does the female formula require a hip measurement?</summary>
                <p>
                  Women naturally store a larger proportion of subcutaneous fat around the hips and
                  pelvis than men. Including <strong>Hip</strong> circumference improves the
                  regression fit for female body density.
                </p>
              </details>
              <details>
                <summary>What is the difference between Navy BF% and BMI-based BF%?</summary>
                <p>
                  The <strong>U.S. Navy</strong> result uses your actual tape measurements, while
                  the <strong>Deurenberg BMI</strong> estimate infers body fat solely from BMI,{" "}
                  <strong>Age</strong>, and <strong>Biological sex</strong>. Muscular individuals
                  often see a higher BMI-based estimate than their Navy estimate.
                </p>
              </details>
              <details>
                <summary>What are the ACE body fat categories?</summary>
                <p>
                  The American Council on Exercise (ACE) groups adult body fat into Essential Fat
                  (2–5% men / 10–13% women), Athletes (6–13% / 14–20%), Fitness (14–17% / 21–24%),
                  Average (18–24% / 25–31%), and Above Average (≥ 25% men / ≥ 32% women).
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
              <p>Explore BMI, BMR, TDEE, calorie, macro, and pace calculators.</p>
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
