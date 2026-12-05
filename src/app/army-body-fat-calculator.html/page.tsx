import type { Metadata } from "next";
import Link from "next/link";
import { ArmyBodyFatCalculator } from "@/components/army-body-fat-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Army Body Fat Calculator" },
  description:
    "Estimate body fat percentage using the US Army Directive 2023-11 / AR 600-9 single-site waist circumference formula and compare against age-group ABCP standards.",
  alternates: { canonical: "/army-body-fat-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Army Body Fat Calculator",
  applicationCategory: "HealthApplication",
  operatingSystem: "Any",
  description:
    "Estimate body fat percentage using the US Army Directive 2023-11 / AR 600-9 single-site circumference equation (effective June 2023).",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function ArmyBodyFatCalculatorPage() {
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
        <span aria-current="page">Army Body Fat Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Army Body Fat Calculator</h1>
      <PageAdRailLayout categoryId="health" currentPath="army-body-fat-calculator.html"
        mobileRailAtContentBreak>
        <ArmyBodyFatCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>US Army AR 600-9 single-site tape test (June 2023)</h2>
            <p>
              In June 2023, Army Directive 2023-11 updated the Army Body Composition Program (AR
              600-9) to a single-site circumference equation measured at the navel, replacing the
              older multi-site neck/waist/hip method.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Male Body Fat Equation</h3>
                  <p>Uses body weight in pounds and abdomen circumference at the navel in inches:</p>
                  <code>%BF = −26.97 − (0.12 × Weight in lbs) + (1.99 × Waist in inches)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Female Body Fat Equation</h3>
                  <p>Uses body weight in pounds and waist circumference at the navel in inches:</p>
                  <code>%BF = −9.15 − (0.015 × Weight in lbs) + (1.27 × Waist in inches)</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Age-Group Maximum Standards</h3>
                  <p>
                    Estimated body fat is rounded to the nearest whole percent and compared against
                    AR 600-9 maximum allowable thresholds for ages 17–20, 21–27, 28–39, and 40+.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Male · Age 21 · 165 lbs · 34 in waist</h2>
              <div className="example-equation">
                <span>−26.97 − (0.12 × 165) + (1.99 × 34)</span>
                <span>= −26.97 − 19.80 + 67.66</span>
                <strong>20.9% Body Fat (Max 22% · Within Standard)</strong>
              </div>
              <p>
                At 20.9% estimated body fat, a 21-year-old male falls below the 22% AR 600-9
                maximum allowable threshold for the 21–27 age group.
              </p>
            </section>

            <section className="notes-card">
              <h2>Regulation date &amp; disclaimer</h2>
              <ul>
                <li>
                  Implements the June 2023 Army Directive 2023-11 / AR 600-9 single-site
                  circumference formula.
                </li>
                <li>
                  Informational estimate only—official ABCP taping, rounding, and ACFT exemption
                  rules are administered exclusively by authorized unit personnel.
                </li>
                <li>
                  Not a medical diagnosis of body composition or health risk; consult a qualified
                  clinician for health evaluations.
                </li>
                <li>All inputs stay in your browser; nothing is transmitted or stored.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="health" currentPath="army-body-fat-calculator.html" />

        <section className="seo-guide" aria-labelledby="abf-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">AR 600-9 GUIDE</p>
            <h2 id="abf-guide-heading">
              Understanding the 2023 Army tape test update and measurement technique
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>How the June 2023 single-site tape test differs from the legacy formula</h3>
            <p>
              Prior to June 2023, AR 600-9 relied on neck, waist, and (for females) hip
              circumferences plus height. Army Directive 2023-11 simplified assessment to a single
              horizontal circumference measurement taken directly over the navel (belly button)
              combined with scale weight, improving consistency across units.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Tips for consistent self-measurement</h3>
            <p>
              Stand relaxed with arms at your sides, place a non-elastic tape measure level around
              your abdomen across the navel, and read the measurement at the end of a normal,
              relaxed exhalation without pulling the tape tight into the skin.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Comparing Army estimates with other body-composition tools</h3>
            <p>
              If you want to compare the AR 600-9 single-site formula against the US Navy
              circumference method, try our{" "}
              <Link href="/body-fat-calculator.html">Body Fat Calculator</Link>,{" "}
              <Link href="/lean-body-mass-calculator.html">Lean Body Mass Calculator</Link>, or{" "}
              <Link href="/bmi-calculator.html">BMI Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why is height not required in the 2023 Army Body Fat formula?</summary>
                <p>
                  Army Directive 2023-11 (effective June 2023) replaced the older height-and-neck
                  equations with a regression model based solely on sex, body weight, and navel
                  circumference.
                </p>
              </details>
              <details>
                <summary>What happens if a soldier exceeds the AR 600-9 body fat limit?</summary>
                <p>
                  Under current Army policy, soldiers who score 540 or higher on the Army Combat
                  Fitness Test (ACFT) with at least 80 points in every event may be exempt from
                  body fat standards, subject to official unit verification.
                </p>
              </details>
              <details>
                <summary>Does this calculator work with metric measurements?</summary>
                <p>
                  Yes. Switch to Metric Units to enter kilograms and centimeters; the calculator
                  converts them to exact pounds and inches before applying the AR 600-9 equation.
                </p>
              </details>
              <details>
                <summary>Is the Army tape test a medical diagnosis of obesity?</summary>
                <p>
                  No. It is an administrative military screening standard, not a clinical body-fat
                  scan (such as DEXA) or a medical diagnosis.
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
              <p>Explore body fat, BMI, lean body mass, ideal weight, and calorie calculators.</p>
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
          <span aria-hidden="true">◎</span> Your measurements are calculated locally in this browser
          and are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
