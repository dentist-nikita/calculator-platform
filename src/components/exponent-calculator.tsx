"use client";

import { useMemo, useState } from "react";
import {
  calculateExponent,
  formatExponentNumber,
  type ExponentField,
  type ExponentInput,
  type ExponentMode,
} from "@/lib/calculators/exponent-calculator";

const INITIAL_INPUT: ExponentInput = {
  mode: "power",
  base: "2",
  exponent: "5",
  resultValue: "32",
};

export function ExponentCalculator() {
  const [form, setForm] = useState<ExponentInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateExponent(form), [form]);

  function updateField<K extends keyof ExponentInput>(key: K, value: ExponentInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: ExponentField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="exponent-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">MATH · POWERS &amp; ROOTS</p>
          <h2 id="exponent-heading">Solve aⁿ = x</h2>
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

      <div className="mode-picker" role="group" aria-label="Solve for">
        {(
          [
            { id: "power", label: "Power (x = aⁿ)" },
            { id: "find-base", label: "Find base (a)" },
            { id: "find-exponent", label: "Find exponent (n)" },
          ] as Array<{ id: ExponentMode; label: string }>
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
          <div className="input-grid">
            {form.mode !== "find-base" && (
              <div className="field">
                <label htmlFor="exp-base" title="Base value a in aⁿ = x.">
                  Base (a)
                </label>
                <span className="sr-only" id="exp-base-hint">
                  Enter the base number a.
                </span>
                <div className={`number-input${fieldError("base") ? " has-error" : ""}`}>
                  <input
                    id="exp-base"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    autoComplete="off"
                    value={form.base}
                    aria-invalid={fieldError("base") ? true : undefined}
                    aria-describedby={`exp-base-hint${fieldError("base") ? " exp-base-error" : ""}`}
                    onChange={(e) => updateField("base", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">a</span>
                </div>
                {fieldError("base") && (
                  <p className="field__error" id="exp-base-error" role="alert">
                    {fieldError("base")}
                  </p>
                )}
              </div>
            )}

            {form.mode !== "find-exponent" && (
              <div className="field">
                <label htmlFor="exp-exponent" title="Exponent or power n in aⁿ = x.">
                  Exponent (n)
                </label>
                <span className="sr-only" id="exp-exponent-hint">
                  Enter the exponent n. Negative and decimal exponents are supported.
                </span>
                <div className={`number-input${fieldError("exponent") ? " has-error" : ""}`}>
                  <input
                    id="exp-exponent"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    autoComplete="off"
                    value={form.exponent}
                    aria-invalid={fieldError("exponent") ? true : undefined}
                    aria-describedby={`exp-exponent-hint${fieldError("exponent") ? " exp-exponent-error" : ""}`}
                    onChange={(e) => updateField("exponent", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">n</span>
                </div>
                {fieldError("exponent") && (
                  <p className="field__error" id="exp-exponent-error" role="alert">
                    {fieldError("exponent")}
                  </p>
                )}
              </div>
            )}

            {form.mode !== "power" && (
              <div className="field">
                <label htmlFor="exp-result" title="Result x in aⁿ = x.">
                  Result (x)
                </label>
                <span className="sr-only" id="exp-result-hint">
                  Enter the known result x.
                </span>
                <div className={`number-input${fieldError("resultValue") ? " has-error" : ""}`}>
                  <input
                    id="exp-result"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    autoComplete="off"
                    value={form.resultValue}
                    aria-invalid={fieldError("resultValue") ? true : undefined}
                    aria-describedby={`exp-result-hint${fieldError("resultValue") ? " exp-result-error" : ""}`}
                    onChange={(e) => updateField("resultValue", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">x</span>
                </div>
                {fieldError("resultValue") && (
                  <p className="field__error" id="exp-result-error" role="alert">
                    {fieldError("resultValue")}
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
                  {res.mode === "power"
                    ? "RESULT (aⁿ)"
                    : res.mode === "find-base"
                      ? "BASE (a)"
                      : "EXPONENT (n)"}
                </p>
                <p className="answer-panel__value">
                  {formatExponentNumber(res.primaryValue)}
                </p>
                <p className="answer-panel__explanation">
                  {formatExponentNumber(res.base)} ^ {formatExponentNumber(res.exponent)} ={" "}
                  {formatExponentNumber(res.powerValue)}
                  {res.isZeroToZero ? " (0⁰ = 1 by algebraic convention)" : ""}
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula:</span>{" "}
                {res.mode === "power"
                  ? "x = aⁿ"
                  : res.mode === "find-base"
                    ? "a = x^(1/n)"
                    : "n = ln(x) ÷ ln(a)"}
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Reciprocal (1 ÷ x)</span>
                  <strong className="mortgage-stat__value">
                    {res.reciprocalValue !== null ? formatExponentNumber(res.reciprocalValue) : "Undefined"}
                  </strong>
                  <span className="mortgage-stat__sub">Equals a⁻ⁿ</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Natural Log ln(x)</span>
                  <strong className="mortgage-stat__value">
                    {res.naturalLogPower !== null ? formatExponentNumber(res.naturalLogPower) : "N/A (x ≤ 0)"}
                  </strong>
                  <span className="mortgage-stat__sub">n × ln(a)</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid numeric values."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
