"use client";

import { useMemo, useState } from "react";
import {
  calculateNumberSequence,
  type NumberSequenceField,
  type NumberSequenceInput,
  type SequenceMode,
} from "@/lib/calculators/number-sequence-calculator";

const INITIAL_INPUT: NumberSequenceInput = {
  mode: "arithmetic",
  firstTerm: "2",
  commonDifference: "5",
  commonRatio: "5",
  termIndex: "20",
};

export function NumberSequenceCalculator() {
  const [form, setForm] = useState<NumberSequenceInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateNumberSequence(form), [form]);

  function updateField<K extends keyof NumberSequenceInput>(key: K, value: NumberSequenceInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function switchMode(mode: SequenceMode) {
    setForm((prev) => ({
      ...prev,
      mode,
      termIndex: mode === "geometric" ? "12" : mode === "fibonacci" ? "10" : "20",
    }));
  }

  function fieldError(key: NumberSequenceField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="number-sequence-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">MATH · STATISTICS</p>
          <h2 id="number-sequence-heading">Choose sequence type &amp; parameters</h2>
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

      <div className="mode-picker" role="group" aria-label="Sequence type">
        {(
          [
            { id: "arithmetic", label: "Arithmetic" },
            { id: "geometric", label: "Geometric" },
            { id: "fibonacci", label: "Fibonacci" },
          ] as Array<{ id: SequenceMode; label: string }>
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mode-picker__button${form.mode === item.id ? " is-active" : ""}`}
            aria-pressed={form.mode === item.id}
            onClick={() => switchMode(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            {form.mode !== "fibonacci" && (
              <div className="field">
                <label
                  title="The starting value a₁ of the sequence."
                  htmlFor="seq-first-term"
                >
                  First term (a₁)
                </label>
                <span className="sr-only" id="seq-first-term-hint">
                  Enter any finite starting number for the sequence.
                </span>
                <div className="number-input">
                  <input
                    id="seq-first-term"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.firstTerm}
                    aria-invalid={fieldError("firstTerm") ? true : undefined}
                    aria-describedby={`seq-first-term-hint${fieldError("firstTerm") ? " seq-first-term-error" : ""}`}
                    onChange={(e) => updateField("firstTerm", e.target.value)}
                  />
                </div>
                {fieldError("firstTerm") && (
                  <p className="field__error" id="seq-first-term-error" role="alert">
                    {fieldError("firstTerm")}
                  </p>
                )}
              </div>
            )}

            {form.mode === "arithmetic" && (
              <div className="field">
                <label
                  title="Constant value d added between consecutive terms."
                  htmlFor="seq-diff"
                >
                  Common difference (d)
                </label>
                <span className="sr-only" id="seq-diff-hint">
                  Enter the constant difference added at each step.
                </span>
                <div className="number-input">
                  <input
                    id="seq-diff"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.commonDifference}
                    aria-invalid={fieldError("commonDifference") ? true : undefined}
                    aria-describedby={`seq-diff-hint${fieldError("commonDifference") ? " seq-diff-error" : ""}`}
                    onChange={(e) => updateField("commonDifference", e.target.value)}
                  />
                </div>
                {fieldError("commonDifference") && (
                  <p className="field__error" id="seq-diff-error" role="alert">
                    {fieldError("commonDifference")}
                  </p>
                )}
              </div>
            )}

            {form.mode === "geometric" && (
              <div className="field">
                <label
                  title="Constant multiplier r between consecutive terms."
                  htmlFor="seq-ratio"
                >
                  Common ratio (r)
                </label>
                <span className="sr-only" id="seq-ratio-hint">
                  Enter the constant multiplier applied at each step.
                </span>
                <div className="number-input">
                  <input
                    id="seq-ratio"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.commonRatio}
                    aria-invalid={fieldError("commonRatio") ? true : undefined}
                    aria-describedby={`seq-ratio-hint${fieldError("commonRatio") ? " seq-ratio-error" : ""}`}
                    onChange={(e) => updateField("commonRatio", e.target.value)}
                  />
                </div>
                {fieldError("commonRatio") && (
                  <p className="field__error" id="seq-ratio-error" role="alert">
                    {fieldError("commonRatio")}
                  </p>
                )}
              </div>
            )}

            <div className="field">
              <label
                title={
                  form.mode === "fibonacci"
                    ? "Zero-indexed term position n (0 to 500)."
                    : "Term position n to compute."
                }
                htmlFor="seq-n"
              >
                {form.mode === "fibonacci" ? "Term index (n, F₀ = 0)" : "Term index (n)"}
              </label>
              <span className="sr-only" id="seq-n-hint">
                Enter a whole number for the term position to compute.
              </span>
              <div className="number-input">
                <input
                  id="seq-n"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.termIndex}
                  aria-invalid={fieldError("termIndex") ? true : undefined}
                  aria-describedby={`seq-n-hint${fieldError("termIndex") ? " seq-n-error" : ""}`}
                  onChange={(e) => updateField("termIndex", e.target.value)}
                />
              </div>
              {fieldError("termIndex") && (
                <p className="field__error" id="seq-n-error" role="alert">
                  {fieldError("termIndex")}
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
                <p className="answer-panel__label">
                  {res.mode === "fibonacci"
                    ? `FIBONACCI TERM F${res.termIndex}`
                    : `${res.mode.toUpperCase()} TERM a${res.termIndex}`}
                </p>
                <p className="answer-panel__value">{res.nthTerm}</p>
                <p className="answer-panel__explanation">
                  Sum of terms: {res.sumOfTerms} · Preview: {res.sequencePreview}
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula:</span> {res.formulaLabel}
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">n-th Term</span>
                  <strong className="mortgage-stat__value">{res.nthTerm}</strong>
                  <span className="mortgage-stat__sub">Index n = {res.termIndex}</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Sum of Terms</span>
                  <strong className="mortgage-stat__value">{res.sumOfTerms}</strong>
                  <span className="mortgage-stat__sub">
                    {res.mode === "fibonacci" ? "F₀ through Fₙ" : "a₁ through aₙ"}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid sequence parameters."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && res.rows.length > 0 && (
        <div className="mortgage-results">
          <div className="mortgage-schedule">
            <div className="mortgage-schedule__header">
              <h3>
                Sequence terms{res.truncated ? ` (first ${res.rows.length} shown)` : ""}
              </h3>
            </div>
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">Index (n)</th>
                    <th scope="col">Term value</th>
                    <th scope="col">Cumulative sum</th>
                  </tr>
                </thead>
                <tbody>
                  {res.rows.map((row) => (
                    <tr key={row.index}>
                      <td>{row.index}</td>
                      <td>{row.value}</td>
                      <td>{row.cumulativeSum}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
