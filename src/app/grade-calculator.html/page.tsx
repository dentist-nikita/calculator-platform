import type { Metadata } from "next";
import Link from "next/link";
import { GradeCalculator } from "@/components/grade-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Grade Calculator" },
  description:
    "Calculate your weighted course grade from assignments and exams, or find the exact final exam score needed to reach your target grade.",
  alternates: { canonical: "/grade-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Grade Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Weighted course grade calculator and final exam score needed calculator with US letter-grade mapping.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function GradeCalculatorPage() {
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
        <span aria-current="page">Grade Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Grade Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="grade-calculator.html"
        mobileRailAtContentBreak>
        <GradeCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Weighted average &amp; final exam formulas</h2>
            <p>
              Switch between <strong>Weighted Average</strong> to combine graded syllabus items
              and <strong>Final Exam Needed</strong> to solve for your required final score.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Weighted Course Average</h3>
                  <p>
                    Multiply each assignment or exam score by its syllabus weight, sum those
                    products, and divide by the sum of completed weights.
                  </p>
                  <code>Weighted Grade = Σ(Score × Weight) ÷ Σ(Weight)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Final Exam Score Needed</h3>
                  <p>
                    Given your current grade <em>C</em>, target grade <em>T</em>, and final exam
                    weight <em>w = FinalWeight ÷ 100</em>:
                  </p>
                  <code>Final Needed = (T − C × (1 − w)) ÷ w</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>US Letter-Grade Mapping</h3>
                  <p>
                    Percentage results map to standard US letter tiers from A+ (97%+) and A (93%+)
                    down to D− (60%+) and F (&lt;60%).
                  </p>
                  <code>90–92.99% → A− · 87–89.99% → B+ · 83–86.99% → B</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Current 86% · Target 90% · 30% Final</h2>
              <div className="example-equation">
                <span>(90 − 86 × 0.70) ÷ 0.30</span>
                <span>= (90 − 60.2) ÷ 0.30</span>
                <strong>= 99.33% needed on final</strong>
              </div>
              <p>
                Because 70% of your course grade is already locked at 86%, you need 99.33% on the
                30% final exam to finish with an A− (90%).
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Supports up to 20 weighted items with scores from 0% to 200% (extra credit).</li>
                <li>Each item weight and the final exam weight must be between 0.01% and 100%.</li>
                <li>Completed weights do not have to sum to 100% for mid-semester averages.</li>
                <li>All calculations run locally in your browser; no grades leave your device.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="grade-calculator.html" />

        <section className="seo-guide" aria-labelledby="grade-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">COURSE GRADE PLANNING GUIDE</p>
            <h2 id="grade-guide-heading">Using syllabus weights and planning for finals</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Mid-semester averages when weights don&apos;t total 100%</h3>
            <p>
              If your syllabus weights only add up to 75% so far (for example, 20% homework, 30%
              project, and 25% midterm), <strong>Weighted Average</strong> mode divides by 75%—not
              100%—so you see your true current standing alongside the 25% remaining weight.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Interpreting final exam feasibility</h3>
            <p>
              In <strong>Final Exam Needed</strong> mode, a result of 0% or lower means your{" "}
              <strong>Target Course Grade (%)</strong> is already secured. A result above 100%
              indicates you would need extra credit on the final or a curve to reach that target.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related academic &amp; math tools</h3>
            <p>
              Ready to combine multiple course grades into a semester or cumulative GPA? Visit our{" "}
              <Link href="/gpa-calculator.html">GPA Calculator</Link>. For quick percentage
              differences or averages, check the{" "}
              <Link href="/percent-calculator.html">Percent Calculator</Link> and{" "}
              <Link href="/standard-deviation-calculator.html">Standard Deviation Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Can I enter extra-credit scores above 100%?</summary>
                <p>
                  Yes. Both item scores and current/target grades accept values from 0% up to 200%
                  to accommodate bonus points or extra credit.
                </p>
              </details>
              <details>
                <summary>What if my syllabus weights don&apos;t add up to 100% yet?</summary>
                <p>
                  The weighted calculator divides by the sum of the weights you entered and displays
                  the remaining ungraded weight separately.
                </p>
              </details>
              <details>
                <summary>What does a negative required final exam score mean?</summary>
                <p>
                  A required score of 0% or less means you have already earned enough weighted points
                  to hit your target grade even if you score 0% on the final.
                </p>
              </details>
              <details>
                <summary>Are letter grade cutoffs identical at every school?</summary>
                <p>
                  No. This tool uses the common US plus/minus scale (93% A, 90% A−, 87% B+, etc.),
                  so always verify your instructor&apos;s syllabus for exact cutoffs.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="related-section" aria-labelledby="related-heading">
          <div className="section-heading section-heading--simple">
            <div>
              <p className="eyebrow">KEEP EXPLORING</p>
              <h2 id="related-heading">Related everyday tools</h2>
            </div>
          </div>
          <div className="related-card">
            <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">
              ◷
            </span>
            <div>
              <strong>Other Calculators</strong>
              <p>Browse GPA, grade, password, IP subnet, date, and everyday utility tools.</p>
            </div>
            <Link href="/other-calculator.html" aria-label="Browse other calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your assignment scores and weights are calculated locally
          in this browser and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
