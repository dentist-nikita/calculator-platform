import type { Metadata } from "next";
import Link from "next/link";
import { LeanBodyMassCalculator } from "@/components/lean-body-mass-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Lean Body Mass Calculator" },
  description:
    "Estimate adult Lean Body Mass (LBM) and estimated body fat percentage using the Boer (1984), James (1976), and Hume (1966) equations in US or metric units.",
  alternates: { canonical: "/lean-body-mass-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Lean Body Mass Calculator",
  applicationCategory: "HealthApplication",
  operatingSystem: "Any",
  description:
    "Estimate adult Lean Body Mass (LBM) using Boer, James, and Hume anthropometric equations.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function LeanBodyMassCalculatorPage() {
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
        <span aria-current="page">Lean Body Mass Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Lean Body Mass Calculator</h1>
      <PageAdRailLayout categoryId="health" currentPath="lean-body-mass-calculator.html"
        mobileRailAtContentBreak>
        <LeanBodyMassCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Boer, James, and Hume LBM equations</h2>
            <p>
              Lean Body Mass (LBM) represents total body weight minus storage fat—including skeletal
              muscle, bone, organs, skin, and body water. All three classic clinical equations use
              weight <em>W</em> in kilograms and height <em>H</em> in centimeters.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Boer Equation (1984)</h3>
                  <p>Widely used in clinical nutrition and drug-dosing studies:</p>
                  <code>
                    Male: 0.407W + 0.267H − 19.2 | Female: 0.252W + 0.473H − 48.3
                  </code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>James Equation (1976)</h3>
                  <p>Uses a quadratic weight-to-height ratio (may underestimate at high BMI):</p>
                  <code>
                    Male: 1.1W − 128(W/H)² | Female: 1.07W − 148(W/H)²
                  </code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Hume Equation (1966)</h3>
                  <p>Derived from body-water dilution measurements in adults:</p>
                  <code>
                    Male: 0.32810W + 0.33929H − 29.5336 | Female: 0.29569W + 0.41813H − 43.2933
                  </code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Male · 178 cm · 72 kg</h2>
              <div className="example-equation">
                <span>Boer: 0.407(72) + 0.267(178) − 19.2</span>
                <span>= 29.30 + 47.53 − 19.20</span>
                <strong>57.6 kg LBM (80.0% · Est. 20.0% BF)</strong>
              </div>
              <p>
                For the same adult male, James estimates 58.3 kg and Hume estimates 54.5 kg.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>
                  These equations estimate population-average LBM from height and weight alone;
                  they cannot distinguish muscular athletes from higher-body-fat individuals of the
                  same weight.
                </li>
                <li>
                  The James equation can turn unreliable at very high weight-to-height ratios; Boer
                  is shown as the primary reference.
                </li>
                <li>All calculations run locally in your browser; nothing is stored or shared.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="health" currentPath="lean-body-mass-calculator.html" />

        <section className="seo-guide" aria-labelledby="lbm-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">LEAN BODY MASS GUIDE</p>
            <h2 id="lbm-guide-heading">
              How Lean Body Mass differs from Fat-Free Mass and how to use it
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Lean Body Mass vs. Fat-Free Mass</h3>
            <p>
              In strict physiology, <strong>Lean Body Mass (LBM)</strong> includes essential lipids
              found in cell membranes, bone marrow, and the central nervous system (roughly 2–3% in
              men and 5–12% in women), whereas <strong>Fat-Free Mass (FFM)</strong> excludes all
              lipids. In everyday fitness and clinical calculators, the two terms are often used
              interchangeably as total weight minus body fat.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Using LBM for protein targets and Katch–McArdle BMR</h3>
            <p>
              Many sports nutritionists anchor daily protein intake to lean body mass rather than
              total body weight, especially during fat loss. You can also use your estimated LBM
              with our <Link href="/bmr-calculator.html">BMR Calculator</Link>,{" "}
              <Link href="/macro-calculator.html">Macro Calculator</Link>, and{" "}
              <Link href="/body-fat-calculator.html">Body Fat Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>When to prefer circumference or scan-based estimates</h3>
            <p>
              Because Boer, James, and Hume only take height, weight, and sex, they cannot detect
              changes in body recomposition when scale weight stays constant. For tracking muscle
              gain alongside fat loss, combine scale weight with waist measurements or clinical scans
              such as DEXA.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Which Lean Body Mass formula should I use?</summary>
                <p>
                  Boer (1984) is widely preferred for general adult estimates because it remains
                  stable across a broader range of body weights than the James (1976) equation.
                </p>
              </details>
              <details>
                <summary>Why does the James equation show &ldquo;Out of range&rdquo; at high weights?</summary>
                <p>
                  Because James subtracts a squared weight-to-height term (W/H)², very high body
                  weights cause the subtracted term to exceed total body weight.
                </p>
              </details>
              <details>
                <summary>Can I calculate Lean Body Mass if I already know my body fat %?</summary>
                <p>
                  Yes: if you have a measured body fat percentage from a DEXA scan or calipers, LBM
                  equals Weight × (1 − Body Fat % ÷ 100).
                </p>
              </details>
              <details>
                <summary>Are these equations valid for children or teenagers?</summary>
                <p>
                  No. Boer, James, and Hume were derived for adults. Pediatric lean body mass uses
                  separate age-adjusted equations and clinical growth charts.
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
              <p>Explore body fat, BMI, ideal weight, BMR, and macro calculators.</p>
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
