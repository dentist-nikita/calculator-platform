import type { Metadata } from "next";
import Link from "next/link";
import { MortgageCalculator } from "@/components/mortgage-calculator";
import { PageAdRailLayout } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Mortgage Calculator" },
  description:
    "Calculate your monthly mortgage payment, principal and interest breakdown, optional property taxes, insurance, PMI, HOA, extra payment savings, and full amortization schedule.",
  alternates: { canonical: "/mortgage-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Mortgage Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "US fixed-rate mortgage payment and amortization calculator with optional property taxes, home insurance, PMI, HOA, and extra principal payments.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function MortgageCalculatorPage() {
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
        <span aria-current="page">Mortgage Calculator</span>
      </nav>

      <header className="page-intro page-intro--tool">
        <div>
          <p className="eyebrow">FINANCE · MORTGAGE &amp; REAL ESTATE</p>
          <h1>Mortgage Calculator</h1>
          <p>
            Estimate your monthly principal and interest payment, include optional property taxes,
            insurance, PMI, and HOA costs, and explore how extra payments shorten your loan term.
          </p>
        </div>
        <span className="intro-mark" aria-hidden="true">$</span>
      </header>
      <PageAdRailLayout categoryId="financial" currentPath="mortgage-calculator.html">

      <MortgageCalculator />

      <div className="content-grid">
        <article className="content-card">
          <p className="eyebrow">HOW IT WORKS</p>
          <h2>Fixed-rate mortgage payment formula</h2>
          <p>
            A standard US fixed-rate mortgage amortizes the loan principal over equal monthly
            payments. Each payment covers accrued monthly interest first, with the remainder
            reducing your principal balance.
          </p>
          <div className="method-list">
            <section>
              <span className="method-number">01</span>
              <div>
                <h3>Principal &amp; Interest (P&amp;I)</h3>
                <p>
                  For loan amount <em>L</em>, monthly interest rate <em>r = APR ÷ 12</em>, and{" "}
                  <em>n = years × 12</em> payments:
                </p>
                <code>M = L × [r(1 + r)^n] ÷ [(1 + r)^n − 1]</code>
              </div>
            </section>
            <section>
              <span className="method-number">02</span>
              <div>
                <h3>Escrow &amp; Ownership Costs</h3>
                <p>
                  Property taxes, homeowners insurance, PMI, and HOA dues are added separately from
                  loan amortization so you can compare pure loan cost against total monthly cash
                  outflow.
                </p>
              </div>
            </section>
            <section>
              <span className="method-number">03</span>
              <div>
                <h3>Extra Principal Payments</h3>
                <p>
                  Extra monthly, annual, or one-time payments go directly toward reducing principal,
                  which lowers future monthly interest charges and shortens the payoff timeline.
                </p>
              </div>
            </section>
          </div>
        </article>

        <aside className="side-column">
          <section className="example-card">
            <p className="eyebrow">WORKED EXAMPLE</p>
            <h2>$400,000 home · 20% down</h2>
            <div className="example-equation">
              <span>$320,000 loan</span>
              <span>6.0% APR · 30 yr</span>
              <strong>= $1,918.56 / mo P&amp;I</strong>
            </div>
            <p>
              Total interest over 360 months is $370,682.19. Adding $200/month in extra principal
              cuts roughly 5.5 years off the loan and saves over $79,000 in interest.
            </p>
          </section>

          <section className="notes-card">
            <h2>Assumptions &amp; limits</h2>
            <ul>
              <li>Assumes a fixed interest rate with monthly compounding (US conventional standard).</li>
              <li>PMI (when entered) automatically stops once remaining principal reaches 80% of home price.</li>
              <li>Results are planning scenarios, not a lender commitment or financial advice.</li>
              <li>Calculations run locally in your browser; no financial inputs are sent to any server.</li>
            </ul>
          </section>
        </aside>
      </div>

      <section className="seo-guide" aria-labelledby="mortgage-guide-heading">
        <div className="seo-guide__header">
          <p className="eyebrow">MORTGAGE PLANNING GUIDE</p>
          <h2 id="mortgage-guide-heading">Understanding your monthly payment and payoff options</h2>
        </div>

        <div className="seo-guide__section">
          <h3>Fixed-rate P&amp;I vs. total monthly escrow</h3>
          <p>
            Your base loan payment covers only <strong>Principal &amp; Interest (P&amp;I)</strong>{" "}
            derived from <strong>Home Price ($)</strong>, <strong>Down Payment</strong>,{" "}
            <strong>Loan Term (Years)</strong>, and <strong>Interest Rate (APR %)</strong>. When{" "}
            <strong>Include taxes &amp; costs</strong> is enabled, the calculator adds monthly
            shares of <strong>Property Tax (Annual)</strong>, <strong>Home Insurance (Annual)</strong>,{" "}
            <strong>PMI Insurance (Annual)</strong>, <strong>HOA Fee (Monthly $)</strong>, and{" "}
            <strong>Other Costs (Annual $)</strong> so you can budget for full monthly housing
            outflow. If you enter PMI (common when putting less than 20% down), the schedule
            automatically removes PMI once your remaining principal reaches 80% of the home price.
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>15-year vs. 30-year mortgage trade-offs</h3>
          <p>
            Adjusting <strong>Loan Term (Years)</strong> highlights the classic trade-off between
            monthly cash flow and lifetime borrowing cost:
          </p>
          <ul>
            <li>
              <strong>30-year fixed:</strong> Spreads repayment over 360 months for a lower
              required monthly P&amp;I, leaving more room in your monthly budget—at the cost of
              substantially more total interest.
            </li>
            <li>
              <strong>15-year fixed:</strong> Requires a higher monthly P&amp;I over 180 months,
              but retires principal much faster and typically qualifies for a lower interest rate,
              cutting total interest dramatically.
            </li>
          </ul>
        </div>

        <div className="seo-guide__section">
          <h3>Extra principal payoff strategy</h3>
          <p>
            If you want the flexibility of a 30-year payment with faster equity growth, expand{" "}
            <strong>Extra principal payments (optional)</strong> and test{" "}
            <strong>Extra Monthly ($)</strong>, <strong>Extra Yearly ($)</strong>, or{" "}
            <strong>One-Time Extra ($ in Month 1)</strong>. Every extra dollar reduces your
            principal balance directly without changing your required monthly payment. To model a
            standalone loan without escrow items, use our{" "}
            <Link href="/amortization-calculator.html">Amortization Calculator</Link>, or compare
            rate-and-term savings with our{" "}
            <Link href="/refinance-calculator.html">Refinance Calculator</Link>.
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>Frequently asked questions</h3>
          <div className="faq-list">
            <details>
              <summary>How does putting 20% down affect PMI and monthly cost?</summary>
              <p>
                A 20% down payment sets your starting loan-to-value (LTV) ratio at 80%, which
                typically eliminates Private Mortgage Insurance (PMI) on a conventional US loan and
                lowers both your loan amount and monthly P&amp;I.
              </p>
            </details>
            <details>
              <summary>When does PMI automatically drop off in this calculator?</summary>
              <p>
                If you enter an amount or percentage in <strong>PMI Insurance (Annual)</strong>, the
                calculator stops charging PMI as soon as your scheduled or accelerated principal
                paydown brings the remaining loan balance to 80% or less of the{" "}
                <strong>Home Price ($)</strong>.
              </p>
            </details>
            <details>
              <summary>Should I pick a 15-year term or pay extra on a 30-year mortgage?</summary>
              <p>
                A 15-year loan locks in a faster payoff and often a lower APR, while making{" "}
                <strong>Extra Monthly ($)</strong> payments on a 30-year loan lets you pause extra
                principal if unexpected expenses arise.
              </p>
            </details>
            <details>
              <summary>Are property taxes, insurance, and HOA dues part of the loan balance?</summary>
              <p>
                No. Property taxes, homeowners insurance, PMI, and HOA dues are ongoing ownership or
                escrow expenses—they increase your total monthly cash outflow but do not accrue
                mortgage interest or reduce loan principal.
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
            <p>Browse mortgage, loan, investment, retirement, and tax calculators.</p>
          </div>
          <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
            View tools <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <p className="privacy-note">
        <span aria-hidden="true">◎</span> Your financial inputs are calculated in this browser and are never sent to a server or ad network.
      </p>
      </PageAdRailLayout>
    </div>
  );
}
