import type { Metadata } from "next";
import Link from "next/link";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";
import { PermutationAndCombinationCalculator } from "@/components/permutation-and-combination-calculator";

export const metadata: Metadata = {
  title: { absolute: "Permutation and Combination Calculator" },
  description:
    "Calculate exact permutations nPr and combinations nCr with or without repetition using arbitrary-precision BigInt arithmetic.",
  alternates: { canonical: "/permutation-and-combination-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Permutation and Combination Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Compute exact permutations (nPr) and combinations (nCr) with or without repetition using BigInt.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function PermutationAndCombinationCalculatorPage() {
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
        <span aria-current="page">Permutation and Combination Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Permutation and Combination Calculator</h1>
      <PageAdRailLayout
        categoryId="math"
        currentPath="permutation-and-combination-calculator.html"
        mobileRailAtContentBreak>
        <PermutationAndCombinationCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Permutations (nPr) vs. combinations (nCr)</h2>
            <p>
              Both count ways to select <em>r</em> items from a set of <em>n</em> items. The key
              difference is whether the order of selection matters.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Permutations Without Repetition: P(n, r)</h3>
                  <p>Order matters (e.g., race podiums or PIN codes without repeats):</p>
                  <code>P(n, r) = n! ÷ (n − r)!</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Combinations Without Repetition: C(n, r)</h3>
                  <p>Order does not matter (e.g., lottery tickets or committee selection):</p>
                  <code>C(n, r) = n! ÷ [ r! · (n − r)! ]</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>With Repetition Allowed</h3>
                  <p>
                    When items can be reused, ordered arrangements equal <code>nʳ</code> and
                    unordered multisets equal <code>C(n + r − 1, r)</code>.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>n = 6, r = 2 (Without repetition)</h2>
              <div className="example-equation">
                <span>P(6, 2) = 6 × 5 = 30</span>
                <span>C(6, 2) = (6 × 5) ÷ 2 = 15</span>
                <strong>30 permutations · 15 combinations</strong>
              </div>
              <p>
                Choosing 2 items from 6 gives 30 ordered pairs, or 15 unique unordered pairs.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Supports whole numbers n and r from 0 to 1,000.</li>
                <li>Uses exact BigInt arithmetic—no floating-point rounding on large n.</li>
                <li>Without repetition requires r ≤ n.</li>
                <li>All calculations run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="permutation-and-combination-calculator.html" />

        <section className="seo-guide" aria-labelledby="pc-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">COMBINATORICS GUIDE</p>
            <h2 id="pc-guide-heading">How to tell permutations from combinations</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Does swapping two chosen items create a new outcome?</h3>
            <p>
              If swapping A and B produces a different outcome (like 1st place vs. 2nd place), use{" "}
              <strong>permutations</strong>. If {"{A, B}"} and {"{B, A}"} are the same group (like
              two toppings on a pizza), use <strong>combinations</strong>. Once you know the total
              outcome count, compute event odds with our{" "}
              <Link href="/probability-calculator.html">Probability Calculator</Link> or plan survey
              sizes with the <Link href="/sample-size-calculator.html">Sample Size Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is P(n, 0) and C(n, 0)?</summary>
                <p>
                  Both equal 1, because there is exactly one way to choose nothing (the empty set).
                </p>
              </details>
              <details>
                <summary>Why is P(n, r) always at least as large as C(n, r)?</summary>
                <p>
                  Every combination of r distinct items can be ordered in r! different ways, so
                  P(n, r) = r! × C(n, r).
                </p>
              </details>
              <details>
                <summary>How does this handle huge numbers like C(100, 50)?</summary>
                <p>
                  It uses JavaScript BigInt with multiplicative cancellation so exact 30+ digit
                  integers are computed instantaneously without overflow.
                </p>
              </details>
              <details>
                <summary>What is C(n + r − 1, r) used for?</summary>
                <p>
                  Known as &ldquo;stars and bars,&rdquo; it counts unordered selections when items
                  can be repeated—for example, picking 3 scoops of ice cream from 5 flavors.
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
              <p>Browse probability, number sequence, and statistics calculators.</p>
            </div>
            <Link href="/math" aria-label="Browse math calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> All combinatorics run locally in your browser.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
