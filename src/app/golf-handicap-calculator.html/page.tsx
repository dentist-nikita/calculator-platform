import type { Metadata } from "next";
import Link from "next/link";
import { GolfHandicapCalculator } from "@/components/golf-handicap-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Golf Handicap Calculator" },
  description:
    "Calculate your World Handicap System (WHS) Score Differentials, Handicap Index (3–20 rounds), and Course Handicap locally.",
  alternates: { canonical: "/golf-handicap-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Golf Handicap Calculator",
  applicationCategory: "SportsApplication",
  operatingSystem: "Any",
  description:
    "Compute WHS Score Differentials, Handicap Index from 3 to 20 rounds, and Course Handicap.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function GolfHandicapCalculatorPage() {
  return (
    <div className="page-shell inner-page calculator-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/other-calculator.html">Other Calculators</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Golf Handicap Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Golf Handicap Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="golf-handicap-calculator.html"
        mobileRailAtContentBreak>
        <GolfHandicapCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>World Handicap System (WHS) formulas</h2>
            <p>
              Under the <strong>USGA / R&amp;A World Handicap System (WHS)</strong>, your Handicap
              Index is based on your lowest Score Differentials rather than every round, reflecting
              your demonstrated playing potential.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Score Differential (Rule 5.1a)</h3>
                  <p>Normalizes each 18-hole Adjusted Gross Score to a standard 113-slope course:</p>
                  <code>Differential = (113 ÷ Slope Rating) × (Adjusted Gross Score − Course Rating − PCC)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Handicap Index (Rule 5.2a)</h3>
                  <p>
                    With 20 rounds, WHS averages your <strong>lowest 8</strong> differentials. With
                    fewer rounds (3–19), it uses a scaled subset (1 to 7) and small-sample
                    adjustments (−2.0 for 3 rounds, −1.0 for 4 or 6 rounds), capped at 54.0.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Course Handicap (Rule 6.1)</h3>
                  <p>Converts your Handicap Index to strokes received on a specific tee set:</p>
                  <code>Course Handicap = round(Index × (Slope ÷ 113) + (Course Rating − Par))</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Index 10.0 · Slope 121 · Rating 70.0 · Par 72</h2>
              <div className="example-equation">
                <span>10.0 × (121 ÷ 113) + (70.0 − 72)</span>
                <span>= 10.71 − 2.00 = 8.71</span>
                <strong>Course Handicap = 9 strokes</strong>
              </div>
              <p>
                On a par-72 tee rated 70.0/121, a 10.0-index golfer plays to a target of 81 (72 + 9).
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Requires 3 to 20 18-hole Adjusted Gross Scores (after Net Double Bogey caps).</li>
                <li>Does not apply WHS soft/hard caps or Exceptional Score Reductions (ESR) automatically.</li>
                <li>Official tournament handicaps must be maintained through an authorized golf association.</li>
                <li>All scores stay locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="golf-handicap-calculator.html" />

        <section className="seo-guide" aria-labelledby="golf-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">WHS HANDICAP GUIDE</p>
            <h2 id="golf-guide-heading">Course Rating, Slope Rating, and Net Double Bogey</h2>
          </div>

          <div className="seo-guide__section">
            <h3>What is Adjusted Gross Score?</h3>
            <p>
              Before entering a round, cap any blow-up hole at <strong>Net Double Bogey</strong>{" "}
              (Par + 2 + any handicap strokes you receive on that hole). This prevents one bad hole
              from distorting your Handicap Index. Explore other everyday tools on our{" "}
              <Link href="/other-calculator.html">Other Calculators</Link> directory.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>How many rounds do I need for a WHS Handicap Index?</summary>
                <p>
                  Under WHS, you need at least 3 18-hole rounds (54 holes total) to establish an
                  initial Handicap Index, up to a rolling 20-round window.
                </p>
              </details>
              <details>
                <summary>What is a standard Slope Rating?</summary>
                <p>
                  A course of standard relative difficulty for a bogey golfer has a Slope Rating of{" "}
                  <strong>113</strong>. Slopes range from 55 (easiest) to 155 (hardest).
                </p>
              </details>
              <details>
                <summary>Why is Course Handicap different from Handicap Index?</summary>
                <p>
                  Your Handicap Index measures your portable ability, while Course Handicap adjusts
                  that index for the specific tee&apos;s Slope Rating, Course Rating, and Par.
                </p>
              </details>
              <details>
                <summary>What is the maximum WHS Handicap Index?</summary>
                <p>
                  The World Handicap System sets the maximum Handicap Index at <strong>54.0</strong>{" "}
                  for all golfers.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="related-section" aria-labelledby="related-heading">
          <div className="section-heading section-heading--simple">
            <div>
              <p className="eyebrow">KEEP EXPLORING</p>
              <h2 id="related-heading">Related everyday utility tools</h2>
            </div>
          </div>
          <div className="related-card">
            <span className="tool-card__icon tool-card__icon--green" aria-hidden="true">
              ⛳
            </span>
            <div>
              <strong>Other Calculators</strong>
              <p>Explore Sleep Calculator, Shoe Size Conversion, and Bra Size tools.</p>
            </div>
            <Link href="/other-calculator.html" aria-label="Browse other calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your inputs are calculated locally in this browser and
          are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
