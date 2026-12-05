import type { Metadata } from "next";
import Link from "next/link";
import { GfrCalculator } from "@/components/gfr-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "GFR Calculator" },
  description:
    "Estimate adult Glomerular Filtration Rate (eGFR) using the race-free CKD-EPI 2021 creatinine and creatinine-cystatin C equations with KDIGO G1–G5 stage reference.",
  alternates: { canonical: "/gfr-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "GFR Calculator",
  applicationCategory: "HealthApplication",
  operatingSystem: "Any",
  description:
    "Estimate adult eGFR using the race-free CKD-EPI 2021 equations with KDIGO G1–G5 staging reference.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function GfrCalculatorPage() {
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
        <span aria-current="page">GFR Calculator</span>
      </nav>

      <h1 className="calculator-page__title">GFR Calculator</h1>
      <PageAdRailLayout categoryId="health" currentPath="gfr-calculator.html"
        mobileRailAtContentBreak>
        <GfrCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>CKD-EPI 2021 race-free eGFR equations</h2>
            <p>
              In 2021, the National Kidney Foundation and American Society of Nephrology (NKF-ASN)
              Task Force recommended the <strong>race-free CKD-EPI 2021</strong> equations as the
              standard method for estimating adult GFR.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>CKD-EPI 2021 Creatinine Equation</h3>
                  <p>
                    Uses standardized serum creatinine (mg/dL; µmol/L ÷ 88.4), age, and sex
                    constants (κ = 0.7 female / 0.9 male; α = −0.241 female / −0.302 male):
                  </p>
                  <code>
                    eGFR = 142 × min(SCr/κ, 1)^α × max(SCr/κ, 1)^−1.200 × 0.9938^Age × [1.012 if
                    female]
                  </code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>CKD-EPI 2021 Creatinine–Cystatin C Equation</h3>
                  <p>
                    Combines serum creatinine and serum cystatin C (mg/L) for improved accuracy
                    when muscle mass is unusually high or low:
                  </p>
                  <code>
                    eGFR = 135 × min(SCr/κ, 1)^α × max(SCr/κ, 1)^−0.544 × min(SCys/0.8, 1)^−0.323 ×
                    max(SCys/0.8, 1)^−0.778 × 0.9961^Age × [0.963 if female]
                  </code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>KDIGO G1–G5 Classification</h3>
                  <p>
                    Maps eGFR (mL/min/1.73 m²) into KDIGO categories G1 (≥90), G2 (60–89), G3a
                    (45–59), G3b (30–44), G4 (15–29), and G5 (&lt;15).
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Male · Age 50 · SCr 0.9 mg/dL</h2>
              <div className="example-equation">
                <span>142 × (0.9/0.9)^−0.302 × (0.9/0.9)^−1.200 × 0.9938^50</span>
                <span>= 142 × 0.7327</span>
                <strong>eGFR = 104 mL/min/1.73 m² · KDIGO G1</strong>
              </div>
              <p>
                For a 65-year-old female with SCr 120 µmol/L (1.36 mg/dL), CKD-EPI 2021 estimates
                eGFR = 43.3 mL/min/1.73 m² (KDIGO G3b).
              </p>
            </section>

            <section className="notes-card">
              <h2>Clinical &amp; physician-review disclaimer</h2>
              <ul>
                <li>
                  <strong>Requires physician interpretation:</strong> An isolated eGFR result does
                  not diagnose chronic kidney disease (CKD). KDIGO defines CKD by abnormalities
                  present for &gt;3 months, often paired with urine albumin-to-creatinine ratio
                  (uACR).
                </li>
                <li>
                  <strong>Adults only (18+):</strong> Pediatric GFR requires height-based equations
                  (e.g., CKiD U25).
                </li>
                <li>
                  Creatinine-based eGFR can be less accurate in acute kidney injury, extreme muscle
                  mass, amputation, or pregnancy.
                </li>
                <li>All lab values stay in your browser and are never transmitted or stored.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="health" currentPath="gfr-calculator.html" />

        <section className="seo-guide" aria-labelledby="gfr-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">KIDNEY FUNCTION GUIDE</p>
            <h2 id="gfr-guide-heading">Understanding race-free CKD-EPI 2021 and KDIGO staging</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why medicine moved to the race-free CKD-EPI 2021 equation</h3>
            <p>
              Earlier 2009 CKD-EPI formulas included a race coefficient that adjusted eGFR upward for
              Black patients. Following a comprehensive review by the NKF-ASN Task Force, the 2021
              equations were refit without race, providing an equitable, standardized estimate across
              all adult populations.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>When cystatin C adds clinical clarity</h3>
            <p>
              Because serum creatinine depends on muscle mass and diet, adding{" "}
              <strong>cystatin C</strong> in the combined CKD-EPI 2021 equation helps confirm eGFR
              in individuals with very high or very low muscle mass, frailty, or borderline G2/G3a
              values.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Does an eGFR between 60 and 89 mean I have kidney disease?</summary>
                <p>
                  Not necessarily. KDIGO G1 (≥90) and G2 (60–89) only indicate chronic kidney
                  disease if there are other persistent markers of kidney damage, such as elevated
                  urine albumin (uACR ≥ 30 mg/g) or structural abnormalities lasting more than 3
                  months.
                </p>
              </details>
              <details>
                <summary>How do I convert creatinine from µmol/L to mg/dL?</summary>
                <p>
                  Divide serum creatinine in µmol/L by <strong>88.4</strong> to get mg/dL. You can
                  toggle units directly in this calculator.
                </p>
              </details>
              <details>
                <summary>Can I use this calculator for children or teenagers under 18?</summary>
                <p>
                  No. The CKD-EPI 2021 equations are validated for adults aged 18 and older.
                  Pediatric nephrology uses height-based equations such as CKiD U25.
                </p>
              </details>
              <details>
                <summary>Why is my lab report eGFR slightly different?</summary>
                <p>
                  Some laboratories still report rounded integers or may use a different assay
                  calibration. Always review lab results directly with your ordering physician.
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
              <p>Explore BMI, BMR, TDEE, body fat, BAC, and pregnancy calculators.</p>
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
          <span aria-hidden="true">◎</span> Your lab values are calculated locally in this browser
          and are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
