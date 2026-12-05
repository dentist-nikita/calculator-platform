import type { Metadata } from "next";
import Link from "next/link";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";
import { RefinanceCalculator } from "@/components/refinance-calculator";

export const metadata: Metadata = {
  title: { absolute: "Refinance Calculator" },
  description:
    "Compare your current mortgage or loan against a new refinance offer to estimate monthly payment savings, break-even month, effective APR, and lifetime net savings.",
  alternates: { canonical: "/refinance-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Refinance Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Mortgage and loan refinance calculator comparing remaining balance or original loan terms against a new rate, term, points, closing costs, and cash-out amount.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function RefinanceCalculatorPage() {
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
        <span aria-current="page">Refinance Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Refinance Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="refinance-calculator.html"
        mobileRailAtContentBreak>
        <RefinanceCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Evaluating whether refinancing saves money</h2>
            <p>
              Refinancing replaces your existing loan with a new loan at a different interest rate,
              repayment term, or principal balance. To know whether the switch pays off, you must
              weigh monthly payment relief and lifetime interest savings against upfront points and
              closing costs.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Remaining Term &amp; Balance</h3>
                  <p>
                    If you enter your remaining balance <em>B</em> and current payment{" "}
                    <em>M₁</em>, the calculator solves the exact remaining months{" "}
                    <code>n₁ = −ln(1 − B·r₁ / M₁) ÷ ln(1 + r₁)</code>. If you enter your original
                    loan details instead, it computes your current balance from the remaining term.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>New Loan Payment &amp; Effective APR</h3>
                  <p>
                    Your new principal is <code>L₂ = B + Cash Out</code>. The new payment uses
                    standard fixed-rate amortization, while the effective APR folds upfront points
                    and closing fees into the net amount financed.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Break-Even &amp; Lifetime Net Savings</h3>
                  <p>
                    Break-even months equal <code>Total Upfront Costs ÷ Monthly Savings</code>.
                    Lifetime net savings compare total remaining interest on your old loan against
                    new-loan interest plus upfront fees.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$250,000 balance · 7% to 6% APR</h2>
              <div className="example-equation">
                <span>$1,800/mo current</span>
                <span>20 yr @ 6% + $6,500 costs</span>
                <strong>= $1,791.08 / mo</strong>
              </div>
              <p>
                Because the current loan has about 285.7 months left, refinancing into a 20-year
                (240-month) loan at 6% APR saves $8.92/mo immediately and trims roughly 45 months of
                payments—delivering over $77,900 in lifetime net interest savings after $6,500 in
                points and fees.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Assumes fixed-rate monthly compounding on both current and new loans.</li>
                <li>Supports loan terms from 1 to 50 years and rates from 0% to 100% APR.</li>
                <li>Excludes property taxes, homeowners insurance, and PMI/MIP changes.</li>
                <li>All calculations run locally in your browser; no personal data leaves your device.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="refinance-calculator.html" />

        <section className="seo-guide" aria-labelledby="refinance-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">REFINANCE GUIDE</p>
            <h2 id="refinance-guide-heading">How to decide when refinancing makes financial sense</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Comparing monthly cash flow vs. lifetime interest</h3>
            <p>
              A lower monthly payment does not automatically guarantee lifetime savings. Extending a
              loan with 18 years left back out to a fresh 30-year term can lower your monthly bill
              while increasing total interest paid. Check both <strong>Monthly Savings</strong> and{" "}
              <strong>Lifetime Net Savings</strong> in the results panel to see whether you are
              saving money overall or simply stretching your repayment horizon.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Discount points, closing costs, and the break-even horizon</h3>
            <p>
              Upfront refinance costs include lender origination fees, title and appraisal charges,
              and optional <strong>Discount Points</strong> (each point equals 1% of the new loan
              amount). Divide total upfront costs by your monthly savings to find your{" "}
              <strong>Break-Even Point</strong>. If you plan to sell or refinance again before
              reaching that month, paying points or high closing costs may result in a net loss.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Next steps: check amortization, DTI, and affordability</h3>
            <p>
              Before locking a rate, verify how extra principal payments affect your current loan
              using our <Link href="/amortization-calculator.html">Amortization Calculator</Link>,
              confirm your qualifying debt ratio with the{" "}
              <Link href="/debt-ratio-calculator.html">Debt-to-Income Ratio Calculator</Link>, or
              model escrow items in the{" "}
              <Link href="/mortgage-calculator.html">Mortgage Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Should I choose &ldquo;remaining balance&rdquo; or &ldquo;original loan amount&rdquo;?</summary>
                <p>
                  Use <strong>I know my remaining balance</strong> if you have your latest mortgage
                  statement showing exact payoff balance and monthly principal-and-interest payment.
                  Use <strong>I know the original loan amount</strong> if you want the calculator to
                  estimate your remaining balance from your original term and time left.
                </p>
              </details>
              <details>
                <summary>Why is my effective new APR higher than the note interest rate?</summary>
                <p>
                  Under Regulation Z conventions, effective APR spreads upfront discount points and
                  closing costs over the life of the loan, making the effective borrowing cost higher
                  than the nominal interest rate whenever fees are greater than $0.
                </p>
              </details>
              <details>
                <summary>How does a cash-out refinance affect the calculation?</summary>
                <p>
                  Any <strong>Cash-Out Amount ($)</strong> you enter is added directly to your
                  remaining balance to form the new loan principal, increasing the new monthly
                  payment and total interest accordingly.
                </p>
              </details>
              <details>
                <summary>What if the calculator says &ldquo;No break-even&rdquo;?</summary>
                <p>
                  This happens when your new monthly payment is equal to or higher than your current
                  payment—for example, when shortening from a 30-year to a 15-year term or taking
                  cash out. Even without monthly cash-flow savings, you can still achieve positive{" "}
                  <strong>Lifetime Net Savings</strong> if the shorter term cuts total interest.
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
              <p>Browse mortgage, amortization, house affordability, DTI, and rent vs. buy tools.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your financial inputs are calculated in this browser
          and are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
