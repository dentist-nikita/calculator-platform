import type { Metadata } from "next";
import Link from "next/link";
import { QuadraticFormulaCalculator } from "@/components/quadratic-formula-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Quadratic Formula Calculator" },
  description:
    "Solve ax² + bx + c = 0 for real or complex roots, discriminant (b² − 4ac), vertex coordinates, and Vieta's sum and product.",
  alternates: { canonical: "/quadratic-formula-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Quadratic Formula Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Compute real and complex roots of quadratic equations using a numerically stable quadratic formula.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function QuadraticFormulaCalculatorPage() {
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
        <span aria-current="page">Quadratic Formula Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Quadratic Formula Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="quadratic-formula-calculator.html"
        mobileRailAtContentBreak>
        <QuadraticFormulaCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Quadratic formula, discriminant, and complex roots</h2>
            <p>
              Every quadratic equation in standard form <code>ax² + bx + c = 0</code> (with{" "}
              <em>a ≠ 0</em>) has two solutions over the complex numbers given by the quadratic
              formula.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Discriminant (Δ = b² − 4ac)</h3>
                  <p>
                    If <em>Δ &gt; 0</em>, there are two distinct real roots; if <em>Δ = 0</em>,
                    one repeated real root; and if <em>Δ &lt; 0</em>, two complex conjugate roots{" "}
                    <code>−b/(2a) ± i·√|Δ|/(2|a|)</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Numerically Stable Evaluation</h3>
                  <p>
                    When <em>Δ &gt; 0</em> and <em>b ≠ 0</em>, we compute{" "}
                    <code>q = −0.5 × (b + sign(b)√Δ)</code> and return <code>q/a</code> and{" "}
                    <code>c/q</code> to avoid floating-point cancellation when <em>4ac</em> is small.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>x² − 5x + 6 = 0 (a = 1, b = −5, c = 6)</h2>
              <div className="example-equation">
                <span>Δ = (−5)² − 4(1)(6) = 25 − 24 = 1</span>
                <span>x = (5 ± √1) ÷ 2</span>
                <strong>x₁ = 3, x₂ = 2 · Vertex: (2.5, −0.25)</strong>
              </div>
              <p>
                For negative discriminant, e.g. <code>x² + 2x + 5 = 0</code> (Δ = −16), the roots
                are <code>−1 ± 2i</code>.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Coefficient <em>a</em> must be nonzero; otherwise the equation is linear.</li>
                <li>Accepts finite real coefficients in [−10¹², 10¹²].</li>
                <li>Also computes parabola vertex (h, k) and Vieta&apos;s root sum/product.</li>
                <li>All calculations run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="quadratic-formula-calculator.html" />

        <section className="seo-guide" aria-labelledby="quad-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">ALGEBRA GUIDE</p>
            <h2 id="quad-guide-heading">
              Reading the discriminant, vertex, and parabola geometry
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Connecting roots to the graph of y = ax² + bx + c</h3>
            <p>
              Real roots are the <em>x</em>-intercepts of the parabola. The vertex{" "}
              <code>(−b/2a, c − b²/4a)</code> marks the minimum (when <em>a &gt; 0</em>) or maximum
              (when <em>a &lt; 0</em>), and sits halfway between the two roots. For powers and
              logarithms, visit our <Link href="/exponent-calculator.html">Exponent Calculator</Link>{" "}
              or <Link href="/log-calculator.html">Log Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why cannot coefficient a be 0?</summary>
                <p>
                  If <em>a = 0</em>, the <code>x²</code> term disappears and the equation becomes
                  linear (<code>bx + c = 0</code>), where dividing by <em>2a</em> in the quadratic
                  formula would divide by zero.
                </p>
              </details>
              <details>
                <summary>What does a negative discriminant mean?</summary>
                <p>
                  When <code>b² − 4ac &lt; 0</code>, the square root of a negative number produces
                  an imaginary component, meaning the parabola does not cross the real{" "}
                  <em>x</em>-axis.
                </p>
              </details>
              <details>
                <summary>What are Vieta&apos;s formulas?</summary>
                <p>
                  For any quadratic <code>ax² + bx + c = 0</code>, the sum of the two roots always
                  equals <code>−b / a</code> and their product always equals <code>c / a</code>,
                  even when the roots are complex.
                </p>
              </details>
              <details>
                <summary>Why use Citardauq&apos;s formula for real roots?</summary>
                <p>
                  When <code>b²</code> is much larger than <code>4ac</code>, standard{" "}
                  <code>−b + √(b² − 4ac)</code> subtracts two nearly equal numbers and loses
                  significant digits; using <code>c / q</code> preserves full precision.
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
            <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">x²</span>
            <div>
              <strong>Math Calculators</strong>
              <p>Explore exponent, logarithm, and scientific calculators.</p>
            </div>
            <Link href="/math" aria-label="Browse math calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your equation is solved locally in this browser and
          never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
