import type { Metadata } from "next";
import Link from "next/link";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";
import { SampleSizeCalculator } from "@/components/sample-size-calculator";

export const metadata: Metadata = {
  title: { absolute: "Sample Size Calculator" },
  description:
    "Determine the minimum survey sample size or margin of error using confidence level, population proportion, and optional finite population correction.",
  alternates: { canonical: "/sample-size-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Sample Size Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Calculate required survey sample size and margin of error with optional finite population correction.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function SampleSizeCalculatorPage() {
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
        <span aria-current="page">Sample Size Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Sample Size Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="sample-size-calculator.html"
        mobileRailAtContentBreak>
        <SampleSizeCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Cochran&apos;s sample size &amp; finite population formulas</h2>
            <p>
              Estimating a population proportion within a target margin of error requires balancing
              confidence level, expected variability, and population size.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Unlimited Population (Cochran&apos;s Formula)</h3>
                  <p>
                    Using the normal critical value <em>z</em> for your confidence level, expected
                    proportion <em>p</em>, and margin of error <em>e</em>:
                  </p>
                  <code>n₀ = z² · p(1 − p) ÷ e²</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Finite Population Correction (FPC)</h3>
                  <p>
                    When sampling from a known finite group of size <em>N</em>, the required sample
                    size shrinks:
                  </p>
                  <code>n = n₀ ÷ [1 + (n₀ − 1) ÷ N]</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Margin of Error from Sample Size</h3>
                  <p>
                    Given an existing sample size <em>n</em>, the expected margin of error is:
                  </p>
                  <code>e = z · √[ p(1 − p) ÷ n ]</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>95% confidence, ±5% error, p = 50%</h2>
              <div className="example-equation">
                <span>z = 1.9600 · p = 0.5 · e = 0.05</span>
                <span>n₀ = 1.96² × 0.25 ÷ 0.0025 = 384.15</span>
                <strong>Required n = 385 (or 278 if N = 1,000)</strong>
              </div>
              <p>
                We always round up to the next whole respondent (385) so the target margin of error
                is guaranteed.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Assumes simple random sampling and a normal approximation to the binomial.</li>
                <li>Using 50% for population proportion yields the maximum (safest) sample size.</li>
                <li>Confidence level and proportion must be strictly between 0% and 100%.</li>
                <li>All calculations run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="sample-size-calculator.html" />

        <section className="seo-guide" aria-labelledby="ss-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">SURVEY DESIGN GUIDE</p>
            <h2 id="ss-guide-heading">Practical guidance for choosing sample size</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why 50% proportion is the default</h3>
            <p>
              The variance term <em>p(1 − p)</em> reaches its maximum of 0.25 when <em>p = 50%</em>.
              If you do not know the true proportion ahead of time, leaving it at 50% guarantees your
              sample is large enough for any outcome. Once you collect data, use our{" "}
              <Link href="/confidence-interval-calculator.html">Confidence Interval Calculator</Link>{" "}
              or <Link href="/standard-deviation-calculator.html">Standard Deviation Calculator</Link>{" "}
              to analyze your observed results.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why is sample size always rounded up?</summary>
                <p>
                  Rounding down would leave your margin of error slightly wider than your target.
                  Rounding up to the next integer ensures you meet or beat your precision goal.
                </p>
              </details>
              <details>
                <summary>When does finite population size matter?</summary>
                <p>
                  Finite population correction makes a noticeable difference when your sample
                  represents more than about 5% of the total population. For very large populations,
                  n converges to the unlimited formula.
                </p>
              </details>
              <details>
                <summary>How does confidence level affect sample size?</summary>
                <p>
                  Higher confidence (such as 99% vs. 95%) increases the critical z-score, which
                  squares in the numerator and increases the required sample size.
                </p>
              </details>
              <details>
                <summary>Should I invite more people than the calculated sample size?</summary>
                <p>
                  Yes—this tool computes completed responses needed. Divide by your expected response
                  rate to determine how many invitations to send.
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
              <p>Browse confidence intervals, z-scores, and descriptive statistics.</p>
            </div>
            <Link href="/math" aria-label="Browse math calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your study parameters stay in this browser and are never
          transmitted.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
