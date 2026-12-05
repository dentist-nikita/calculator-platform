import type { Metadata } from "next";
import Link from "next/link";
import { LcmCalculator } from "@/components/lcm-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Least Common Multiple Calculator" },
  description:
    "Find the least common multiple (LCM) and companion greatest common factor (GCF) of two or more comma-separated integers using exact BigInt Euclidean GCD arithmetic.",
  alternates: { canonical: "/lcm-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Least Common Multiple Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Exact BigInt Least Common Multiple (LCM) calculator using the Euclidean GCD reduction formula.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function LcmCalculatorPage() {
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
        <span aria-current="page">Least Common Multiple Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Least Common Multiple Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="lcm-calculator.html"
        mobileRailAtContentBreak>
        <LcmCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Finding the LCM via Euclidean GCD</h2>
            <p>
              The <strong>least common multiple (LCM)</strong> of two or more integers is the
              smallest non-negative integer that is evenly divisible by every number in the list.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Euclidean GCD reduction</h3>
                  <p>
                    Instead of listing multiples by brute force, the calculator computes the
                    greatest common divisor first and divides before multiplying to prevent
                    unnecessary intermediate growth:
                  </p>
                  <code>LCM(a, b) = (|a| ÷ GCD(|a|, |b|)) × |b|</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Associative folding for 3+ integers</h3>
                  <p>
                    For a list of integers, the two-argument formula folds left-to-right across the
                    entire set:
                  </p>
                  <code>LCM(a, b, c) = LCM(LCM(a, b), c)</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Exact BigInt precision</h3>
                  <p>
                    Every step runs in arbitrary-precision <code>BigInt</code> integer arithmetic,
                    avoiding the 53-bit precision ceiling of standard floating-point numbers.
                  </p>
                  <code>LCM(12, 18, 24) = 72</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">QUICK EXAMPLE</p>
              <h2>LCM(12, 18, 24)</h2>
              <div className="example-equation">
                <span>GCD(12, 18) = 6 → LCM(12, 18) = (12 ÷ 6) × 18 = 36</span>
                <span>GCD(36, 24) = 12 → LCM(36, 24) = (36 ÷ 12) × 24</span>
                <strong>= 72</strong>
              </div>
              <p>
                72 is the smallest positive integer divisible by 12 (6×), 18 (4×), and 24 (3×).
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Enter 2 to 16 whole integers separated by commas (up to 32 characters).</li>
                <li>Each integer must be between −1,000,000,000,000 and 1,000,000,000,000.</li>
                <li>Negative integers are evaluated by absolute value.</li>
                <li>If any integer in the list is 0, the LCM is 0.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="lcm-calculator.html" />

        <section className="seo-guide" aria-labelledby="lcm-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">LCM GUIDE</p>
            <h2 id="lcm-guide-heading">LCM vs. GCF, common denominators &amp; prime factorization</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why LCM matters for fractions and scheduling</h3>
            <p>
              Finding the least common multiple is the fastest way to determine the{" "}
              <strong>least common denominator (LCD)</strong> when adding or subtracting fractions
              with different denominators. Outside arithmetic, LCM also solves repeating-cycle
              problems—such as finding when two or more periodic events coincide again.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Comparing LCM and GCF</h3>
            <p>
              While the LCM is at least as large as the largest non-zero input, the{" "}
              <strong>greatest common factor (GCF)</strong> is at most as large as the smallest
              non-zero input. For any two positive integers, their product equals{" "}
              <code>LCM(a, b) × GCF(a, b) = a × b</code>.
            </p>
            <p>
              Need only the largest shared divisor? Use the{" "}
              <Link href="/gcf-calculator.html">GCF Calculator</Link>, inspect prime factors with the{" "}
              <Link href="/factor-calculator.html">Factor Calculator</Link>, or add fractions
              directly with the <Link href="/fraction-calculator.html">Fraction Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is the LCM of two prime or coprime numbers?</summary>
                <p>
                  When two integers share no common factors other than <code>1</code> (for example,{" "}
                  <code>7</code> and <code>13</code>), their GCF is <code>1</code>, so their LCM is
                  simply their product: <code>7 × 13 = 91</code>.
                </p>
              </details>
              <details>
                <summary>Why is the LCM 0 if one of the numbers is 0?</summary>
                <p>
                  Zero is a multiple of every integer (<code>0 = k × 0</code>), and the only
                  multiple of <code>0</code> is <code>0</code> itself, so the least common multiple
                  of <code>0</code> and any integer is <code>0</code>.
                </p>
              </details>
              <details>
                <summary>Can I include negative integers?</summary>
                <p>
                  Yes. The least common multiple is defined as non-negative, so negative inputs are
                  normalized to their absolute values before computing the LCM.
                </p>
              </details>
              <details>
                <summary>How many numbers can I enter at once?</summary>
                <p>
                  You can enter between 2 and 16 comma-separated integers within the 32-character
                  input limit.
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
