import type { Metadata } from "next";
import Link from "next/link";
import { GcfCalculator } from "@/components/gcf-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Greatest Common Factor Calculator" },
  description:
    "Compute the greatest common factor (GCF / GCD) and companion least common multiple (LCM) of two or more comma-separated integers using the exact BigInt Euclidean algorithm.",
  alternates: { canonical: "/gcf-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Greatest Common Factor Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Exact BigInt Greatest Common Factor (GCF / GCD) calculator using the Euclidean algorithm.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function GcfCalculatorPage() {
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
        <span aria-current="page">Greatest Common Factor Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Greatest Common Factor Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="gcf-calculator.html"
        mobileRailAtContentBreak>
        <GcfCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Euclidean algorithm for GCF &amp; GCD</h2>
            <p>
              The <strong>greatest common factor (GCF)</strong>—also called the{" "}
              <strong>greatest common divisor (GCD)</strong>—is the largest positive integer that
              divides every integer in a set without leaving a remainder.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Euclidean remainder step</h3>
                  <p>
                    Repeatedly replace the larger integer with the remainder of dividing it by the
                    smaller integer until the remainder reaches zero:
                  </p>
                  <code>GCD(a, b) = GCD(b, a mod b), GCD(a, 0) = |a|</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Folding across 3+ integers</h3>
                  <p>
                    For multiple integers, the GCD operation is associative, so folding pairwise
                    produces the exact GCF of the entire list:
                  </p>
                  <code>GCF(a, b, c) = GCF(GCF(a, b), c)</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Exact BigInt arithmetic</h3>
                  <p>
                    All remainders are evaluated in <code>BigInt</code> integer arithmetic so large
                    integers never lose precision.
                  </p>
                  <code>GCF(24, 36, 60) = 12</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">QUICK EXAMPLE</p>
              <h2>GCF(24, 36, 60)</h2>
              <div className="example-equation">
                <span>GCF(24, 36) = GCF(36, 24) = GCF(24, 12) = 12</span>
                <span>GCF(12, 60) = GCF(60, 12) = GCF(12, 0)</span>
                <strong>= 12</strong>
              </div>
              <p>
                12 divides 24 (2×), 36 (3×), and 60 (5×), and no larger integer divides all three.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Enter 2 to 16 whole integers separated by commas (up to 32 characters).</li>
                <li>Each integer must be between −1,000,000,000,000 and 1,000,000,000,000.</li>
                <li>At least one integer must be non-zero (<code>GCF(0, 0)</code> is undefined).</li>
                <li>Negative integers are evaluated by absolute value because factors are positive.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="gcf-calculator.html" />

        <section className="seo-guide" aria-labelledby="gcf-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">GCF GUIDE</p>
            <h2 id="gcf-guide-heading">Reducing fractions, coprime integers &amp; Euclidean efficiency</h2>
          </div>

          <div className="seo-guide__section">
            <h3>How GCF simplifies fractions and ratios</h3>
            <p>
              Dividing both the numerator and denominator of a fraction by their GCF puts the
              fraction in lowest terms in a single step. For example, <code>24/36</code> simplifies
              immediately to <code>2/3</code> after dividing both parts by <code>GCF(24, 36) = 12</code>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>What does a GCF of 1 mean?</h3>
            <p>
              When <code>GCF(a, b) = 1</code>, the integers are <strong>coprime</strong> (mutually
              prime)—they share no prime factors. Note that coprime numbers do not have to be prime
              themselves (for example, <code>8</code> and <code>15</code> are both composite, yet{" "}
              <code>GCF(8, 15) = 1</code>).
            </p>
            <p>
              Need the smallest shared multiple instead? Visit the{" "}
              <Link href="/lcm-calculator.html">LCM Calculator</Link>, list all divisors with the{" "}
              <Link href="/factor-calculator.html">Factor Calculator</Link>, or simplify fractions
              with the <Link href="/fraction-calculator.html">Fraction Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Is GCF the same as GCD and HCF?</summary>
                <p>
                  Yes. Greatest Common Factor (GCF), Greatest Common Divisor (GCD), and Highest
                  Common Factor (HCF) are different names for the exact same value.
                </p>
              </details>
              <details>
                <summary>What is the GCF of 0 and a non-zero integer?</summary>
                <p>
                  Every non-zero integer divides <code>0</code>, so <code>GCF(0, n) = |n|</code>.
                  However, <code>GCF(0, 0)</code> is undefined and rejected inline.
                </p>
              </details>
              <details>
                <summary>Why use the Euclidean algorithm instead of listing all factors?</summary>
                <p>
                  Factoring very large integers is computationally expensive, whereas the Euclidean
                  algorithm finishes in logarithmic steps using only integer division remainders.
                </p>
              </details>
              <details>
                <summary>Can I enter negative numbers?</summary>
                <p>
                  Yes. Since divisors of <code>−n</code> are the same as divisors of <code>n</code>,
                  the GCF is always a positive integer.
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
            <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">
              ∑
            </span>
            <div>
              <strong>Math Calculators</strong>
              <p>Browse the math tools currently available.</p>
            </div>
            <Link href="/math" aria-label="Browse math calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your inputs are calculated in this browser and are not
          sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
