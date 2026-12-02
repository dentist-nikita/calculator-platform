"use client";

import { useMemo, useState } from "react";
import {
  MAX_URL_INPUT_LENGTH,
  processUrlCodec,
  type UrlCodecInput,
  type UrlCodecMode,
} from "@/lib/calculators/url-encode-decode";

const INITIAL_INPUT: UrlCodecInput = {
  mode: "encode",
  text: "https://example.com/search?q=coffee & tea",
  plusForSpace: false,
};

export function UrlEncodeDecode() {
  const [form, setForm] = useState<UrlCodecInput>(INITIAL_INPUT);
  const [copied, setCopied] = useState(false);

  const calculation = useMemo(() => processUrlCodec(form), [form]);

  function updateField<K extends keyof UrlCodecInput>(key: K, value: UrlCodecInput[K]) {
    setCopied(false);
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSwap() {
    if (!calculation.ok) return;
    setCopied(false);
    setForm((prev) => ({
      ...prev,
      mode: prev.mode === "encode" ? "decode" : "encode",
      text: calculation.result.output,
    }));
  }

  async function handleCopy() {
    if (!calculation.ok || typeof navigator === "undefined" || !navigator.clipboard) return;
    await navigator.clipboard.writeText(calculation.result.output);
    setCopied(true);
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="url-codec-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">INTERNET · RFC 3986 PERCENT-ENCODING</p>
          <h2 id="url-codec-heading">
            Encode or decode URL query strings and special characters locally
          </h2>
        </div>
        <div className="calculator-card__actions">
          <span className="local-badge">
            <span aria-hidden="true">●</span> Calculated on this device
          </span>
          <button
            type="button"
            className="reset-btn"
            onClick={() => {
              setCopied(false);
              setForm(INITIAL_INPUT);
            }}
          >
            Reset defaults
          </button>
        </div>
      </div>

      <div className="mode-picker" role="group" aria-label="URL operation mode">
        {(
          [
            { id: "encode", label: "Encode (Text → %XX)" },
            { id: "decode", label: "Decode (%XX → Text)" },
          ] as Array<{ id: UrlCodecMode; label: string }>
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mode-picker__button${form.mode === item.id ? " is-active" : ""}`}
            aria-pressed={form.mode === item.id}
            onClick={() => updateField("mode", item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="field">
            <label
              title={`Enter up to ${MAX_URL_INPUT_LENGTH.toLocaleString("en-US")} characters.`}
              htmlFor="url-text"
            >
              {form.mode === "encode" ? "Text or parameter value" : "Percent-encoded string"}
            </label>
            <span className="sr-only" id="url-text-hint">
              Enter text up to {MAX_URL_INPUT_LENGTH} characters to encode or decode.
            </span>
            <textarea
              id="url-text"
              rows={5}
              maxLength={MAX_URL_INPUT_LENGTH}
              value={form.text}
              aria-invalid={!calculation.ok ? true : undefined}
              aria-describedby={`url-text-hint${!calculation.ok ? " url-text-error" : ""}`}
              onChange={(e) => updateField("text", e.target.value)}
              style={{
                width: "100%",
                padding: "0.75rem",
                borderRadius: "8px",
                border: !calculation.ok ? "1px solid #dc2626" : "1px solid #d1d5db",
                fontFamily: "monospace",
                fontSize: "0.9rem",
                resize: "vertical",
              }}
            />
            {!calculation.ok && (
              <p className="field__error" id="url-text-error" role="alert">
                {calculation.error}
              </p>
            )}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "0.75rem",
              marginTop: "0.75rem",
              flexWrap: "wrap",
            }}
          >
            <label
              htmlFor="url-plus"
              style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", fontSize: "0.9rem" }}
            >
              <input
                id="url-plus"
                type="checkbox"
                checked={form.plusForSpace}
                onChange={(e) => updateField("plusForSpace", e.target.checked)}
              />
              Use + for spaces (form-urlencoded)
            </label>

            <button
              type="button"
              className="reset-btn"
              onClick={handleSwap}
              disabled={!calculation.ok}
            >
              Swap output ↔ input
            </button>
          </div>
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div
                className="answer-panel answer-panel--success"
                aria-live="polite"
                aria-atomic="true"
              >
                <p className="answer-panel__label">{res.standardLabel.toUpperCase()}</p>
                <pre
                  style={{
                    margin: "0.5rem 0",
                    padding: "0.65rem",
                    background: "rgba(255,255,255,0.75)",
                    borderRadius: "6px",
                    fontFamily: "monospace",
                    fontSize: "0.9rem",
                    whiteSpace: "pre-wrap",
                    wordBreak: "break-all",
                    maxHeight: "180px",
                    overflowY: "auto",
                  }}
                >
                  {res.output}
                </pre>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem" }}>
                  <span className="answer-panel__explanation" style={{ margin: 0 }}>
                    {res.inputLength} input chars → {res.outputLength} output chars
                  </span>
                  <button type="button" className="reset-btn" onClick={handleCopy}>
                    {copied ? "Copied!" : "Copy output"}
                  </button>
                </div>
              </div>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Input length</span>
                  <strong className="mortgage-stat__value">{res.inputLength} chars</strong>
                  <span className="mortgage-stat__sub">Max {MAX_URL_INPUT_LENGTH.toLocaleString("en-US")}</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Output length</span>
                  <strong className="mortgage-stat__value">{res.outputLength} chars</strong>
                  <span className="mortgage-stat__sub">UTF-8 percent-encoded</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter text to URL-encode or decode."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
