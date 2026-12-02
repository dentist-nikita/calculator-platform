"use client";

import { useMemo, useState } from "react";
import {
  calculateMeanMedianModeRange,
  type MmmrField,
  type MmmrInput,
} from "@/lib/calculators/mean-median-mode-range-calculator";
import { formatStatNumber } from "@/lib/calculators/stats-helpers";

const INITIAL_INPUT: MmmrInput = {
  dataset: "10, 2, 38, 23, 38, 23, 21, 23",
};

export function MeanMedianModeRangeCalculator() {
  const [form, setForm] = useState<MmmrInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateMeanMedianModeRange(form), [form]);

  function fieldError(key: MmmrField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="mmmr-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">MATH · STATISTICS</p>
          <h2 id="mmmr-heading">Enter your numeric dataset</h2>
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
                htmlFor="mmmr-dataset"
              >
                Data values (comma, space, or line-break separated)
              </label>
              <span className="sr-only" id="mmmr-dataset-hint">
                Enter 1 to 5,000 finite numbers separated by commas, spaces, or line breaks.
              </span>
              <textarea
                id="mmmr-dataset"
                rows={5}
                maxLength={10000}
                value={form.dataset}
                aria-invalid={fieldError("dataset") ? true : undefined}
                aria-describedby={`mmmr-dataset-hint${fieldError("dataset") ? " mmmr-dataset-error" : ""}`}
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
                <p className="field__error" id="mmmr-dataset-error" role="alert">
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
                <p className="answer-panel__label">MEAN (AVERAGE)</p>
                <p className="answer-panel__value">{formatStatNumber(res.mean)}</p>
                <p className="answer-panel__explanation">
                  Median {formatStatNumber(res.median)} · Range {formatStatNumber(res.range)} across{" "}
                  {res.count.toLocaleString("en-US")} values (sum {formatStatNumber(res.sum)}).
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula:</span> Mean = (Σxᵢ) ÷ n · Range = Max − Min
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Median</span>
                  <strong className="mortgage-stat__value">{formatStatNumber(res.median)}</strong>
                  <span className="mortgage-stat__sub">
                    {res.count % 2 === 1 ? "Middle sorted value" : "Average of two middle values"}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Mode</span>
                  <strong className="mortgage-stat__value">
                    {res.hasMode
                      ? res.modes.map((m) => formatStatNumber(m)).join(", ")
                      : "None"}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.hasMode
                      ? `Appears ${res.modeFrequency} times`
                      : "All values appear equally often"}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Range</span>
                  <strong className="mortgage-stat__value">{formatStatNumber(res.range)}</strong>
                  <span className="mortgage-stat__sub">
                    Min {formatStatNumber(res.min)} · Max {formatStatNumber(res.max)}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Count &amp; Sum</span>
                  <strong className="mortgage-stat__value">
                    {res.count.toLocaleString("en-US")} values
                  </strong>
                  <span className="mortgage-stat__sub">Sum: {formatStatNumber(res.sum)}</span>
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
    </section>
  );
}
