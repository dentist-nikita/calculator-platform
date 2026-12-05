import type { Metadata } from "next";
import Link from "next/link";
import { GpaCalculator } from "@/components/gpa-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "GPA Calculator" },
  description:
    "Calculate your term and cumulative GPA on the US 4.0 grading scale with credit-hour weighting, Pass/No-Pass exclusion, and optional prior GPA.",
  alternates: { canonical: "/gpa-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "GPA Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Term and cumulative college GPA calculator using the standard US 4.0 letter-grade scale.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function GpaCalculatorPage() {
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
        <span aria-current="page">GPA Calculator</span>
      </nav>

      <h1 className="calculator-page__title">GPA Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="gpa-calculator.html"
        mobileRailAtContentBreak>
        <GpaCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>US 4.0 GPA &amp; quality-points formula</h2>
            <p>
              Each graded course earns quality points equal to its credit hours multiplied by the
              letter grade&apos;s point value. Dividing total quality points by total graded credits
              produces your GPA.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Map Letter Grades to 4.0 Points</h3>
                  <p>
                    Standard US scale: A+/A = 4.0, A− = 3.7, B+ = 3.3, B = 3.0, B− = 2.7, C+ = 2.3,
                    C = 2.0, C− = 1.7, D+ = 1.3, D = 1.0, D− = 0.7, and F = 0.0.
                  </p>
                  <code>Quality Points = Credits × Grade Points</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Exclude Pass / No-Pass Credits</h3>
                  <p>
                    Courses marked P (Pass) or NP (No Pass) count toward total attempted credits
                    but are excluded from graded credits and quality points.
                  </p>
                  <code>Term GPA = Σ(Quality Points) ÷ Σ(Graded Credits)</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Combine With Prior Cumulative GPA</h3>
                  <p>
                    When prior GPA and prior graded credits are provided, prior quality points
                    (Prior GPA × Prior Credits) are added before dividing by combined graded credits.
                  </p>
                  <code>Cumulative GPA = (Prior Points + Term Points) ÷ (Prior + Term Credits)</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>3 courses (8 credits) + 3.50 prior GPA</h2>
              <div className="example-equation">
                <span>Math 3cr (A) + Eng 3cr (B+) + Hist 2cr (A−)</span>
                <span>= 29.3 pts ÷ 8 cr = 3.66 Term GPA</span>
                <strong>= 3.53 Cumulative (with 30 prior cr)</strong>
              </div>
              <p>
                Prior quality points equal 3.50 × 30 = 105.0. Adding 29.3 term points gives 134.3
                points across 38 graded credits (134.3 ÷ 38 = 3.53).
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Supports up to 20 courses per term, each with 0.5 to 30 credit hours.</li>
                <li>Uses the standard unweighted US 4.0 scale (A+ and A both equal 4.0).</li>
                <li>Optional prior GPA accepts 0.00–4.00 and prior credits from 0 to 400.</li>
                <li>All entries stay in your browser; no academic records are uploaded.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="gpa-calculator.html" />

        <section className="seo-guide" aria-labelledby="gpa-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">ACADEMIC PLANNING GUIDE</p>
            <h2 id="gpa-guide-heading">Understanding weighted credits, Pass/Fail, and cumulative GPA</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why credit hours matter more than course count</h3>
            <p>
              Because GPA is a credit-weighted average, a 4-credit lab science course affects your{" "}
              <strong>Term GPA</strong> twice as much as a 2-credit seminar. Entering exact{" "}
              <strong>Credits</strong> for every row ensures your quality points reflect your
              transcript accurately.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Planning target grades with prior cumulative credits</h3>
            <p>
              Open <strong>Include prior cumulative GPA</strong> to see how a current semester shifts
              your overall standing. As your <strong>Prior Completed Credits</strong> grow, each new
              semester has a smaller marginal impact on your <strong>Cumulative GPA</strong>—which
              is why raising a GPA early in a degree is faster than late in senior year.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related academic &amp; everyday tools</h3>
            <p>
              Need to calculate a weighted syllabus average or the final exam score required to hit
              a target letter grade? Use our <Link href="/grade-calculator.html">Grade Calculator</Link>.
              For general percentage math or date countdowns to finals, explore the{" "}
              <Link href="/percent-calculator.html">Percent Calculator</Link> and{" "}
              <Link href="/date-calculator.html">Date Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Does an A+ count as 4.3 or 4.0 on this GPA calculator?</summary>
                <p>
                  This calculator uses the standard US 4.0 scale where both A+ and A equal 4.0
                  grade points, matching most college and university transcript policies.
                </p>
              </details>
              <details>
                <summary>How do Pass (P) and No-Pass (NP) grades affect my GPA?</summary>
                <p>
                  P and NP courses are excluded from both graded credits and quality points, so they
                  do not raise or lower your GPA, though they still appear in Total Term Credits.
                </p>
              </details>
              <details>
                <summary>Why does an F still lower my GPA if I earned zero points?</summary>
                <p>
                  An F earns 0.0 quality points per credit, but its credit hours remain in the
                  graded-credits denominator, reducing your overall average.
                </p>
              </details>
              <details>
                <summary>Can I calculate only my current semester without prior credits?</summary>
                <p>
                  Yes. Leave <strong>Prior Cumulative GPA</strong> and{" "}
                  <strong>Prior Completed Credits</strong> blank to calculate your current term GPA
                  on its own.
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
          <span aria-hidden="true">◎</span> Your course grades and credits are calculated locally in
          this browser and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
