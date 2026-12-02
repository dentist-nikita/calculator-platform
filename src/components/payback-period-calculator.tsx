"use client";

import { useMemo, useState } from "react";
import {
  calculatePaybackPeriod,
  formatCurrency,
  type CashFlowDirection,
  type PaybackField,
  type PaybackInput,
  type PaybackMode,
} from "@/lib/calculators/payback-period-calculator";

const INITIAL_INPUT: PaybackInput = {
  mode: "fixed",
  initialInvestment: "100000",
  annualCashFlow: "30000",
  cashFlowChangeDirection: "increase",
  cashFlowChangeRate: "5",
  years: "5",
  discountRate: "10",
  irregularCashFlows: ["5000", "25000", "35000", "40000", "30000", "10000"],
};

function formatYears(years: number | null, totalYears: number): string {
  if (years === null) return `Not recovered (${totalYears} yr)`;
  return `${years.toFixed(2)} yr`;
}

export function PaybackPeriodCalculator() {
  const [form, setForm] = useState<PaybackInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculatePaybackPeriod(form), [form]);

  function updateField<K extends keyof PaybackInput>(key: K, value: PaybackInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function updateIrregularRow(index: number, value: string) {
    setForm((prev) => {
      const next = [...prev.irregularCashFlows];
      next[index] = value;
      return { ...prev, irregularCashFlows: next };
    });
  }

  function addYear() {
    setForm((prev) => {
      if (prev.irregularCashFlows.length >= 20) return prev;
      return { ...prev, irregularCashFlows: [...prev.irregularCashFlows, "0"] };
    });
  }

  function removeYear(index: number) {
    setForm((prev) => {
      if (prev.irregularCashFlows.length <= 1) return prev;
      return {
        ...prev,
        irregularCashFlows: prev.irregularCashFlows.filter((_, i) => i !== index),
      };
    });
  }

  function fieldError(key: PaybackField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="payback-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">CAPITAL BUDGETING · SIMPLE &amp; DISCOUNTED PAYBACK</p>
          <h2 id="payback-heading">Calculate investment payback period and NPV</h2>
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

      <div className="mode-picker" role="group" aria-label="Cash flow mode">
        <button
          type="button"
          aria-pressed={form.mode === "fixed"}
          onClick={() => updateField("mode", "fixed" as PaybackMode)}
        >
          Fixed / Growing Cash Flow
        </button>
        <button
          type="button"
          aria-pressed={form.mode === "irregular"}
          onClick={() => updateField("mode", "irregular" as PaybackMode)}
        >
          Irregular Annual Cash Flows
        </button>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label title="Upfront capital outlay at Year 0." htmlFor="pb-initialInvestment">
                Initial Investment ($)
              </label>
              <span className="sr-only" id="pb-initialInvestment-hint">
                Initial upfront investment in US dollars.
              </span>
              <div className={`number-input${fieldError("initialInvestment") ? " has-error" : ""}`}>
                <input
                  id="pb-initialInvestment"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.initialInvestment}
                  aria-describedby={`pb-initialInvestment-hint${fieldError("initialInvestment") ? " pb-initialInvestment-error" : ""}`}
                  aria-invalid={fieldError("initialInvestment") ? true : undefined}
                  onChange={(e) => updateField("initialInvestment", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("initialInvestment") && (
                <p className="field__error" id="pb-initialInvestment-error" role="alert">
                  {fieldError("initialInvestment")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Annual discount rate (cost of capital) used for discounted payback and NPV." htmlFor="pb-discountRate">
                Discount Rate (%)
              </label>
              <span className="sr-only" id="pb-discountRate-hint">
                Annual discount rate percentage for discounted payback and NPV.
              </span>
              <div className={`number-input${fieldError("discountRate") ? " has-error" : ""}`}>
                <input
                  id="pb-discountRate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.discountRate}
                  aria-describedby={`pb-discountRate-hint${fieldError("discountRate") ? " pb-discountRate-error" : ""}`}
                  aria-invalid={fieldError("discountRate") ? true : undefined}
                  onChange={(e) => updateField("discountRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("discountRate") && (
                <p className="field__error" id="pb-discountRate-error" role="alert">
                  {fieldError("discountRate")}
                </p>
              )}
            </div>

            {form.mode === "fixed" && (
              <>
                <div className="field">
                  <label title="Year 1 net cash inflow generated by the project." htmlFor="pb-annualCashFlow">
                    Year 1 Cash Flow ($)
                  </label>
                  <span className="sr-only" id="pb-annualCashFlow-hint">
                    Year 1 annual cash flow in US dollars.
                  </span>
                  <div className={`number-input${fieldError("annualCashFlow") ? " has-error" : ""}`}>
                    <input
                      id="pb-annualCashFlow"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.annualCashFlow}
                      aria-describedby={`pb-annualCashFlow-hint${fieldError("annualCashFlow") ? " pb-annualCashFlow-error" : ""}`}
                      aria-invalid={fieldError("annualCashFlow") ? true : undefined}
                      onChange={(e) => updateField("annualCashFlow", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">$</span>
                  </div>
                  {fieldError("annualCashFlow") && (
                    <p className="field__error" id="pb-annualCashFlow-error" role="alert">
                      {fieldError("annualCashFlow")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Total project lifespan in years (1 to 50)." htmlFor="pb-years">
                    Project Lifespan (Years)
                  </label>
                  <span className="sr-only" id="pb-years-hint">
                    Number of years of project cash flows from 1 to 50.
                  </span>
                  <div className={`number-input${fieldError("years") ? " has-error" : ""}`}>
                    <input
                      id="pb-years"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.years}
                      aria-describedby={`pb-years-hint${fieldError("years") ? " pb-years-error" : ""}`}
                      aria-invalid={fieldError("years") ? true : undefined}
                      onChange={(e) => updateField("years", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">yr</span>
                  </div>
                  {fieldError("years") && (
                    <p className="field__error" id="pb-years-error" role="alert">
                      {fieldError("years")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Whether annual cash flow increases or decreases each year." htmlFor="pb-cashFlowChangeDirection">
                    Annual Cash Flow Trend
                  </label>
                  <span className="sr-only" id="pb-cashFlowChangeDirection-hint">
                    Select whether annual cash flow increases or decreases each year.
                  </span>
                  <div className="number-input">
                    <select
                      id="pb-cashFlowChangeDirection"
                      aria-describedby="pb-cashFlowChangeDirection-hint"
                      value={form.cashFlowChangeDirection}
                      onChange={(e) =>
                        updateField("cashFlowChangeDirection", e.target.value as CashFlowDirection)
                      }
                    >
                      <option value="increase">Increase / year</option>
                      <option value="decrease">Decrease / year</option>
                    </select>
                  </div>
                </div>

                <div className="field">
                  <label title="Annual percentage change in cash flow after Year 1." htmlFor="pb-cashFlowChangeRate">
                    Annual Change Rate (%)
                  </label>
                  <span className="sr-only" id="pb-cashFlowChangeRate-hint">
                    Annual percentage increase or decrease in cash flow.
                  </span>
                  <div className={`number-input${fieldError("cashFlowChangeRate") ? " has-error" : ""}`}>
                    <input
                      id="pb-cashFlowChangeRate"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.cashFlowChangeRate}
                      aria-describedby={`pb-cashFlowChangeRate-hint${fieldError("cashFlowChangeRate") ? " pb-cashFlowChangeRate-error" : ""}`}
                      aria-invalid={fieldError("cashFlowChangeRate") ? true : undefined}
                      onChange={(e) => updateField("cashFlowChangeRate", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">%</span>
                  </div>
                  {fieldError("cashFlowChangeRate") && (
                    <p className="field__error" id="pb-cashFlowChangeRate-error" role="alert">
                      {fieldError("cashFlowChangeRate")}
                    </p>
                  )}
                </div>
              </>
            )}
          </div>

          {form.mode === "irregular" && (
            <div className="input-grid" style={{ marginTop: 12 }}>
              {form.irregularCashFlows.map((val, idx) => {
                const key = `cf-${idx}` as PaybackField;
                const err = fieldError(key);
                return (
                  <div className="field" key={key}>
                    <label title={`Net cash flow in Year ${idx + 1} (negative for outflows).`} htmlFor={`pb-${key}`}>
                      Year {idx + 1} ($)
                    </label>
                    <span className="sr-only" id={`pb-${key}-hint`}>
                      Net cash flow for Year {idx + 1} in US dollars.
                    </span>
                    <div className={`number-input${err ? " has-error" : ""}`}>
                      <input
                        id={`pb-${key}`}
                        type="text"
                        inputMode="decimal"
                        maxLength={32}
                        value={val}
                        aria-describedby={`pb-${key}-hint${err ? ` pb-${key}-error` : ""}`}
                        aria-invalid={err ? true : undefined}
                        onChange={(e) => updateIrregularRow(idx, e.target.value)}
                      />
                      {form.irregularCashFlows.length > 1 && (
                        <button
                          type="button"
                          className="reset-btn"
                          onClick={() => removeYear(idx)}
                          aria-label={`Remove Year ${idx + 1}`}
                          style={{ padding: "2px 8px", fontSize: 12 }}
                        >
                          ×
                        </button>
                      )}
                    </div>
                    {err && (
                      <p className="field__error" id={`pb-${key}-error`} role="alert">
                        {err}
                      </p>
                    )}
                  </div>
                );
              })}
              {form.irregularCashFlows.length < 20 && (
                <div className="field" style={{ alignSelf: "end" }}>
                  <button type="button" className="reset-btn" onClick={addYear}>
                    + Add Year {form.irregularCashFlows.length + 1}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="calculator-workbench__result">
          <div
            className={`answer-panel${res ? " answer-panel--success" : ""}`}
            aria-live="polite"
            aria-atomic="true"
          >
            {res ? (
              <>
                <p className="answer-panel__label">SIMPLE PAYBACK PERIOD</p>
                <p className="answer-panel__value">
                  {formatYears(res.paybackPeriodYears, res.years)}
                </p>
                <p className="formula-caption">
                  Discounted payback:{" "}
                  <strong>{formatYears(res.discountedPaybackPeriodYears, res.years)}</strong> · NPV:{" "}
                  <strong>{formatCurrency(res.npv)}</strong>
                </p>
              </>
            ) : (
              <>
                <p className="answer-panel__label">CHECK YOUR INPUT</p>
                <p className="answer-panel__error">
                  {!calculation.ok ? calculation.error : "Enter valid payback inputs."}
                </p>
              </>
            )}
          </div>

          {res && (
            <div className="mortgage-summary-grid">
              <div className="mortgage-stat">
                <span>Total Cash Inflow</span>
                <strong>{formatCurrency(res.totalCashInflow)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Net Profit</span>
                <strong>{formatCurrency(res.netProfit)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>NPV (@ {res.discountRate}%)</span>
                <strong>{formatCurrency(res.npv)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Total ROI</span>
                <strong>{res.roiPercent.toFixed(1)}%</strong>
              </div>
            </div>
          )}
        </div>
      </div>

      {res && res.schedule.length > 0 && (
        <details className="mortgage-disclosure">
          <summary>Cash flow &amp; payback schedule ({res.schedule.length} years)</summary>
          <div className="table-scroll">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th scope="col">Year</th>
                  <th scope="col">Cash Flow</th>
                  <th scope="col">Cumulative Cash Flow</th>
                  <th scope="col">Discounted Cash Flow</th>
                  <th scope="col">Cumulative Discounted</th>
                </tr>
              </thead>
              <tbody>
                {res.schedule.map((row) => (
                  <tr key={row.year}>
                    <td>Year {row.year}</td>
                    <td>{formatCurrency(row.cashFlow)}</td>
                    <td>{formatCurrency(row.cumulativeCashFlow)}</td>
                    <td>{formatCurrency(row.discountedCashFlow)}</td>
                    <td>{formatCurrency(row.cumulativeDiscountedCashFlow)}</td>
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
