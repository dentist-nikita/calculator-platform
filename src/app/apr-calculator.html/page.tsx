import type { Metadata } from "next";
import Link from "next/link";
import { AprCalculator } from "@/components/apr-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "APR Calculator" },
  description:
    "Calculate the true Annual Percentage Rate (APR) for general installment loans and mortgages after accounting for upfront fees, financed fees, discount points, and PMI.",
  alternates: { canonical: "/apr-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "APR Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Regulation Z actuarial APR calculator for installment loans and mortgages with upfront fees, financed fees, discount points, and PMI.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function AprCalculatorPage() {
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
        <span aria-current="page">APR Calculator</span>
      </nav>

      <h1 className="calculator-page__title">APR Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="apr-calculator.html"
        mobileRailAtContentBreak>
        <AprCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How true APR is calculated under Regulation Z</h2>
            <p>
              A loan&apos;s stated interest rate only measures interest on the principal. Under the
              Truth in Lending Act (Regulation Z, 12 CFR § 1026.22), the Annual Percentage Rate
              (APR) expresses the total borrowing cost—combining the note rate with upfront fees,
              financed origination fees, discount points, and mortgage insurance—as a single annual
              rate.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Scheduled Payment from Note Rate</h3>
                  <p>
                    In General APR mode, the periodic payment <em>P</em> is amortized on{" "}
                    <code>Loan Amount + Loaned Fees</code> using the effective periodic rate{" "}
                    <em>i</em> converted from your compounding frequency to your payback frequency.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Net Amount Financed</h3>
                  <p>
                    Upfront charges reduce the net proceeds you actually receive at closing:{" "}
                    <code>A_net = Loan Amount − Upfront Fees</code> (or{" "}
                    <code>Loan − Closing Fees − Points Cost</code> for mortgages).
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Actuarial Root-Finding</h3>
                  <p>
                    The solver finds the periodic rate <em>x</em> where the present value of all{" "}
                    <em>N</em> scheduled payments equals <em>A_net</em>, then multiplies{" "}
                    <em>x</em> by payments per year <em>m</em>:
                  </p>
                  <code>A_net = P × [1 − (1 + x)^(−N)] ÷ x, APR = m × x</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$100,000 loan · $2,500 upfront fee</h2>
              <div className="example-equation">
                <span>10 yr monthly · 6.0% note rate</span>
                <span>$97,500 net financed · $1,110.21 / mo</span>
                <strong>Real APR = 6.563%</strong>
              </div>
              <p>
                Because $2,500 is paid upfront while you make $1,110.21 monthly payments on the full
                $100,000 note, your effective annual borrowing cost rises by 0.563 percentage points
                above the 6.000% nominal rate.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Uses the actuarial APR method with Newton-Raphson and bisection fallback to 10⁻¹⁰ tolerance.</li>
                <li>Assumes fixed interest rates and level scheduled payments across the full term.</li>
                <li>Net amount financed must remain greater than $0 (upfront fees cannot equal or exceed the loan).</li>
                <li>Calculations run locally in your browser; no loan details are sent to any server.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="apr-calculator.html" />

        <section className="seo-guide" aria-labelledby="apr-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">BORROWER&apos;S GUIDE</p>
            <h2 id="apr-guide-heading">Interest rate vs. APR: comparing loan offers accurately</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why two loans with the same rate can have different APRs</h3>
            <p>
              Lenders often advertise a low <strong>Interest Rate (% Nominal)</strong> while charging
              higher origination fees, underwriting charges, or <strong>Discount Points (%)</strong>.
              Because those fees are part of the finance charge, a 6.0% loan with $4,000 in closing
              costs can carry a higher true <strong>APR</strong> than a 6.25% loan with zero fees.
              Comparing APRs puts competing offers on an apples-to-apples basis.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Upfront fees vs. financed (loaned) fees</h3>
            <p>
              Entering charges under <strong>Upfront Fees ($)</strong> assumes you pay them in cash
              at closing, reducing your net proceeds while keeping the monthly payment unchanged.
              Entering charges under <strong>Loaned / Financed Fees ($)</strong> rolls them into the
              loan balance—increasing both your monthly payment and total interest paid over the{" "}
              <strong>Loan Term</strong>. Both raise your effective APR.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Mortgage APR, discount points, and PMI</h3>
            <p>
              In <strong>Mortgage APR</strong> mode, one discount point equals 1% of the loan
              amount paid upfront to buy down the note rate. If your{" "}
              <strong>Down Payment (%)</strong> is below 20%, lenders typically require{" "}
              <strong>Annual PMI ($/yr)</strong>, which adds to your monthly payment and increases
              your mortgage APR. Keep in mind that standard APR assumes you hold the mortgage for
              its entire 30-year or 15-year term; if you plan to refinance or sell early, compare
              break-even timelines in our{" "}
              <Link href="/mortgage-calculator.html">Mortgage Calculator</Link>,{" "}
              <Link href="/loan-calculator.html">Loan Calculator</Link>, or{" "}
              <Link href="/amortization-calculator.html">Amortization Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is the difference between interest rate and APR?</summary>
                <p>
                  The interest rate (note rate) determines your base principal-and-interest payment.
                  APR includes the interest rate plus lender fees, discount points, and mortgage
                  insurance, expressed as an annualized rate on the net amount financed.
                </p>
              </details>
              <details>
                <summary>Why is APR almost always higher than the stated interest rate?</summary>
                <p>
                  Whenever a lender charges origination fees, points, or PMI, your total cost of
                  credit is higher than pure note interest alone. Only a zero-fee loan with monthly
                  compounding and monthly payments has an APR equal to its stated rate.
                </p>
              </details>
              <details>
                <summary>Does paying discount points lower or raise my APR?</summary>
                <p>
                  Points lower your note interest rate in exchange for an upfront fee. Whether your
                  APR drops depends on how much the rate decreases relative to the upfront point
                  cost and the length of the loan term.
                </p>
              </details>
              <details>
                <summary>Is APR the same as APY?</summary>
                <p>
                  No. APR (Annual Percentage Rate) is a borrower&apos;s annualized cost metric that
                  includes fees without intra-year compounding of the nominal rate, whereas APY
                  (Annual Percentage Yield) measures compound return earned on savings or
                  investments.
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
              <p>Browse loan, mortgage, amortization, investment, and tax calculators.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your loan and fee inputs are calculated in this browser
          and are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
