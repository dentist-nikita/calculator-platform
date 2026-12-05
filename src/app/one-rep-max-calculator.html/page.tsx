import type { Metadata } from "next";
import Link from "next/link";
import { OneRepMaxCalculator } from "@/components/one-rep-max-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "One Rep Max Calculator" },
  description:
    "Estimate your One-Repetition Maximum (1RM) from submaximal lifts using Epley, Brzycki, and Lombardi formulas, plus a full 50%–100% training load percentage table.",
  alternates: { canonical: "/one-rep-max-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "One Rep Max Calculator",
  applicationCategory: "HealthApplication",
  operatingSystem: "Any",
  description:
    "Estimate One-Repetition Maximum (1RM) using Epley, Brzycki, and Lombardi equations with training percentage tables.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function OneRepMaxCalculatorPage() {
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
        <span aria-current="page">One Rep Max Calculator</span>
      </nav>

      <h1 className="calculator-page__title">One Rep Max Calculator</h1>
      <PageAdRailLayout categoryId="health" currentPath="one-rep-max-calculator.html"
        mobileRailAtContentBreak>
        <OneRepMaxCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Epley, Brzycki, and Lombardi 1RM equations</h2>
            <p>
              A <strong>One-Repetition Maximum (1RM)</strong> is the heaviest load you can lift for
              a single repetition with proper form. Submaximal equations estimate 1RM safely from a
              multi-rep set of weight <em>w</em> and repetitions <em>r</em> (for <em>r</em> = 1, 1RM
              equals <em>w</em>).
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Epley Formula (1985)</h3>
                  <p>Linear rep-progression model widely used in strength programming:</p>
                  <code>1RM = w × (1 + r ÷ 30)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Brzycki Formula (1993)</h3>
                  <p>Often slightly more conservative at 6–10 reps:</p>
                  <code>1RM = w × (36 ÷ (37 − r))</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Lombardi Formula (1989)</h3>
                  <p>Uses a power-law exponent on repetitions completed:</p>
                  <code>1RM = w × r^0.10</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>225 lbs × 5 reps</h2>
              <div className="example-equation">
                <span>Epley: 225 × (1 + 5 ÷ 30) = 262.5 lbs</span>
                <span>Brzycki: 225 × (36 ÷ 32) = 253.1 lbs</span>
                <strong>Lombardi: 225 × 5^0.10 = 264.3 lbs</strong>
              </div>
              <p>
                Using the Epley estimate of 262.5 lbs, an 80% working set corresponds to 210.0 lbs
                for roughly 7–8 reps.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; safety limits</h2>
              <ul>
                <li>
                  Submaximal 1RM predictions are most accurate in the 1–10 rep range; accuracy
                  drops above 10 reps.
                </li>
                <li>
                  Use spotters, safety pins, and proper warm-up sets before attempting heavy loads.
                </li>
                <li>All calculations run locally in your browser; nothing is stored or shared.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="health" currentPath="one-rep-max-calculator.html" />

        <section className="seo-guide" aria-labelledby="orm-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">STRENGTH TRAINING GUIDE</p>
            <h2 id="orm-guide-heading">
              How to use 1RM percentages for strength, hypertrophy, and safety
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Choosing Epley vs. Brzycki vs. Lombardi</h3>
            <p>
              Below 5 repetitions, Epley and Brzycki produce nearly identical estimates. Between 6
              and 12 repetitions, Brzycki tends to predict slightly lower 1RM values while Lombardi
              runs slightly higher. Pick one formula consistently to track your training progress
              over time.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Programming training zones from your 1RM table</h3>
            <p>
              Strength programs typically target <strong>85%–95% of 1RM</strong> for low-rep sets
              (2–6 reps), hypertrophy blocks often use <strong>65%–80% of 1RM</strong> (7–15 reps),
              and technique or warm-up work sits at <strong>50%–65%</strong>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Supporting recovery and nutrition</h3>
            <p>
              Pair your strength training plan with our{" "}
              <Link href="/lean-body-mass-calculator.html">Lean Body Mass Calculator</Link>,{" "}
              <Link href="/macro-calculator.html">Macro Calculator</Link>, and{" "}
              <Link href="/calories-burned-calculator.html">Calories Burned Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Do I need to test a true 1-rep max in the gym?</summary>
                <p>
                  No. Estimating 1RM from a hard 3–8 rep set lets you set training percentages
                  without the higher injury risk of a maximal single attempt.
                </p>
              </details>
              <details>
                <summary>Why are 1RM formulas less accurate above 10 reps?</summary>
                <p>
                  High-rep sets are influenced more by muscular endurance and cardiovascular fatigue
                  than pure maximal force production, which widens prediction error.
                </p>
              </details>
              <details>
                <summary>Does 1RM work for bodyweight exercises like pull-ups?</summary>
                <p>
                  Yes, if you include your body weight plus any added belt weight as the total load
                  lifted.
                </p>
              </details>
              <details>
                <summary>Can I switch between pounds and kilograms?</summary>
                <p>
                  Yes. Select Pounds (lbs) or Kilograms (kg) at the top of the calculator; all
                  formulas and percentage tables scale in your chosen unit.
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
              <p>Explore lean body mass, calories burned, target heart rate, and macro tools.</p>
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
          <span aria-hidden="true">◎</span> Your lifting numbers are calculated locally in this
          browser and are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
