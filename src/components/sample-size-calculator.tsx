"use client";

import { useMemo, useState } from "react";
import {
  calculateSampleSize,
  type SampleSizeField,
  type SampleSizeInput,
  type SampleSizeMode,
} from "@/lib/calculators/sample-size-calculator";
import { formatStatNumber } from "@/lib/calculators/stats-helpers";

const INITIAL_INPUT: SampleSizeInput = {
  mode: "sampleSize",
  confidenceLevel: "95",
  marginOfError: "5",
  proportion: "50",
  populationSize: "",
  sampleSize: "100",
};

export function SampleSizeCalculator() {
  const [form, setForm] = useState<SampleSizeInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateSampleSize(form), [form]);

  function updateField<K extends keyof SampleSizeInput>(key: K, value: SampleSizeInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: SampleSizeField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="sample-size-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">MATH · STATISTICS</p>
          <h2 id="sample-size-heading">Survey &amp; study parameters</h2>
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

      <div className="mode-picker" role="group" aria-label="Calculation mode">
        {(
          [
            { id: "sampleSize", label: "Find Sample Size" },
            { id: "marginOfError", label: "Find Margin of Error" },
          ] as Array<{ id: SampleSizeMode; label: string }>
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
            <div className="field">
              <label
                title="Target confidence level between 0% and 100% (95% is standard)."
                htmlFor="ss-cl"
              >
                Confidence level (%)
              </label>
              <span className="sr-only" id="ss-cl-hint">
                Enter a confidence level percentage strictly between 0 and 100, such as 95.
              </span>
              <div className="number-input">
                <input
                  id="ss-cl"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.confidenceLevel}
                  aria-invalid={fieldError("confidenceLevel") ? true : undefined}
                  aria-describedby={`ss-cl-hint${fieldError("confidenceLevel") ? " ss-cl-error" : ""}`}
                  onChange={(e) => updateField("confidenceLevel", e.target.value)}
                />
                <span className="input-suffix">%</span>
              </div>
              {fieldError("confidenceLevel") && (
                <p className="field__error" id="ss-cl-error" role="alert">
                  {fieldError("confidenceLevel")}
                </p>
              )}
            </div>

            {form.mode === "sampleSize" ? (
              <div className="field">
                <label
                  title="Maximum acceptable margin of error in percentage points (e.g. 5 for ±5%)."
                  htmlFor="ss-me"
                >
                  Margin of error (%)
                </label>
                <span className="sr-only" id="ss-me-hint">
                  Enter margin of error in percentage points between 0 and 50.
                </span>
                <div className="number-input">
                  <input
                    id="ss-me"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.marginOfError}
                    aria-invalid={fieldError("marginOfError") ? true : undefined}
                    aria-describedby={`ss-me-hint${fieldError("marginOfError") ? " ss-me-error" : ""}`}
                    onChange={(e) => updateField("marginOfError", e.target.value)}
                  />
                  <span className="input-suffix">%</span>
                </div>
                {fieldError("marginOfError") && (
                  <p className="field__error" id="ss-me-error" role="alert">
                    {fieldError("marginOfError")}
                  </p>
                )}
              </div>
            ) : (
              <div className="field">
                <label
                  title="Number of respondents or observations in your sample."
                  htmlFor="ss-n"
                >
                  Sample size (n)
                </label>
                <span className="sr-only" id="ss-n-hint">
                  Enter a positive whole number for the sample size.
                </span>
                <div className="number-input">
                  <input
                    id="ss-n"
                    type="text"
                    inputMode="numeric"
                    maxLength={32}
                    value={form.sampleSize}
                    aria-invalid={fieldError("sampleSize") ? true : undefined}
                    aria-describedby={`ss-n-hint${fieldError("sampleSize") ? " ss-n-error" : ""}`}
                    onChange={(e) => updateField("sampleSize", e.target.value)}
                  />
                </div>
                {fieldError("sampleSize") && (
                  <p className="field__error" id="ss-n-error" role="alert">
                    {fieldError("sampleSize")}
                  </p>
                )}
              </div>
            )}

            <div className="field">
              <label
                title="Expected proportion (use 50% when unknown for the most conservative estimate)."
                htmlFor="ss-prop"
              >
                Population proportion (%)
              </label>
              <span className="sr-only" id="ss-prop-hint">
                Enter expected population proportion between 0 and 100. Use 50 if unknown.
              </span>
              <div className="number-input">
                <input
                  id="ss-prop"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.proportion}
                  aria-invalid={fieldError("proportion") ? true : undefined}
                  aria-describedby={`ss-prop-hint${fieldError("proportion") ? " ss-prop-error" : ""}`}
                  onChange={(e) => updateField("proportion", e.target.value)}
                />
                <span className="input-suffix">%</span>
              </div>
              {fieldError("proportion") && (
                <p className="field__error" id="ss-prop-error" role="alert">
                  {fieldError("proportion")}
                </p>
              )}
            </div>
          </div>

          <details className="mortgage-disclosure">
            <summary>Optional finite population size (N)</summary>
            <div className="mortgage-disclosure__body">
              <div className="input-grid">
                <div className="field">
                  <label
                    title="Leave blank for an unlimited/large population; enter N to apply finite population correction."
                    htmlFor="ss-pop"
                  >
                    Population size (N, optional)
                  </label>
                  <span className="sr-only" id="ss-pop-hint">
                    Optional total population size. Leave blank for unlimited population.
                  </span>
                  <div className="number-input">
                    <input
                      id="ss-pop"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      placeholder="Unlimited"
                      value={form.populationSize}
                      aria-invalid={fieldError("populationSize") ? true : undefined}
                      aria-describedby={`ss-pop-hint${fieldError("populationSize") ? " ss-pop-error" : ""}`}
                      onChange={(e) => updateField("populationSize", e.target.value)}
                    />
                  </div>
                  {fieldError("populationSize") && (
                    <p className="field__error" id="ss-pop-error" role="alert">
                      {fieldError("populationSize")}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </details>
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
                  {res.mode === "sampleSize" ? "REQUIRED SAMPLE SIZE (n)" : "MARGIN OF ERROR"}
                </p>
                <p className="answer-panel__value">
                  {res.mode === "sampleSize"
                    ? res.requiredSampleSize.toLocaleString("en-US")
                    : `±${formatStatNumber(res.marginOfErrorPct, 4)}%`}
                </p>
                <p className="answer-panel__explanation">
                  At {formatStatNumber(res.confidenceLevelPct, 4)}% confidence (z ={" "}
                  {formatStatNumber(res.zScore, 4)}) with {formatStatNumber(res.proportionPct, 2)}%
                  proportion
                  {res.populationSize !== null
                    ? ` and population N = ${res.populationSize.toLocaleString("en-US")}`
                    : " (unlimited population)"}
                  .
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula:</span>
                {res.mode === "sampleSize"
                  ? "n₀ = z² · p(1 − p) ÷ e²"
                  : "e = z · √[ p(1 − p) ÷ n ]"}
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Critical z-score</span>
                  <strong className="mortgage-stat__value">{formatStatNumber(res.zScore, 4)}</strong>
                  <span className="mortgage-stat__sub">
                    {formatStatNumber(res.confidenceLevelPct, 3)}% confidence
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">
                    {res.mode === "sampleSize" ? "Exact (unrounded) n" : "Sample Size (n)"}
                  </span>
                  <strong className="mortgage-stat__value">
                    {formatStatNumber(res.unroundedSampleSize, 2)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.populationSize !== null
                      ? `FPC applied (N = ${res.populationSize.toLocaleString("en-US")})`
                      : "Unlimited population"}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid study parameters."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="mortgage-results">
          <div className="mortgage-schedule">
            <div className="mortgage-schedule__header">
              <h3>Comparison across confidence levels</h3>
            </div>
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">Confidence level</th>
                    <th scope="col">z-score</th>
                    <th scope="col">
                      {res.mode === "sampleSize" ? "Required sample size" : "Margin of error"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {res.comparisonRows.map((row) => (
                    <tr key={row.confidenceLevel}>
                      <td>
                        {row.confidenceLevel}
                        {row.isSelected ? " (Selected)" : ""}
                      </td>
                      <td>{formatStatNumber(row.zScore, 4)}</td>
                      <td>
                        {row.requiredSampleSize !== null
                          ? row.requiredSampleSize.toLocaleString("en-US")
                          : `±${formatStatNumber(row.marginOfErrorPct ?? 0, 4)}%`}
                      </td>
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
