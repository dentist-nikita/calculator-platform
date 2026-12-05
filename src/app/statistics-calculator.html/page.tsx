import type { Metadata } from "next";
import Link from "next/link";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";
import { StatisticsCalculator } from "@/components/statistics-calculator";

export const metadata: Metadata = {
  title: { absolute: "Statistics Calculator" },
  description:
    "Compute count, sum, mean, median, mode, range, geometric mean, quartiles, and sample/population variance and standard deviation from any dataset.",
  alternates: { canonical: "/statistics-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Statistics Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "All-in-one descriptive statistics calculator for mean, median, mode, range, geometric mean, quartiles, variance, and standard deviation.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function StatisticsCalculatorPage() {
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
        <span aria-current="page">Statistics Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Statistics Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="statistics-calculator.html"
        mobileRailAtContentBreak>
        <StatisticsCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Descriptive statistics formulas</h2>
            <p>
              Paste any list of numbers separated by commas, spaces, or line breaks to compute
              central tendency, dispersion, and order statistics simultaneously.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Arithmetic &amp; Geometric Mean</h3>
                  <p>
                    Arithmetic mean sums all values and divides by <em>n</em>. Geometric mean
                    multiplies positive values and takes the <em>n</em>-th root:
                  </p>
                  <code>x̄ = (Σxᵢ) ÷ n · G = exp[ (1 ÷ n) Σ ln(xᵢ) ]</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Sample &amp; Population Variance / SD</h3>
                  <p>
                    Computed with Welford&apos;s numerically stable single-pass algorithm, using{" "}
                    <em>n − 1</em> for sample and <em>n</em> for population:
                  </p>
                  <code>s = √[ Σ(xᵢ − x̄)² ÷ (n − 1) ] · σ = √[ Σ(xᵢ − μ)² ÷ n ]</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Median, Mode &amp; Quartiles</h3>
                  <p>
                    Values are sorted ascending to extract the median, mode(s), range (Max − Min),
                    and quartiles Q₁, Q₃, and IQR (Q₃ − Q₁).
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Dataset: 10, 2, 38, 23, 38, 23, 21, 23</h2>
              <div className="example-equation">
                <span>n = 8 · Sum = 178 · Mean = 22.25</span>
                <span>Median = 23 · Mode = 23 (3×) · Range = 36</span>
                <strong>s ≈ 12.3027 · σ ≈ 11.5081 · G ≈ 17.1199</strong>
              </div>
              <p>
                Quartiles are Q₁ = 15.5 and Q₃ = 30.5, giving an interquartile range (IQR) of 15.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Accepts 1 to 5,000 finite numbers (up to 10,000 characters).</li>
                <li>Geometric mean requires all values to be strictly positive (&gt; 0).</li>
                <li>Sample variance/SD requires n ≥ 2; quartiles require n ≥ 4.</li>
                <li>Your dataset never leaves your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="statistics-calculator.html" />

        <section className="seo-guide" aria-labelledby="stats-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">STATISTICS GUIDE</p>
            <h2 id="stats-guide-heading">Choosing the right summary metrics</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Mean vs. median and geometric mean</h3>
            <p>
              Use the <strong>arithmetic mean</strong> for symmetric data, the{" "}
              <strong>median</strong> and <strong>IQR</strong> when outliers skew the distribution,
              and the <strong>geometric mean</strong> for multiplicative growth rates or ratios. For
              a focused central-tendency view, see the{" "}
              <Link href="/mean-median-mode-range-calculator.html">
                Mean, Median, Mode, Range Calculator
              </Link>
              , or compute confidence intervals with the{" "}
              <Link href="/confidence-interval-calculator.html">Confidence Interval Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why is geometric mean blank for datasets with 0 or negative numbers?</summary>
                <p>
                  The geometric mean is defined for positive numbers via logarithms or the n-th root
                  of the product; a zero makes the product 0 and negative values can produce complex
                  roots.
                </p>
              </details>
              <details>
                <summary>What if multiple numbers tie for the highest frequency?</summary>
                <p>
                  All tied most-frequent values are listed as modes (bimodal or multimodal). If
                  every value appears the same number of times, the dataset has no mode.
                </p>
              </details>
              <details>
                <summary>How are Q₁ and Q₃ calculated?</summary>
                <p>
                  The sorted dataset is split at the median into lower and upper halves (excluding
                  the middle element when n is odd), and Q₁ and Q₃ are the medians of each half.
                </p>
              </details>
              <details>
                <summary>Can I paste a column from Excel or Google Sheets?</summary>
                <p>
                  Yes. Line breaks, tabs, spaces, and commas are all automatically recognized as
                  delimiters.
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
              <p>Browse standard deviation, confidence interval, and z-score tools.</p>
            </div>
            <Link href="/math" aria-label="Browse math calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your dataset is processed locally in your browser.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
