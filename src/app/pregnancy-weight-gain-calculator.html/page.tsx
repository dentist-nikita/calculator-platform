import type { Metadata } from "next";
import Link from "next/link";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";
import { PregnancyWeightGainCalculator } from "@/components/pregnancy-weight-gain-calculator";

export const metadata: Metadata = {
  title: { absolute: "Pregnancy Weight Gain Calculator" },
  description:
    "Calculate recommended total and current-week pregnancy weight gain using IOM/NAM 2009 guidelines based on pre-pregnancy BMI, gestational week, and singleton or twin pregnancy.",
  alternates: { canonical: "/pregnancy-weight-gain-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Pregnancy Weight Gain Calculator",
  applicationCategory: "HealthApplication",
  operatingSystem: "Any",
  description:
    "Estimate recommended total and weekly pregnancy weight gain ranges per IOM/NAM 2009 guidelines.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function PregnancyWeightGainCalculatorPage() {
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
        <span aria-current="page">Pregnancy Weight Gain Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Pregnancy Weight Gain Calculator</h1>
      <PageAdRailLayout categoryId="health" currentPath="pregnancy-weight-gain-calculator.html"
        mobileRailAtContentBreak>
        <PregnancyWeightGainCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>IOM / NAM 2009 pregnancy weight gain guidelines</h2>
            <p>
              The Institute of Medicine (now National Academy of Medicine) 2009 guidelines base
              recommended gestational weight gain on your <strong>pre-pregnancy BMI</strong> and
              whether you are carrying a singleton or twins.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Pre-Pregnancy BMI Classification</h3>
                  <p>
                    Height and pre-pregnancy weight determine your starting BMI category
                    (Underweight &lt;18.5, Normal 18.5–24.9, Overweight 25.0–29.9, Obese ≥30.0):
                  </p>
                  <code>Pre-Pregnancy BMI = Weight (kg) ÷ Height (m)²</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>First-Trimester Baseline (Weeks 1–13)</h3>
                  <p>
                    IOM 2009 assumes modest total gain of <strong>1.1–4.4 lbs (0.5–2.0 kg)</strong>{" "}
                    across the first 13 weeks, interpolated linearly from Week 0.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Second &amp; Third Trimester Trajectory (Weeks 14–40)</h3>
                  <p>
                    From Week 14 through Week 40, the recommended range progresses steadily toward
                    the full-term IOM target (e.g., 25–35 lbs for normal-weight singleton
                    pregnancies, or 37–54 lbs for normal-weight twin pregnancies).
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>5 ft 5 in · 135 lbs pre-pregnancy · Week 20</h2>
              <div className="example-equation">
                <span>Pre-pregnancy BMI = 22.5 (Normal Weight)</span>
                <span>40-Week IOM Target: 25 – 35 lbs</span>
                <strong>Week 20 Target: 7.3 – 12.3 lbs</strong>
              </div>
              <p>
                At a current weight of 145 lbs (+10.0 lbs), weight gain is within the recommended
                IOM range for Week 20.
              </p>
            </section>

            <section className="notes-card">
              <h2>Clinical scope &amp; limits</h2>
              <ul>
                <li>
                  <strong>Educational reference only:</strong> Always review individual weight
                  targets and nutrition with your OB/GYN or midwife.
                </li>
                <li>
                  IOM 2009 did not publish a formal twin weight-gain range for pre-pregnancy BMI
                  &lt; 18.5 due to insufficient data; individualized clinical guidance is required.
                </li>
                <li>
                  Sudden rapid weight gain or swelling can be a clinical sign requiring prompt
                  prenatal evaluation.
                </li>
                <li>All measurements stay in your browser and are never transmitted or stored.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="health" currentPath="pregnancy-weight-gain-calculator.html" />

        <section className="seo-guide" aria-labelledby="pwg-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">PRENATAL WEIGHT GUIDE</p>
            <h2 id="pwg-guide-heading">
              Interpreting IOM targets, trimesters, and healthy nutrition
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why recommended gain depends on pre-pregnancy BMI</h3>
            <p>
              Individuals starting pregnancy underweight need additional energy reserves to support
              fetal growth, whereas those starting with higher BMI already carry greater maternal
              energy stores. Tailoring targets by <strong>pre-pregnancy BMI</strong> balances
              healthy birth weight against risks such as gestational diabetes, hypertensive
              disorders, and cesarean delivery.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related pregnancy &amp; nutrition tools</h3>
            <p>
              Confirm your current gestational week on our{" "}
              <Link href="/pregnancy-calculator.html">Pregnancy Calculator</Link> or{" "}
              <Link href="/due-date-calculator.html">Due Date Calculator</Link>, and check
              non-pregnant baseline BMI on the <Link href="/bmi-calculator.html">BMI Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Where does pregnancy weight gain go?</summary>
                <p>
                  Full-term weight gain includes the baby (~7–8 lbs), placenta (~1.5 lbs), amniotic
                  fluid (~2 lbs), uterine enlargement (~2 lbs), breast tissue (~2 lbs), increased
                  blood volume (~3–4 lbs), and maternal fluid/fat stores.
                </p>
              </details>
              <details>
                <summary>What if I gained less or lost weight in the first trimester?</summary>
                <p>
                  Morning sickness or food aversions in early pregnancy can temporarily slow weight
                  gain. Discuss persistent nausea, vomiting, or weight loss with your prenatal care
                  team.
                </p>
              </details>
              <details>
                <summary>Why are there no official IOM numbers for underweight twins?</summary>
                <p>
                  In its 2009 report, the Institute of Medicine noted insufficient population data
                  for women with BMI &lt; 18.5 carrying twins, recommending individualized clinical
                  targets instead.
                </p>
              </details>
              <details>
                <summary>Should I try to lose weight if I am above the target range?</summary>
                <p>
                  Intentional weight-loss dieting during pregnancy is generally not recommended
                  without medical supervision. Clinicians typically focus on steady, nutrient-dense
                  eating and safe physical activity.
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
              <p>Explore pregnancy dating, due date, ovulation, BMI, and calorie calculators.</p>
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
          <span aria-hidden="true">◎</span> Your height and weight are calculated locally in this
          browser and are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
