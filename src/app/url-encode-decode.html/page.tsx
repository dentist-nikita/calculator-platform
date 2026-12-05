import type { Metadata } from "next";
import Link from "next/link";
import { UrlEncodeDecode } from "@/components/url-encode-decode";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "URL Encode / Decode" },
  description:
    "Percent-encode or decode URL query strings and special characters using RFC 3986 encodeURIComponent locally in your browser.",
  alternates: { canonical: "/url-encode-decode.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "URL Encode / Decode",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Any",
  description:
    "Encode and decode URL components and query parameters using RFC 3986 percent-encoding locally in the browser.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function UrlEncodeDecodePage() {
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
        <span aria-current="page">URL Encode / Decode</span>
      </nav>

      <h1 className="calculator-page__title">URL Encode / Decode</h1>
      <PageAdRailLayout categoryId="other" currentPath="url-encode-decode.html"
        mobileRailAtContentBreak>
        <UrlEncodeDecode />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>RFC 3986 percent-encoding and form encoding</h2>
            <p>
              URLs may only contain a small set of unreserved ASCII characters directly. Reserved
              delimiters (<code>&amp;</code>, <code>=</code>, <code>?</code>, <code>/</code>) and
              non-ASCII UTF-8 characters must be percent-encoded as <code>%XX</code> hexadecimal
              bytes.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>encodeURIComponent (%20 for spaces)</h3>
                  <p>
                    Encodes every reserved character and UTF-8 byte sequence so a value can be
                    safely placed inside a URL query parameter.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Form-URL-Encoded (+ for spaces)</h3>
                  <p>
                    HTML forms using <code>application/x-www-form-urlencoded</code> represent spaces
                    as <code>+</code> instead of <code>%20</code>. Toggle the checkbox to match
                    form behavior.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Safe Decoding</h3>
                  <p>
                    Uses <code>decodeURIComponent</code> and catches malformed <code>%</code>{" "}
                    sequences with a clear inline error.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>&quot;coffee &amp; tea&quot; → Query Value</h2>
              <div className="example-equation">
                <span>Space → %20 · Ampersand (&amp;) → %26</span>
                <strong>coffee%20%26%20tea</strong>
              </div>
              <p>
                Encoding <code>&amp;</code> as <code>%26</code> prevents the browser from splitting
                your parameter into two separate query keys.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Input is bounded to 10,000 characters for fast local evaluation.</li>
                <li>Uses <code>encodeURIComponent</code>, which also encodes <code>:</code>, <code>/</code>, and <code>?</code>.</li>
                <li>Malformed percent sequences (e.g. <code>%ZZ</code>) trigger an inline validation error.</li>
                <li>All encoding and decoding happens 100% locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="url-encode-decode.html" />

        <section className="seo-guide" aria-labelledby="url-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">WEB DEVELOPER GUIDE</p>
            <h2 id="url-guide-heading">encodeURI vs. encodeURIComponent</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why query values use encodeURIComponent</h3>
            <p>
              <code>encodeURI()</code> leaves <code>&amp;</code>, <code>=</code>, and <code>?</code>{" "}
              unencoded because it assumes you are encoding a full URL. When encoding a parameter
              value (such as a redirect URL or search phrase), always use{" "}
              <code>encodeURIComponent()</code>. For binary-to-text payloads, see our{" "}
              <Link href="/base64-encode-decode.html">Base64 Encode / Decode</Link> tool.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>When should I use %20 vs. + for spaces?</summary>
                <p>
                  Use <code>%20</code> in URL paths and standard RFC 3986 URIs. Use <code>+</code>{" "}
                  only for <code>application/x-www-form-urlencoded</code> query strings.
                </p>
              </details>
              <details>
                <summary>Why do non-English characters turn into multiple %XX codes?</summary>
                <p>
                  Non-ASCII characters are first converted to multi-byte UTF-8, and each byte is
                  encoded as a <code>%XX</code> hex pair (for example, <code>é</code> becomes{" "}
                  <code>%C3%A9</code>).
                </p>
              </details>
              <details>
                <summary>What causes a URIError when decoding?</summary>
                <p>
                  A stray <code>%</code> sign not followed by two valid hexadecimal digits, or an
                  incomplete UTF-8 byte sequence, causes <code>decodeURIComponent</code> to reject
                  the input.
                </p>
              </details>
              <details>
                <summary>Is my URL data sent anywhere?</summary>
                <p>
                  No. All encoding and decoding runs locally in your browser.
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
              <p>Explore Base64, Bandwidth, and everyday utility tools.</p>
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
