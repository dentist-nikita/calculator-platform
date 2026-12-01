import type { Metadata } from "next";
import Link from "next/link";
import { ScientificCalculator } from "@/components/scientific-calculator";
import { PageAdRailLayout } from "@/components/page-ad-rail-layout";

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

      <header className="page-intro page-intro--tool">
        <div>
          <p className="eyebrow">MATH · BASIC MATH</p>
          <h1>Scientific Calculator</h1>
          <p>
            Calculate trigonometric, logarithmic, exponential, root, power, and factorial
            expressions in degrees or radians using either the keypad or your keyboard.
          </p>
        </div>
        <span className="intro-mark" aria-hidden="true">
          f(x)
        </span>
      </header>
      <PageAdRailLayout categoryId="math" currentPath="scientific-calculator.html">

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
