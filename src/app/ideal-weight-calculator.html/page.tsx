import type { Metadata } from "next";
import Link from "next/link";
import { IdealWeightCalculator } from "@/components/ideal-weight-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Ideal Weight Calculator" },
  description:
    "Calculate adult Ideal Body Weight (IBW) using Robinson, Miller, Devine, and Hamwi equations alongside the WHO/CDC Healthy BMI range (18.5–24.9) in US or metric units.",
  alternates: { canonical: "/ideal-weight-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Ideal Weight Calculator",
  applicationCategory: "HealthApplication",
  operatingSystem: "Any",
  description:
    "Estimate adult Ideal Body Weight (IBW) using Robinson, Miller, Devine, and Hamwi formulas plus the WHO/CDC Healthy BMI range.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function IdealWeightCalculatorPage() {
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
        <span aria-current="page">Ideal Weight Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Ideal Weight Calculator</h1>
      <PageAdRailLayout categoryId="health" currentPath="ideal-weight-calculator.html"
        mobileRailAtContentBreak>
        <IdealWeightCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Classic Ideal Body Weight (IBW) formulas</h2>
            <p>
              Ideal Body Weight equations estimate a reference adult weight from height and sex
              using inches above 5 feet (60 inches). Originally developed for clinical drug dosing
              and nutritional assessment, they are best viewed alongside a healthy BMI band.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Robinson (1983) &amp; Miller (1983)</h3>
                  <p>
                    Both equations refined earlier clinical formulas using actuarial height-weight
                    tables, with Δ = (height in inches − 60):
                  </p>
                  <code>
                    Robinson: Male 52 + 1.9Δ kg · Female 49 + 1.7Δ kg | Miller: Male 56.2 + 1.41Δ kg
                    · Female 53.1 + 1.36Δ kg
                  </code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Devine (1974) &amp; Hamwi (1964)</h3>
                  <p>
                    Devine (1974) remains widely used in pharmacology for creatinine clearance and
                    medication dosing, while Hamwi (1964) is common in dietetics:
                  </p>
                  <code>
                    Devine: Male 50.0 + 2.3Δ kg · Female 45.5 + 2.3Δ kg | Hamwi: Male 48.0 + 2.7Δ kg
                    · Female 45.5 + 2.2Δ kg
                  </code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Healthy BMI Range (18.5–24.9)</h3>
                  <p>
                    To account for natural differences in frame size and muscle mass, the CDC and
                    WHO define a broader healthy weight range rather than a single number:
                  </p>
                  <code>Healthy Weight (kg) = (18.5 to 24.9) × (height in meters)²</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Male · 5 ft 10 in (70 in)</h2>
              <div className="example-equation">
                <span>Δ = 70 − 60 = 10 inches</span>
                <span>Robinson 71.0 kg · Miller 70.3 kg</span>
                <strong>Average: 72.3 kg (159.4 lbs)</strong>
              </div>
              <p>
                Devine yields 73.0 kg and Hamwi yields 75.0 kg. For the same height, the CDC
                Healthy BMI range (18.5–24.9) spans 128.9–173.5 lbs (58.5–78.7 kg).
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>
                  These equations are population-level reference estimates, not a medical diagnosis
                  or personalized weight prescription.
                </li>
                <li>
                  Classic IBW formulas were derived for adults at least 5 ft (60 in / 152.4 cm) tall
                  and do not adjust for muscle mass or bone density.
                </li>
                <li>All calculations run locally in your browser; no inputs are stored or shared.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="health" currentPath="ideal-weight-calculator.html" />

        <section className="seo-guide" aria-labelledby="ibw-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">IDEAL WEIGHT GUIDE</p>
            <h2 id="ibw-guide-heading">
              Comparing clinical IBW equations with modern healthy weight ranges
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why the four formulas give slightly different numbers</h3>
            <p>
              Each Ideal Body Weight equation was calibrated on a different reference sample between
              1964 and 1983. Hamwi (1964) tends to produce higher weights for taller men, whereas
              Miller (1983) has a flatter slope per inch. Viewing all four alongside the{" "}
              <Link href="/healthy-weight-calculator.html">Healthy Weight Calculator</Link> gives a
              realistic span rather than a rigid single target.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Body composition matters more than scale weight alone</h3>
            <p>
              Two adults of identical height and weight can have very different health profiles
              depending on lean muscle and visceral fat. Pair your IBW estimate with our{" "}
              <Link href="/bmi-calculator.html">BMI Calculator</Link>,{" "}
              <Link href="/lean-body-mass-calculator.html">Lean Body Mass Calculator</Link>, or{" "}
              <Link href="/body-fat-calculator.html">Body Fat Calculator</Link> for fuller context,
              and consult a qualified clinician for individual guidance.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Setting realistic nutrition and energy goals</h3>
            <p>
              If you are planning gradual weight management, estimate your resting energy needs
              with the <Link href="/bmr-calculator.html">BMR Calculator</Link> or daily calorie
              requirements with the <Link href="/tdee-calculator.html">TDEE Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Which ideal weight formula is most accurate?</summary>
                <p>
                  No single formula is universally best for every adult. Devine (1974) is standard in
                  clinical pharmacy, while Robinson (1983) and Miller (1983) often align more
                  closely with modern population averages. Using the 4-formula range alongside the
                  healthy BMI band is generally more practical than relying on one figure.
                </p>
              </details>
              <details>
                <summary>Why does the calculator ask for sex?</summary>
                <p>
                  On average, adult males and females of the same height differ in bone density and
                  lean muscle mass, so each historical IBW equation uses sex-specific baseline
                  weights and per-inch slopes.
                </p>
              </details>
              <details>
                <summary>Are ideal weight formulas valid for athletes or bodybuilders?</summary>
                <p>
                  No. Classic IBW equations do not measure muscle mass. Strength athletes often
                  weigh more than their IBW estimate while maintaining healthy body fat levels.
                </p>
              </details>
              <details>
                <summary>What if I am shorter than 5 feet (60 inches)?</summary>
                <p>
                  The 1964–1983 equations were derived for adults 5 ft and taller. For heights below
                  60 inches, this calculator applies the linear slope downward and displays a notice;
                  the CDC/WHO healthy BMI range is usually a more reliable reference.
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
              <p>Explore BMI, healthy weight, lean body mass, body fat, and calorie tools.</p>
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
