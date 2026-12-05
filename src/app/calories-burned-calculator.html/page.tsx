import type { Metadata } from "next";
import Link from "next/link";
import { CaloriesBurnedCalculator } from "@/components/calories-burned-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Calories Burned Calculator" },
  description:
    "Estimate calories burned during walking, running, cycling, swimming, strength training, and daily activities using Compendium MET values, duration, and body weight.",
  alternates: { canonical: "/calories-burned-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Calories Burned Calculator",
  applicationCategory: "HealthApplication",
  operatingSystem: "Any",
  description:
    "Estimate MET-based energy expenditure (kcal) from physical activity, duration, and body weight.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function CaloriesBurnedCalculatorPage() {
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
        <span aria-current="page">Calories Burned Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Calories Burned Calculator</h1>
      <PageAdRailLayout categoryId="health" currentPath="calories-burned-calculator.html"
        mobileRailAtContentBreak>
        <CaloriesBurnedCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>MET-based energy expenditure (ACSM equation)</h2>
            <p>
              Exercise physiologists express activity intensity in{" "}
              <strong>Metabolic Equivalents of Task (METs)</strong>, where 1 MET equals resting
              oxygen uptake (~3.5 mL O₂/kg/min). Using Compendium of Physical Activities MET values,
              energy expenditure scales with body weight and duration.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Calories per Minute</h3>
                  <p>Using body weight in kilograms (<em>lbs × 0.45359237</em>):</p>
                  <code>kcal / min = (MET × 3.5 × Weight in kg) ÷ 200</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Total Activity Calories</h3>
                  <p>Multiply the per-minute burn rate by your session duration in minutes:</p>
                  <code>Total Calories (kcal) = (kcal / min) × Duration (minutes)</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Running 6.0 mph (9.8 MET) · 70 kg · 30 min</h2>
              <div className="example-equation">
                <span>(9.8 × 3.5 × 70) ÷ 200 = 12.005 kcal/min</span>
                <span>12.005 × 30 minutes</span>
                <strong>360 kcal burned</strong>
              </div>
              <p>
                A 60-minute run at the same 9.8 MET intensity burns approximately 720 kcal for a
                70 kg (154.3 lb) adult.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>
                  MET values represent population averages for gross energy expenditure (including
                  resting metabolism during the activity).
                </li>
                <li>
                  Individual burn varies with fitness level, running economy, incline, temperature,
                  and body composition.
                </li>
                <li>All inputs remain in your browser; nothing is transmitted or stored.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="health" currentPath="calories-burned-calculator.html" />

        <section className="seo-guide" aria-labelledby="cb-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">ENERGY EXPENDITURE GUIDE</p>
            <h2 id="cb-guide-heading">
              Understanding MET values, gross vs. net burn, and daily calorie planning
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>What is a MET value?</h3>
            <p>
              A <strong>MET</strong> compares the energy cost of an activity to quiet sitting (1.0
              MET). Moderate-intensity activities such as brisk walking (3.5 mph) typically fall
              between 3.0 and 5.9 METs, while vigorous running or lap swimming exceeds 6.0 METs.
              You can also select <em>Custom MET value</em> in the calculator to test any published
              Compendium figure.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Why body weight changes calories burned</h3>
            <p>
              Moving a heavier body mass requires more mechanical work and oxygen consumption per
              minute. As a result, a 200 lb person burns more calories than a 140 lb person
              performing the same activity at the same pace and duration.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Combining workout burn with total daily energy expenditure</h3>
            <p>
              To avoid double-counting exercise when planning nutrition, check your baseline
              resting burn on the <Link href="/bmr-calculator.html">BMR Calculator</Link>, total
              daily burn on the <Link href="/tdee-calculator.html">TDEE Calculator</Link>, or heart
              rate training zones on the{" "}
              <Link href="/target-heart-rate-calculator.html">Target Heart Rate Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Does this include resting calories burned during the workout?</summary>
                <p>
                  Yes. Standard MET calculations report gross energy expenditure, which includes
                  your baseline resting metabolism (1 MET) plus the extra energy of movement.
                </p>
              </details>
              <details>
                <summary>Why do fitness trackers sometimes show different numbers?</summary>
                <p>
                  Wearables combine heart rate, accelerometer motion, and proprietary algorithms,
                  whereas MET calculators use standardized Compendium averages. Both are estimates
                  rather than direct calorimetry.
                </p>
              </details>
              <details>
                <summary>How do I enter an activity that is not listed?</summary>
                <p>
                  Choose <strong>Custom MET value</strong> at the bottom of the Activity dropdown
                  and enter any MET between 0.9 and 25.0.
                </p>
              </details>
              <details>
                <summary>Is burning more calories always better for fitness?</summary>
                <p>
                  Not necessarily. Sustainable progress balances aerobic volume, strength training,
                  adequate recovery, and balanced nutrition.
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
              <p>Explore TDEE, BMR, calorie, macro, pace, and heart rate calculators.</p>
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
          <span aria-hidden="true">◎</span> Your activity and weight inputs are calculated locally in
          this browser and are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
