import type { Metadata } from "next";
import Link from "next/link";
import { ProteinCalculator } from "@/components/protein-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Protein Calculator" },
  description:
    "Calculate your daily protein requirements in grams based on body weight, activity level, and weight goal using IOM RDA/AMDR and ISSN/ACSM ranges.",
  alternates: { canonical: "/protein-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Protein Calculator",
  applicationCategory: "HealthApplication",
  operatingSystem: "Any",
  description:
    "Estimate daily protein intake in grams per day from body weight, activity level, and calorie target.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function ProteinCalculatorPage() {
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
        <span aria-current="page">Protein Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Protein Calculator</h1>
      <PageAdRailLayout categoryId="health" currentPath="protein-calculator.html"
        mobileRailAtContentBreak>
        <ProteinCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Weight-based &amp; calorie-based protein targets</h2>
            <p>
              Daily protein needs depend primarily on <strong>lean/body mass</strong> and{" "}
              <strong>training volume</strong>. The IOM Recommended Dietary Allowance (RDA) sets
              the baseline minimum at <strong>0.8 g/kg</strong>, while sports nutrition guidelines
              recommend <strong>1.2–2.2 g/kg</strong> for active individuals.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>IOM RDA Baseline</h3>
                  <p>Minimum daily intake to prevent deficiency in sedentary adults:</p>
                  <code>RDA (g/day) = Body Weight (kg) × 0.8</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Activity &amp; Goal Scaling</h3>
                  <p>
                    Higher activity levels or calorie deficits (weight loss) raise the recommended
                    multiplier toward 1.2–2.2 g/kg to preserve muscle tissue.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>IOM AMDR Check (10%–35%)</h3>
                  <p>
                    Protein provides <strong>4 kcal/g</strong> and typically represents 10% to 35%
                    of total daily calories.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>75 kg (165 lb) · Moderate exercise</h2>
              <div className="example-equation">
                <span>IOM RDA: 75 × 0.8 = 60 g/day</span>
                <span>Active range: 75 × 1.2 to 1.5</span>
                <strong>Recommended: 90 – 113 g/day</strong>
              </div>
              <p>
                Dividing ~102 g across 3 meals provides roughly 34 g of protein per meal.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>
                  <strong>Healthy adult reference:</strong> People with chronic kidney disease
                  (CKD) often require medically supervised protein limits.
                </li>
                <li>
                  For individuals with very high body fat, using lean mass or ideal body weight can
                  avoid overestimating protein needs.
                </li>
                <li>All calculations run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="health" currentPath="protein-calculator.html" />

        <section className="seo-guide" aria-labelledby="pro-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">PROTEIN INTAKE GUIDE</p>
            <h2 id="pro-guide-heading">Meeting your daily protein target effectively</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Distributing protein evenly across meals</h3>
            <p>
              Sports nutrition research suggests spacing protein across 3–4 meals (~25–40 g per
              meal) supports muscle protein synthesis more effectively than skewing most intake into
              a single evening meal.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Complete your daily nutrition plan</h3>
            <p>
              Check your <Link href="/carbohydrate-calculator.html">Carbohydrate Calculator</Link>{" "}
              and <Link href="/fat-intake-calculator.html">Fat Intake Calculator</Link> targets, or
              combine all three in the <Link href="/macro-calculator.html">Macro Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Is 0.8 g/kg enough if I lift weights or run regularly?</summary>
                <p>
                  0.8 g/kg is the minimum to prevent deficiency in sedentary adults. Regular
                  endurance or resistance training typically benefits from 1.2 to 2.0 g/kg/day.
                </p>
              </details>
              <details>
                <summary>Why does protein need increase during fat loss?</summary>
                <p>
                  In a calorie deficit, higher protein intake (1.4–2.0 g/kg) helps preserve lean
                  muscle mass and increases satiety.
                </p>
              </details>
              <details>
                <summary>Can I get enough protein on a plant-based diet?</summary>
                <p>
                  Yes. Combining legumes, tofu, tempeh, seitan, soy milk, nuts, seeds, and whole
                  grains provides all essential amino acids across the day.
                </p>
              </details>
              <details>
                <summary>Is high protein intake harmful to healthy kidneys?</summary>
                <p>
                  Clinical reviews show intakes up to ~2.0–2.2 g/kg/day are safe for healthy adults,
                  though anyone with pre-existing kidney disease should follow a clinician&apos;s
                  guidance.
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
              <p>Explore carbohydrate, fat intake, macro, calorie, and BMR calculators.</p>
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
