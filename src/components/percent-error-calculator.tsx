"use client";

import { useMemo, useState } from "react";
import {
  calculatePercentError,
  formatPercentErrorNumber,
  type PercentErrorField,
  type PercentErrorInput,
} from "@/lib/calculators/percent-error-calculator";

const INITIAL_INPUT: PercentErrorInput = {
  observedValue: "10",
  trueValue: "11",
};

export function PercentErrorCalculator() {
  const [form, setForm] = useState<PercentErrorInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculatePercentError(form), [form]);

  function updateField<K extends keyof PercentErrorInput>(key: K, value: PercentErrorInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: PercentErrorField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="percent-error-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">MATH · MEASUREMENT &amp; ACCURACY</p>
          <h2 id="percent-error-heading">Enter observed and true values</h2>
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

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label
                htmlFor="pe-observed"
                title="The experimental, measured, or estimated value."
              >
                Observed value
              </label>
              <span className="sr-only" id="pe-observed-hint">
                Enter the measured or experimental value.
              </span>
              <div className={`number-input${fieldError("observedValue") ? " has-error" : ""}`}>
                <input
                  id="pe-observed"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  autoComplete="off"
                  value={form.observedValue}
                  aria-invalid={fieldError("observedValue") ? true : undefined}
                  aria-describedby={`pe-observed-hint${fieldError("observedValue") ? " pe-observed-error" : ""}`}
                  onChange={(e) => updateField("observedValue", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">obs</span>
              </div>
              {fieldError("observedValue") && (
                <p className="field__error" id="pe-observed-error" role="alert">
                  {fieldError("observedValue")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                htmlFor="pe-true"
                title="The exact, theoretical, or accepted reference value (cannot be 0)."
              >
                True (accepted) value
              </label>
              <span className="sr-only" id="pe-true-hint">
                Enter the accepted or exact reference value. Must not be zero.
              </span>
              <div className={`number-input${fieldError("trueValue") ? " has-error" : ""}`}>
                <input
                  id="pe-true"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  autoComplete="off"
                  value={form.trueValue}
                  aria-invalid={fieldError("trueValue") ? true : undefined}
                  aria-describedby={`pe-true-hint${fieldError("trueValue") ? " pe-true-error" : ""}`}
                  onChange={(e) => updateField("trueValue", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">true</span>
              </div>
              {fieldError("trueValue") && (
                <p className="field__error" id="pe-true-error" role="alert">
                  {fieldError("trueValue")}
                </p>
              )}
            </div>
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
                <p className="answer-panel__label">PERCENT ERROR</p>
                <p className="answer-panel__value">
                  {formatPercentErrorNumber(res.percentError)}
                  <span>%</span>
                </p>
                <p className="answer-panel__explanation">
                  Absolute error is {formatPercentErrorNumber(res.absoluteError)} relative to true
                  value {formatPercentErrorNumber(res.trueValue)}.
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula:</span> % Error = (|Observed − True| ÷ |True|) × 100%
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Absolute Error</span>
                  <strong className="mortgage-stat__value">
                    {formatPercentErrorNumber(res.absoluteError)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    Signed: {formatPercentErrorNumber(res.signedError)}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Signed Percent Error</span>
                  <strong className="mortgage-stat__value">
                    {formatPercentErrorNumber(res.signedPercentError)}%
                  </strong>
                  <span className="mortgage-stat__sub">
                    Relative error: {formatPercentErrorNumber(res.relativeError)}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter observed and true values."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
