import type { Metadata } from "next";
import Link from "next/link";
import { HalfLifeCalculator } from "@/components/half-life-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Half-Life Calculator" },
  description:
    "Solve for remaining quantity, initial quantity, elapsed time, or half-life, plus decay constant (λ) and mean lifetime (τ).",
  alternates: { canonical: "/half-life-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Half-Life Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Compute exponential decay quantities, half-life, decay constant, and mean lifetime.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function HalfLifeCalculatorPage() {
  return (
    <div className="page-shell inner-page calculator-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/math">Math</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Half-Life Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Half-Life Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="half-life-calculator.html"
        mobileRailAtContentBreak>
        <HalfLifeCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Exponential decay, decay constant, and mean lifetime</h2>
            <p>
              Half-life (<em>t₁/₂</em>) is the time required for a decaying quantity—such as a
              radioactive isotope or drug concentration—to fall to half of its initial value.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Core Half-Life Equation</h3>
                  <p>
                    Given initial quantity <em>N₀</em>, elapsed time <em>t</em>, and half-life{" "}
                    <em>t₁/₂</em>:
                  </p>
                  <code>N(t) = N₀ × (1/2)^(t ÷ t₁/₂)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Decay Constant (λ) &amp; Mean Lifetime (τ)</h3>
                  <p>
                    Exponential decay can also be written using Euler&apos;s number as{" "}
                    <code>N(t) = N₀ × e^(−λt)</code>, where:
                  </p>
                  <code>λ = ln(2) ÷ t₁/₂ · τ = 1 ÷ λ = t₁/₂ ÷ ln(2)</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>N₀ = 100, t = 15, t₁/₂ = 5</h2>
              <div className="example-equation">
                <span>Half-lives elapsed: 15 ÷ 5 = 3</span>
                <span>N(15) = 100 × (0.5)³ = 100 × 0.125</span>
                <strong>N(15) = 12.5 (12.5% remaining)</strong>
              </div>
              <p>
                Here λ = ln(2) ÷ 5 ≈ 0.138629 per unit time and mean lifetime τ ≈ 7.213475.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Time <em>t</em> and half-life <em>t₁/₂</em> must be expressed in the same unit (seconds, hours, days, or years).</li>
                <li>Initial quantity <em>N₀</em>, remaining quantity <em>N(t)</em>, and half-life must be positive.</li>
                <li>Assumes first-order exponential decay without external replenishment.</li>
                <li>All calculations run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="half-life-calculator.html" />

        <section className="seo-guide" aria-labelledby="hl-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">DECAY GUIDE</p>
            <h2 id="hl-guide-heading">
              Practical applications in physics, chemistry, and pharmacology
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Consistent time units matter</h3>
            <p>
              Whether you are modeling Carbon-14 dating (<em>t₁/₂</em> ≈ 5,730 years) or medication
              clearance (hours), keep <em>t</em> and <em>t₁/₂</em> in identical units. To explore the
              underlying logarithms and powers, see our{" "}
              <Link href="/log-calculator.html">Log Calculator</Link> and{" "}
              <Link href="/exponent-calculator.html">Exponent Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Does a substance ever reach exactly zero?</summary>
                <p>
                  Mathematically, <code>N₀ × (1/2)^(t/t₁/₂)</code> approaches zero asymptotically
                  without reaching 0. In practice, after about 10 half-lives, less than 0.1%
                  (1/1024) remains.
                </p>
              </details>
              <details>
                <summary>What is the difference between half-life and mean lifetime?</summary>
                <p>
                  Half-life (<em>t₁/₂</em>) is when 50% remains, whereas mean lifetime (<em>τ</em>)
                  is the average lifespan of a particle, when <code>1/e ≈ 36.79%</code> remains.
                </p>
              </details>
              <details>
                <summary>Why must N(t) be less than N₀ when solving for half-life?</summary>
                <p>
                  For positive elapsed time, radioactive or first-order decay decreases the quantity;
                  if <em>N(t) ≥ N₀</em>, the process is growth rather than decay.
                </p>
              </details>
              <details>
                <summary>What units should I use for N₀ and N(t)?</summary>
                <p>
                  Any consistent quantity unit works—grams, moles, counts per minute, becquerels, or
                  percentages.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="related-section" aria-labelledby="related-heading">
          <div className="section-heading section-heading--simple">
            <div>
              <p className="eyebrow">KEEP EXPLORING</p>
              <h2 id="related-heading">Related math tools</h2>
            </div>
          </div>
          <div className="related-card">
            <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">t½</span>
            <div>
              <strong>Math Calculators</strong>
              <p>Explore exponent, logarithm, and percent error calculators.</p>
            </div>
            <Link href="/math" aria-label="Browse math calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your decay parameters are calculated locally in this
          browser and never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
