import type { Metadata } from "next";
import Link from "next/link";
import { CarbohydrateCalculator } from "@/components/carbohydrate-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Carbohydrate Calculator" },
  description:
    "Estimate your daily carbohydrate needs in grams based on age, height, weight, activity level, and weight goal using IOM AMDR (45%–65%) guidelines.",
  alternates: { canonical: "/carbohydrate-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Carbohydrate Calculator",
  applicationCategory: "HealthApplication",
  operatingSystem: "Any",
  description:
    "Calculate daily carbohydrate targets (45%–65% AMDR), RDA minimum (130 g), fiber target, and added sugar cap.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function CarbohydrateCalculatorPage() {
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
        <span aria-current="page">Carbohydrate Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Carbohydrate Calculator</h1>
      <PageAdRailLayout categoryId="health" currentPath="carbohydrate-calculator.html"
        mobileRailAtContentBreak>
        <CarbohydrateCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Energy expenditure to daily carbohydrate grams</h2>
            <p>
              The Institute of Medicine (IOM) Acceptable Macronutrient Distribution Range (AMDR)
              for carbohydrates is <strong>45% to 65% of total daily calories</strong>, with each
              gram of carbohydrate providing <strong>4 kcal</strong>.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Estimate Target Daily Calories</h3>
                  <p>
                    Basal Metabolic Rate (Mifflin-St Jeor by default) is multiplied by your
                    activity factor to find maintenance TDEE, then adjusted for your weight goal.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Convert Calorie Share to Grams</h3>
                  <p>Divide the carbohydrate calorie share by 4 kcal/g:</p>
                  <code>Carbs (g/day) = (Target Calories × Carb %) ÷ 4</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Fiber &amp; Added Sugar Benchmarks</h3>
                  <p>
                    Dietary fiber is benchmarked at <strong>14 g per 1,000 kcal</strong> (IOM DRI),
                    and added sugars are capped below <strong>10% of total calories</strong> (USDA
                    Dietary Guidelines).
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>2,200 kcal/day target</h2>
              <div className="example-equation">
                <span>45% share: (2,200 × 0.45) ÷ 4 = 248 g</span>
                <span>65% share: (2,200 × 0.65) ÷ 4 = 358 g</span>
                <strong>IOM AMDR Range: 248 – 358 g/day</strong>
              </div>
              <p>
                At 2,200 kcal/day, the dietary fiber target is ~31 g/day and the added sugar cap is
                55 g/day.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>
                  <strong>General adult guidance:</strong> Athletes in heavy endurance training or
                  people managing diabetes may need individualized carb targets.
                </li>
                <li>
                  The IOM RDA minimum of 130 g/day reflects baseline brain glucose needs, not
                  optimal athletic fueling.
                </li>
                <li>All calculations run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="health" currentPath="carbohydrate-calculator.html" />

        <section className="seo-guide" aria-labelledby="carb-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">CARBOHYDRATE GUIDE</p>
            <h2 id="carb-guide-heading">Choosing the right carbohydrate intake for your goals</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Complex vs. simple carbohydrates</h3>
            <p>
              Prioritize fiber-rich, minimally processed carbohydrates—such as whole grains,
              legumes, vegetables, and whole fruit—over refined starches and added sugars for
              steadier blood glucose and better satiety.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Balance carbs with protein and fat</h3>
            <p>
              Pair your carbohydrate target with our{" "}
              <Link href="/protein-calculator.html">Protein Calculator</Link> and{" "}
              <Link href="/fat-intake-calculator.html">Fat Intake Calculator</Link>, or build a
              complete daily split in the <Link href="/macro-calculator.html">Macro Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is the minimum amount of carbohydrates I need per day?</summary>
                <p>
                  The IOM Recommended Dietary Allowance (RDA) is 130 grams per day for adults,
                  representing the average minimum glucose needed by the brain.
                </p>
              </details>
              <details>
                <summary>How many carbs should I eat for weight loss?</summary>
                <p>
                  Weight loss is driven primarily by a sustained calorie deficit. Many people
                  choose 35%–45% of calories from carbohydrates while keeping protein high to support
                  satiety and lean mass.
                </p>
              </details>
              <details>
                <summary>Do fiber grams count toward total carbohydrates?</summary>
                <p>
                  Yes, dietary fiber is listed under Total Carbohydrates on US nutrition labels,
                  though insoluble fiber contributes minimal digestible calories.
                </p>
              </details>
              <details>
                <summary>Should endurance athletes eat more than 55% carbohydrates?</summary>
                <p>
                  High-volume endurance athletes often target the upper end of the AMDR (55%–65% of
                  calories) or 6–10 g/kg of body weight to replenish muscle glycogen.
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
              <p>Explore protein, fat intake, macro, calorie, and BMR calculators.</p>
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
          <span aria-hidden="true">◎</span> Your body metrics are calculated locally in this browser
          and are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
