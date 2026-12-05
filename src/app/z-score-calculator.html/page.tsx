import type { Metadata } from "next";
import Link from "next/link";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";
import { ZScoreCalculator } from "@/components/z-score-calculator";

export const metadata: Metadata = {
  title: { absolute: "Z-score Calculator" },
  description:
    "Calculate z-scores from raw score, mean, and standard deviation, find one-tailed and two-tailed p-values, or compute probability between two z-scores.",
  alternates: { canonical: "/z-score-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Z-score Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Compute standard normal z-scores, cumulative probabilities, p-values, and probabilities between two z-scores.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function ZScoreCalculatorPage() {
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
        <span aria-current="page">Z-score Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Z-score Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="z-score-calculator.html"
        mobileRailAtContentBreak>
        <ZScoreCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Standard normal z-score &amp; CDF formulas</h2>
            <p>
              A z-score measures how many standard deviations an observation lies above or below
              the population mean, placing any normal distribution onto the standard normal curve
              N(0, 1).
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Z-score Standardization</h3>
                  <p>Subtract the population mean μ from raw score x and divide by σ:</p>
                  <code>z = (x − μ) ÷ σ</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Left-Tail, Right-Tail &amp; Two-Tailed p-values</h3>
                  <p>
                    Using the standard normal CDF Φ(z): left tail is <code>Φ(z)</code>, right tail
                    is <code>1 − Φ(z)</code>, and two-tailed p-value is{" "}
                    <code>2 · (1 − Φ(|z|))</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Between Two Z-scores</h3>
                  <p>Area under the standard normal curve between Z₁ and Z₂:</p>
                  <code>P(Z₁ ≤ Z ≤ Z₂) = Φ(Z₂) − Φ(Z₁)</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>x = 5, μ = 3, σ = 2</h2>
              <div className="example-equation">
                <span>z = (5 − 3) ÷ 2 = 1.0</span>
                <span>P(Z ≤ 1) ≈ 0.8413 (84.13%)</span>
                <strong>P(Z ≥ 1) ≈ 0.1587 · Two-tailed p ≈ 0.3173</strong>
              </div>
              <p>
                A score of 5 is 1 standard deviation above the mean, placing it above roughly 84.13%
                of the distribution.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Standard deviation σ must be strictly positive (&gt; 0).</li>
                <li>Assumes the underlying variable follows a normal distribution.</li>
                <li>CDF evaluated via Cody&apos;s Chebyshev rational approximation (~1e-15).</li>
                <li>All calculations run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="z-score-calculator.html" />

        <section className="seo-guide" aria-labelledby="zs-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">Z-SCORE GUIDE</p>
            <h2 id="zs-guide-heading">Interpreting z-scores and p-values</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Positive, negative, and zero z-scores</h3>
            <p>
              A <strong>positive z-score</strong> means the value is above the mean, a{" "}
              <strong>negative z-score</strong> means it is below the mean, and{" "}
              <strong>z = 0</strong> equals the mean exactly. Under the empirical rule, about 68.3%
              of values fall within ±1 SD, 95.4% within ±2 SD, and 99.7% within ±3 SD. Explore
              general normal intervals in our{" "}
              <Link href="/probability-calculator.html">Probability Calculator</Link> or compute
              sample-mean intervals in the{" "}
              <Link href="/confidence-interval-calculator.html">Confidence Interval Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What z-score corresponds to a 95% confidence level?</summary>
                <p>
                  For a two-tailed 95% confidence interval (2.5% in each tail), the critical z-score
                  is ±1.9600.
                </p>
              </details>
              <details>
                <summary>When should I use one-tailed vs. two-tailed p-value?</summary>
                <p>
                  Use two-tailed p-values when testing for any difference (higher or lower) from the
                  null mean, and one-tailed only when testing a pre-specified direction.
                </p>
              </details>
              <details>
                <summary>Can a z-score be larger than 3 or smaller than −3?</summary>
                <p>
                  Yes, though values beyond ±3 are rare in a normal distribution (occurring roughly
                  0.27% of the time).
                </p>
              </details>
              <details>
                <summary>What if I need to compute μ and σ from raw data first?</summary>
                <p>
                  Paste your dataset into our{" "}
                  <Link href="/standard-deviation-calculator.html">
                    Standard Deviation Calculator
                  </Link>{" "}
                  to get the mean and standard deviation first.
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
              <p>Browse probability, confidence interval, and standard deviation tools.</p>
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
