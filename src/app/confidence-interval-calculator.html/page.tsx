import type { Metadata } from "next";
import Link from "next/link";
import { ConfidenceIntervalCalculator } from "@/components/confidence-interval-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Confidence Interval Calculator" },
  description:
    "Calculate the normal confidence interval, standard error, critical z-score, and margin of error from sample mean, standard deviation, sample size, and confidence level.",
  alternates: { canonical: "/confidence-interval-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Confidence Interval Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Compute confidence intervals, standard error, and margin of error for a sample mean.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function ConfidenceIntervalCalculatorPage() {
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
        <span aria-current="page">Confidence Interval Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Confidence Interval Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="confidence-interval-calculator.html"
        mobileRailAtContentBreak>
        <ConfidenceIntervalCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Normal confidence interval for the mean</h2>
            <p>
              A confidence interval gives a plausible range for the true population mean μ based on
              your sample mean, sample spread, and sample size.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Standard Error of the Mean (SE)</h3>
                  <p>Divide standard deviation by the square root of sample size:</p>
                  <code>SE = s ÷ √n</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Margin of Error (ME)</h3>
                  <p>
                    Multiply the standard error by the two-tailed critical z-score{" "}
                    <code>z* = Φ⁻¹(1 − α/2)</code>:
                  </p>
                  <code>ME = z* × SE</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Confidence Interval Bounds</h3>
                  <p>Add and subtract the margin of error from the sample mean:</p>
                  <code>[ x̄ − ME , x̄ + ME ]</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>x̄ = 20.6, s = 3.2, n = 50, CL = 95%</h2>
              <div className="example-equation">
                <span>SE = 3.2 ÷ √50 ≈ 0.4525</span>
                <span>ME = 1.9600 × 0.4525 ≈ 0.8870</span>
                <strong>95% CI: [19.7130, 21.4870]</strong>
              </div>
              <p>
                With 95% confidence, the interval 20.6 ± 0.8870 captures the true population mean.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Uses normal z-distribution critical values (accurate for large n or known σ).</li>
                <li>Sample size n must be a whole number ≥ 1; SD ≥ 0.</li>
                <li>Confidence level must be strictly between 0% and 100%.</li>
                <li>All calculations run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="confidence-interval-calculator.html" />

        <section className="seo-guide" aria-labelledby="ci-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">INFERENCE GUIDE</p>
            <h2 id="ci-guide-heading">What controls confidence interval width?</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Sample size, variability, and confidence trade-offs</h3>
            <p>
              A narrower interval means higher precision. Because margin of error shrinks with{" "}
              <em>1 / √n</em>, cutting the interval width in half requires quadrupling your sample
              size. Conversely, raising confidence from 95% to 99% widens the interval. To plan
              sample sizes before collecting data, use our{" "}
              <Link href="/sample-size-calculator.html">Sample Size Calculator</Link>, or compute
              sample SD from raw data in the{" "}
              <Link href="/standard-deviation-calculator.html">Standard Deviation Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Does a 95% confidence interval mean there is a 95% chance μ is inside?</summary>
                <p>
                  Strictly, 95% of intervals constructed this way from repeated random samples will
                  contain the true fixed population mean μ.
                </p>
              </details>
              <details>
                <summary>How do I narrow a confidence interval?</summary>
                <p>
                  Increase the sample size n or accept a slightly lower confidence level (e.g. 90%
                  instead of 99%).
                </p>
              </details>
              <details>
                <summary>What happens when standard deviation is 0?</summary>
                <p>
                  If every observation is identical (SD = 0), standard error and margin of error are
                  0, so the interval collapses to [x̄, x̄].
                </p>
              </details>
              <details>
                <summary>Can I enter a custom confidence level like 97.5%?</summary>
                <p>
                  Yes. Any confidence level strictly between 0% and 100% is supported via the
                  inverse normal CDF.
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
              <p>Browse sample size, z-score, and descriptive statistics tools.</p>
            </div>
            <Link href="/math" aria-label="Browse math calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your statistics are computed locally in your browser.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
