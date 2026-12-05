import type { Metadata } from "next";
import Link from "next/link";
import { MeanMedianModeRangeCalculator } from "@/components/mean-median-mode-range-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Mean, Median, Mode, Range Calculator" },
  description:
    "Find the mean, median, mode, range, minimum, maximum, count, and sum of any list of numbers instantly in your browser.",
  alternates: { canonical: "/mean-median-mode-range-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Mean, Median, Mode, Range Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Calculate arithmetic mean, median, mode, range, min, max, count, and sum for any numeric dataset.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function MeanMedianModeRangeCalculatorPage() {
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
        <span aria-current="page">Mean, Median, Mode, Range Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Mean, Median, Mode, Range Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="mean-median-mode-range-calculator.html"
        mobileRailAtContentBreak>
        <MeanMedianModeRangeCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Measures of central tendency and spread</h2>
            <p>
              Mean, median, and mode summarize the center of a dataset in different ways, while
              range captures total spread from smallest to largest observation.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Arithmetic Mean</h3>
                  <p>The sum of all values divided by the count of values:</p>
                  <code>Mean (x̄) = (x₁ + x₂ + … + xₙ) ÷ n</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Median &amp; Mode</h3>
                  <p>
                    The <strong>median</strong> is the middle value (or average of the two middle
                    values) after sorting. The <strong>mode</strong> is the most frequent value(s).
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Range</h3>
                  <p>The difference between the maximum and minimum values:</p>
                  <code>Range = Max − Min</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Dataset: 10, 2, 38, 23, 38, 23, 21, 23</h2>
              <div className="example-equation">
                <span>Sorted: 2, 10, 21, 23, 23, 23, 38, 38</span>
                <span>Mean = 178 ÷ 8 = 22.25</span>
                <strong>Median = 23 · Mode = 23 · Range = 36</strong>
              </div>
              <p>
                Because 23 appears three times and sits in the middle of the sorted list, both
                median and mode equal 23.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Accepts 1 to 5,000 finite numbers separated by commas, spaces, or new lines.</li>
                <li>When all values appear equally often, no mode is reported.</li>
                <li>All calculations run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="mean-median-mode-range-calculator.html" />

        <section className="seo-guide" aria-labelledby="mmmr-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">STATISTICS GUIDE</p>
            <h2 id="mmmr-guide-heading">When to use mean vs. median vs. mode</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Handling skewed data and outliers</h3>
            <p>
              A single extreme outlier can pull the <strong>mean</strong> sharply up or down, while
              the <strong>median</strong> stays anchored to the typical middle value (which is why
              median home prices and household incomes are standard). For standard deviation,
              variance, and quartiles on the same dataset, open our{" "}
              <Link href="/statistics-calculator.html">Statistics Calculator</Link> or{" "}
              <Link href="/standard-deviation-calculator.html">Standard Deviation Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>How is the median found when there is an even number of values?</summary>
                <p>
                  Sort the values from smallest to largest and average the two middle numbers.
                </p>
              </details>
              <details>
                <summary>Can a dataset have more than one mode?</summary>
                <p>
                  Yes. If two or more values tie for the highest frequency (and not every value has
                  that same frequency), all tied values are displayed as modes.
                </p>
              </details>
              <details>
                <summary>Can the range ever be negative?</summary>
                <p>
                  No. Because Max ≥ Min, the range is always 0 or greater. A range of 0 means every
                  number in the dataset is identical.
                </p>
              </details>
              <details>
                <summary>Are negative numbers and decimals supported?</summary>
                <p>
                  Yes, any finite positive, negative, or decimal number is supported.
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
              <p>Browse standard deviation, statistics, and probability calculators.</p>
            </div>
            <Link href="/math" aria-label="Browse math calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your numbers are processed locally in your browser.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
