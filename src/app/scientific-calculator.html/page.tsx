import type { Metadata } from "next";
import Link from "next/link";
import { ScientificCalculator } from "@/components/scientific-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Scientific Calculator" },
  description:
    "Evaluate trigonometric, logarithmic, exponential, root, power, and factorial expressions in degrees or radians with memory and Ans support.",
  alternates: { canonical: "/scientific-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Scientific Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Client-side scientific calculator supporting degrees and radians, trigonometric and inverse trigonometric functions, logarithms, powers, roots, factorials, memory registers, and Ans.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function ScientificCalculatorPage() {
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
        <span aria-current="page">Scientific Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Scientific Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="scientific-calculator.html"
        mobileRailAtContentBreak>

      <ScientificCalculator />

      <div className="content-grid">
        <article className="content-card">
          <p className="eyebrow">HOW IT WORKS</p>
          <h2>Order of operations &amp; angle modes</h2>
          <p>
            Expressions are parsed with a strict recursive-descent grammar in standard mathematical
            precedence without dynamic code evaluation.
          </p>
          <div className="method-list">
            <section>
              <span className="method-number">01</span>
              <div>
                <h3>Precedence &amp; Associativity</h3>
                <p>
                  Parentheses and function calls evaluate first, followed by right-associative
                  exponents (<code>^</code>), unary signs, multiplication/division/modulo, and
                  finally addition/subtraction.
                </p>
                <code>2^3^2 = 2^(3^2) = 512</code>
              </div>
            </section>
            <section>
              <span className="method-number">02</span>
              <div>
                <h3>Degrees (DEG) vs. Radians (RAD)</h3>
                <p>
                  In DEG mode, inputs to <code>sin</code>, <code>cos</code>, and <code>tan</code>{" "}
                  are converted to radians before evaluation, and outputs of <code>asin</code>,{" "}
                  <code>acos</code>, and <code>atan</code> are converted back to degrees.
                </p>
                <code>radians = degrees × (π ÷ 180)</code>
              </div>
            </section>
            <section>
              <span className="method-number">03</span>
              <div>
                <h3>Ans &amp; Memory Registers</h3>
                <p>
                  Every successful calculation updates <code>Ans</code>, which you can reuse in the
                  next expression. Use <code>M+</code>, <code>M−</code>, <code>MR</code>, and{" "}
                  <code>MC</code> to accumulate or recall a stored value.
                </p>
                <code>ans * 2 + 5</code>
              </div>
            </section>
          </div>
        </article>

        <aside className="side-column">
          <section className="example-card">
            <p className="eyebrow">QUICK EXAMPLE</p>
            <h2>sin(30) + √16 in DEG</h2>
            <div className="example-equation">
              <span>sin(30°) = 0.5</span>
              <span>+ √16 = 4</span>
              <strong>= 4.5</strong>
            </div>
            <p>
              Switching to RAD evaluates <code>sin(30 rad)</code> instead, giving{" "}
              <code>−0.988031624093</code> plus <code>4</code>.
            </p>
          </section>

          <section className="notes-card">
            <h2>Assumptions &amp; limits</h2>
            <ul>
              <li>Expressions are limited to 160 characters, 64 tokens, and 20 nested groups.</li>
              <li>Results use IEEE 754 double precision and are formatted to 12 significant digits.</li>
              <li>
                Result magnitude is bounded to <code>1e100</code>; factorial <code>fact(n)</code>{" "}
                supports integers from <code>0</code> to <code>170</code>.
              </li>
              <li>
                Complex results (such as <code>sqrt(-1)</code> or <code>asin(2)</code>) and
                division by zero return inline domain errors.
              </li>
              <li>
                Transcendental functions near multiples of π (such as <code>sin(180°)</code>)
                reflect IEEE 754 rounding of π.
              </li>
            </ul>
          </section>
        </aside>
      </div>
      <PageAdRailMobileInline categoryId="math" currentPath="scientific-calculator.html" />

      <section className="seo-guide" aria-labelledby="scientific-guide-heading">
        <div className="seo-guide__header">
          <p className="eyebrow">SCIENTIFIC CALCULATOR GUIDE</p>
          <h2 id="scientific-guide-heading">Angle modes, precedence, memory &amp; supported functions</h2>
        </div>

        <div className="seo-guide__section">
          <h3>Degrees (DEG) vs. Radians (RAD) for trigonometry</h3>
          <p>
            Before evaluating <code>sin</code>, <code>cos</code>, <code>tan</code>, or their
            inverses (<code>asin</code>, <code>acos</code>, <code>atan</code>), check the{" "}
            <strong>DEG</strong> / <strong>RAD</strong> toggle. Use <strong>DEG</strong> for
            geometry, navigation, and surveying problems measured in 360-degree circles (for
            example, <code>sin(30) = 0.5</code>). Switch to <strong>RAD</strong> for calculus,
            physics, and wave equations where angles are expressed in multiples of <code>pi</code>{" "}
            (for example, <code>sin(pi/6) = 0.5</code>).
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>Order of operations (PEMDAS / BODMAS) &amp; supported functions</h3>
          <p>
            Expressions follow standard algebraic precedence: parentheses and functions first,
            right-associative exponents (<code>^</code>) second, unary plus/minus third,
            multiplication/division/modulo (<code>*</code>, <code>/</code>, <code>%</code>) fourth,
            and addition/subtraction last. Key built-in functions include:
          </p>
          <ul>
            <li>
              <strong>Trigonometric:</strong> <code>sin</code>, <code>cos</code>, <code>tan</code>{" "}
              and inverse functions <code>asin</code>, <code>acos</code>, <code>atan</code>.
            </li>
            <li>
              <strong>Logarithms &amp; exponentials:</strong> <code>ln</code> (natural log, base{" "}
              <code>e</code>), <code>log</code> (common log, base 10), <code>exp(x)</code>, and{" "}
              <code>10^x</code>.
            </li>
            <li>
              <strong>Roots, powers &amp; factorials:</strong> <code>sqrt</code> (square root),{" "}
              <code>cbrt</code> (cube root), <code>^</code> (power), <code>abs</code> (absolute
              value), and <code>fact(n)</code> for integer factorials from <code>0</code> to{" "}
              <code>170</code>.
            </li>
          </ul>
        </div>

        <div className="seo-guide__section">
          <h3>Using Ans and Memory (M+, M−, MR, MC)</h3>
          <p>
            Every valid evaluation stores its numeric result in <code>Ans</code>, which you can
            insert into the next expression by clicking <strong>Ans</strong> or typing{" "}
            <code>ans</code>. To hold a separate running total across multiple calculations, use{" "}
            <strong>M+</strong> to add the current result to memory, <strong>M−</strong> to
            subtract it, <strong>MR</strong> to insert the stored memory value into your expression,
            and <strong>MC</strong> to clear memory back to zero.
          </p>
          <p>
            For exact rational arithmetic, try our{" "}
            <Link href="/fraction-calculator.html">Fraction Calculator</Link>; for quick ratio-based
            comparisons, visit the <Link href="/percent-calculator.html">Percentage Calculator</Link>
            ; or explore dedicated power rules with the{" "}
            <Link href="/exponent-calculator.html">Exponent Calculator</Link>.
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>Frequently asked questions</h3>
          <div className="faq-list">
            <details>
              <summary>Why did sin(30) return −0.988 instead of 0.5?</summary>
              <p>
                The calculator is in <strong>RAD</strong> mode, so it evaluated{" "}
                <code>sin(30 radians)</code>. Switch the angle toggle to <strong>DEG</strong> to
                evaluate <code>sin(30°) = 0.5</code>.
              </p>
            </details>
            <details>
              <summary>What is the difference between ln and log on this calculator?</summary>
              <p>
                <code>ln(x)</code> computes the natural logarithm (base <code>e ≈ 2.71828</code>),
                while <code>log(x)</code> computes the common base-10 logarithm (so{" "}
                <code>log(100) = 2</code>).
              </p>
            </details>
            <details>
              <summary>How does 2^3^2 evaluate?</summary>
              <p>
                Exponents are right-associative, matching standard mathematical notation: first{" "}
                <code>3^2 = 9</code>, then <code>2^9 = 512</code>. Use parentheses like{" "}
                <code>(2^3)^2</code> if you want left-to-right grouping (<code>64</code>).
              </p>
            </details>
            <details>
              <summary>Why does fact(171) or sqrt(-1) show an error?</summary>
              <p>
                <code>171!</code> exceeds IEEE 754 double-precision finite limits, and{" "}
                <code>sqrt(-1)</code> is not a real number. This calculator evaluates real-valued
                expressions only and reports domain or overflow limits inline.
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
        <span aria-hidden="true">◎</span> Your expressions are evaluated in this browser and are not
        sent to a server.
      </p>
      </PageAdRailLayout>
    </div>
  );
}
