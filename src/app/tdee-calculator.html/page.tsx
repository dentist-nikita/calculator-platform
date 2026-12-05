import type { Metadata } from "next";
import Link from "next/link";
import { TdeeCalculator } from "@/components/tdee-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "TDEE Calculator" },
  description:
    "Calculate your Total Daily Energy Expenditure (TDEE), Basal Metabolic Rate (BMR), and daily maintenance, cutting, or bulking calorie targets in US or metric units.",
  alternates: { canonical: "/tdee-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "TDEE Calculator",
  applicationCategory: "HealthApplication",
  operatingSystem: "Any",
  description:
    "Estimate Total Daily Energy Expenditure (TDEE) from BMR and Physical Activity Level (PAL) multipliers, with maintenance, cut, and bulk calorie targets.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function TdeeCalculatorPage() {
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
        <span aria-current="page">TDEE Calculator</span>
      </nav>

      <h1 className="calculator-page__title">TDEE Calculator</h1>
      <PageAdRailLayout categoryId="health" currentPath="tdee-calculator.html"
        mobileRailAtContentBreak>
        <TdeeCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Total Daily Energy Expenditure formula</h2>
            <p>
              Total Daily Energy Expenditure (TDEE) estimates the total calories you burn in 24
              hours by multiplying your resting Basal Metabolic Rate (BMR) by a Physical Activity
              Level (PAL) factor.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Step 1: Estimate BMR</h3>
                  <p>
                    By default, the calculator uses the Mifflin-St Jeor equation (1990) from weight
                    (kg), height (cm), and age (years), with options for Revised Harris-Benedict
                    (1984) or Katch-McArdle (lean body mass):
                  </p>
                  <code>Male: 10W + 6.25H − 5A + 5 · Female: 10W + 6.25H − 5A − 161</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Step 2: Multiply by Activity Factor</h3>
                  <p>
                    Standard PAL multipliers scale BMR from 1.2× (Sedentary) up to 1.9× (Very
                    Active) to account for daily movement, work, and exercise:
                  </p>
                  <code>TDEE = BMR × Activity Multiplier</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Step 3: Goal Calorie Adjustments</h3>
                  <p>
                    Eating near your TDEE maintains current weight. Subtracting 250–500 kcal/day
                    creates a mild to standard calorie deficit, while adding 250–500 kcal/day
                    supports gradual weight gain:
                  </p>
                  <code>Target = TDEE ± 250 or 500 kcal/day</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>30 yr male · 5 ft 10 in · 170 lbs</h2>
              <div className="example-equation">
                <span>BMR = 1,737 kcal/day</span>
                <span>× 1.55 (Moderate)</span>
                <strong>= 2,693 kcal/day TDEE</strong>
              </div>
              <p>
                Maintenance is ~2,693 kcal/day. A standard −500 kcal/day cut targets ~2,193
                kcal/day, while a mild +250 kcal/day bulk targets ~2,943 kcal/day.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>
                  TDEE is a population-level wellness estimate, not a medical diagnosis or clinical
                  indirect calorimetry measurement.
                </li>
                <li>
                  True daily burn shifts with non-exercise movement (NEAT), body composition,
                  hormones, illness, and metabolic adaptation.
                </li>
                <li>
                  Exact conversions: 1 in = 2.54 cm, 1 lb = 0.45359237 kg, 1 kcal = 4.184 kJ.
                </li>
                <li>All measurements stay in your browser; nothing is transmitted or stored.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="health" currentPath="tdee-calculator.html" />

        <section className="seo-guide" aria-labelledby="tdee-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">TDEE GUIDE</p>
            <h2 id="tdee-guide-heading">
              How to choose your activity level and adjust your TDEE over time
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Matching your lifestyle to the right activity multiplier</h3>
            <p>
              Choosing an honest <strong>Activity level</strong> is the biggest driver of TDEE
              accuracy. Most desk workers who exercise 2–3 times per week fit best in{" "}
              <strong>Light (1.375×)</strong> or <strong>Moderate (1.55×)</strong> rather than Very
              Active. Reserve <strong>Active (1.725×)</strong> and{" "}
              <strong>Very Active (1.9×)</strong> for physically demanding jobs or high-volume
              endurance training. To inspect your resting baseline alone, visit our{" "}
              <Link href="/bmr-calculator.html">BMR Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Turning TDEE into a practical nutrition plan</h3>
            <p>
              Once you have your maintenance TDEE, pick a sustainable target—such as a 250–500
              kcal/day deficit for fat loss or a 250 kcal/day surplus for lean muscle gain—and
              convert those calories into daily grams of protein, carbs, and fat with our{" "}
              <Link href="/macro-calculator.html">Macro Calculator</Link> or{" "}
              <Link href="/calorie-calculator.html">Calorie Calculator</Link>. If you want to use the
              Katch-McArdle equation, estimate your body fat first with our{" "}
              <Link href="/body-fat-calculator.html">Body Fat Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is the difference between BMR and TDEE?</summary>
                <p>
                  <strong>BMR</strong> is the energy your body burns at complete rest to keep
                  organs functioning. <strong>TDEE</strong> adds the calories burned from walking,
                  daily chores, work, digesting food, and structured exercise.
                </p>
              </details>
              <details>
                <summary>Should I eat back exercise calories on top of my TDEE?</summary>
                <p>
                  Usually no. Your selected <strong>Activity level</strong> multiplier already bakes
                  weekly exercise into your TDEE, so adding smartwatch workout calories on top of
                  TDEE often double-counts exercise burn.
                </p>
              </details>
              <details>
                <summary>How do I know if my estimated TDEE is accurate for me?</summary>
                <p>
                  Track your average daily calorie intake and weekly average body weight for 2–3
                  weeks. If your weight holds steady, your average intake is close to your true
                  maintenance TDEE.
                </p>
              </details>
              <details>
                <summary>Can I switch between kcal and kJ?</summary>
                <p>
                  Yes. Toggle the energy unit between <strong>kcal</strong> (US food calories) and{" "}
                  <strong>kJ</strong> (kilojoules, where 1 kcal = 4.184 kJ) at any time.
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
              <p>Explore BMR, calorie, macro, BMI, body fat, and pace calculators.</p>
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
