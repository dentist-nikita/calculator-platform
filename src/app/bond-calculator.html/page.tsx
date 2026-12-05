import type { Metadata } from "next";
import Link from "next/link";
import { BondCalculator } from "@/components/bond-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Bond Calculator" },
  description:
    "Calculate bond price, yield to maturity (YTM), time to maturity, current yield, clean price, dirty price, and accrued interest using 30/360 or Actual/Actual day counts.",
  alternates: { canonical: "/bond-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Bond Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Fixed-income bond calculator solving for bond price, yield to maturity (YTM), maturity, clean price, dirty price, and accrued interest.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function BondCalculatorPage() {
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
        <span aria-current="page">Bond Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Bond Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="bond-calculator.html"
        mobileRailAtContentBreak>
        <BondCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Bond pricing, yield to maturity, and clean vs. dirty price</h2>
            <p>
              A fixed-rate bond&apos;s fair price equals the present value of all remaining coupon
              payments plus the present value of its face value repaid at maturity, discounted at
              the market&apos;s required yield to maturity (YTM).
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Present Value Bond Pricing</h3>
                  <p>
                    With <code>N = Years × m</code> coupon periods, periodic coupon{" "}
                    <code>C</code>, and periodic yield <code>y = YTM ÷ m</code>:{" "}
                    <code>P = C × [(1 − (1 + y)^−N) ÷ y] + F × (1 + y)^−N</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Premium, Par, and Discount Bonds</h3>
                  <p>
                    When YTM equals the coupon rate, the bond trades at <strong>par</strong>. When
                    YTM is higher than the coupon rate, it trades at a <strong>discount</strong>;
                    when lower, at a <strong>premium</strong>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Clean Price, Dirty Price &amp; Accrued Interest</h3>
                  <p>
                    Between coupon dates, the buyer pays the <strong>dirty (full) price</strong>,
                    which equals the quoted <strong>clean price</strong> plus{" "}
                    <strong>accrued interest</strong> earned since the last coupon date.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$100 Face · 5% Annual Coupon · 6% YTM · 3 Years</h2>
              <div className="example-equation">
                <span>$5 ÷ 1.06 + $5 ÷ 1.06² + $105 ÷ 1.06³</span>
                <span>Current yield = 5.14%</span>
                <strong>Price = $97.33 (Discount)</strong>
              </div>
              <p>
                Because the market yield (6%) exceeds the 5% coupon rate, the bond trades below its
                $100 par value at $97.33.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Models fixed-rate, non-callable bullet bonds held to maturity.</li>
                <li>Assumes coupons are reinvested at the bond&apos;s yield to maturity.</li>
                <li>Day-count conventions supported: 30/360 (US) and Actual/Actual.</li>
                <li>Calculations run 100% locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="bond-calculator.html" />

        <section className="seo-guide" aria-labelledby="bond-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">FIXED-INCOME GUIDE</p>
            <h2 id="bond-guide-heading">Understanding bond yields, duration risk, and day counts</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why bond prices move inversely to interest rates</h3>
            <p>
              When prevailing interest rates rise, existing bonds with lower fixed coupons become
              less attractive, so their market price falls until their yield to maturity matches new
              issues. Longer-maturity bonds experience larger price swings for a given change in
              yield.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Compare fixed-income alternatives</h3>
            <p>
              Comparing bonds with bank certificates? Check guaranteed yields in our{" "}
              <Link href="/cd-calculator.html">CD Calculator</Link>, discount future cash flows in
              the <Link href="/present-value-calculator.html">Present Value Calculator</Link>, or
              solve multi-period cash-flow yields in the{" "}
              <Link href="/irr-calculator.html">IRR Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is the difference between coupon rate, current yield, and YTM?</summary>
                <p>
                  The coupon rate is the annual interest paid as a percentage of face value. Current
                  yield divides annual coupon dollars by the current market price. Yield to Maturity
                  (YTM) is the total annualized return if you buy at the current price and hold to
                  maturity.
                </p>
              </details>
              <details>
                <summary>What is the difference between clean price and dirty price?</summary>
                <p>
                  Clean price is the quoted bond price excluding accrued interest. Dirty price (full
                  invoice price) is the clean price plus accrued interest since the previous coupon
                  payment—the actual amount paid at settlement.
                </p>
              </details>
              <details>
                <summary>When should I use 30/360 vs. Actual/Actual?</summary>
                <p>
                  Most U.S. corporate and municipal bonds use the 30/360 day-count convention, while
                  U.S. Treasury notes and bonds use Actual/Actual.
                </p>
              </details>
              <details>
                <summary>How are zero-coupon bonds priced?</summary>
                <p>
                  Set Annual Coupon to <code>0</code>. The bond price simplifies to{" "}
                  <code>Face Value ÷ (1 + y)^N</code>, trading at a steep discount to par.
                </p>
              </details>
            </div>
          </div>
        </section>
      </PageAdRailLayout>
    </div>
  );
}
