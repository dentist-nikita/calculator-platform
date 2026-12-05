import type { Metadata } from "next";
import Link from "next/link";
import { PercentErrorCalculator } from "@/components/percent-error-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Percent Error Calculator" },
  description:
    "Calculate percent error, absolute error, signed error, and relative error between an observed measurement and a true accepted value.",
  alternates: { canonical: "/percent-error-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Percent Error Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Compute percent error, absolute error, and signed relative error from observed and true values.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function PercentErrorCalculatorPage() {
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
        <span aria-current="page">Percent Error Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Percent Error Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="percent-error-calculator.html"
        mobileRailAtContentBreak>
        <PercentErrorCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Percent error vs. absolute and signed error</h2>
            <p>
              Percent error measures how close an experimental or estimated value is to an accepted
              reference value, expressed as a percentage of the true value&apos;s magnitude.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Unsigned Percent Error</h3>
                  <p>
                    The standard scientific definition takes the absolute difference divided by the
                    magnitude of the true value:
                  </p>
                  <code>% Error = (|Observed − True| ÷ |True|) × 100%</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Signed Error &amp; Direction</h3>
                  <p>
                    Signed error (<code>Observed − True</code>) indicates whether your measurement
                    overshot (positive) or undershot (negative) the accepted value.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Observed = 10, True = 11</h2>
              <div className="example-equation">
                <span>|10 − 11| = 1 · |11| = 11</span>
                <span>(1 ÷ 11) × 100%</span>
                <strong>Percent Error ≈ 9.0909%</strong>
              </div>
              <p>
                The measurement is 1 unit below the true value (signed error −1, signed percent
                error −9.0909%).
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>True value cannot be 0 because division by zero is undefined.</li>
                <li>Uses |True| in the denominator so percent error stays non-negative even for negative reference values.</li>
                <li>Supports finite numbers up to ±10¹⁵.</li>
                <li>All calculations run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="percent-error-calculator.html" />

        <section className="seo-guide" aria-labelledby="pe-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">MEASUREMENT GUIDE</p>
            <h2 id="pe-guide-heading">
              Percent error vs. percent difference and percent change
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Choosing the right comparison metric</h3>
            <p>
              Use <strong>percent error</strong> when one value is a known standard or theoretical
              truth and the other is an experimental measurement. When comparing two experimental
              measurements where neither is the &ldquo;true&rdquo; reference, use{" "}
              <strong>percent difference</strong> (dividing by the average of the two values) in our{" "}
              <Link href="/percent-calculator.html">Percentage Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Can percent error be negative?</summary>
                <p>
                  In physics and chemistry labs, percent error is usually reported as a non-negative
                  number using absolute value bars. We also display the signed percent error so you
                  can see whether the measurement was above or below target.
                </p>
              </details>
              <details>
                <summary>Why is true value = 0 not allowed?</summary>
                <p>
                  Because percent error divides by the true value, a true value of 0 causes division
                  by zero. Report absolute error instead when the reference value is 0.
                </p>
              </details>
              <details>
                <summary>What is a good percent error?</summary>
                <p>
                  Acceptable percent error depends on the field: analytical chemistry may require
                  under 1%, whereas introductory physics labs often target under 5% to 10%.
                </p>
              </details>
              <details>
                <summary>How is relative error related to percent error?</summary>
                <p>
                  Relative error is the same ratio without multiplying by 100 (for example, 0.0909
                  equals 9.09%).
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
            <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">%</span>
            <div>
              <strong>Math Calculators</strong>
              <p>Explore percentage, standard deviation, and scientific calculators.</p>
            </div>
            <Link href="/math" aria-label="Browse math calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your values are calculated locally in this browser and are
          never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
