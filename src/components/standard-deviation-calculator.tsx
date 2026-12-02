"use client";

import { useMemo, useState } from "react";
import {
  calculateStandardDeviation,
  formatStatNumber,
  type ConfidenceLevel,
  type StdDevField,
  type StdDevInput,
  type StdDevMode,
} from "@/lib/calculators/standard-deviation-calculator";

const INITIAL_INPUT: StdDevInput = {
  dataset: "10, 12, 23, 23, 16, 23, 21, 16",
  mode: "sample",
  confidenceLevel: "95",
};

export function StandardDeviationCalculator() {
  const [form, setForm] = useState<StdDevInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateStandardDeviation(form), [form]);

  function updateField<K extends keyof StdDevInput>(key: K, value: StdDevInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: StdDevField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="stddev-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">MATH · STATISTICS</p>
          <h2 id="stddev-calculator-heading">Enter your numeric dataset</h2>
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

      <div className="mode-picker" role="group" aria-label="Standard deviation type">
        {(
          [
            { id: "sample", label: "Sample (n − 1)" },
            { id: "population", label: "Population (n)" },
          ] as Array<{ id: StdDevMode; label: string }>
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
            <div className="field" style={{ gridColumn: "1 / -1" }}>
              <label
                title="Enter finite numbers separated by commas, spaces, or line breaks (up to 5,000 values)."
                htmlFor="stddev-dataset"
              >
                Data values (comma or space separated)
              </label>
              <span className="sr-only" id="stddev-dataset-hint">
                Enter finite numbers separated by commas, spaces, or line breaks. Sample mode requires at least 2 numbers.
              </span>
              <textarea
                id="stddev-dataset"
                rows={4}
                maxLength={10000}
                value={form.dataset}
                aria-invalid={fieldError("dataset") ? true : undefined}
                aria-describedby={`stddev-dataset-hint${fieldError("dataset") ? " stddev-dataset-error" : ""}`}
                onChange={(e) => updateField("dataset", e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: "10px",
                  border: fieldError("dataset") ? "1px solid #c62828" : "1px solid #d5e0db",
                  background: "#ffffff",
                  color: "#23332d",
                  fontSize: "14px",
                  fontFamily: "inherit",
                  lineHeight: 1.5,
                  resize: "vertical",
                }}
              />
              {fieldError("dataset") && (
                <p className="field__error" id="stddev-dataset-error" role="alert">
                  {fieldError("dataset")}
                </p>
              )}
            </div>
          </div>

          <details className="mortgage-disclosure">
            <summary>Margin of error confidence level (90%, 95%, 99%)</summary>
            <div className="mortgage-disclosure__body">
              <div className="input-grid">
                <div className="field">
                  <label
                    title="Confidence level used to compute the normal-approximation margin of error."
                    htmlFor="stddev-confidence"
                  >
                    Confidence level
                  </label>
                  <span className="sr-only" id="stddev-confidence-hint">
                    Confidence level used to compute the normal-approximation margin of error.
                  </span>
                  <div className="number-input">
                    <select
                      id="stddev-confidence"
                      value={form.confidenceLevel}
                      aria-describedby="stddev-confidence-hint"
                      onChange={(e) =>
                        updateField("confidenceLevel", e.target.value as ConfidenceLevel)
                      }
                      style={{
                        width: "100%",
                        height: "100%",
                        padding: "0 12px",
                        border: 0,
                        background: "transparent",
                        color: "#23332d",
                        fontSize: "14px",
                      }}
                    >
                      <option value="90">90% (z = 1.645)</option>
                      <option value="95">95% (z = 1.960 — Default)</option>
                      <option value="99">99% (z = 2.576)</option>
                    </select>
                  </div>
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
                  {res.mode === "sample"
                    ? "SAMPLE STANDARD DEVIATION (s)"
                    : "POPULATION STANDARD DEVIATION (σ)"}
                </p>
                <p className="answer-panel__value">
                  {formatStatNumber(res.primaryStdDev)}
                </p>
                <p className="answer-panel__explanation">
                  Computed across {res.count.toLocaleString("en-US")} values with mean{" "}
                  {formatStatNumber(res.mean)} and variance {formatStatNumber(res.primaryVariance)}.
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula:</span>
                {res.mode === "sample"
                  ? "s = √[ Σ(xᵢ − x̄)² ÷ (n − 1) ]"
                  : "σ = √[ Σ(xᵢ − μ)² ÷ N ]"}
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">
                    {res.mode === "sample" ? "Sample Variance (s²)" : "Population Variance (σ²)"}
                  </span>
                  <strong className="mortgage-stat__value">
                    {formatStatNumber(res.primaryVariance)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.mode === "sample" && res.populationStdDev !== null
                      ? `Pop. SD: ${formatStatNumber(res.populationStdDev)}`
                      : res.sampleStdDev !== null
                        ? `Sample SD: ${formatStatNumber(res.sampleStdDev)}`
                        : "n = 1 (no sample SD)"}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Mean (x̄)</span>
                  <strong className="mortgage-stat__value">{formatStatNumber(res.mean)}</strong>
                  <span className="mortgage-stat__sub">
                    Range: {formatStatNumber(res.range)} ({formatStatNumber(res.min)} to{" "}
                    {formatStatNumber(res.max)})
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Count (n) &amp; Sum</span>
                  <strong className="mortgage-stat__value">
                    {res.count.toLocaleString("en-US")} values
                  </strong>
                  <span className="mortgage-stat__sub">Sum: {formatStatNumber(res.sum)}</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">
                    Margin of Error ({res.confidenceLevel}%)
                  </span>
                  <strong className="mortgage-stat__value">
                    ±{formatStatNumber(res.marginOfError)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    SE: {formatStatNumber(res.standardError)}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok
                  ? calculation.error
                  : "Enter numbers separated by commas or spaces."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="mortgage-results">
          <div className="mortgage-schedule">
            <div className="mortgage-schedule__header">
              <h3>Confidence intervals &amp; margin of error (mean ± z × SE)</h3>
            </div>
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">Confidence level</th>
                    <th scope="col">z-score</th>
                    <th scope="col">Margin of error</th>
                    <th scope="col">Interval</th>
                  </tr>
                </thead>
                <tbody>
                  {res.confidenceRows.map((row) => (
                    <tr key={row.level}>
                      <td>
                        {row.level}
                        {row.isSelected ? " (Selected)" : ""}
                      </td>
                      <td>{formatStatNumber(row.zScore, 3)}</td>
                      <td>±{formatStatNumber(row.marginOfError)}</td>
                      <td>
                        [{formatStatNumber(row.lowerBound)}, {formatStatNumber(row.upperBound)}]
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
