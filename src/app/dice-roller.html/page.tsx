import type { Metadata } from "next";
import Link from "next/link";
import { DiceRoller } from "@/components/dice-roller";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Dice Roller" },
  description:
    "Roll fair polyhedral dice (d4, d6, d8, d10, d12, d20, d100, or custom sides) locally using unbiased Web Crypto random sampling.",
  alternates: { canonical: "/dice-roller.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Dice Roller",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Fair client-side polyhedral dice roller using Web Crypto rejection sampling for d4, d6, d8, d10, d12, d20, d100, and custom dice.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function DiceRollerPage() {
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
        <span aria-current="page">Dice Roller</span>
      </nav>

      <h1 className="calculator-page__title">Dice Roller</h1>
      <PageAdRailLayout categoryId="other" currentPath="dice-roller.html"
        mobileRailAtContentBreak>
        <DiceRoller />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Unbiased Web Crypto Dice Sampling</h2>
            <p>
              Every roll is generated directly in your browser using the{" "}
              <code>crypto.getRandomValues</code> cryptographic random number generator rather than
              naive <code>Math.random()</code>.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Rejection Sampling (Zero Modulo Bias)</h3>
                  <p>
                    When sampling a die with S sides from a 32-bit unsigned integer, values above
                    the largest multiple of S are discarded and re-sampled so every face has an
                    exact 1/S probability.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Standard &amp; Custom Polyhedral Dice</h3>
                  <p>
                    Roll 1 to 100 dice at once using standard tabletop presets (d4, d6, d8, d10,
                    d12, d20, d100) or any custom die from 2 to 1,000 sides.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Modifiers &amp; Expected Mean</h3>
                  <p>
                    Add or subtract any flat integer modifier (e.g., <code>2d6 + 3</code>) and view
                    theoretical minimum, maximum, and expected average alongside your roll history.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Rolling 2d6 + 3</h2>
              <div className="example-equation">
                <span>Dice: [4, 6] → Raw Sum = 10</span>
                <span>Modifier = +3</span>
                <strong>Total = 13 (Range: 5–15)</strong>
              </div>
              <p>
                For 2d6 + 3, the expected average is 2 × 3.5 + 3 = 10.0.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Supports 1 to 100 dice per roll and 2 to 1,000 sides per die.</li>
                <li>Rolls are generated exclusively on your device on click—never pre-fetched or logged.</li>
                <li>Roll history is kept only in temporary browser memory and clears on reload.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="dice-roller.html" />

        <section className="seo-guide" aria-labelledby="dice-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">RANDOMNESS &amp; TABLETOP GUIDE</p>
            <h2 id="dice-guide-heading">
              Why cryptographic rejection sampling matters for fair dice
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Eliminating modulo bias in digital dice</h3>
            <p>
              A naive <code>rand % 6</code> on a 32-bit integer slightly favors faces 1 through 4
              because 2³² is not divisible by 6. By rejecting values at or above{" "}
              <code>floor(2³² / sides) × sides</code>, each face of a d6, d20, or d100 has an
              exact uniform probability. Looking for more lighthearted browser tools? Try the{" "}
              <Link href="/love-calculator.html">Love Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Is this dice roller truly fair?</summary>
                <p>
                  Yes. It uses the browser&apos;s hardware-seeded{" "}
                  <code>crypto.getRandomValues</code> API with rejection sampling so every face has
                  an identical probability.
                </p>
              </details>
              <details>
                <summary>Can I roll custom dice like a d3 or d37?</summary>
                <p>
                  Yes. Click <strong>Custom</strong> in the die selector and enter any integer from
                  2 to 1,000 sides.
                </p>
              </details>
              <details>
                <summary>How do I add a +5 or −2 modifier?</summary>
                <p>
                  Enter any integer between −1000 and +1000 in the Modifier field and click{" "}
                  <strong>Roll Dice</strong>.
                </p>
              </details>
              <details>
                <summary>Are my rolls sent to a server?</summary>
                <p>
                  No. All random numbers and roll history stay 100% in your browser.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="related-section" aria-labelledby="related-heading">
          <div className="section-heading section-heading--simple">
            <div>
              <p className="eyebrow">KEEP EXPLORING</p>
              <h2 id="related-heading">Related entertainment &amp; utility tools</h2>
            </div>
          </div>
          <div className="related-card">
            <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">
              🎲
            </span>
            <div>
              <strong>Other Calculators</strong>
              <p>Browse entertainment, weather, transportation, date, and everyday tools.</p>
            </div>
            <Link href="/other-calculator.html" aria-label="Browse other calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Dice rolls are generated locally in your browser via Web
          Crypto and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
