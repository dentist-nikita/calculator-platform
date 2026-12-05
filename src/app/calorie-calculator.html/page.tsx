import type { Metadata } from "next";
import Link from "next/link";
import { CalorieCalculator } from "@/components/calorie-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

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

      <h1 className="calculator-page__title">Calorie Calculator</h1>
      <PageAdRailLayout categoryId="health" currentPath="calorie-calculator.html"
        mobileRailAtContentBreak>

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
      <PageAdRailMobileInline categoryId="health" currentPath="calorie-calculator.html" />

      <section className="seo-guide" aria-labelledby="calorie-guide-heading">
        <div className="seo-guide__header">
          <p className="eyebrow">DAILY CALORIE GUIDE</p>
          <h2 id="calorie-guide-heading">Understanding maintenance calories, BMR equations, and pacing</h2>
        </div>

        <div className="seo-guide__section">
          <h3>Maintenance calories (TDEE) vs. Basal Metabolic Rate (BMR)</h3>
          <p>
            Your <strong>Basal Metabolic Rate (BMR)</strong> is the baseline energy your body uses at
            complete rest to keep vital organs functioning, while{" "}
            <strong>Total Daily Energy Expenditure (TDEE)</strong>—your maintenance calorie
            estimate—adds the energy burned through daily movement and structured exercise. In the
            calculator above, your <strong>Age (years)</strong>, <strong>Biological sex</strong>,{" "}
            <strong>Height</strong>, and <strong>Weight</strong> establish your BMR, and your{" "}
            <strong>Activity level</strong> scales that baseline to estimate daily maintenance
            needs in either <strong>kcal</strong> or <strong>kJ</strong>. To inspect resting energy
            alone, see our <Link href="/bmr-calculator.html">BMR Calculator</Link>, or compare
            full-day expenditure breakdowns on our{" "}
            <Link href="/tdee-calculator.html">TDEE Calculator</Link>.
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>Comparing Mifflin-St Jeor, Revised Harris-Benedict, and Katch-McArdle</h3>
          <p>
            Open the <strong>Equation &amp; output units</strong> section to switch between three
            widely used predictive formulas:
          </p>
          <ul>
            <li>
              <strong>Mifflin-St Jeor (1990 — Default):</strong> Generally considered the most
              accurate general-purpose estimate for healthy adults when body composition is unknown.
            </li>
            <li>
              <strong>Revised Harris-Benedict (1984):</strong> Roza and Shizgal&apos;s update to the
              classic 1919 equation; it often produces slightly higher estimates for heavier or more
              muscular individuals.
            </li>
            <li>
              <strong>Katch-McArdle (1996):</strong> Estimates resting energy directly from Lean
              Body Mass using your <strong>Body fat (%)</strong> input instead of biological sex,
              which is helpful if you already know your body fat percentage.
            </li>
          </ul>
        </div>

        <div className="seo-guide__section">
          <h3>Choosing an activity multiplier and safe deficit or surplus pacing</h3>
          <p>
            Select an <strong>Activity level</strong> that reflects your typical weekly routine—from{" "}
            <strong>1.0× (BMR only)</strong> and <strong>1.2× (Sedentary)</strong> for desk-based
            days up to <strong>1.375× (Light)</strong>, <strong>1.55× (Moderate)</strong>,{" "}
            <strong>1.725× (Active)</strong>, and <strong>1.9× (Very Active)</strong> for demanding
            training or physical jobs. When setting a goal, mild targets (±250 kcal/day, roughly 0.5
            lb/week) and moderate targets (±500 kcal/day, roughly 1 lb/week) are easier to sustain
            than aggressive cuts. Very low-calorie diets—especially below roughly 1,200 kcal/day
            for women or 1,500 kcal/day for men—can risk nutrient shortfalls, fatigue, and lean
            mass loss, so treat these numbers as general wellness estimates and consult a physician
            or registered dietitian before making major dietary changes.
          </p>
          <p>
            Once you have a daily calorie target, you can translate it into protein, carbohydrate,
            and fat grams with our <Link href="/macro-calculator.html">Macro Calculator</Link>, or
            check weight-for-height screening ranges on the{" "}
            <Link href="/bmi-calculator.html">BMI Calculator</Link>.
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>Frequently asked questions</h3>
          <div className="faq-list">
            <details>
              <summary>Why does the same weight give different calorie needs at different activity levels?</summary>
              <p>
                Body size determines your resting BMR, but daily movement and exercise can add
                hundreds of calories per day. Switching from <strong>Sedentary (1.2×)</strong> to{" "}
                <strong>Moderate (1.55×)</strong> increases estimated maintenance calories by nearly
                30% for the exact same height, weight, and age.
              </p>
            </details>
            <details>
              <summary>Which BMR equation should I pick if I am unsure?</summary>
              <p>
                Keep the default <strong>Mifflin-St Jeor (1990)</strong> option unless you have a
                reliable body fat measurement, in which case <strong>Katch-McArdle</strong> can
                better account for higher or lower lean muscle mass.
              </p>
            </details>
            <details>
              <summary>Are 250 kcal and 500 kcal deficits guaranteed to produce exact weekly weight loss?</summary>
              <p>
                No. Those targets are linear approximations based on ~3,500 kcal per pound of body
                weight. Real-world weight change fluctuates with water balance, glycogen stores,
                and metabolic adaptation over time.
              </p>
            </details>
            <details>
              <summary>Why should I be cautious about eating below 1,200 or 1,500 kcal per day?</summary>
              <p>
                Extreme calorie deficits make it difficult to meet essential protein, vitamin, and
                mineral needs and can increase muscle loss or fatigue. Any very low-calorie plan
                should be supervised by a healthcare professional or registered dietitian.
              </p>
            </details>
          </div>
        </div>
      </section>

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
