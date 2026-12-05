import type { Metadata } from "next";
import Link from "next/link";
import { BmrCalculator } from "@/components/bmr-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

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

      <h1 className="calculator-page__title">BMR Calculator</h1>
      <PageAdRailLayout categoryId="health" currentPath="bmr-calculator.html"
        mobileRailAtContentBreak>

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
      <PageAdRailMobileInline categoryId="health" currentPath="bmr-calculator.html" />

      <section className="seo-guide" aria-labelledby="bmr-guide-heading">
        <div className="seo-guide__header">
          <p className="eyebrow">BMR GUIDE</p>
          <h2 id="bmr-guide-heading">What Basal Metabolic Rate measures and how equations differ</h2>
        </div>

        <div className="seo-guide__section">
          <h3>Resting energy (BMR) vs. total daily calorie expenditure</h3>
          <p>
            <strong>Basal Metabolic Rate (BMR)</strong> estimates the energy your body requires over
            24 hours strictly to sustain vital physiological processes—breathing, circulation, cell
            repair, and temperature regulation—at complete rest. It is not your full daily calorie
            budget, because it excludes walking, work, exercise, and digesting food. After
            calculating your resting baseline using <strong>Age (years)</strong>,{" "}
            <strong>Biological sex</strong>, <strong>Height</strong>, and <strong>Weight</strong>{" "}
            (in <strong>kcal</strong> or <strong>kJ</strong>), you can multiply by an activity
            factor on our <Link href="/calorie-calculator.html">Calorie Calculator</Link> or{" "}
            <Link href="/tdee-calculator.html">TDEE Calculator</Link> to estimate total daily
            maintenance energy.
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>How Mifflin-St Jeor, Harris-Benedict, and Katch-McArdle compare</h3>
          <p>
            Different BMR formulas weight body size and composition slightly differently:
          </p>
          <ul>
            <li>
              <strong>Mifflin-St Jeor (1990 — Default):</strong> Uses weight, height, age, and
              biological sex; it is widely favored for healthy adults because it tends to match
              modern indirect calorimetry studies more closely than older formulas.
            </li>
            <li>
              <strong>Revised Harris-Benedict (1984):</strong> Uses the same four inputs with
              different regression coefficients and often predicts a slightly higher BMR for larger
              or younger adults.
            </li>
            <li>
              <strong>Katch-McArdle (1996):</strong> Calculates BMR solely from Lean Body Mass using
              your weight and <strong>Body fat (%)</strong> input, ignoring age and biological sex.
              If you do not know your body fat percentage, you can estimate it first with our{" "}
              <Link href="/body-fat-calculator.html">Body Fat Calculator</Link>.
            </li>
          </ul>
        </div>

        <div className="seo-guide__section">
          <h3>Key factors that influence your BMR</h3>
          <p>
            Because lean tissue is more metabolically active at rest than fat tissue,{" "}
            <strong>lean body mass</strong> is one of the strongest drivers of BMR—which is why
            taller or heavier individuals typically have higher resting energy needs.{" "}
            <strong>Age</strong> also plays a role, as resting metabolic rate tends to decline
            gradually over adulthood alongside shifts in muscle mass, while{" "}
            <strong>biological sex</strong> reflects average differences in body composition. Keep
            in mind that predictive equations provide population-level wellness estimates rather
            than a clinical diagnosis; genetics, thyroid function, illness, pregnancy, and
            medications can shift true resting energy expenditure above or below any formula.
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>Frequently asked questions</h3>
          <div className="faq-list">
            <details>
              <summary>Should I eat at my BMR to lose weight?</summary>
              <p>
                Usually no. Eating only your BMR ignores the calories burned by everyday movement
                and exercise, which can create a larger deficit than intended. Most people plan
                targets around their TDEE on the{" "}
                <Link href="/calorie-calculator.html">Calorie Calculator</Link> instead.
              </p>
            </details>
            <details>
              <summary>When is Katch-McArdle better than Mifflin-St Jeor?</summary>
              <p>
                <strong>Katch-McArdle</strong> is most useful when you have a reliable body fat
                percentage estimate and carry noticeably more muscle—or noticeably less—than an
                average adult of the same height and weight.
              </p>
            </details>
            <details>
              <summary>Why does BMR decrease as age increases in the calculator?</summary>
              <p>
                Both <strong>Mifflin-St Jeor</strong> and <strong>Revised Harris-Benedict</strong>{" "}
                subtract a small amount for each year of <strong>Age (years)</strong> to reflect the
                typical gradual decline in lean mass and resting metabolic rate across adulthood.
              </p>
            </details>
            <details>
              <summary>What is the difference between kcal and kJ output units?</summary>
              <p>
                Food calories in the United States are kilocalories (<strong>kcal</strong>), whereas
                many international nutrition labels use kilojoules (<strong>kJ</strong>). One kcal
                equals 4.184 kJ, so switching units converts the exact same energy estimate.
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
