import type { Metadata } from "next";
import Link from "next/link";
import { Base64EncodeDecode } from "@/components/base64-encode-decode";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Base64 Encode / Decode" },
  description:
    "Encode UTF-8 text to RFC 4648 Base64 or Base64URL and decode Base64 strings locally in your browser with zero server transmission.",
  alternates: { canonical: "/base64-encode-decode.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Base64 Encode / Decode",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Any",
  description:
    "UTF-8 safe Base64 and Base64URL encoder and decoder that runs 100% locally in your browser.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function Base64EncodeDecodePage() {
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
        <span aria-current="page">Base64 Encode / Decode</span>
      </nav>

      <h1 className="calculator-page__title">Base64 Encode / Decode</h1>
      <PageAdRailLayout categoryId="other" currentPath="base64-encode-decode.html"
        mobileRailAtContentBreak>
        <Base64EncodeDecode />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>RFC 4648 Base64 encoding with UTF-8</h2>
            <p>
              Base64 converts arbitrary binary bytes into a 64-character ASCII alphabet (
              <code>A–Z</code>, <code>a–z</code>, <code>0–9</code>, <code>+</code>, <code>/</code>)
              so text and payloads survive text-only protocols like email, JSON, and HTTP headers.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>UTF-8 Byte Serialization</h3>
                  <p>
                    Unlike legacy <code>btoa()</code> which fails on non-Latin1 characters, this
                    tool encodes text into UTF-8 bytes via <code>TextEncoder</code> first so accents
                    and emoji round-trip losslessly.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>6-Bit Grouping &amp; Padding</h3>
                  <p>
                    Every 3 bytes (24 bits) map to 4 Base64 characters (6 bits each), padded with{" "}
                    <code>=</code> when input length is not a multiple of 3.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Base64URL Mode (RFC 4648 §5)</h3>
                  <p>
                    Replaces <code>+</code> with <code>-</code> and <code>/</code> with{" "}
                    <code>_</code> and omits <code>=</code> padding for safe use in URLs and JWTs.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>&quot;Hello, world! ⚡&quot; → Base64</h2>
              <div className="example-equation">
                <span>17 UTF-8 bytes (⚡ takes 3 bytes)</span>
                <span>Encoded in 6-bit Base64 groups</span>
                <strong>SGVsbG8sIHdvcmxkISDimqE=</strong>
              </div>
              <p>
                Decoding <code>SGVsbG8sIHdvcmxkISDimqE=</code> restores the exact original UTF-8
                string.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Input is bounded to 10,000 characters for instant browser responsiveness.</li>
                <li>Base64 is encoding, not encryption—never treat Base64 as a security boundary.</li>
                <li>Strict UTF-8 decoding rejects malformed byte sequences with an inline error.</li>
                <li>All encoding and decoding happens 100% locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="base64-encode-decode.html" />

        <section className="seo-guide" aria-labelledby="base64-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">ENCODING GUIDE</p>
            <h2 id="base64-guide-heading">Standard Base64 vs. Base64URL and URL encoding</h2>
          </div>

          <div className="seo-guide__section">
            <h3>When to use Base64URL instead of standard Base64</h3>
            <p>
              Standard Base64 uses <code>+</code>, <code>/</code>, and <code>=</code>, which have
              special meaning in URL query strings. Enabling <strong>URL-safe Base64URL</strong>{" "}
              avoids conflicts in query parameters and JSON Web Tokens (JWT). For percent-encoding
              arbitrary URL parameters, use our{" "}
              <Link href="/url-encode-decode.html">URL Encode / Decode</Link> tool.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Does Base64 encrypt my data?</summary>
                <p>
                  No. Base64 is a reversible text encoding, not encryption. Anyone can decode a
                  Base64 string without a key.
                </p>
              </details>
              <details>
                <summary>Why does Base64 increase string length by ~33%?</summary>
                <p>
                  Because Base64 represents 3 bytes (24 bits) using 4 ASCII characters (6 bits per
                  character), the output is 4/3 (133%) the byte size of the input.
                </p>
              </details>
              <details>
                <summary>Why does standard JavaScript btoa() fail on emoji?</summary>
                <p>
                  <code>btoa()</code> only accepts single-byte Latin1 code points. This tool encodes
                  strings to UTF-8 bytes first so any Unicode character works cleanly.
                </p>
              </details>
              <details>
                <summary>Is my text sent to a server?</summary>
                <p>
                  Never. All encoding and decoding runs entirely in your browser&apos;s memory.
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
            <span className="tool-card__icon tool-card__icon--green" aria-hidden="true">
              🌐
            </span>
            <div>
              <strong>Other Calculators</strong>
              <p>Explore URL Encode/Decode, Bandwidth, and everyday utility tools.</p>
            </div>
            <Link href="/other-calculator.html" aria-label="Browse other calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your inputs are processed locally in this browser and
          are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
