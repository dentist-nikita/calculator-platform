"use client";

import { useMemo, useState } from "react";
import {
  MAX_BASE64_INPUT_LENGTH,
  processBase64,
  type Base64Input,
  type Base64Mode,
} from "@/lib/calculators/base64-encode-decode";

const INITIAL_INPUT: Base64Input = {
  mode: "encode",
  text: "Hello, world! ⚡",
  urlSafe: false,
};

export function Base64EncodeDecode() {
  const [form, setForm] = useState<Base64Input>(INITIAL_INPUT);
  const [copied, setCopied] = useState(false);

  const calculation = useMemo(() => processBase64(form), [form]);

  function updateField<K extends keyof Base64Input>(key: K, value: Base64Input[K]) {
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
      aria-labelledby="base64-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">INTERNET · RFC 4648 UTF-8 BASE64</p>
          <h2 id="base64-calculator-heading">
            Encode UTF-8 text to Base64 or decode Base64 strings locally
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

      <div className="mode-picker" role="group" aria-label="Base64 operation mode">
        {(
          [
            { id: "encode", label: "Encode (Text → Base64)" },
            { id: "decode", label: "Decode (Base64 → Text)" },
          ] as Array<{ id: Base64Mode; label: string }>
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
              title={`Enter up to ${MAX_BASE64_INPUT_LENGTH.toLocaleString("en-US")} characters.`}
              htmlFor="b64-text"
            >
              {form.mode === "encode" ? "Plaintext (UTF-8)" : "Base64 input"}
            </label>
            <span className="sr-only" id="b64-text-hint">
              Enter text up to {MAX_BASE64_INPUT_LENGTH} characters. Processing happens locally in
              your browser.
            </span>
            <textarea
              id="b64-text"
              rows={5}
              maxLength={MAX_BASE64_INPUT_LENGTH}
              value={form.text}
              aria-invalid={!calculation.ok ? true : undefined}
              aria-describedby={`b64-text-hint${!calculation.ok ? " b64-text-error" : ""}`}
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
              <p className="field__error" id="b64-text-error" role="alert">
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
              htmlFor="b64-urlsafe"
              style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", fontSize: "0.9rem" }}
            >
              <input
                id="b64-urlsafe"
                type="checkbox"
                checked={form.urlSafe}
                onChange={(e) => updateField("urlSafe", e.target.checked)}
              />
              URL-safe Base64URL (- / _ without = padding)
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
                <p className="answer-panel__label">{res.variantLabel.toUpperCase()}</p>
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
                    {res.utf8ByteLength} UTF-8 bytes · {res.outputLength} output chars
                  </span>
                  <button type="button" className="reset-btn" onClick={handleCopy}>
                    {copied ? "Copied!" : "Copy output"}
                  </button>
                </div>
              </div>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Input chars</span>
                  <strong className="mortgage-stat__value">{res.inputLength}</strong>
                  <span className="mortgage-stat__sub">Max {MAX_BASE64_INPUT_LENGTH.toLocaleString("en-US")}</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">UTF-8 bytes</span>
                  <strong className="mortgage-stat__value">{res.utf8ByteLength} B</strong>
                  <span className="mortgage-stat__sub">Multi-byte safe</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Output chars</span>
                  <strong className="mortgage-stat__value">{res.outputLength}</strong>
                  <span className="mortgage-stat__sub">~33% Base64 overhead</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter text to encode or Base64 to decode."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
