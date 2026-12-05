import type { Metadata } from "next";
import Link from "next/link";
import { StandardDeviationCalculator } from "@/components/standard-deviation-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Standard Deviation Calculator" },
  description:
    "Calculate sample or population standard deviation, variance, mean, count, sum, standard error of the mean, and margin of error from any list of numbers.",
  alternates: { canonical: "/standard-deviation-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Standard Deviation Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Compute sample or population standard deviation, variance, mean, standard error, and margin of error using Welford's numerically stable algorithm.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function StandardDeviationCalculatorPage() {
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
        <span aria-current="page">Standard Deviation Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Standard Deviation Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="standard-deviation-calculator.html"
        mobileRailAtContentBreak>
        <StandardDeviationCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Sample vs. population standard deviation formulas</h2>
            <p>
              Standard deviation measures how spread out a dataset is around its arithmetic mean,
              expressed in the same units as the original data.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Sample Standard Deviation (s)</h3>
                  <p>
                    Used when your values represent a sample drawn from a larger population. Dividing
                    the sum of squared deviations by <em>n − 1</em> (Bessel&apos;s correction)
                    produces an unbiased variance estimate:
                  </p>
                  <code>s = √[ Σ(xᵢ − x̄)² ÷ (n − 1) ]</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Population Standard Deviation (σ)</h3>
                  <p>
                    Used when your dataset includes every member of the entire group of interest,
                    dividing by <em>n</em>:
                  </p>
                  <code>σ = √[ Σ(xᵢ − μ)² ÷ n ]</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Standard Error &amp; Margin of Error</h3>
                  <p>
                    Standard error of the mean (<em>SE = SD ÷ √n</em>) quantifies how precisely the
                    sample mean estimates the population mean. Margin of error multiplies{" "}
                    <em>SE</em> by the normal <em>z</em>-score for 90%, 95%, or 99% confidence:
                  </p>
                  <code>SE = SD ÷ √n · Margin of Error = z × SE</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Dataset: 10, 12, 23, 23, 16, 23, 21, 16</h2>
              <div className="example-equation">
                <span>n = 8 · Sum = 144 · Mean = 18</span>
                <span>Σ(xᵢ − 18)² = 192</span>
                <strong>s ≈ 5.2372 · σ ≈ 4.8990</strong>
              </div>
              <p>
                Sample variance is 192 ÷ 7 ≈ 27.4286 (s ≈ 5.2372), while population variance is
                192 ÷ 8 = 24 (σ ≈ 4.8990). At 95% confidence, margin of error is ±3.6291.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>
                  Accepts 1 to 5,000 finite numbers separated by commas, spaces, or line breaks (up
                  to 10,000 characters).
                </li>
                <li>
                  Sample mode requires at least 2 values because the denominator is <em>n − 1</em>.
                </li>
                <li>
                  Uses Welford&apos;s single-pass algorithm to prevent floating-point cancellation
                  on large-offset datasets.
                </li>
                <li>All data stays in your browser; nothing is transmitted or stored.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="standard-deviation-calculator.html" />

        <section className="seo-guide" aria-labelledby="stddev-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">STATISTICS GUIDE</p>
            <h2 id="stddev-guide-heading">
              Interpreting standard deviation, variance, and confidence intervals
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>When to choose Sample (n − 1) vs. Population (n)</h3>
            <p>
              In most real-world experiments, surveys, and quality-control checks, you only observe
              a subset of all possible measurements—so <strong>Sample</strong> mode (<em>n − 1</em>)
              is the default. Switch to <strong>Population</strong> mode (<em>n</em>) only when you
              truly have every observation in the defined group, such as all 50 US state totals or
              every student&apos;s score in one specific classroom.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Standard deviation vs. variance and related math tools</h3>
            <p>
              <strong>Variance</strong> is the average squared deviation from the mean, so its units
              are squared (for example, dollars² or cm²). Taking the square root returns{" "}
              <strong>standard deviation</strong> in the original units, making it much easier to
              compare directly against the mean. For general arithmetic, powers, or roots, use our{" "}
              <Link href="/scientific-calculator.html">Scientific Calculator</Link>, or compare
              relative spreads with the{" "}
              <Link href="/percent-calculator.html">Percentage Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Can standard deviation ever be negative?</summary>
                <p>
                  No. Because squared deviations are always zero or positive and we take the
                  principal square root, standard deviation is always 0 or greater. A value of 0
                  means every number in the dataset is identical.
                </p>
              </details>
              <details>
                <summary>Why is sample standard deviation larger than population SD?</summary>
                <p>
                  Dividing by <em>n − 1</em> instead of <em>n</em> produces a slightly larger
                  result to correct for the tendency of small samples to underestimate true
                  population spread. As <em>n</em> grows large, the two converge.
                </p>
              </details>
              <details>
                <summary>What is the difference between standard deviation and standard error?</summary>
                <p>
                  <strong>Standard deviation</strong> describes the spread of individual data
                  points around the mean. <strong>Standard error of the mean</strong> (SD ÷ √n)
                  describes how tightly the sample mean itself is estimated.
                </p>
              </details>
              <details>
                <summary>How can I format numbers in the Data values box?</summary>
                <p>
                  Paste or type numbers separated by commas, spaces, tabs, or new lines—for example
                  directly from a spreadsheet column or CSV line.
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
              <p>Browse percentage, fraction, and scientific calculators.</p>
            </div>
            <Link href="/math" aria-label="Browse math calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your dataset is calculated locally in this browser and
          is never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
