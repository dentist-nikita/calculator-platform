"use client";

import { useMemo, useState } from "react";
import {
  calculateLog,
  formatLogNumber,
  type LogBaseMode,
  type LogField,
  type LogInput,
} from "@/lib/calculators/log-calculator";

const INITIAL_INPUT: LogInput = {
  value: "100",
  baseMode: "10",
  customBase: "5",
};

export function LogCalculator() {
  const [form, setForm] = useState<LogInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateLog(form), [form]);

  function updateField<K extends keyof LogInput>(key: K, value: LogInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: LogField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="log-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">MATH · LOGARITHMS</p>
          <h2 id="log-heading">Calculate log_b(x)</h2>
        </div>
        <div className="calculator-card__actions">
          <span className="local-badge">
            <span aria-hidden="true">●</span> Calculated on this device
          </span>
          <button
            type="button"
            className="reset-btn"
            onClick={() => setForm(INITIAL_INPUT)}
          >
            Reset defaults
          </button>
        </div>
      </div>

      <div className="mode-picker" role="group" aria-label="Logarithm base">
        {(
          [
            { id: "10", label: "Common (log₁₀)" },
            { id: "e", label: "Natural (ln)" },
            { id: "2", label: "Binary (log₂)" },
            { id: "custom", label: "Custom base" },
          ] as Array<{ id: LogBaseMode; label: string }>
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mode-picker__button${form.baseMode === item.id ? " is-active" : ""}`}
            aria-pressed={form.baseMode === item.id}
            onClick={() => updateField("baseMode", item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label htmlFor="log-value" title="Positive real number x (> 0) to take the logarithm of.">
                Argument (x)
              </label>
              <span className="sr-only" id="log-value-hint">
                Enter a positive number greater than 0.
              </span>
              <div className={`number-input${fieldError("value") ? " has-error" : ""}`}>
                <input
                  id="log-value"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  autoComplete="off"
                  value={form.value}
                  aria-invalid={fieldError("value") ? true : undefined}
                  aria-describedby={`log-value-hint${fieldError("value") ? " log-value-error" : ""}`}
                  onChange={(e) => updateField("value", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">x</span>
              </div>
              {fieldError("value") && (
                <p className="field__error" id="log-value-error" role="alert">
                  {fieldError("value")}
                </p>
              )}
            </div>

            {form.baseMode === "custom" && (
              <div className="field">
                <label htmlFor="log-base" title="Custom logarithm base b (must be > 0 and not equal to 1).">
                  Custom base (b)
                </label>
                <span className="sr-only" id="log-base-hint">
                  Enter a base greater than 0 and not equal to 1.
                </span>
                <div className={`number-input${fieldError("customBase") ? " has-error" : ""}`}>
                  <input
                    id="log-base"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    autoComplete="off"
                    value={form.customBase}
                    aria-invalid={fieldError("customBase") ? true : undefined}
                    aria-describedby={`log-base-hint${fieldError("customBase") ? " log-base-error" : ""}`}
                    onChange={(e) => updateField("customBase", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">b</span>
                </div>
                {fieldError("customBase") && (
                  <p className="field__error" id="log-base-error" role="alert">
                    {fieldError("customBase")}
                  </p>
                )}
              </div>
            )}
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
                <p className="answer-panel__label">
                  {res.baseMode === "e"
                    ? `NATURAL LOG ln(${formatLogNumber(res.value)})`
                    : `LOG BASE ${res.baseLabel} OF ${formatLogNumber(res.value)}`}
                </p>
                <p className="answer-panel__value">{formatLogNumber(res.logarithm)}</p>
                <p className="answer-panel__explanation">
                  Exponential check: {res.baseLabel} ^ {formatLogNumber(res.logarithm, 6)} ={" "}
                  {formatLogNumber(res.value)}
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula:</span> log_b(x) = ln(x) ÷ ln(b)
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">log₁₀(x) &amp; ln(x)</span>
                  <strong className="mortgage-stat__value">{formatLogNumber(res.log10, 6)}</strong>
                  <span className="mortgage-stat__sub">ln(x): {formatLogNumber(res.ln, 6)}</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Binary log₂(x)</span>
                  <strong className="mortgage-stat__value">{formatLogNumber(res.log2, 6)}</strong>
                  <span className="mortgage-stat__sub">Base-2 bits</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter a positive argument x."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
