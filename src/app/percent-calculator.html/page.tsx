import Link from "next/link";
import { PercentageCalculator } from "@/components/percentage-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata = {
  title: { absolute: "Percentage Calculator" },
  description: "Calculate what percent one value is of another, find percent change, or compare two values with a clear formula and example.",
  alternates: { canonical: "/percent-calculator.html" },
};

export default function PercentagePage() {
  return (
    <div className="page-shell inner-page calculator-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/math">Math</Link><span aria-hidden="true">/</span><span aria-current="page">Percentage Calculator</span></nav>
      <h1 className="calculator-page__title">Percentage Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="percent-calculator.html"
        mobileRailAtContentBreak>
      <PercentageCalculator />
      <div className="content-grid">
        <article className="content-card">
          <p className="eyebrow">HOW IT WORKS</p><h2>Three common percentage questions</h2>
          <p>A “percentage” means a value expressed per hundred. These calculations use different denominators, so select the mode that matches your question.</p>
          <div className="method-list">
            <section><span className="method-number">01</span><div><h3>What percent is one value of another?</h3><p>Divide the part by the whole, then multiply by 100. For example, 25 out of 200 is 12.5%.</p><code>(part ÷ whole) × 100</code></div></section>
            <section><span className="method-number">02</span><div><h3>How much did a value change?</h3><p>Subtract the old value from the new value, divide by the old value, then multiply by 100. A positive result is an increase; a negative result is a decrease. The old value must be greater than zero so the result follows this conventional interpretation.</p><code>((new − old) ÷ old) × 100</code></div></section>
            <section><span className="method-number">03</span><div><h3>How different are two values?</h3><p>Compare the absolute gap with the average of the two magnitudes. This symmetric measure is non-negative and gives the same answer whichever value is entered first.</p><code>(|a − b| ÷ ((|a| + |b|) ÷ 2)) × 100</code></div></section>
          </div>
        </article>
        <aside className="side-column">
          <section className="example-card"><p className="eyebrow">QUICK EXAMPLE</p><h2>25 out of 200</h2><div className="example-equation"><span>25 ÷ 200</span><span>× 100</span><strong>= 12.5%</strong></div><p>So 25 is 12.5% of 200.</p></section>
          <section className="notes-card"><h2>Assumptions &amp; limits</h2><ul><li>Enter finite decimal numbers. Values are limited to ±1,000,000,000,000.</li><li>The whole must not be zero, and the old value must be greater than zero for percent change.</li><li>Percent change uses the positive old value as its denominator.</li><li>Percent difference uses the mean of absolute values and is symmetric.</li><li>Results are rounded to at most four decimal places for display; the calculation keeps its full floating-point result.</li></ul></section>
        </aside>
      </div>
      <PageAdRailMobileInline categoryId="math" currentPath="percent-calculator.html" />
      <section className="seo-guide" aria-labelledby="percent-guide-heading">
        <div className="seo-guide__header">
          <p className="eyebrow">PERCENTAGE GUIDE</p>
          <h2 id="percent-guide-heading">Choosing the right percentage formula &amp; avoiding common mistakes</h2>
        </div>

        <div className="seo-guide__section">
          <h3>Find a percentage vs. percent change vs. symmetric percent difference</h3>
          <p>
            Use the mode buttons at the top of the calculator to match your question to the right
            denominator:
          </p>
          <ul>
            <li>
              <strong>Find a percentage:</strong> Compares a <strong>Part</strong> to a{" "}
              <strong>Whole</strong> (for example, 25 points out of 200 total). Use this when
              converting a share, score, or ratio into a per-hundred figure.
            </li>
            <li>
              <strong>Percent change:</strong> Tracks directional growth or decline from an{" "}
              <strong>Old value</strong> to a <strong>New value</strong>. Because the starting value
              anchors the baseline, swapping the two numbers changes both the sign and the
              magnitude.
            </li>
            <li>
              <strong>Percent difference:</strong> Measures the symmetric gap between{" "}
              <strong>Value 1</strong> and <strong>Value 2</strong> relative to their average
              magnitude. Use this when neither number is the &ldquo;before&rdquo; baseline—such as
              comparing two quotes or two lab measurements.
            </li>
          </ul>
        </div>

        <div className="seo-guide__section">
          <h3>Common percentage pitfalls to watch for</h3>
          <ul>
            <li>
              <strong>Swapping Part and Whole:</strong> Asking &ldquo;what percent of 200 is
              25?&rdquo; (<code>25 ÷ 200 = 12.5%</code>) is the inverse of &ldquo;200 is what
              percent of 25?&rdquo; (<code>200 ÷ 25 = 800%</code>). Always put the baseline total in{" "}
              <strong>Whole</strong>.
            </li>
            <li>
              <strong>Zero or negative starting values in Percent change:</strong> If{" "}
              <strong>Old value</strong> is <code>0</code> or negative, standard percent change
              becomes undefined or misleadingly flips sign. For comparing values across zero or
              negative numbers, switch to <strong>Percent difference</strong>.
            </li>
            <li>
              <strong>Percentage points vs. percent:</strong> An interest rate rising from 4% to 6%
              is a <strong>2 percentage point</strong> increase, but a <strong>50%</strong>{" "}
              relative percent change (<code>(6 − 4) ÷ 4 × 100</code>).
            </li>
          </ul>
        </div>

        <div className="seo-guide__section">
          <h3>Related math &amp; pricing tools</h3>
          <p>
            Need to express a percentage as a simplified ratio or reduced fraction? Try our{" "}
            <Link href="/fraction-calculator.html">Fraction Calculator</Link> or{" "}
            <Link href="/ratio-calculator.html">Ratio Calculator</Link>. If you are calculating a
            sale price or markdown from an original sticker price, use our{" "}
            <Link href="/discount-calculator.html">Discount Calculator</Link>.
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>Frequently asked questions</h3>
          <div className="faq-list">
            <details>
              <summary>Why is a 20% increase followed by a 20% decrease not back to the original?</summary>
              <p>
                Because the two percentages use different baselines. Increasing 100 by 20% gives 120,
                and decreasing 120 by 20% subtracts 24—leaving 96 instead of 100.
              </p>
            </details>
            <details>
              <summary>When should I use Percent difference instead of Percent change?</summary>
              <p>
                Use <strong>Percent change</strong> when one number is clearly the starting point
                (such as last year&apos;s revenue vs. this year&apos;s). Use{" "}
                <strong>Percent difference</strong> when comparing two peer values where order does
                not matter.
              </p>
            </details>
            <details>
              <summary>Can Find a percentage return a result over 100%?</summary>
              <p>
                Yes. Whenever <strong>Part</strong> is larger than <strong>Whole</strong> (for
                example, 300 out of 200), the result exceeds 100% (150%).
              </p>
            </details>
            <details>
              <summary>Why does Percent change require Old value to be greater than zero?</summary>
              <p>
                Dividing by zero is undefined, and dividing by a negative{" "}
                <strong>Old value</strong> reverses the sign of the change, which makes increases
                appear negative. Requiring a positive baseline keeps positive results as increases
                and negative results as decreases.
              </p>
            </details>
          </div>
        </div>
      </section>
      <section className="related-section" aria-labelledby="related-heading"><div className="section-heading section-heading--simple"><div><p className="eyebrow">KEEP EXPLORING</p><h2 id="related-heading">Related math tools</h2></div></div><div className="related-card"><span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">∑</span><div><strong>Math Calculators</strong><p>Browse the math tools currently available.</p></div><Link href="/math" aria-label="Browse math calculators">View tools <span aria-hidden="true">→</span></Link></div></section>
      <p className="privacy-note"><span aria-hidden="true">◎</span> Your inputs are calculated in this browser and are not sent to a server.</p>
      </PageAdRailLayout>
    </div>
  );
}
