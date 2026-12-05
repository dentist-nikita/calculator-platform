import type { Metadata } from "next";
import Link from "next/link";
import { BodySurfaceAreaCalculator } from "@/components/body-surface-area-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Body Surface Area Calculator" },
  description:
    "Calculate Body Surface Area (BSA) in m² and ft² using Mosteller, Du Bois & Du Bois, Haycock, and Gehan & George equations from height and weight.",
  alternates: { canonical: "/body-surface-area-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Body Surface Area Calculator",
  applicationCategory: "HealthApplication",
  operatingSystem: "Any",
  description:
    "Calculate Body Surface Area (BSA) using Mosteller, Du Bois & Du Bois, Haycock, and Gehan & George formulas.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function BodySurfaceAreaCalculatorPage() {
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
        <span aria-current="page">Body Surface Area Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Body Surface Area Calculator</h1>
      <PageAdRailLayout categoryId="health" currentPath="body-surface-area-calculator.html"
        mobileRailAtContentBreak>
        <BodySurfaceAreaCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Clinical Body Surface Area (BSA) equations</h2>
            <p>
              Body Surface Area (BSA) estimates the total external surface area of the human body in
              square meters (m²) from weight <em>W</em> in kilograms and height <em>H</em> in
              centimeters.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Mosteller (1987) &amp; Du Bois (1916)</h3>
                  <p>Mosteller is widely adopted in clinical practice for its simplicity:</p>
                  <code>
                    Mosteller: √((H × W) ÷ 3600) | Du Bois: 0.007184 × W^0.425 × H^0.725
                  </code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Haycock (1978) &amp; Gehan &amp; George (1970)</h3>
                  <p>Frequently used in pediatrics and oncology validation studies:</p>
                  <code>
                    Haycock: 0.024265 × W^0.5378 × H^0.3964 | Gehan &amp; George: 0.0235 × W^0.51456
                    × H^0.42246
                  </code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Height 180 cm · Weight 80 kg</h2>
              <div className="example-equation">
                <span>Mosteller: √((180 × 80) ÷ 3600) = √4</span>
                <span>Du Bois: 0.007184 × 80^0.425 × 180^0.725</span>
                <strong>2.00 m² (21.53 ft²)</strong>
              </div>
              <p>
                Haycock gives 2.002 m² and Gehan &amp; George gives 2.007 m²—all four formulas agree
                closely for typical adult proportions.
              </p>
            </section>

            <section className="notes-card">
              <h2>Clinical scope &amp; disclaimer</h2>
              <ul>
                <li>
                  BSA is used in clinical medicine to normalize cardiac index, renal clearance, and
                  select medication regimens.
                </li>
                <li>
                  Informational reference only—never self-calculate or adjust prescription or
                  chemotherapy doses; always rely on a licensed clinician or pharmacist.
                </li>
                <li>All inputs stay in your browser; nothing is transmitted or stored.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="health" currentPath="body-surface-area-calculator.html" />

        <section className="seo-guide" aria-labelledby="bsa-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">BODY SURFACE AREA GUIDE</p>
            <h2 id="bsa-guide-heading">
              Comparing Mosteller, Du Bois, Haycock, and Gehan &amp; George
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why clinicians normalize measurements to BSA</h3>
            <p>
              Metabolic rate, cardiac output, and glomerular filtration rate correlate more closely
              with body surface area than with body weight alone. For example, standard{" "}
              <Link href="/gfr-calculator.html">eGFR (kidney function)</Link> is normalized to 1.73
              m², which represents a historical adult reference BSA.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>How the four BSA formulas compare</h3>
            <p>
              For most adults, Mosteller (1987), Du Bois &amp; Du Bois (1916), Haycock (1978), and
              Gehan &amp; George (1970) agree within 1–2%. Haycock is often preferred in infants and
              children because it was validated across a wide pediatric-to-adult range, whereas Du
              Bois remains a classic cardiology reference.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related anthropometric tools</h3>
            <p>
              Explore how height and weight relate to body mass and composition on our{" "}
              <Link href="/bmi-calculator.html">BMI Calculator</Link>,{" "}
              <Link href="/lean-body-mass-calculator.html">Lean Body Mass Calculator</Link>, and{" "}
              <Link href="/healthy-weight-calculator.html">Healthy Weight Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is the average Body Surface Area for an adult?</summary>
                <p>
                  Average adult BSA is roughly 1.9 m² for men and 1.6 m² for women, with 1.73 m²
                  widely used as a historical clinical normalization constant.
                </p>
              </details>
              <details>
                <summary>Which BSA formula is most commonly used today?</summary>
                <p>
                  Mosteller (1987) is widely used in clinical practice and oncology because it is easy
                  to verify and closely matches Du Bois and Haycock across most body sizes.
                </p>
              </details>
              <details>
                <summary>Can I use this calculator to calculate my own medication dose?</summary>
                <p>
                  No. Medication dosing based on BSA requires clinical judgment, organ-function
                  checks, and protocol-specific capping by a physician or pharmacist.
                </p>
              </details>
              <details>
                <summary>Does this tool support both US and metric units?</summary>
                <p>
                  Yes. Enter feet, inches, and pounds in US mode or centimeters and kilograms in
                  Metric mode; results are shown in m², ft², and cm².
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
              <p>Explore GFR, BMI, lean body mass, healthy weight, and BMR calculators.</p>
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
