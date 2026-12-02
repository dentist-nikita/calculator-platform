"use client";

import { useMemo, useState } from "react";
import {
  calculateStatistics,
  type StatisticsField,
  type StatisticsInput,
} from "@/lib/calculators/statistics-calculator";
import { formatStatNumber } from "@/lib/calculators/stats-helpers";

const INITIAL_INPUT: StatisticsInput = {
  dataset: "10, 2, 38, 23, 38, 23, 21, 23",
};

export function StatisticsCalculator() {
  const [form, setForm] = useState<StatisticsInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateStatistics(form), [form]);

  function fieldError(key: StatisticsField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="statistics-calc-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">MATH · STATISTICS</p>
          <h2 id="statistics-calc-heading">Enter your numeric dataset</h2>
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
            <div className="field" style={{ gridColumn: "1 / -1" }}>
              <label
                title="Enter finite numbers separated by commas, spaces, or line breaks (up to 5,000 values)."
                htmlFor="stats-dataset"
              >
                Data values (comma, space, or line-break separated)
              </label>
              <span className="sr-only" id="stats-dataset-hint">
                Enter 1 to 5,000 finite numbers separated by commas, spaces, or line breaks.
              </span>
              <textarea
                id="stats-dataset"
                rows={5}
                maxLength={10000}
                value={form.dataset}
                aria-invalid={fieldError("dataset") ? true : undefined}
                aria-describedby={`stats-dataset-hint${fieldError("dataset") ? " stats-dataset-error" : ""}`}
                onChange={(e) => setForm({ dataset: e.target.value })}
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
                <p className="field__error" id="stats-dataset-error" role="alert">
                  {fieldError("dataset")}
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
                <p className="answer-panel__label">ARITHMETIC MEAN (x̄)</p>
                <p className="answer-panel__value">{formatStatNumber(res.mean)}</p>
                <p className="answer-panel__explanation">
                  {res.count.toLocaleString("en-US")} values · Sum {formatStatNumber(res.sum)} ·
                  Median {formatStatNumber(res.median)} · Range {formatStatNumber(res.range)}
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula:</span> x̄ = (Σxᵢ) ÷ n · s = √[ Σ(xᵢ − x̄)² ÷ (n − 1) ]
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Sample SD (s)</span>
                  <strong className="mortgage-stat__value">
                    {res.sampleStdDev !== null ? formatStatNumber(res.sampleStdDev) : "—"}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.sampleVariance !== null
                      ? `Var (s²): ${formatStatNumber(res.sampleVariance)}`
                      : "Requires n ≥ 2"}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Population SD (σ)</span>
                  <strong className="mortgage-stat__value">
                    {formatStatNumber(res.populationStdDev)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    Var (σ²): {formatStatNumber(res.populationVariance)}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Median &amp; Mode</span>
                  <strong className="mortgage-stat__value">{formatStatNumber(res.median)}</strong>
                  <span className="mortgage-stat__sub">
                    {res.hasMode
                      ? `Mode: ${res.modes.map((m) => formatStatNumber(m)).join(", ")} (${res.modeFrequency}×)`
                      : "No mode"}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Geometric Mean</span>
                  <strong className="mortgage-stat__value">
                    {res.geometricMean !== null ? formatStatNumber(res.geometricMean) : "—"}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.geometricMean !== null
                      ? `Min ${formatStatNumber(res.min)} · Max ${formatStatNumber(res.max)}`
                      : "Requires all values > 0"}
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
              <h3>Full descriptive summary</h3>
            </div>
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">Metric</th>
                    <th scope="col">Value</th>
                    <th scope="col">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Count (n)</td>
                    <td>{res.count.toLocaleString("en-US")}</td>
                    <td>Total observations</td>
                  </tr>
                  <tr>
                    <td>Sum (Σx)</td>
                    <td>{formatStatNumber(res.sum)}</td>
                    <td>Total of all values</td>
                  </tr>
                  <tr>
                    <td>Min / Max / Range</td>
                    <td>
                      {formatStatNumber(res.min)} / {formatStatNumber(res.max)} /{" "}
                      {formatStatNumber(res.range)}
                    </td>
                    <td>Range = Max − Min</td>
                  </tr>
                  <tr>
                    <td>Quartiles (Q₁, Q₃, IQR)</td>
                    <td>
                      {res.q1 !== null && res.q3 !== null && res.iqr !== null
                        ? `${formatStatNumber(res.q1)}, ${formatStatNumber(res.q3)}, ${formatStatNumber(res.iqr)}`
                        : "—"}
                    </td>
                    <td>{res.q1 !== null ? "Interquartile range = Q₃ − Q₁" : "Requires n ≥ 4"}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
