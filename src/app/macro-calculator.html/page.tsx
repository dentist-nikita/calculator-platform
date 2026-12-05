import type { Metadata } from "next";
import Link from "next/link";
import { MacroCalculator } from "@/components/macro-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Macro Calculator" },
  description:
    "Calculate daily protein, carbohydrate, and fat targets in grams and calories based on your TDEE, weight goal, and macro ratio preset or custom split.",
  alternates: { canonical: "/macro-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Macro Calculator",
  applicationCategory: "HealthApplication",
  operatingSystem: "Any",
  description:
    "Estimate daily macronutrient targets (grams and calories of protein, carbs, and fat) from TDEE, weight goal, and macro ratio.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function MacroCalculatorPage() {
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
        <span aria-current="page">Macro Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Macro Calculator</h1>
      <PageAdRailLayout categoryId="health" currentPath="macro-calculator.html"
        mobileRailAtContentBreak>
        <MacroCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Daily calorie &amp; macronutrient math</h2>
            <p>
              Macronutrients—protein, carbohydrates, and dietary fat—provide all of the food energy
              in your daily calorie budget, measured using USDA/FAO Atwater energy factors.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Step 1: Target Daily Calories</h3>
                  <p>
                    First estimate maintenance TDEE from your BMR and activity level, then apply
                    your selected goal offset (0 for maintain, ±250 kcal for mild, ±500 kcal for
                    standard loss or gain):
                  </p>
                  <code>Target kcal = (BMR × Activity Multiplier) + Goal Offset</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Step 2: Macro Calorie Split</h3>
                  <p>
                    Choose Balanced (25% protein / 45% carbs / 30% fat), Low-Carb (35/20/45),
                    High-Protein (40/35/25), or enter any custom split summing to 100%:
                  </p>
                  <code>Macro kcal = Target kcal × (Macro % ÷ 100)</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Step 3: Convert Calories to Grams</h3>
                  <p>
                    Divide protein and carbohydrate calories by 4 kcal/g, and divide fat calories by
                    9 kcal/g:
                  </p>
                  <code>Protein (g) = kcal ÷ 4 · Carbs (g) = kcal ÷ 4 · Fat (g) = kcal ÷ 9</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>30 yr male · 2,693 kcal · Balanced (25/45/30)</h2>
              <div className="example-equation">
                <span>Protein 25% · Carbs 45% · Fat 30%</span>
                <span>673 / 1,212 / 808 kcal</span>
                <strong>= 168g P · 303g C · 90g F</strong>
              </div>
              <p>
                For a 30-year-old male (5 ft 10 in, 170 lbs, moderate activity) maintaining weight,
                2,693 kcal/day splits into 168 g protein, 303 g carbs, and 90 g fat.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>
                  Provides general wellness estimates, not individualized medical nutrition therapy
                  or clinical dietetics advice.
                </li>
                <li>
                  Custom macro percentages must sum to exactly 100%, and target calories must be at
                  least 600 kcal/day.
                </li>
                <li>
                  Standard Atwater factors: 4 kcal/g protein, 4 kcal/g carbohydrate, 9 kcal/g fat.
                </li>
                <li>All measurements stay in your browser; nothing is transmitted or stored.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="health" currentPath="macro-calculator.html" />

        <section className="seo-guide" aria-labelledby="macro-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">MACRONUTRIENT GUIDE</p>
            <h2 id="macro-guide-heading">
              Choosing a macro split for fat loss, maintenance, or performance
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>How macro ratios align with National Academies (IOM) ranges</h3>
            <p>
              The Institute of Medicine Acceptable Macronutrient Distribution Ranges (AMDR) for
              adults recommend 10%–35% of calories from <strong>protein</strong>, 45%–65% from{" "}
              <strong>carbohydrates</strong>, and 20%–35% from <strong>fat</strong>. The{" "}
              <strong>Balanced (25/45/30)</strong> preset sits comfortably inside those guidelines,
              while <strong>High-Protein (40/35/25)</strong> and{" "}
              <strong>Low-Carb (35/20/45)</strong> support specific training or satiety preferences.
              To inspect your underlying maintenance burn first, see our{" "}
              <Link href="/tdee-calculator.html">TDEE Calculator</Link> or{" "}
              <Link href="/calorie-calculator.html">Calorie Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Why protein and fat floors matter during a calorie deficit</h3>
            <p>
              When cutting calories, keeping protein adequate helps preserve lean muscle mass, and
              keeping dietary fat above roughly 20% of calories supports hormone production and
              fat-soluble vitamin absorption. If you know your body fat percentage from our{" "}
              <Link href="/body-fat-calculator.html">Body Fat Calculator</Link>, you can select the
              Katch-McArdle BMR option in advanced settings for a lean-mass-based calorie target.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why do protein and carbs have 4 kcal/g while fat has 9 kcal/g?</summary>
                <p>
                  Fat is more energy-dense per gram than protein or carbohydrates. The standard
                  Atwater conversion factors (4, 4, and 9 kcal/g) are used on US Nutrition Facts
                  labels.
                </p>
              </details>
              <details>
                <summary>Which macro preset is best for weight loss?</summary>
                <p>
                  Any split works as long as you maintain a sustainable calorie deficit, though many
                  people find <strong>High-Protein (40/35/25)</strong> helps preserve lean mass
                  and control hunger while dieting.
                </p>
              </details>
              <details>
                <summary>Do I need to hit my macro grams to the exact gram every day?</summary>
                <p>
                  No. Treating each macro target as a ±5–10 gram daily range—while keeping weekly
                  average calories near your goal—is practical and sustainable.
                </p>
              </details>
              <details>
                <summary>Can I enter my own custom macro percentages?</summary>
                <p>
                  Yes. Select <strong>Custom</strong> under Macro Split and adjust{" "}
                  <strong>Protein (%)</strong>, <strong>Carbs (%)</strong>, and{" "}
                  <strong>Fat (%)</strong> so they add up to 100%.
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
              <p>Explore TDEE, BMR, calorie, BMI, body fat, and pace calculators.</p>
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
          <span aria-hidden="true">◎</span> Your body metrics and nutrition targets are calculated
          locally in this browser and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
