import type { Metadata } from "next";
import Link from "next/link";
import { RandomNumberGenerator } from "@/components/random-number-generator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Random Number Generator" },
  description:
    "Generate cryptographically uniform random integers or decimals within any range, with optional duplicate prevention and sorting.",
  alternates: { canonical: "/random-number-generator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Random Number Generator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Generate unbiased random integers or decimals locally using crypto.getRandomValues with rejection sampling.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function RandomNumberGeneratorPage() {
  return (
    <div className="page-shell inner-page calculator-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/math">Math</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Random Number Generator</span>
      </nav>

      <h1 className="calculator-page__title">Random Number Generator</h1>
      <PageAdRailLayout categoryId="math" currentPath="random-number-generator.html"
        mobileRailAtContentBreak>
        <RandomNumberGenerator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Unbiased random sampling with crypto.getRandomValues</h2>
            <p>
              Standard <code>Math.random()</code> implementations are not guaranteed to be
              cryptographically uniform and naive modulo reduction introduces bias when the range
              does not divide 2³² evenly. This generator uses your browser&apos;s Web Crypto API.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Rejection sampling for integers</h3>
                  <p>
                    Each 32-bit unsigned integer from <code>crypto.getRandomValues</code> is
                    rejected if it falls in the partial remainder bucket above the largest multiple
                    of the range width, ensuring every integer has an identical probability.
                  </p>
                  <code>P(X = k) = 1 ÷ (max − min + 1)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Unique draws without replacement</h3>
                  <p>
                    When &ldquo;Allow duplicates&rdquo; is unchecked, the generator uses a partial
                    Fisher–Yates shuffle (or hash-set tracking for wide ranges) so no number repeats.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>53-bit uniform decimals</h3>
                  <p>
                    Decimal mode combines two 32-bit draws into a 53-bit IEEE-754 mantissa in [0, 1),
                    scales it to [min, max], and rounds to your chosen decimal precision.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Drawing 5 unique lottery numbers (1 to 50)</h2>
              <div className="example-equation">
                <span>Mode = Integers · Range = [1, 50]</span>
                <span>Quantity = 5 · Allow duplicates = Off</span>
                <strong>5 distinct integers, e.g. 4, 17, 23, 38, 49</strong>
              </div>
              <p>
                Each number has a 1-in-50 chance on the first draw, 1-in-49 on the second, and so
                on, with optional ascending sort for easy reading.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Bounds support values from −1,000,000,000 to 1,000,000,000.</li>
                <li>Generates 1 to 1,000 numbers per draw; decimal precision supports 0 to 10 digits.</li>
                <li>Unique-draw mode requires at least as many distinct values in the range as the requested count.</li>
                <li>All random values are generated locally on your device.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="random-number-generator.html" />

        <section className="seo-guide" aria-labelledby="rng-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">SAMPLING GUIDE</p>
            <h2 id="rng-guide-heading">
              When to use integer vs. decimal draws and replacement settings
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>With replacement vs. without replacement</h3>
            <p>
              Keep <strong>Allow duplicates</strong> checked when simulating independent events like
              rolling a six-sided die multiple times. Uncheck it when selecting raffle winners,
              assigning participants to experimental groups, or picking non-repeating lottery
              numbers. To analyze the spread of a generated sample, paste the list into our{" "}
              <Link href="/standard-deviation-calculator.html">Standard Deviation Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Are both the lower and upper limits inclusive?</summary>
                <p>
                  Yes. Both the lower limit and upper limit can appear in the generated output. If
                  you set min = 1 and max = 6, the generator draws from {`{1, 2, 3, 4, 5, 6}`}.
                </p>
              </details>
              <details>
                <summary>Why does it use crypto.getRandomValues instead of Math.random()?</summary>
                <p>
                  <code>crypto.getRandomValues</code> draws from your operating system&apos;s
                  cryptographically secure random number generator (CSPRNG), avoiding predictable
                  PRNG sequences and modulo bias.
                </p>
              </details>
              <details>
                <summary>Why do I get an error when generating unique numbers in a small range?</summary>
                <p>
                  If &ldquo;Allow duplicates&rdquo; is off, you cannot draw more unique integers
                  than exist between min and max. For example, between 1 and 5 there are only 5
                  unique integers.
                </p>
              </details>
              <details>
                <summary>Does sorting change the randomness of the draw?</summary>
                <p>
                  No. Numbers are drawn independently first and only sorted afterward for easier
                  inspection.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="related-section" aria-labelledby="related-heading">
          <div className="section-heading section-heading--simple">
            <div>
              <p className="eyebrow">KEEP EXPLORING</p>
              <h2 id="related-heading">Related math tools</h2>
            </div>
          </div>
          <div className="related-card">
            <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">∑</span>
            <div>
              <strong>Math Calculators</strong>
              <p>Browse statistics, percentage, exponent, and algebra calculators.</p>
            </div>
            <Link href="/math" aria-label="Browse math calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Random numbers are generated locally in your browser and
          are never transmitted to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
