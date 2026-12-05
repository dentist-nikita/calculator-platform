import type { Metadata } from "next";
import Link from "next/link";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";
import { ProbabilityCalculator } from "@/components/probability-calculator";

export const metadata: Metadata = {
  title: { absolute: "Probability Calculator" },
  description:
    "Calculate probabilities for two independent events (both, either, neither, XOR, A not B) or find normal distribution range probabilities P(a ≤ X ≤ b).",
  alternates: { canonical: "/probability-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Probability Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Compute joint, union, complement, and normal distribution probabilities in your browser.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function ProbabilityCalculatorPage() {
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
        <span aria-current="page">Probability Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Probability Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="probability-calculator.html"
        mobileRailAtContentBreak>
        <ProbabilityCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Independent event &amp; normal distribution rules</h2>
            <p>
              Switch between two independent events and continuous normal distributions using the
              mode selector above.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Intersection &amp; Union</h3>
                  <p>
                    When events A and B are independent, their joint probability is the product of
                    their individual probabilities:
                  </p>
                  <code>P(A ∩ B) = P(A)·P(B) · P(A ∪ B) = P(A) + P(B) − P(A ∩ B)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Complements &amp; Exclusive OR</h3>
                  <p>
                    The probability that neither occurs is <code>1 − P(A ∪ B)</code>, while exactly
                    one occurring is <code>P(A) + P(B) − 2·P(A ∩ B)</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Normal Distribution Range</h3>
                  <p>
                    Bounds <em>a</em> and <em>b</em> are standardized to z-scores and evaluated via
                    the standard normal CDF Φ(z):
                  </p>
                  <code>P(a ≤ X ≤ b) = Φ((b − μ) ÷ σ) − Φ((a − μ) ÷ σ)</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>P(A) = 0.5, P(B) = 0.4 (Independent)</h2>
              <div className="example-equation">
                <span>P(A ∩ B) = 0.5 × 0.4 = 0.20 (20%)</span>
                <span>P(A ∪ B) = 0.5 + 0.4 − 0.2 = 0.70 (70%)</span>
                <strong>Neither = 0.30 · A not B = 0.30</strong>
              </div>
              <p>
                There is a 20% chance both occur, 70% chance at least one occurs, and 30% chance
                neither occurs.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Two-event mode assumes A and B are statistically independent.</li>
                <li>Probabilities must lie between 0 and 1 inclusive.</li>
                <li>Normal mode requires σ &gt; 0 and lower bound ≤ upper bound.</li>
                <li>All calculations run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="probability-calculator.html" />

        <section className="seo-guide" aria-labelledby="prob-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">PROBABILITY GUIDE</p>
            <h2 id="prob-guide-heading">Understanding independent events and normal ranges</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Independence vs. mutual exclusivity</h3>
            <p>
              Two events are <strong>independent</strong> when knowing one occurred does not change
              the probability of the other (like two fair coin flips). For counting outcomes before
              computing probabilities, use our{" "}
              <Link href="/permutation-and-combination-calculator.html">
                Permutation and Combination Calculator
              </Link>
              , or inspect single z-scores with the{" "}
              <Link href="/z-score-calculator.html">Z-score Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What does P(A ∩ B) mean?</summary>
                <p>
                  It is the intersection probability—the chance that both event A and event B occur
                  together.
                </p>
              </details>
              <details>
                <summary>Why is P(A ∪ B) not simply P(A) + P(B)?</summary>
                <p>
                  Adding P(A) + P(B) double-counts the overlap where both occur, so we subtract P(A
                  ∩ B) once.
                </p>
              </details>
              <details>
                <summary>What is the probability of a single exact value in a normal distribution?</summary>
                <p>
                  For any continuous distribution, the probability at a single exact point (a = b) is
                  0; probability is always measured over an interval.
                </p>
              </details>
              <details>
                <summary>How accurate is the normal distribution calculation?</summary>
                <p>
                  It uses Cody&apos;s Chebyshev rational approximation for erfc(x), accurate to
                  roughly 15 decimal digits.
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
            <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">∑</span>
            <div>
              <strong>Math Calculators</strong>
              <p>Browse combinatorics, z-scores, and statistics tools.</p>
            </div>
            <Link href="/math" aria-label="Browse math calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Calculations are performed locally in your browser.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
