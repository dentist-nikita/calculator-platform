import type { Metadata } from "next";
import Link from "next/link";
import { FatIntakeCalculator } from "@/components/fat-intake-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Fat Intake Calculator" },
  description:
    "Estimate your daily dietary fat intake in grams (20%–35% IOM AMDR) and saturated fat limits based on age, height, weight, activity, and goal.",
  alternates: { canonical: "/fat-intake-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Fat Intake Calculator",
  applicationCategory: "HealthApplication",
  operatingSystem: "Any",
  description:
    "Calculate daily dietary fat intake range (20%–35% of calories) and USDA/AHA saturated fat limits.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function FatIntakeCalculatorPage() {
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
        <span aria-current="page">Fat Intake Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Fat Intake Calculator</h1>
      <PageAdRailLayout categoryId="health" currentPath="fat-intake-calculator.html"
        mobileRailAtContentBreak>
        <FatIntakeCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Daily fat range &amp; saturated fat limits</h2>
            <p>
              Dietary fat provides <strong>9 kcal per gram</strong>—more than twice the energy
              density of protein or carbohydrates. The IOM AMDR recommends getting{" "}
              <strong>20% to 35% of daily calories</strong> from total fat.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Total Fat Range (20%–35%)</h3>
                  <p>Convert your calorie share into grams using 9 kcal/g:</p>
                  <code>Fat (g/day) = (Target Calories × Fat %) ÷ 9</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Saturated Fat Upper Limits</h3>
                  <p>
                    USDA Dietary Guidelines advise keeping saturated fat{" "}
                    <strong>below 10% of calories</strong>, while the American Heart Association
                    (AHA) recommends <strong>below 6%</strong> for lowering LDL cholesterol.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>2,000 kcal/day target</h2>
              <div className="example-equation">
                <span>20% share: (2,000 × 0.20) ÷ 9 = 44 g</span>
                <span>35% share: (2,000 × 0.35) ÷ 9 = 78 g</span>
                <strong>IOM AMDR Range: 44 – 78 g/day</strong>
              </div>
              <p>
                At 2,000 kcal/day, the USDA saturated fat cap (&lt;10%) is 22 g/day and the AHA
                target (&lt;6%) is 13 g/day.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>
                  <strong>Fat quality matters:</strong> Prioritize monounsaturated and
                  polyunsaturated fats (olive oil, nuts, seeds, fatty fish) over saturated and
                  trans fats.
                </li>
                <li>
                  Avoid artificial trans fats (partially hydrogenated oils) as close to 0 g/day as
                  possible.
                </li>
                <li>All calculations run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="health" currentPath="fat-intake-calculator.html" />

        <section className="seo-guide" aria-labelledby="fat-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">DIETARY FAT GUIDE</p>
            <h2 id="fat-guide-heading">Understanding healthy vs. unhealthy dietary fats</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why dietary fat is essential</h3>
            <p>
              Dietary fats support cell membrane structure, hormone synthesis, and absorption of
              fat-soluble vitamins (A, D, E, and K). Dropping fat intake chronically below 20% of
              calories can make it harder to meet essential fatty acid needs.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related nutrition calculators</h3>
            <p>
              Balance your daily intake with the{" "}
              <Link href="/protein-calculator.html">Protein Calculator</Link>,{" "}
              <Link href="/carbohydrate-calculator.html">Carbohydrate Calculator</Link>, and{" "}
              <Link href="/macro-calculator.html">Macro Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Does eating fat make you gain body fat?</summary>
                <p>
                  Weight gain comes from consuming more total calories than you burn over time,
                  regardless of macronutrient. Because fat has 9 kcal/g, portion sizes are smaller
                  for the same calories.
                </p>
              </details>
              <details>
                <summary>What is the difference between saturated and unsaturated fat?</summary>
                <p>
                  Unsaturated fats (liquid at room temperature, such as olive oil, avocados, and
                  walnuts) generally support healthy blood lipids, whereas excess saturated fat can
                  raise LDL cholesterol.
                </p>
              </details>
              <details>
                <summary>How much saturated fat is safe per day?</summary>
                <p>
                  The USDA recommends keeping saturated fat under 10% of total calories, and the
                  American Heart Association advises under 6% if you are managing elevated LDL
                  cholesterol.
                </p>
              </details>
              <details>
                <summary>Should I eat less than 20% fat when trying to lose weight?</summary>
                <p>
                  Most guidelines keep fat at or above 20% of calories to support hormone health and
                  vitamin absorption, achieving a calorie deficit through overall portion balance.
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
              <p>Explore protein, carbohydrate, macro, calorie, and BMR calculators.</p>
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
