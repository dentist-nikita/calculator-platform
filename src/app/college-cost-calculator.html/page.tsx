import type { Metadata } from "next";
import Link from "next/link";
import { CollegeCostCalculator } from "@/components/college-cost-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "College Cost Calculator" },
  description:
    "Project future 4-year or 2-year college costs with tuition inflation, compare 529 vs. taxable investment returns, and find your required monthly savings.",
  alternates: { canonical: "/college-cost-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "College Cost Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "College cost and 529 savings calculator projecting inflated tuition, fees, and required monthly contributions.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function CollegeCostCalculatorPage() {
  return (
    <div className="page-shell inner-page calculator-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/financial-calculator.html">Financial Calculators</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">College Cost Calculator</span>
      </nav>

      <h1 className="calculator-page__title">College Cost Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="college-cost-calculator.html"
        mobileRailAtContentBreak>
        <CollegeCostCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How future college costs and monthly savings are projected</h2>
            <p>
              College tuition, fees, and housing tend to rise faster than general consumer inflation.
              This calculator compounds today&apos;s annual cost to each attendance year and computes
              the monthly contribution needed to reach your savings target by freshman year.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Compounded Annual Attendance Cost</h3>
                  <p>
                    Each year of attendance is inflated from today:{" "}
                    <code>Cost_k = Today Cost × (1 + g)^(startYears + k)</code>, summed across all
                    years of attendance.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>After-Tax Investment Growth</h3>
                  <p>
                    Your net return is <code>Return × (1 − Tax Rate)</code>. For a tax-advantaged
                    529 plan, set the tax rate to <code>0%</code> so all growth compounds tax-free.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Required Monthly Savings</h3>
                  <p>
                    Any shortfall between your target share and your projected existing savings is
                    divided into equal monthly deposits compounding up to the start of college.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$30,990/yr · 5% inflation · 3 yr to start</h2>
              <div className="example-equation">
                <span>$30,990 × (1.05³ + 1.05⁴ + 1.05⁵ + 1.05⁶)</span>
                <strong>= $154,624.87 total</strong>
              </div>
              <p>
                A 4-year in-state public program starting in 3 years totals $154,624.87 at 5%
                inflation. Covering 35% ($54,118.70) from savings with $0 starting balance requires
                about $1,423/mo at a 3.75% after-tax return.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Presets reflect published tuition, fees, room, and board averages before aid.</li>
                <li>Assumes constant annual cost inflation and steady monthly deposits until start.</li>
                <li>Does not include scholarships, grants, or work-study offsets unless you reduce annual cost.</li>
                <li>Planning estimate only; review 529 plan rules and financial aid guidelines.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="college-cost-calculator.html" />

        <section className="seo-guide" aria-labelledby="cc-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">COLLEGE SAVINGS GUIDE</p>
            <h2 id="cc-guide-heading">Balancing 529 savings, scholarships, and student loans</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Use the one-third rule to set realistic targets</h3>
            <p>
              Many families aim to fund roughly 35%–50% of projected college costs from prior
              savings, covering the remainder through current cash flow, scholarships, and modest
              borrowing. If you expect to borrow part of the cost, estimate future payments with our{" "}
              <Link href="/student-loan-calculator.html">Student Loan Calculator</Link> or plan
              monthly cash flow in the <Link href="/budget-calculator.html">Budget Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Should I set the tax rate to 0% for a 529 plan?</summary>
                <p>
                  Yes. Qualified withdrawals from a 529 college savings plan are free of federal
                  (and usually state) income tax, so setting the tax rate on returns to 0% models
                  tax-free compounding accurately.
                </p>
              </details>
              <details>
                <summary>What tuition inflation rate should I use?</summary>
                <p>
                  Historically, college costs have risen between 3% and 6% per year. Using 4%–5%
                  provides a conservative planning baseline for public and private institutions.
                </p>
              </details>
              <details>
                <summary>What happens if my current savings already exceed the target?</summary>
                <p>
                  When your projected existing savings at college start equal or exceed your target
                  amount, the calculator reports a $0 shortfall and $0 required monthly savings.
                </p>
              </details>
              <details>
                <summary>Does this include room and board?</summary>
                <p>
                  Yes, the built-in presets include tuition, fees, and on-campus room and board. You
                  can enter any custom annual figure if the student plans to live at home.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="related-section" aria-labelledby="related-heading">
          <div className="section-heading section-heading--simple">
            <div>
              <p className="eyebrow">KEEP EXPLORING</p>
              <h2 id="related-heading">Related financial tools</h2>
            </div>
          </div>
          <div className="related-card">
            <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">
              $
            </span>
            <div>
              <strong>Financial Calculators</strong>
              <p>Compare Student Loan, Savings, Investment, and Budget planning tools.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your college savings inputs stay in this browser and are
          never transmitted to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
