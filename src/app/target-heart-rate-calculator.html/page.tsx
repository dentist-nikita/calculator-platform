import type { Metadata } from "next";
import Link from "next/link";
import { TargetHeartRateCalculator } from "@/components/target-heart-rate-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Target Heart Rate Calculator" },
  description:
    "Calculate your Target Heart Rate training zones using the Karvonen Heart Rate Reserve (HRR) method or % of Maximum Heart Rate with Haskell & Fox, Tanaka, or tested Max HR.",
  alternates: { canonical: "/target-heart-rate-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Target Heart Rate Calculator",
  applicationCategory: "HealthApplication",
  operatingSystem: "Any",
  description:
    "Calculate 5-zone Target Heart Rate training ranges using Karvonen Heart Rate Reserve and % Maximum Heart Rate.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function TargetHeartRateCalculatorPage() {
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
        <span aria-current="page">Target Heart Rate Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Target Heart Rate Calculator</h1>
      <PageAdRailLayout categoryId="health" currentPath="target-heart-rate-calculator.html"
        mobileRailAtContentBreak>
        <TargetHeartRateCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Karvonen Heart Rate Reserve &amp; Max HR zones</h2>
            <p>
              Target heart rate training personalizes aerobic and anaerobic intensity using your
              Maximum Heart Rate (MHR) and, in the Karvonen method, your Resting Heart Rate (RHR).
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Maximum Heart Rate (MHR)</h3>
                  <p>Estimate MHR by age or enter a lab/field-tested value directly:</p>
                  <code>Haskell &amp; Fox: 220 − Age | Tanaka (2001): 208 − (0.7 × Age)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Karvonen Heart Rate Reserve (HRR)</h3>
                  <p>
                    Accounts for resting fitness by applying % intensity to Heart Rate Reserve (
                    <em>HRR = MHR − RHR</em>):
                  </p>
                  <code>Target HR = RHR + (HRR × % Intensity)</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>% of Maximum Heart Rate</h3>
                  <p>Simpler method used in general AHA/CDC guidance without resting HR:</p>
                  <code>Target HR = MHR × % Intensity</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Age 30 · Resting HR 70 bpm (Karvonen)</h2>
              <div className="example-equation">
                <span>MHR = 220 − 30 = 190 bpm · HRR = 190 − 70 = 120 bpm</span>
                <span>50%: 70 + (120 × 0.50) = 130 bpm</span>
                <strong>Moderate Zone (50–70%): 130 – 154 bpm</strong>
              </div>
              <p>
                Vigorous intensity (70–85% HRR) for the same profile spans 154–172 bpm.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; safety limits</h2>
              <ul>
                <li>
                  Age-based MHR formulas have a typical individual standard deviation of ±10–12 bpm.
                </li>
                <li>
                  Medications such as beta-blockers lower heart rate and invalidate standard
                  age-based zones; consult a clinician for personalized guidance.
                </li>
                <li>All calculations run locally in your browser; nothing is stored or shared.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="health" currentPath="target-heart-rate-calculator.html" />

        <section className="seo-guide" aria-labelledby="thr-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">HEART RATE TRAINING GUIDE</p>
            <h2 id="thr-guide-heading">
              Choosing between Karvonen HRR and % Max HR for endurance training
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why the Karvonen method is more individualized</h3>
            <p>
              Two 35-year-olds with the same estimated Max HR of 185 bpm can have very different
              fitness levels—one with a resting HR of 50 bpm and another at 80 bpm. Because the
              Karvonen formula incorporates Heart Rate Reserve, it adjusts training zones to reflect
              your resting cardiovascular fitness.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Haskell &amp; Fox vs. Tanaka (2001)</h3>
            <p>
              The classic <code>220 − age</code> equation is easy to remember, while{" "}
              <strong>Tanaka (208 − 0.7 × age)</strong> is often preferred for adults over 40
              because it avoids underestimating Max HR in older athletes. If you have a measured
              peak heart rate from a stress test or maximal field effort, choose{" "}
              <em>Tested Max HR</em>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Pairing heart rate zones with calorie and pace tracking</h3>
            <p>
              Use your heart rate zones alongside our{" "}
              <Link href="/calories-burned-calculator.html">Calories Burned Calculator</Link> and{" "}
              <Link href="/pace-calculator.html">Pace Calculator</Link> to structure weekly aerobic
              and tempo workouts.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>How should I measure my Resting Heart Rate (RHR)?</summary>
                <p>
                  Measure your pulse first thing in the morning before getting out of bed for 3–5
                  consecutive days and average the readings. Typical adult RHR ranges from 60 to 100
                  bpm (often 40–60 bpm in endurance athletes).
                </p>
              </details>
              <details>
                <summary>Which zone is best for aerobic fitness and endurance?</summary>
                <p>
                  Zones 2 and 3 (60–80% intensity) build aerobic base and mitochondrial endurance
                  while keeping recovery demands manageable.
                </p>
              </details>
              <details>
                <summary>Why are Karvonen bpm values higher than % Max HR at 50–60%?</summary>
                <p>
                  Because Karvonen starts from your resting heart rate and adds a percentage of the
                  reserve above resting, whereas % Max HR takes a percentage of the full Max HR from
                  zero.
                </p>
              </details>
              <details>
                <summary>Are these zones safe if I have a heart condition?</summary>
                <p>
                  Always consult your physician before starting or intensifying an exercise program
                  if you have cardiovascular disease, symptoms, or take heart-rate-altering
                  medications.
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
              <p>Explore calories burned, pace, BMR, TDEE, and one-rep max calculators.</p>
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
          <span aria-hidden="true">◎</span> Your age and heart rate inputs are calculated locally in
          this browser and are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
