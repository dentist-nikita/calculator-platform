import type { Metadata } from "next";
import Link from "next/link";
import { PasswordGenerator } from "@/components/password-generator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Password Generator" },
  description:
    "Generate strong, random passwords locally in your browser using Web Crypto CSPRNG with unbiased rejection sampling and entropy calculation.",
  alternates: { canonical: "/password-generator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Password Generator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Client-side cryptographic password generator using crypto.getRandomValues() with rejection sampling and Shannon entropy estimation.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function PasswordGeneratorPage() {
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
        <span aria-current="page">Password Generator</span>
      </nav>

      <h1 className="calculator-page__title">Password Generator</h1>
      <PageAdRailLayout categoryId="other" currentPath="password-generator.html"
        mobileRailAtContentBreak>
        <PasswordGenerator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Unbiased CSPRNG &amp; password entropy</h2>
            <p>
              Every character is drawn locally using the browser&apos;s Web Cryptography API (
              <code>crypto.getRandomValues</code>) with rejection sampling so no character is
              favored over another.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Build the Active Character Pool</h3>
                  <p>
                    Selected sets combine into a pool of size <em>N</em>: uppercase (26), lowercase
                    (26), digits (10), and symbols (28), optionally excluding 8 ambiguous
                    characters (i, I, l, 1, L, o, 0, O).
                  </p>
                  <code>Full Pool N = 26 + 26 + 10 + 28 = 90 characters</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Eliminate Modulo Bias via Rejection Sampling</h3>
                  <p>
                    For pool size <em>N</em>, values at or above{" "}
                    <em>⌊2³² ÷ N⌋ × N</em> are discarded and redrawn so every index in{" "}
                    <em>[0, N)</em> has equal probability.
                  </p>
                  <code>Index = uint32 % N (when uint32 &lt; limit)</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Measure Entropy in Bits</h3>
                  <p>
                    Password entropy <em>H</em> measures unpredictability on a logarithmic scale
                    using length <em>L</em> and pool size <em>N</em>.
                  </p>
                  <code>H = L × log₂(N) bits</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>16 characters · All 4 sets (90 chars)</h2>
              <div className="example-equation">
                <span>H = 16 × log₂(90)</span>
                <span>log₂(90) ≈ 6.492 bits/char</span>
                <strong>= 103.9 bits (Very Strong)</strong>
              </div>
              <p>
                A 16-character password drawn uniformly from 90 characters yields 90¹⁶ ≈ 1.85 × 10³¹
                possible combinations.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Supports lengths from 6 to 64 characters with at least one character set enabled.</li>
                <li>Uses browser CSPRNG (never Math.random()) and never logs or transmits passwords.</li>
                <li>Strength tiers: Weak (&lt;40 bits), Fair (40–59), Strong (60–79), Very Strong (80+).</li>
                <li>Independent generation: each character is sampled uniformly with replacement.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="password-generator.html" />

        <section className="seo-guide" aria-labelledby="pw-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">PASSWORD SECURITY GUIDE</p>
            <h2 id="pw-guide-heading">Length vs. complexity, entropy, and safe handling</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why password length beats clever substitutions</h3>
            <p>
              Increasing <strong>Password Length</strong> adds multiplicative combinations far
              faster than swapping a letter for a symbol. Moving from 12 to 16 characters on a
              90-character pool increases entropy from ~77.9 bits to ~103.9 bits—making brute-force
              guessing exponentially harder.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>When to exclude ambiguous characters</h3>
            <p>
              Enable <strong>Exclude ambiguous characters</strong> when you need to read or type a
              password manually (such as on a TV, router, or recovery screen) where <code>1</code>,{" "}
              <code>l</code>, and <code>I</code> or <code>0</code> and <code>O</code> look alike.
              For passwords stored in a password manager, keeping the full pool maximizes entropy.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related internet &amp; utility tools</h3>
            <p>
              Working on network configuration alongside account security? Try our{" "}
              <Link href="/ip-subnet-calculator.html">IP Subnet Calculator</Link>. For everyday
              calculations, browse the{" "}
              <Link href="/gpa-calculator.html">GPA Calculator</Link> and{" "}
              <Link href="/date-calculator.html">Date Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Are generated passwords sent to or stored on a server?</summary>
                <p>
                  No. Passwords are generated 100% locally in your browser using{" "}
                  <code>crypto.getRandomValues()</code> and are never logged or transmitted.
                </p>
              </details>
              <details>
                <summary>Why use rejection sampling instead of simple modulo (%)?</summary>
                <p>
                  Because 2³² is not evenly divisible by most pool sizes (like 90), simple modulo
                  gives slightly higher probability to lower-indexed characters. Rejection sampling
                  eliminates that bias completely.
                </p>
              </details>
              <details>
                <summary>How many bits of entropy is considered strong?</summary>
                <p>
                  At least 60 bits is generally strong for online accounts with rate limiting, while
                  80+ bits (such as 14–16 random characters from all four sets) provides Very Strong
                  protection against offline cracking.
                </p>
              </details>
              <details>
                <summary>Should I reuse a generated password across multiple sites?</summary>
                <p>
                  Never. Generate a unique password for each account and store them in a reputable
                  password manager so a breach on one site cannot compromise others.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="related-section" aria-labelledby="related-heading">
          <div className="section-heading section-heading--simple">
            <div>
              <p className="eyebrow">KEEP EXPLORING</p>
              <h2 id="related-heading">Related internet &amp; utility tools</h2>
            </div>
          </div>
          <div className="related-card">
            <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">
              ◷
            </span>
            <div>
              <strong>Other Calculators</strong>
              <p>Browse password, IP subnet, GPA, grade, date, and everyday utility tools.</p>
            </div>
            <Link href="/other-calculator.html" aria-label="Browse other calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Passwords are generated locally using your browser&apos;s
          CSPRNG and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
