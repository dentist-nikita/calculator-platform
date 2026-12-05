import type { Metadata } from "next";
import Link from "next/link";
import { RoundingCalculator } from "@/components/rounding-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Rounding Calculator" },
  description:
    "Round numbers to tenths, hundredths, thousandths, ones, or thousands using exact base-10 arithmetic with half-up, half-even (banker's), ceiling, and floor modes.",
  alternates: { canonical: "/rounding-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Rounding Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Exact base-10 rounding calculator supporting decimal and whole-number place values and multiple tie-breaking modes.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function RoundingCalculatorPage() {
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
        <span aria-current="page">Rounding Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Rounding Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="rounding-calculator.html"
        mobileRailAtContentBreak>
        <RoundingCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Exact base-10 rounding &amp; tie-breaking rules</h2>
            <p>
              Standard computer floating-point numbers represent decimals in binary, which can turn{" "}
              <code>1.005</code> into <code>1.00499999999999989</code> and round it the wrong way.
              This calculator parses your input as exact base-10 digits using <code>BigInt</code>{" "}
              so halfway ties are always exact.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Half up vs. half away from zero</h3>
                  <p>
                    For positive numbers both modes round <code>.5</code> up. For negative numbers,{" "}
                    <strong>half up</strong> rounds ties toward <code>+∞</code> (<code>−2.5 → −2</code>),
                    whereas <strong>half away from zero</strong> rounds ties outward (<code>−2.5 → −3</code>).
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Half to even (Banker&apos;s rounding)</h3>
                  <p>
                    The IEEE 754 default: exact <code>.5</code> ties round to whichever neighboring
                    digit is even, eliminating upward bias across large datasets:
                  </p>
                  <code>2.5 → 2, 3.5 → 4</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Ceiling &amp; floor</h3>
                  <p>
                    <strong>Ceiling</strong> rounds any non-zero remainder toward <code>+∞</code>;{" "}
                    <strong>floor</strong> rounds any non-zero remainder toward <code>−∞</code>.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">QUICK EXAMPLE</p>
              <h2>Rounding 1.005 to hundredths</h2>
              <div className="example-equation">
                <span>Target place: 10⁻² (hundredths)</span>
                <span>Remainder digit = 5 (exact halfway tie)</span>
                <strong>Half up → 1.01</strong>
                <strong>Half to even → 1.00</strong>
              </div>
              <p>
                In <code>1.005</code>, the hundredths digit is <code>0</code> (even), so half-even
                keeps <code>1.00</code> while half-up rounds to <code>1.01</code>.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Accepts standard decimal numbers up to 32 characters.</li>
                <li>Supports place values from millionths (10⁻⁶) to millions (10⁶).</li>
                <li>Negative zero results (such as rounding −0.001 to 0.00) normalize to 0.</li>
                <li>All digit arithmetic runs locally in the browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="rounding-calculator.html" />

        <section className="seo-guide" aria-labelledby="rounding-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">ROUNDING GUIDE</p>
            <h2 id="rounding-guide-heading">Choosing the right rounding mode for finance, science &amp; math</h2>
          </div>

          <div className="seo-guide__section">
            <h3>When to use half-even vs. half-up</h3>
            <p>
              <strong>Half-to-even (Banker&apos;s rounding)</strong> is the standard in IEEE 754
              floating-point arithmetic and accounting ledgers because half of all <code>.5</code>{" "}
              ties round up and half round down, preventing systematic upward drift when summing
              thousands of rounded figures. <strong>Half-up</strong> or{" "}
              <strong>half-away-from-zero</strong> is typically taught in school arithmetic and used
              for retail pricing.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Rounding to whole-number place values</h3>
            <p>
              Selecting <strong>Tens</strong>, <strong>Hundreds</strong>, or{" "}
              <strong>Thousands</strong> rounds digits to the left of the decimal point and pads
              trailing place-holder zeros (for example, <code>12,650</code> rounded to thousands
              becomes <code>13,000</code>).
            </p>
            <p>
              Working with very large or very small powers of ten? Format numbers in standard
              powers of ten with our{" "}
              <Link href="/scientific-notation-calculator.html">Scientific Notation Calculator</Link>{" "}
              or work with exact fractions in the{" "}
              <Link href="/fraction-calculator.html">Fraction Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why does 1.005 round to 1.01 here when some spreadsheets give 1.00?</summary>
                <p>
                  Binary floating-point stores <code>1.005</code> slightly below{" "}
                  <code>1.005</code>. This calculator uses exact base-10 digit arithmetic, so{" "}
                  <code>1.005</code> is treated as an exact halfway tie.
                </p>
              </details>
              <details>
                <summary>What is the difference between half-up and half-away-from-zero?</summary>
                <p>
                  They agree on positive numbers, but on negative ties like <code>−2.5</code>,
                  half-up moves toward <code>+∞</code> (<code>−2</code>) while half-away-from-zero
                  moves away from zero (<code>−3</code>).
                </p>
              </details>
              <details>
                <summary>Does Banker&apos;s rounding affect non-tie numbers like 2.51?</summary>
                <p>
                  No. Tie-breaking rules only apply when the discarded digits are{" "}
                  <em>exactly</em> halfway (<code>.5</code>, <code>.05</code>, etc.).{" "}
                  <code>2.51</code> always rounds to <code>3</code> in all nearest-rounding modes.
                </p>
              </details>
              <details>
                <summary>Can I round negative numbers?</summary>
                <p>
                  Yes. Prefix the number with a minus sign (e.g. <code>-1250.75</code>) and select
                  any place value and rounding mode.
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
