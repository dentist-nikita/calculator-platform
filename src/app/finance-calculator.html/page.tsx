import type { Metadata } from "next";
import Link from "next/link";
import { FinanceCalculator } from "@/components/finance-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Finance Calculator" },
  description:
    "Solve Time Value of Money (TVM) problems for Future Value (FV), Present Value (PV), Periodic Payment (PMT), Interest Rate (I/Y), or Number of Periods (N).",
  alternates: { canonical: "/finance-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Finance Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "5-key Time Value of Money (TVM) calculator solving for FV, PV, PMT, I/Y, or N with configurable P/Y, C/Y, and payment timing.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function FinanceCalculatorPage() {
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
        <span aria-current="page">Finance Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Finance Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="finance-calculator.html"
        mobileRailAtContentBreak>
        <FinanceCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>The 5-Key Time Value of Money (TVM) Equation</h2>
            <p>
              Standard financial calculators (such as the HP 12C and TI BA II Plus) link five
              variables—<strong>N</strong>, <strong>I/Y</strong>, <strong>PV</strong>,{" "}
              <strong>PMT</strong>, and <strong>FV</strong>—through a single cash-flow balance
              equation where inflows are positive and outflows are negative.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Periodic Interest Rate (i)</h3>
                  <p>
                    Nominal annual rate <em>I/Y</em> is converted to an effective rate per payment
                    period using <em>C/Y</em> compounding periods and <em>P/Y</em> payments per
                    year:
                  </p>
                  <code>i = (1 + (I/Y ÷ 100) ÷ C/Y)^(C/Y ÷ P/Y) − 1</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>General TVM Balance Equation</h3>
                  <p>
                    With <em>k = 0</em> for end-of-period payments and <em>k = 1</em> for
                    beginning-of-period payments:
                  </p>
                  <code>PV × (1 + i)^N + PMT × (1 + i × k) × [((1 + i)^N − 1) ÷ i] + FV = 0</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Zero-Interest Boundary</h3>
                  <p>When <em>I/Y = 0%</em>, compounding vanishes and the balance simplifies to:</p>
                  <code>PV + PMT × N + FV = 0</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Solve FV · 10 periods at 6%</h2>
              <div className="example-equation">
                <span>N = 10 · I/Y = 6% · P/Y = C/Y = 1</span>
                <span>PV = $20,000 · PMT = −$2,000 (end)</span>
                <strong>FV = −$9,455.36</strong>
              </div>
              <p>
                Starting with a $20,000 inflow and paying $2,000 per year for 10 years at 6%
                leaves a −$9,455.36 ending balance required to settle the cash-flow equation to
                zero.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Follows standard cash-flow sign convention: inflows (+), outflows (−).</li>
                <li>Solving for I/Y requires at least one sign change among PV, PMT, and FV.</li>
                <li>Schedules display up to 600 periods in the browser table.</li>
                <li>Calculations run locally in your browser; no inputs are transmitted.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="finance-calculator.html" />

        <section className="seo-guide" aria-labelledby="finance-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">DOMAIN GUIDE &amp; FAQ</p>
            <h2 id="finance-guide-heading">Mastering TVM cash-flow signs, P/Y, and C/Y</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why cash-flow signs matter</h3>
            <p>
              Every TVM equation treats money you receive (such as a loan disbursement or a
              maturity payout) as positive and money you pay out (such as an initial deposit or
              monthly contribution) as negative. If all entered cash flows share the same sign,
              there is no interest rate <em>I/Y</em> that can balance the equation.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>When to adjust P/Y and C/Y</h3>
            <p>
              For annual savings problems, keep <strong>P/Y = 1</strong> and{" "}
              <strong>C/Y = 1</strong>. For US mortgages or auto loans with monthly payments and
              monthly compounding, set <strong>P/Y = 12</strong> and <strong>C/Y = 12</strong>.
              For Canadian mortgages with monthly payments and semiannual compounding, set{" "}
              <strong>P/Y = 12</strong> and <strong>C/Y = 2</strong>.
            </p>
            <p>
              Need dedicated single-purpose tools? Try our{" "}
              <Link href="/present-value-calculator.html">Present Value Calculator</Link>,{" "}
              <Link href="/future-value-calculator.html">Future Value Calculator</Link>, or{" "}
              <Link href="/interest-rate-calculator.html">Interest Rate Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why is my solved FV or PV negative?</summary>
                <p>
                  Under the TVM cash-flow sign convention, if PV and PMT are positive inflows, FV
                  must be a negative outflow to balance the equation to zero (and vice versa).
                </p>
              </details>
              <details>
                <summary>What is the difference between End and Beginning payment timing?</summary>
                <p>
                  End-of-period (ordinary annuity) assumes payments happen at the close of each
                  period, typical of loans. Beginning-of-period (annuity due) assumes payments
                  happen at the start of each period, typical of rent or leases, earning one extra
                  period of interest per payment.
                </p>
              </details>
              <details>
                <summary>How do I model a 30-year monthly mortgage in this solver?</summary>
                <p>
                  Open the optional P/Y &amp; C/Y panel, set P/Y = 12 and C/Y = 12, enter N = 360,
                  PV = loan amount, FV = 0, and solve for PMT.
                </p>
              </details>
              <details>
                <summary>What happens when I/Y is 0%?</summary>
                <p>
                  The solver switches to the exact linear form PV + PMT × N + FV = 0 without
                  dividing by zero.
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
            <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">$</span>
            <div>
              <strong>Financial Calculators</strong>
              <p>Browse TVM, interest rate, bond, IRR, and investment calculators.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your financial inputs are calculated in this browser and
          are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
