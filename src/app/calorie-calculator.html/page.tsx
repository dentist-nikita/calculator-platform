import type { Metadata } from "next";
import Link from "next/link";
import { CalorieCalculator } from "@/components/calorie-calculator";
import { PageAdRailLayout } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Calorie Calculator" },
  description:
    "Estimate daily maintenance calories (TDEE) and mild or moderate weight loss and gain targets using Mifflin-St Jeor, Revised Harris-Benedict, or Katch-McArdle equations.",
  alternates: { canonical: "/calorie-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Calorie Calculator",
  applicationCategory: "HealthApplication",
  operatingSystem: "Any",
  description:
    "Daily calorie needs (TDEE) calculator with US and metric units, activity multipliers, and mild/moderate weight-change estimates.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function CalorieCalculatorPage() {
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
        <span aria-current="page">Calorie Calculator</span>
      </nav>

      <header className="page-intro page-intro--tool">
        <div>
          <p className="eyebrow">HEALTH &amp; FITNESS · DAILY ENERGY</p>
          <h1>Calorie Calculator</h1>
          <p>
            Estimate your daily maintenance calories (Total Daily Energy Expenditure) and explore
            mild or moderate weight-loss and weight-gain targets using US or metric units.
          </p>
        </div>
        <span className="intro-mark" aria-hidden="true">♥</span>
      </header>
      <PageAdRailLayout categoryId="health" currentPath="calorie-calculator.html">

      <CalorieCalculator />

      <div className="content-grid">
        <article className="content-card">
          <p className="eyebrow">HOW IT WORKS</p>
          <h2>How daily calorie needs are estimated</h2>
          <p>
            Daily calorie needs combine your Basal Metabolic Rate (BMR) with a physical activity
            factor to estimate Total Daily Energy Expenditure (TDEE).
          </p>
          <div className="method-list">
            <section>
              <span className="method-number">01</span>
              <div>
                <h3>Basal Metabolic Rate (BMR)</h3>
                <p>
                  By default, this tool uses the Mifflin-St Jeor (1990) equation, with options to
                  switch to Revised Harris-Benedict (1984) or Katch-McArdle (1996, using body fat
                  percentage).
                </p>
                <code>Mifflin-St Jeor: 10×kg + 6.25×cm − 5×age + (+5 male / −161 female)</code>
              </div>
            </section>
            <section>
              <span className="method-number">02</span>
              <div>
                <h3>Activity Multiplier (TDEE)</h3>
                <p>
                  BMR is multiplied by an activity factor ranging from 1.0× (BMR only) and 1.2×
                  (sedentary) up to 1.55× (moderate exercise) and 1.9× (very active).
                </p>
                <code>Maintenance Calories = BMR × Activity Multiplier</code>
              </div>
            </section>
            <section>
              <span className="method-number">03</span>
              <div>
                <h3>Weight Loss &amp; Gain Targets</h3>
                <p>
                  Mild targets adjust maintenance energy by ±250 kcal/day (~0.5 lb or ~0.25 kg per
                  week), while moderate targets adjust by ±500 kcal/day (~1 lb or ~0.5 kg per week).
                </p>
              </div>
            </section>
          </div>
        </article>

        <aside className="side-column">
          <section className="example-card">
            <p className="eyebrow">WORKED EXAMPLE</p>
            <h2>30 yr male · 5 ft 10 in · 170 lbs</h2>
            <div className="example-equation">
              <span>BMR: 1,737 kcal/day</span>
              <span>Moderate (1.55×)</span>
              <strong>= 2,693 kcal/day</strong>
            </div>
            <p>
              Mild weight loss (−250 kcal/day) is 2,443 kcal/day, and moderate weight loss (−500
              kcal/day) is 2,193 kcal/day.
            </p>
          </section>

          <section className="notes-card">
            <h2>Assumptions &amp; limits</h2>
            <ul>
              <li>These figures are general wellness screening estimates, not medical advice or a personalized nutrition prescription.</li>
              <li>Real-world weight change is nonlinear over time as metabolism adapts to changes in body mass.</li>
              <li>Consult a physician or registered dietitian before following a low-calorie plan, especially under 1,200 kcal/day (women) or 1,500 kcal/day (men).</li>
              <li>All inputs remain in your browser and are never sent to any server.</li>
            </ul>
          </section>
        </aside>
      </div>

      <section className="related-section" aria-labelledby="related-heading">
        <div className="section-heading section-heading--simple">
          <div>
            <p className="eyebrow">KEEP EXPLORING</p>
            <h2 id="related-heading">Related tools &amp; next steps</h2>
          </div>
        </div>
        <div className="related-card">
          <span className="tool-card__icon tool-card__icon--green" aria-hidden="true">♥</span>
          <div>
            <strong>Fitness &amp; Health Calculators</strong>
            <p>Browse BMR, BMI, body fat, ideal weight, and pace calculators.</p>
          </div>
          <Link href="/fitness-and-health-calculator.html" aria-label="Browse fitness and health calculators">
            View tools <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="related-card" style={{ marginTop: "12px" }}>
          <span className="tool-card__icon tool-card__icon--green" aria-hidden="true">◎</span>
          <div>
            <strong>Continue with Meal Planner (separate optional product)</strong>
            <p>
              If you want to manually log foods or assemble daily meal plans after estimating your
              energy needs, our separate Meal Planner workspace works independently—no health or
              calorie values are transferred in URLs or tracking.
            </p>
          </div>
        </div>
      </section>

      <p className="privacy-note">
        <span aria-hidden="true">◎</span> Your health inputs are calculated locally in this browser and are never sent to a server, URL query string, or ad network.
      </p>
      </PageAdRailLayout>
    </div>
  );
}
