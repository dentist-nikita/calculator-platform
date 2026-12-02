"use client";

import { useEffect, useState } from "react";
import {
  generatePassword,
  MAX_PASSWORD_LENGTH,
  MIN_PASSWORD_LENGTH,
  type PasswordField,
  type PasswordOptionsInput,
  type PasswordOutcome,
} from "@/lib/calculators/password-generator";

const INITIAL_OPTIONS: PasswordOptionsInput = {
  length: "16",
  includeUppercase: true,
  includeLowercase: true,
  includeNumbers: true,
  includeSymbols: true,
  excludeAmbiguous: false,
};

const LENGTH_PRESETS = ["12", "16", "20", "24"];

export function PasswordGenerator() {
  const [options, setOptions] = useState<PasswordOptionsInput>(INITIAL_OPTIONS);
  const [outcome, setOutcome] = useState<PasswordOutcome | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setOutcome(generatePassword(options));
    setCopied(false);
  }, [options]);

  function regenerate() {
    setOutcome(generatePassword(options));
    setCopied(false);
  }

  function resetDefaults() {
    setOptions(INITIAL_OPTIONS);
    setCopied(false);
  }

  function fieldError(key: PasswordField): string | undefined {
    return outcome && !outcome.ok && outcome.field === key ? outcome.error : undefined;
  }

  async function copyPassword(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const res = outcome && outcome.ok ? outcome.result : null;
  const charSetsErr = fieldError("characterSets");

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="password-generator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">INTERNET · CRYPTOGRAPHIC CSPRNG</p>
          <h2 id="password-generator-heading">Configure length &amp; character sets</h2>
        </div>
        <div className="calculator-card__actions">
          <span className="local-badge">
            <span aria-hidden="true">●</span> Generated on this device
          </span>
          <button type="button" className="reset-btn" onClick={resetDefaults}>
            Reset defaults
          </button>
        </div>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <div className="field__label-row">
                <label
                  htmlFor="pw-length"
                  title={`Whole number of characters (${MIN_PASSWORD_LENGTH} to ${MAX_PASSWORD_LENGTH}).`}
                >
                  Password Length
                </label>
                <div className="unit-toggle" role="group" aria-label="Password length presets">
                  {LENGTH_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      className={`unit-toggle__btn${options.length.trim() === preset ? " is-active" : ""}`}
                      aria-pressed={options.length.trim() === preset}
                      onClick={() => setOptions((prev) => ({ ...prev, length: preset }))}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>
              <span className="sr-only" id="pw-length-hint">
                Enter a whole number between {MIN_PASSWORD_LENGTH} and {MAX_PASSWORD_LENGTH}.
              </span>
              <div className={`number-input${fieldError("length") ? " has-error" : ""}`}>
                <input
                  id="pw-length"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={options.length}
                  aria-describedby={`pw-length-hint${fieldError("length") ? " pw-length-error" : ""}`}
                  aria-invalid={fieldError("length") ? true : undefined}
                  onChange={(e) => setOptions((prev) => ({ ...prev, length: e.target.value }))}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  chars
                </span>
              </div>
              {fieldError("length") && (
                <p className="field__error" id="pw-length-error" role="alert">
                  {fieldError("length")}
                </p>
              )}
            </div>
          </div>

          <div style={{ display: "grid", gap: "0.55rem", marginTop: "0.9rem" }}>
            <label className="checkbox-row" title="Include A through Z (26 characters).">
              <input
                type="checkbox"
                checked={options.includeUppercase}
                onChange={(e) =>
                  setOptions((prev) => ({ ...prev, includeUppercase: e.target.checked }))
                }
              />
              <span>Uppercase letters (A–Z)</span>
            </label>

            <label className="checkbox-row" title="Include a through z (26 characters).">
              <input
                type="checkbox"
                checked={options.includeLowercase}
                onChange={(e) =>
                  setOptions((prev) => ({ ...prev, includeLowercase: e.target.checked }))
                }
              />
              <span>Lowercase letters (a–z)</span>
            </label>

            <label className="checkbox-row" title="Include digits 0 through 9 (10 characters).">
              <input
                type="checkbox"
                checked={options.includeNumbers}
                onChange={(e) =>
                  setOptions((prev) => ({ ...prev, includeNumbers: e.target.checked }))
                }
              />
              <span>Numbers (0–9)</span>
            </label>

            <label
              className="checkbox-row"
              title="Include special punctuation symbols (28 characters)."
            >
              <input
                type="checkbox"
                checked={options.includeSymbols}
                onChange={(e) =>
                  setOptions((prev) => ({ ...prev, includeSymbols: e.target.checked }))
                }
              />
              <span>Symbols (!@#$%^&amp;*()-_=+[]{};:,.&lt;&gt;?/|~)</span>
            </label>

            <label
              className="checkbox-row"
              title="Exclude visually similar characters: i, I, l, 1, L, o, 0, O."
            >
              <input
                type="checkbox"
                checked={options.excludeAmbiguous}
                onChange={(e) =>
                  setOptions((prev) => ({ ...prev, excludeAmbiguous: e.target.checked }))
                }
              />
              <span>Exclude ambiguous characters (i, I, l, 1, L, o, 0, O)</span>
            </label>
          </div>

          {charSetsErr && (
            <p className="field__error" role="alert" style={{ marginTop: "0.65rem" }}>
              {charSetsErr}
            </p>
          )}
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div
                className="answer-panel answer-panel--success"
                aria-live="polite"
                aria-atomic="true"
              >
                <p className="answer-panel__label">GENERATED PASSWORD ({res.strengthLabel.toUpperCase()})</p>
                <p
                  className="answer-panel__value"
                  style={{
                    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                    fontSize: "1.35rem",
                    wordBreak: "break-all",
                    lineHeight: 1.35,
                  }}
                >
                  {res.password}
                </p>
                <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginTop: "0.75rem" }}>
                  <button type="button" className="reset-btn" onClick={regenerate}>
                    Generate new
                  </button>
                  <button
                    type="button"
                    className="reset-btn"
                    onClick={() => copyPassword(res.password)}
                  >
                    {copied ? "Copied!" : "Copy password"}
                  </button>
                </div>
              </div>
              <p className="formula-caption">
                <span>Formula</span> Entropy H = L × log₂(N) via crypto.getRandomValues() rejection sampling
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Strength</span>
                  <strong className="mortgage-stat__value">{res.strengthLabel}</strong>
                  <span className="mortgage-stat__sub">Based on entropy bits</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Entropy</span>
                  <strong className="mortgage-stat__value">{res.entropyBits.toFixed(1)} bits</strong>
                  <span className="mortgage-stat__sub">L × log₂(pool size)</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Character Pool</span>
                  <strong className="mortgage-stat__value">{res.poolSize}</strong>
                  <span className="mortgage-stat__sub">Unique candidate chars</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Length</span>
                  <strong className="mortgage-stat__value">{res.length} chars</strong>
                  <span className="mortgage-stat__sub">Unbiased per-char draw</span>
                </div>
              </div>
            </>
          ) : outcome && !outcome.ok ? (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">{outcome.error}</p>
            </div>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">PREPARING CSPRNG</p>
              <p className="answer-panel__explanation">
                Generating a random password locally in your browser.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
