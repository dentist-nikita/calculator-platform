"use client";

import { useMemo, useState } from "react";
import {
  calculateDepreciation,
  formatCurrency,
  type DepreciationField,
  type DepreciationInput,
  type DepreciationMethod,
  type FirstYearConvention,
} from "@/lib/calculators/depreciation-calculator";

const INITIAL_INPUT: DepreciationInput = {
  method: "straight-line",
  assetCost: "15000",
  salvageValue: "3000",
  usefulLifeYears: "5",
  depreciationFactor: "200",
  firstYearConvention: "full-year",
  roundToDollars: false,
};

export function DepreciationCalculator() {
  const [form, setForm] = useState<DepreciationInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateDepreciation(form), [form]);

  function updateField<K extends DepreciationField>(key: K, value: DepreciationInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: DepreciationField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="depreciation-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">ASSET DEPRECIATION · STRAIGHT-LINE, DDB &amp; SYD</p>
          <h2 id="depreciation-heading">Build an annual asset depreciation schedule</h2>
        </div>
        <div className="calculator-card__actions">
          <span className="local-badge">
            <span aria-hidden="true">●</span> Calculated on this device
          </span>
          <button type="button" className="reset-btn" onClick={() => setForm(INITIAL_INPUT)}>
            Reset defaults
          </button>
        </div>
      </div>

      <div className="mode-picker" role="group" aria-label="Depreciation method">
        {(
          [
            { id: "straight-line", label: "Straight-Line" },
            { id: "declining-balance", label: "Declining Balance" },
            { id: "syd", label: "Sum of Years' Digits" },
          ] as { id: DepreciationMethod; label: string }[]
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            className={form.method === m.id ? "is-active" : ""}
            aria-pressed={form.method === m.id}
            onClick={() => updateField("method", m.id)}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label title="Original purchase cost of the asset including installation." htmlFor="dep-assetCost">
                Asset Cost ($)
              </label>
              <span className="sr-only" id="dep-assetCost-hint">
                Original purchase cost of the asset in US dollars.
              </span>
              <div className={`number-input${fieldError("assetCost") ? " has-error" : ""}`}>
                <input
                  id="dep-assetCost"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.assetCost}
                  aria-describedby={`dep-assetCost-hint${fieldError("assetCost") ? " dep-assetCost-error" : ""}`}
                  aria-invalid={fieldError("assetCost") ? true : undefined}
                  onChange={(e) => updateField("assetCost", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("assetCost") && (
                <p className="field__error" id="dep-assetCost-error" role="alert">
                  {fieldError("assetCost")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Estimated residual value at the end of useful life." htmlFor="dep-salvageValue">
                Salvage Value ($)
              </label>
              <span className="sr-only" id="dep-salvageValue-hint">
                Estimated salvage value at end of useful life.
              </span>
              <div className={`number-input${fieldError("salvageValue") ? " has-error" : ""}`}>
                <input
                  id="dep-salvageValue"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.salvageValue}
                  aria-describedby={`dep-salvageValue-hint${fieldError("salvageValue") ? " dep-salvageValue-error" : ""}`}
                  aria-invalid={fieldError("salvageValue") ? true : undefined}
                  onChange={(e) => updateField("salvageValue", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("salvageValue") && (
                <p className="field__error" id="dep-salvageValue-error" role="alert">
                  {fieldError("salvageValue")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Expected useful life of the asset in whole years (1–100)." htmlFor="dep-usefulLifeYears">
                Useful Life (Years)
              </label>
              <span className="sr-only" id="dep-usefulLifeYears-hint">
                Useful life in whole years.
              </span>
              <div className={`number-input${fieldError("usefulLifeYears") ? " has-error" : ""}`}>
                <input
                  id="dep-usefulLifeYears"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.usefulLifeYears}
                  aria-describedby={`dep-usefulLifeYears-hint${fieldError("usefulLifeYears") ? " dep-usefulLifeYears-error" : ""}`}
                  aria-invalid={fieldError("usefulLifeYears") ? true : undefined}
                  onChange={(e) => updateField("usefulLifeYears", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yr</span>
              </div>
              {fieldError("usefulLifeYears") && (
                <p className="field__error" id="dep-usefulLifeYears-error" role="alert">
                  {fieldError("usefulLifeYears")}
                </p>
              )}
            </div>

            {form.method === "declining-balance" && (
              <div className="field">
                <label title="Acceleration factor (200% for double-declining balance, 150% for 150% DB)." htmlFor="dep-depreciationFactor">
                  Depreciation Factor (%)
                </label>
                <span className="sr-only" id="dep-depreciationFactor-hint">
                  Declining balance factor percentage, such as 200 for double declining.
                </span>
                <div className={`number-input${fieldError("depreciationFactor") ? " has-error" : ""}`}>
                  <input
                    id="dep-depreciationFactor"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.depreciationFactor}
                    aria-describedby={`dep-depreciationFactor-hint${fieldError("depreciationFactor") ? " dep-depreciationFactor-error" : ""}`}
                    aria-invalid={fieldError("depreciationFactor") ? true : undefined}
                    onChange={(e) => updateField("depreciationFactor", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("depreciationFactor") && (
                  <p className="field__error" id="dep-depreciationFactor-error" role="alert">
                    {fieldError("depreciationFactor")}
                  </p>
                )}
              </div>
            )}
          </div>

          <details className="mortgage-disclosure">
            <summary>First-year convention &amp; rounding (optional)</summary>
            <div className="input-grid">
              <div className="field">
                <label title="Convention for prorating Year 1 depreciation." htmlFor="dep-convention">
                  First-Year Convention
                </label>
                <span className="sr-only" id="dep-convention-hint">
                  Select full-year, half-year, or mid-quarter convention.
                </span>
                <div className="number-input">
                  <select
                    id="dep-convention"
                    aria-describedby="dep-convention-hint"
                    value={form.firstYearConvention}
                    onChange={(e) =>
                      updateField("firstYearConvention", e.target.value as FirstYearConvention)
                    }
                  >
                    <option value="full-year">Full Year (100%)</option>
                    <option value="half-year">Half Year (50%)</option>
                    <option value="mid-quarter">Mid-Quarter (Q4)</option>
                  </select>
                </div>
              </div>

              <div className="field">
                <label title="Round annual depreciation amounts to whole dollars." htmlFor="dep-round">
                  Round to Whole Dollars
                </label>
                <span className="sr-only" id="dep-round-hint">
                  Toggle rounding annual depreciation to whole dollars.
                </span>
                <div className="number-input">
                  <select
                    id="dep-round"
                    aria-describedby="dep-round-hint"
                    value={form.roundToDollars ? "yes" : "no"}
                    onChange={(e) => updateField("roundToDollars", e.target.value === "yes")}
                  >
                    <option value="no">Exact cents</option>
                    <option value="yes">Whole dollars</option>
                  </select>
                </div>
              </div>
            </div>
          </details>
        </div>

        <div className="calculator-workbench__result">
          <div
            className={`answer-panel${res ? " answer-panel--success" : ""}`}
            aria-live="polite"
            aria-atomic="true"
          >
            {res ? (
              <>
                <p className="answer-panel__label">YEAR 1 DEPRECIATION EXPENSE</p>
                <p className="answer-panel__value">{formatCurrency(res.firstYearDepreciation)}</p>
                <p className="formula-caption">
                  Depreciable base: <strong>{formatCurrency(res.depreciableBase)}</strong> over{" "}
                  <strong>{res.usefulLifeYears} yr</strong>
                </p>
              </>
            ) : (
              <>
                <p className="answer-panel__label">CHECK YOUR INPUT</p>
                <p className="answer-panel__error">
                  {!calculation.ok ? calculation.error : "Enter valid depreciation inputs."}
                </p>
              </>
            )}
          </div>

          {res && (
            <div className="mortgage-summary-grid">
              <div className="mortgage-stat">
                <span>Asset Cost</span>
                <strong>{formatCurrency(res.assetCost)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Salvage Value</span>
                <strong>{formatCurrency(res.salvageValue)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Total Depreciation</span>
                <strong>{formatCurrency(res.totalDepreciation)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Schedule Rows</span>
                <strong>{res.schedule.length} yr</strong>
              </div>
            </div>
          )}
        </div>
      </div>

      {res && res.schedule.length > 0 && (
        <details className="mortgage-disclosure">
          <summary>Annual depreciation schedule ({res.schedule.length} years)</summary>
          <div className="table-scroll">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th>Year</th>
                  <th>Beginning Book Value</th>
                  <th>Depreciation</th>
                  <th>% of Base</th>
                  <th>Accumulated</th>
                  <th>Ending Book Value</th>
                </tr>
              </thead>
              <tbody>
                {res.schedule.map((row) => (
                  <tr key={row.year}>
                    <td>{row.year}</td>
                    <td>{formatCurrency(row.beginningBookValue)}</td>
                    <td>{formatCurrency(row.depreciationExpense)}</td>
                    <td>{row.depreciationPercent.toFixed(2)}%</td>
                    <td>{formatCurrency(row.accumulatedDepreciation)}</td>
                    <td>{formatCurrency(row.endingBookValue)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      )}
    </section>
  );
}
