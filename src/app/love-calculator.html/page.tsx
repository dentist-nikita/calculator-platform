import type { Metadata } from "next";
import Link from "next/link";
import { LoveCalculator } from "@/components/love-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Love Calculator" },
  description:
    "A lighthearted, entertainment-only name compatibility toy that runs 100% locally in your browser with zero data collection.",
  alternates: { canonical: "/love-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Love Calculator",
  applicationCategory: "EntertainmentApplication",
  operatingSystem: "Any",
  description:
    "Deterministic entertainment-only name compatibility toy running locally in the browser.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function LoveCalculatorPage() {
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
        <span aria-current="page">Love Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Love Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="love-calculator.html"
        mobileRailAtContentBreak>
        <LoveCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Entertainment-Only Deterministic Name Hash</h2>
            <p>
              This novelty tool is strictly for lighthearted entertainment. It does not analyze
              personalities, astrology, or relationship compatibility—it simply computes a
              deterministic 0%–100% score from the letters you type.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Symmetric Normalization</h3>
                  <p>
                    Both names are trimmed, lowercased, and sorted alphabetically so entering
                    &ldquo;Alex &amp; Jordan&rdquo; produces the exact same result as &ldquo;Jordan
                    &amp; Alex&rdquo;.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Local FNV-1a Hash</h3>
                  <p>
                    A fast 32-bit FNV-1a hash maps the normalized name pair to an integer between 0
                    and 100 modulo 101.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Zero Data Collection</h3>
                  <p>
                    Names are processed solely in your browser&apos;s memory and are never logged,
                    stored, or transmitted over the network.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">EXAMPLE</p>
              <h2>Alex &amp; Jordan</h2>
              <div className="example-equation">
                <span>Normalized: &ldquo;alex::jordan&rdquo;</span>
                <span>FNV-1a mod 101</span>
                <strong>Consistent playful score</strong>
              </div>
              <p>
                Swapping the two names or changing uppercase/lowercase letters yields the exact same
                score every time.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Strictly an entertainment-only novelty toy with zero scientific validity.</li>
                <li>Maximum 32 characters per name.</li>
                <li>Never enter sensitive personal information; all processing stays in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="love-calculator.html" />

        <section className="seo-guide" aria-labelledby="love-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">ENTERTAINMENT &amp; PRIVACY</p>
            <h2 id="love-guide-heading">
              About novelty compatibility calculators
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Just for fun—never for real decisions</h3>
            <p>
              Real relationships depend on trust, communication, and shared values, not string
              hashing. We built this classic party-game toy with a transparent algorithm and strict
              local-only privacy so you can have a laugh without sharing personal data. For another
              client-side entertainment tool, try our{" "}
              <Link href="/dice-roller.html">Dice Roller</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Is the Love Calculator scientifically accurate?</summary>
                <p>
                  No. It is 100% an entertainment-only novelty toy based on a deterministic string
                  hash.
                </p>
              </details>
              <details>
                <summary>Why do I get the same score if I swap the two names?</summary>
                <p>
                  The algorithm sorts both names alphabetically after lowercasing so the score is
                  symmetric regardless of who is entered first.
                </p>
              </details>
              <details>
                <summary>Are the names I enter saved or sent anywhere?</summary>
                <p>
                  No. Everything runs locally in your browser and is discarded as soon as you close
                  or refresh the page.
                </p>
              </details>
              <details>
                <summary>Why is there a 32-character limit?</summary>
                <p>
                  All inputs across our platform are bounded to 32 characters to keep local
                  processing fast and safe.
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
              ♥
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
          <span aria-hidden="true">◎</span> Names are processed locally in your browser for
          entertainment only and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
