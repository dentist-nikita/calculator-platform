import Link from "next/link";
import { PercentageCalculator } from "@/components/percentage-calculator";
import { PageAdRailLayout } from "@/components/page-ad-rail-layout";

export const metadata = {
  title: { absolute: "Percentage Calculator" },
  description: "Calculate what percent one value is of another, find percent change, or compare two values with a clear formula and example.",
  alternates: { canonical: "/percent-calculator.html" },
};

export default function PercentagePage() {
  return (
    <div className="page-shell inner-page calculator-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/math">Math</Link><span aria-hidden="true">/</span><span aria-current="page">Percentage Calculator</span></nav>
      <header className="page-intro page-intro--tool">
        <div>
          <p className="eyebrow">MATH · PERCENTAGES</p>
          <h1>Percentage Calculator</h1>
          <p>Find a percent of a whole, calculate a change from an old value, or compare two values. Choose the question that matches what you need.</p>
        </div>
        <span className="intro-mark" aria-hidden="true">%</span>
      </header>
      <PageAdRailLayout categoryId="math" currentPath="percent-calculator.html">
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
      <section className="related-section" aria-labelledby="related-heading"><div className="section-heading section-heading--simple"><div><p className="eyebrow">KEEP EXPLORING</p><h2 id="related-heading">Related math tools</h2></div></div><div className="related-card"><span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">∑</span><div><strong>Math Calculators</strong><p>Browse the math tools currently available.</p></div><Link href="/math" aria-label="Browse math calculators">View tools <span aria-hidden="true">→</span></Link></div></section>
      <p className="privacy-note"><span aria-hidden="true">◎</span> Your inputs are calculated in this browser and are not sent to a server.</p>
      </PageAdRailLayout>
    </div>
  );
}
