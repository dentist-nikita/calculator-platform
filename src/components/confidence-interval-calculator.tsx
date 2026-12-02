"use client";

import { useMemo, useState } from "react";
import {
  calculateConfidenceInterval,
  type ConfidenceIntervalField,
  type ConfidenceIntervalInput,
} from "@/lib/calculators/confidence-interval-calculator";
import { formatStatNumber } from "@/lib/calculators/stats-helpers";

const INITIAL_INPUT: ConfidenceIntervalInput = {
  sampleMean: "20.6",
  stdDev: "3.2",
  sampleSize: "50",
  confidenceLevel: "95",
};

export function ConfidenceIntervalCalculator() {
  const [form, setForm] = useState<ConfidenceIntervalInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateConfidenceInterval(form), [form]);

  function updateField<K extends keyof ConfidenceIntervalInput>(
    key: K,
    value: ConfidenceIntervalInput[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: ConfidenceIntervalField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="ci-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">MATH · STATISTICS</p>
          <h2 id="ci-heading">Sample statistics &amp; confidence level</h2>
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
              <label title="Observed sample mean (x̄)." htmlFor="ci-mean">
                Sample mean (x̄)
              </label>
              <span className="sr-only" id="ci-mean-hint">
                Enter the sample mean x-bar.
              </span>
              <div className="number-input">
                <input
                  id="ci-mean"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.sampleMean}
                  aria-invalid={fieldError("sampleMean") ? true : undefined}
                  aria-describedby={`ci-mean-hint${fieldError("sampleMean") ? " ci-mean-error" : ""}`}
                  onChange={(e) => updateField("sampleMean", e.target.value)}
                />
              </div>
              {fieldError("sampleMean") && (
                <p className="field__error" id="ci-mean-error" role="alert">
                  {fieldError("sampleMean")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                title="Sample or population standard deviation (s or σ, ≥ 0)."
                htmlFor="ci-sd"
              >
                Standard deviation (s or σ)
              </label>
              <span className="sr-only" id="ci-sd-hint">
                Enter a non-negative standard deviation.
              </span>
              <div className="number-input">
                <input
                  id="ci-sd"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.stdDev}
                  aria-invalid={fieldError("stdDev") ? true : undefined}
                  aria-describedby={`ci-sd-hint${fieldError("stdDev") ? " ci-sd-error" : ""}`}
                  onChange={(e) => updateField("stdDev", e.target.value)}
                />
              </div>
              {fieldError("stdDev") && (
                <p className="field__error" id="ci-sd-error" role="alert">
                  {fieldError("stdDev")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Number of observations n in the sample (≥ 1)." htmlFor="ci-n">
                Sample size (n)
              </label>
              <span className="sr-only" id="ci-n-hint">
                Enter a positive whole number for sample size n.
              </span>
              <div className="number-input">
                <input
                  id="ci-n"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.sampleSize}
                  aria-invalid={fieldError("sampleSize") ? true : undefined}
                  aria-describedby={`ci-n-hint${fieldError("sampleSize") ? " ci-n-error" : ""}`}
                  onChange={(e) => updateField("sampleSize", e.target.value)}
                />
              </div>
              {fieldError("sampleSize") && (
                <p className="field__error" id="ci-n-error" role="alert">
                  {fieldError("sampleSize")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                title="Desired confidence level percentage between 0% and 100% (95% is standard)."
                htmlFor="ci-cl"
              >
                Confidence level (%)
              </label>
              <span className="sr-only" id="ci-cl-hint">
                Enter a confidence level percentage strictly between 0 and 100, such as 95.
              </span>
              <div className="number-input">
                <input
                  id="ci-cl"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.confidenceLevel}
                  aria-invalid={fieldError("confidenceLevel") ? true : undefined}
                  aria-describedby={`ci-cl-hint${fieldError("confidenceLevel") ? " ci-cl-error" : ""}`}
                  onChange={(e) => updateField("confidenceLevel", e.target.value)}
                />
                <span className="input-suffix">%</span>
              </div>
              {fieldError("confidenceLevel") && (
                <p className="field__error" id="ci-cl-error" role="alert">
                  {fieldError("confidenceLevel")}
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
                  {formatStatNumber(res.confidenceLevelPct, 4)}% CONFIDENCE INTERVAL
                </p>
                <p className="answer-panel__value">
                  [{formatStatNumber(res.lowerBound, 4)}, {formatStatNumber(res.upperBound, 4)}]
                </p>
                <p className="answer-panel__explanation">
                  {formatStatNumber(res.sampleMean, 4)} ± {formatStatNumber(res.marginOfError, 4)}{" "}
                  (z* = {formatStatNumber(res.zScore, 4)}, SE ={" "}
                  {formatStatNumber(res.standardError, 4)})
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula:</span> x̄ ± z* × (s ÷ √n)
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Margin of Error (±)</span>
                  <strong className="mortgage-stat__value">
                    ±{formatStatNumber(res.marginOfError, 4)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    z* = {formatStatNumber(res.zScore, 4)}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Standard Error (SE)</span>
                  <strong className="mortgage-stat__value">
                    {formatStatNumber(res.standardError, 4)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    n = {res.sampleSize.toLocaleString("en-US")}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid confidence interval inputs."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="mortgage-results">
          <div className="mortgage-schedule">
            <div className="mortgage-schedule__header">
              <h3>Confidence intervals across standard levels</h3>
            </div>
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">Confidence level</th>
                    <th scope="col">z*</th>
                    <th scope="col">Margin of error</th>
                    <th scope="col">Interval</th>
                  </tr>
                </thead>
                <tbody>
                  {res.comparisonRows.map((row) => (
                    <tr key={row.confidenceLevelPct}>
                      <td>
                        {formatStatNumber(row.confidenceLevelPct, 4)}%
                        {row.isSelected ? " (Selected)" : ""}
                      </td>
                      <td>{formatStatNumber(row.zScore, 4)}</td>
                      <td>±{formatStatNumber(row.marginOfError, 4)}</td>
                      <td>
                        [{formatStatNumber(row.lowerBound, 4)},{" "}
                        {formatStatNumber(row.upperBound, 4)}]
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
