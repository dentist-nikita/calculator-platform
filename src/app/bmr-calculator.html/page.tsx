import type { Metadata } from "next";
import Link from "next/link";
import { BmrCalculator } from "@/components/bmr-calculator";
import { PageAdRailLayout } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "BMR Calculator" },
  description:
    "Calculate your Basal Metabolic Rate (BMR) in calories or kilojoules using Mifflin-St Jeor, Revised Harris-Benedict, or Katch-McArdle equations, plus daily calorie needs by activity level.",
  alternates: { canonical: "/bmr-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "BMR Calculator",
  applicationCategory: "HealthApplication",
  operatingSystem: "Any",
  description:
    "Estimate Basal Metabolic Rate (BMR) in US or metric units with Mifflin-St Jeor, Revised Harris-Benedict, and Katch-McArdle equations.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function BmrCalculatorPage() {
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
        <span aria-current="page">BMR Calculator</span>
      </nav>

      <header className="page-intro page-intro--tool">
        <div>
          <p className="eyebrow">HEALTH &amp; FITNESS · METABOLISM</p>
          <h1>BMR Calculator</h1>
          <p>
            Estimate your Basal Metabolic Rate (BMR)—the energy your body expends at complete
            rest—using US or metric measurements and compare daily calorie needs by activity level.
          </p>
        </div>
        <span className="intro-mark" aria-hidden="true">♥</span>
      </header>
      <PageAdRailLayout categoryId="health" currentPath="bmr-calculator.html">

      <BmrCalculator />

      <div className="content-grid">
        <article className="content-card">
          <p className="eyebrow">HOW IT WORKS</p>
          <h2>Basal metabolic rate equations</h2>
          <p>
            Basal Metabolic Rate (BMR) estimates the minimum daily energy needed to sustain vital
            functions such as breathing, circulation, and temperature regulation while resting.
          </p>
          <div className="method-list">
            <section>
              <span className="method-number">01</span>
              <div>
                <h3>Mifflin-St Jeor (1990 — Default)</h3>
                <p>
                  Widely recommended by the Academy of Nutrition and Dietetics for healthy adults,
                  using weight <em>W</em> (kg), height <em>H</em> (cm), and age <em>A</em> (years):
                </p>
                <code>Male: 10W + 6.25H − 5A + 5 · Female: 10W + 6.25H − 5A − 161</code>
              </div>
            </section>
            <section>
              <span className="method-number">02</span>
              <div>
                <h3>Revised Harris-Benedict (1984)</h3>
                <p>
                  Roza &amp; Shizgal&apos;s revision of the classic 1919 equation:
                </p>
                <code>Male: 13.397W + 4.799H − 5.677A + 88.362</code>
              </div>
            </section>
            <section>
              <span className="method-number">03</span>
              <div>
                <h3>Katch-McArdle (1996)</h3>
                <p>
                  Uses Lean Body Mass (<em>LBM = W × (1 − body fat % ÷ 100)</em>) when body
                  composition is known:
                </p>
                <code>BMR = 370 + 21.6 × LBM</code>
              </div>
            </section>
          </div>
        </article>

        <aside className="side-column">
          <section className="example-card">
            <p className="eyebrow">WORKED EXAMPLE</p>
            <h2>30 yr male · 5 ft 10 in · 170 lbs</h2>
            <div className="example-equation">
              <span>77.11 kg · 177.8 cm</span>
              <span>Mifflin-St Jeor</span>
              <strong>= 1,737 kcal/day</strong>
            </div>
            <p>
              At a sedentary activity level (1.2×), estimated daily maintenance energy is 2,085
              kcal/day. At moderate exercise (1.55×), it rises to 2,693 kcal/day.
            </p>
          </section>

          <section className="notes-card">
            <h2>Assumptions &amp; limits</h2>
            <ul>
              <li>Predictive equations provide population-level estimates for healthy adults, not a medical diagnosis or clinical calorimetry measurement.</li>
              <li>Individual metabolism varies with lean muscle mass, genetics, thyroid function, illness, pregnancy, and medications.</li>
              <li>Exact conversions: 1 in = 2.54 cm, 1 lb = 0.45359237 kg, 1 kcal = 4.184 kJ.</li>
              <li>All measurements stay in your browser; nothing is transmitted or stored.</li>
            </ul>
          </section>
        </aside>
      </div>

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
            <p>Explore calorie, BMI, body fat, ideal weight, and pace calculators.</p>
          </div>
          <Link href="/fitness-and-health-calculator.html" aria-label="Browse fitness and health calculators">
            View tools <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <p className="privacy-note">
        <span aria-hidden="true">◎</span> Your body measurements are calculated locally in this browser and are never sent to a server or ad network.
      </p>
      </PageAdRailLayout>
    </div>
  );
}
