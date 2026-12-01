import type { Metadata } from "next";
import Link from "next/link";
import { AmortizationCalculator } from "@/components/amortization-calculator";
import { PageAdRailLayout } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Amortization Calculator" },
  description:
    "Calculate your monthly loan payment, total interest, payoff timeline, and full annual and monthly amortization schedule with optional extra principal payments.",
  alternates: { canonical: "/amortization-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Amortization Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Fixed-rate loan amortization calculator with optional extra monthly, yearly, and one-time principal payments plus annual and monthly schedules.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function AmortizationCalculatorPage() {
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
        <span aria-current="page">Amortization Calculator</span>
      </nav>

      <header className="page-intro page-intro--tool">
        <div>
          <p className="eyebrow">FINANCE · MORTGAGE &amp; REAL ESTATE</p>
          <h1>Amortization Calculator</h1>
          <p>
            See how each monthly payment splits between principal and interest over time, and test
            how extra principal payments reduce total interest and shorten payoff.
          </p>
        </div>
        <span className="intro-mark" aria-hidden="true">$</span>
      </header>
      <PageAdRailLayout categoryId="financial" currentPath="amortization-calculator.html">

      <AmortizationCalculator />

      <div className="content-grid">
        <article className="content-card">
          <p className="eyebrow">HOW IT WORKS</p>
          <h2>Understanding loan amortization</h2>
          <p>
            In an amortized loan, your scheduled monthly payment stays constant while the split
            between interest and principal shifts every month. Early payments are weighted toward
            interest; later payments retire principal faster as the remaining balance shrinks.
          </p>
          <div className="method-list">
            <section>
              <span className="method-number">01</span>
              <div>
                <h3>Scheduled Monthly Payment</h3>
                <p>
                  For loan amount <em>L</em>, monthly rate <em>r = APR ÷ 12</em>, and{" "}
                  <em>n = years × 12 + months</em> payments:
                </p>
                <code>M = L × [r(1 + r)^n] ÷ [(1 + r)^n − 1]</code>
              </div>
            </section>
            <section>
              <span className="method-number">02</span>
              <div>
                <h3>Monthly Principal &amp; Interest Split</h3>
                <p>
                  Each month, interest equals <code>Balance × r</code> and scheduled principal equals{" "}
                  <code>M − Interest</code>, reducing the balance for the next period.
                </p>
              </div>
            </section>
            <section>
              <span className="method-number">03</span>
              <div>
                <h3>Extra Principal Acceleration</h3>
                <p>
                  Optional extra monthly, annual (every 12th month), or one-time payments directly
                  reduce principal without changing the required monthly payment, cutting future
                  interest charges.
                </p>
              </div>
            </section>
          </div>
        </article>

        <aside className="side-column">
          <section className="example-card">
            <p className="eyebrow">WORKED EXAMPLE</p>
            <h2>$200,000 loan · 15 years · 6%</h2>
            <div className="example-equation">
              <span>180 monthly payments</span>
              <span>6.0% APR</span>
              <strong>= $1,687.71 / mo</strong>
            </div>
            <p>
              Total interest without extra payments is $103,788.46 (total paid: $303,788.46). Adding
              $200/month in extra principal cuts 30 months off the loan and saves over $18,000 in
              interest.
            </p>
          </section>

          <section className="notes-card">
            <h2>Assumptions &amp; limits</h2>
            <ul>
              <li>Assumes a fixed interest rate with monthly compounding (US conventional standard).</li>
              <li>Supports terms from 1 month up to 50 years (600 months).</li>
              <li>Does not include escrow items such as property taxes, insurance, or HOA dues.</li>
              <li>Calculations run locally in your browser; no financial inputs are sent to any server.</li>
            </ul>
          </section>
        </aside>
      </div>

      <section className="seo-guide" aria-labelledby="amortization-guide-heading">
        <div className="seo-guide__header">
          <p className="eyebrow">AMORTIZATION GUIDE</p>
          <h2 id="amortization-guide-heading">How loan amortization and extra principal work</h2>
        </div>

        <div className="seo-guide__section">
          <h3>How early payments shift from interest-heavy to principal-heavy</h3>
          <p>
            Enter your <strong>Loan Amount ($)</strong>, <strong>Interest Rate (% APR)</strong>,{" "}
            <strong>Loan Term (Years)</strong>, and <strong>Additional Months</strong> to see how a
            fixed monthly payment behaves over time. Because each month&apos;s interest charge is
            calculated on the remaining balance, early payments are heavily weighted toward
            interest. As principal steadily declines, a larger share of the same monthly payment
            goes toward principal each period—a progression you can inspect year by year or month by
            month using the <strong>Annual</strong> and <strong>Monthly</strong> schedule toggle.
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>How extra monthly, yearly, and one-time payments reduce total interest</h3>
          <p>
            Use the optional extra-payment inputs to test payoff acceleration strategies:
          </p>
          <ul>
            <li>
              <strong>Extra Monthly ($):</strong> Adds a recurring principal reduction to every
              monthly installment, steadily shrinking the balance that generates future interest.
            </li>
            <li>
              <strong>Extra Yearly ($):</strong> Applies an annual lump sum every 12th month—ideal
              for modeling tax refunds or year-end bonuses.
            </li>
            <li>
              <strong>One-Time Extra ($ in Month 1):</strong> Cuts your starting principal
              immediately in the first month, compounding interest savings across the entire
              remaining schedule.
            </li>
          </ul>
        </div>

        <div className="seo-guide__section">
          <h3>Amortization vs. mortgage and general loan calculators</h3>
          <p>
            This tool focuses purely on fixed-rate monthly principal and interest amortization. If
            you are buying a home and need to include down payment, property taxes, homeowners
            insurance, PMI, and HOA dues, use our{" "}
            <Link href="/mortgage-calculator.html">Mortgage Calculator</Link>. If you want to compare
            non-monthly compounding or payback frequencies, deferred lump-sum notes, or bond-style
            maturities, switch to our <Link href="/loan-calculator.html">Loan Calculator</Link>.
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>Frequently asked questions</h3>
          <div className="faq-list">
            <details>
              <summary>Do extra principal payments lower my required monthly payment?</summary>
              <p>
                No. Extra payments reduce your remaining principal balance and shorten your payoff
                timeline, but your required scheduled monthly payment stays the same until the loan
                is paid off early.
              </p>
            </details>
            <details>
              <summary>Which saves more interest: extra monthly or extra yearly payments?</summary>
              <p>
                For the same total annual amount, spreading it out as{" "}
                <strong>Extra Monthly ($)</strong> saves slightly more interest because principal is
                reduced earlier in the year rather than waiting until month 12.
              </p>
            </details>
            <details>
              <summary>Can I model a loan term with both years and months?</summary>
              <p>
                Yes. Combine <strong>Loan Term (Years)</strong> and{" "}
                <strong>Additional Months</strong> to represent any term from 1 month up to 50
                years (600 months), such as 4 years and 6 months.
              </p>
            </details>
            <details>
              <summary>What is the difference between the Annual and Monthly schedule views?</summary>
              <p>
                The <strong>Annual</strong> view summarizes total interest, scheduled principal,
                extra principal, and ending balance for each year, while the{" "}
                <strong>Monthly</strong> view shows every individual payment period.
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
            <p>Browse mortgage, loan, auto loan, investment, and retirement calculators.</p>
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
