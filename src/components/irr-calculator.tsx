"use client";

import { useMemo, useState } from "react";
import {
  calculateIrr,
  formatCurrency,
  type IrrField,
  type IrrFrequency,
  type IrrInput,
  type IrrMode,
  type IrrRecurringType,
  type IrrTiming,
} from "@/lib/calculators/irr-calculator";

const INITIAL_INPUT: IrrInput = {
  mode: "irregular",
  initialInvestment: "50000",
  irregularCashFlows: ["-10000", "30000", "50000"],
  discountRate: "8",
  holdingYears: "2",
  holdingMonths: "6",
  endingBalance: "15000",
  recurringType: "withdraw",
  recurringAmount: "100",
  recurringFrequency: "monthly",
  recurringTiming: "end",
};

export function IrrCalculator() {
  const [form, setForm] = useState<IrrInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateIrr(form), [form]);

  function updateField<K extends keyof IrrInput>(key: K, value: IrrInput[K]) {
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

  function fieldError(key: IrrField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="irr-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">INTERNAL RATE OF RETURN · IRR &amp; NPV</p>
          <h2 id="irr-heading">Calculate annualized Internal Rate of Return (IRR)</h2>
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

      <div className="mode-picker" role="group" aria-label="IRR cash flow mode">
        <button
          type="button"
          aria-pressed={form.mode === "irregular"}
          onClick={() => updateField("mode", "irregular" as IrrMode)}
        >
          Irregular Cash Flows
        </button>
        <button
          type="button"
          aria-pressed={form.mode === "fixed"}
          onClick={() => updateField("mode", "fixed" as IrrMode)}
        >
          Fixed Recurring Cash Flow
        </button>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label title="Initial capital invested at Year 0." htmlFor="irr-initialInvestment">
                Initial Investment ($)
              </label>
              <span className="sr-only" id="irr-initialInvestment-hint">
                Initial upfront investment in US dollars.
              </span>
              <div className={`number-input${fieldError("initialInvestment") ? " has-error" : ""}`}>
                <input
                  id="irr-initialInvestment"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.initialInvestment}
                  aria-describedby={`irr-initialInvestment-hint${fieldError("initialInvestment") ? " irr-initialInvestment-error" : ""}`}
                  aria-invalid={fieldError("initialInvestment") ? true : undefined}
                  onChange={(e) => updateField("initialInvestment", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("initialInvestment") && (
                <p className="field__error" id="irr-initialInvestment-error" role="alert">
                  {fieldError("initialInvestment")}
                </p>
              )}
            </div>

            {form.mode === "fixed" && (
              <>
                <div className="field">
                  <label title="Final portfolio or investment balance at the end of the holding period." htmlFor="irr-endingBalance">
                    Ending Balance ($)
                  </label>
                  <span className="sr-only" id="irr-endingBalance-hint">
                    Final ending balance in US dollars.
                  </span>
                  <div className={`number-input${fieldError("endingBalance") ? " has-error" : ""}`}>
                    <input
                      id="irr-endingBalance"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.endingBalance}
                      aria-describedby={`irr-endingBalance-hint${fieldError("endingBalance") ? " irr-endingBalance-error" : ""}`}
                      aria-invalid={fieldError("endingBalance") ? true : undefined}
                      onChange={(e) => updateField("endingBalance", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">$</span>
                  </div>
                  {fieldError("endingBalance") && (
                    <p className="field__error" id="irr-endingBalance-error" role="alert">
                      {fieldError("endingBalance")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Whole years in the holding period." htmlFor="irr-holdingYears">
                    Holding (Years)
                  </label>
                  <span className="sr-only" id="irr-holdingYears-hint">
                    Holding period in whole years.
                  </span>
                  <div className={`number-input${fieldError("holdingYears") ? " has-error" : ""}`}>
                    <input
                      id="irr-holdingYears"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.holdingYears}
                      aria-describedby={`irr-holdingYears-hint${fieldError("holdingYears") ? " irr-holdingYears-error" : ""}`}
                      aria-invalid={fieldError("holdingYears") ? true : undefined}
                      onChange={(e) => updateField("holdingYears", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">yr</span>
                  </div>
                  {fieldError("holdingYears") && (
                    <p className="field__error" id="irr-holdingYears-error" role="alert">
                      {fieldError("holdingYears")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Additional months beyond whole years (0 to 11)." htmlFor="irr-holdingMonths">
                    Holding (Months)
                  </label>
                  <span className="sr-only" id="irr-holdingMonths-hint">
                    Additional holding period in months from 0 to 11.
                  </span>
                  <div className={`number-input${fieldError("holdingMonths") ? " has-error" : ""}`}>
                    <input
                      id="irr-holdingMonths"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.holdingMonths}
                      aria-describedby={`irr-holdingMonths-hint${fieldError("holdingMonths") ? " irr-holdingMonths-error" : ""}`}
                      aria-invalid={fieldError("holdingMonths") ? true : undefined}
                      onChange={(e) => updateField("holdingMonths", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">mo</span>
                  </div>
                  {fieldError("holdingMonths") && (
                    <p className="field__error" id="irr-holdingMonths-error" role="alert">
                      {fieldError("holdingMonths")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Whether recurring cash flows are additional deposits or withdrawals." htmlFor="irr-recurringType">
                    Recurring Cash Flow Type
                  </label>
                  <span className="sr-only" id="irr-recurringType-hint">
                    Select whether recurring cash flows are deposits or withdrawals.
                  </span>
                  <div className="number-input">
                    <select
                      id="irr-recurringType"
                      aria-describedby="irr-recurringType-hint"
                      value={form.recurringType}
                      onChange={(e) => updateField("recurringType", e.target.value as IrrRecurringType)}
                    >
                      <option value="withdraw">Withdraw</option>
                      <option value="deposit">Deposit</option>
                    </select>
                  </div>
                </div>

                <div className="field">
                  <label title="Dollar amount deposited or withdrawn each recurring period." htmlFor="irr-recurringAmount">
                    Recurring Amount ($)
                  </label>
                  <span className="sr-only" id="irr-recurringAmount-hint">
                    Recurring cash flow amount in US dollars.
                  </span>
                  <div className={`number-input${fieldError("recurringAmount") ? " has-error" : ""}`}>
                    <input
                      id="irr-recurringAmount"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.recurringAmount}
                      aria-describedby={`irr-recurringAmount-hint${fieldError("recurringAmount") ? " irr-recurringAmount-error" : ""}`}
                      aria-invalid={fieldError("recurringAmount") ? true : undefined}
                      onChange={(e) => updateField("recurringAmount", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">$</span>
                  </div>
                  {fieldError("recurringAmount") && (
                    <p className="field__error" id="irr-recurringAmount-error" role="alert">
                      {fieldError("recurringAmount")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Frequency of recurring deposits or withdrawals." htmlFor="irr-recurringFrequency">
                    Frequency
                  </label>
                  <span className="sr-only" id="irr-recurringFrequency-hint">
                    Frequency of recurring cash flows.
                  </span>
                  <div className="number-input">
                    <select
                      id="irr-recurringFrequency"
                      aria-describedby="irr-recurringFrequency-hint"
                      value={form.recurringFrequency}
                      onChange={(e) => updateField("recurringFrequency", e.target.value as IrrFrequency)}
                    >
                      <option value="monthly">Monthly</option>
                      <option value="quarterly">Quarterly</option>
                      <option value="semiannually">Semiannually</option>
                      <option value="annually">Annually</option>
                    </select>
                  </div>
                </div>

                <div className="field">
                  <label title="Whether recurring cash flows occur at the beginning or end of each period." htmlFor="irr-recurringTiming">
                    Timing
                  </label>
                  <span className="sr-only" id="irr-recurringTiming-hint">
                    Select whether recurring cash flows occur at the beginning or end of each period.
                  </span>
                  <div className="number-input">
                    <select
                      id="irr-recurringTiming"
                      aria-describedby="irr-recurringTiming-hint"
                      value={form.recurringTiming}
                      onChange={(e) => updateField("recurringTiming", e.target.value as IrrTiming)}
                    >
                      <option value="end">End of period</option>
                      <option value="beginning">Beginning of period</option>
                    </select>
                  </div>
                </div>
              </>
            )}
          </div>

          {form.mode === "irregular" && (
            <div className="input-grid" style={{ marginTop: 12 }}>
              {form.irregularCashFlows.map((val, idx) => {
                const key = `cf-${idx}` as IrrField;
                const err = fieldError(key);
                return (
                  <div className="field" key={key}>
                    <label title={`Net cash flow in Year ${idx + 1} (negative for outflows).`} htmlFor={`irr-${key}`}>
                      Year {idx + 1} ($)
                    </label>
                    <span className="sr-only" id={`irr-${key}-hint`}>
                      Net cash flow for Year {idx + 1} in US dollars.
                    </span>
                    <div className={`number-input${err ? " has-error" : ""}`}>
                      <input
                        id={`irr-${key}`}
                        type="text"
                        inputMode="decimal"
                        maxLength={32}
                        value={val}
                        aria-describedby={`irr-${key}-hint${err ? ` irr-${key}-error` : ""}`}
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
                      <p className="field__error" id={`irr-${key}-error`} role="alert">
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

          <details className="mortgage-disclosure">
            <summary>Hurdle / discount rate for NPV comparison (optional)</summary>
            <div className="input-grid">
              <div className="field">
                <label title="Annual discount rate used to compute Net Present Value (NPV) alongside IRR." htmlFor="irr-discountRate">
                  Discount Rate (%)
                </label>
                <span className="sr-only" id="irr-discountRate-hint">
                  Annual discount rate percentage for NPV comparison.
                </span>
                <div className={`number-input${fieldError("discountRate") ? " has-error" : ""}`}>
                  <input
                    id="irr-discountRate"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.discountRate}
                    aria-describedby={`irr-discountRate-hint${fieldError("discountRate") ? " irr-discountRate-error" : ""}`}
                    aria-invalid={fieldError("discountRate") ? true : undefined}
                    onChange={(e) => updateField("discountRate", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("discountRate") && (
                  <p className="field__error" id="irr-discountRate-error" role="alert">
                    {fieldError("discountRate")}
                  </p>
                )}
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
                <p className="answer-panel__label">INTERNAL RATE OF RETURN (IRR)</p>
                <p className="answer-panel__value">{res.irrPercent.toFixed(2)}%</p>
                <p className="formula-caption">
                  Net profit: <strong>{formatCurrency(res.netProfit)}</strong> · NPV @{" "}
                  {res.discountRate}%: <strong>{formatCurrency(res.npvAtDiscountRate)}</strong>
                </p>
              </>
            ) : (
              <>
                <p className="answer-panel__label">CHECK YOUR INPUT</p>
                <p className="answer-panel__error">
                  {!calculation.ok ? calculation.error : "Enter valid IRR inputs."}
                </p>
              </>
            )}
          </div>

          {res && (
            <div className="mortgage-summary-grid">
              <div className="mortgage-stat">
                <span>Total Inflows</span>
                <strong>{formatCurrency(res.totalCashInflows)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Total Outflows</span>
                <strong>{formatCurrency(res.totalCashOutflows)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Net Profit</span>
                <strong>{formatCurrency(res.netProfit)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>NPV (@ {res.discountRate}%)</span>
                <strong>{formatCurrency(res.npvAtDiscountRate)}</strong>
              </div>
            </div>
          )}
        </div>
      </div>

      {res && res.schedule.length > 0 && (
        <details className="mortgage-disclosure">
          <summary>Cash flow &amp; PV breakdown ({res.schedule.length} entries)</summary>
          <div className="table-scroll">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th scope="col">Period</th>
                  <th scope="col">Cash Flow</th>
                  <th scope="col">PV at Solved IRR</th>
                  <th scope="col">Cumulative Cash Flow</th>
                </tr>
              </thead>
              <tbody>
                {res.schedule.map((row) => (
                  <tr key={row.periodLabel}>
                    <td>{row.periodLabel}</td>
                    <td>{formatCurrency(row.cashFlow)}</td>
                    <td>{formatCurrency(row.discountedCashFlow)}</td>
                    <td>{formatCurrency(row.cumulativeCashFlow)}</td>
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
