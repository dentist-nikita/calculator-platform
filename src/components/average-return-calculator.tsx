"use client";

import { useMemo, useState } from "react";
import {
  calculateAverageReturn,
  formatCurrency,
  type AverageReturnField,
  type AverageReturnInput,
  type AverageReturnMode,
  type CashFlowAction,
} from "@/lib/calculators/average-return-calculator";

const INITIAL_INPUT: AverageReturnInput = {
  mode: "periodic",
  periodicReturns: ["10", "-5", "15", "8", "12"],
  startingBalance: "5600",
  startDate: "2023-01-01",
  endingBalance: "18000",
  endDate: "2026-12-01",
  cashFlows: [
    { action: "deposit", amount: "5000", date: "2024-01-15" },
    { action: "withdraw", amount: "1500", date: "2024-06-01" },
    { action: "deposit", amount: "3800", date: "2025-01-18" },
  ],
};

export function AverageReturnCalculator() {
  const [form, setForm] = useState<AverageReturnInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateAverageReturn(form), [form]);

  function updateField<K extends keyof AverageReturnInput>(key: K, value: AverageReturnInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function updatePeriodicReturn(index: number, value: string) {
    setForm((prev) => {
      const next = [...prev.periodicReturns];
      next[index] = value;
      return { ...prev, periodicReturns: next };
    });
  }

  function addPeriod() {
    setForm((prev) => {
      if (prev.periodicReturns.length >= 20) return prev;
      return { ...prev, periodicReturns: [...prev.periodicReturns, "0"] };
    });
  }

  function removePeriod(index: number) {
    setForm((prev) => {
      if (prev.periodicReturns.length <= 1) return prev;
      return {
        ...prev,
        periodicReturns: prev.periodicReturns.filter((_, i) => i !== index),
      };
    });
  }

  function updateCashFlow(index: number, patch: Partial<{ action: CashFlowAction; amount: string; date: string }>) {
    setForm((prev) => {
      const next = [...prev.cashFlows];
      next[index] = { ...next[index], ...patch };
      return { ...prev, cashFlows: next };
    });
  }

  function addCashFlow() {
    setForm((prev) => {
      if (prev.cashFlows.length >= 10) return prev;
      return {
        ...prev,
        cashFlows: [...prev.cashFlows, { action: "deposit", amount: "", date: prev.startDate }],
      };
    });
  }

  function removeCashFlow(index: number) {
    setForm((prev) => ({
      ...prev,
      cashFlows: prev.cashFlows.filter((_, i) => i !== index),
    }));
  }

  function fieldError(key: AverageReturnField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="avg-return-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">INVESTMENT PERFORMANCE · ARITHMETIC, GEOMETRIC &amp; XIRR</p>
          <h2 id="avg-return-heading">Calculate average and cumulative investment return</h2>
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

      <div className="mode-picker" role="group" aria-label="Average return calculation mode">
        <button
          type="button"
          aria-pressed={form.mode === "periodic"}
          onClick={() => updateField("mode", "periodic" as AverageReturnMode)}
        >
          Periodic Returns (CAGR)
        </button>
        <button
          type="button"
          aria-pressed={form.mode === "cashflow"}
          onClick={() => updateField("mode", "cashflow" as AverageReturnMode)}
        >
          Cash-Flow Return (XIRR)
        </button>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          {form.mode === "periodic" ? (
            <div className="input-grid">
              {form.periodicReturns.map((val, idx) => {
                const key = `pr-${idx}` as AverageReturnField;
                const err = fieldError(key);
                return (
                  <div className="field" key={key}>
                    <label title={`Percentage return for Period ${idx + 1} (e.g., 10 or -5).`} htmlFor={`ar-${key}`}>
                      Period {idx + 1} Return (%)
                    </label>
                    <span className="sr-only" id={`ar-${key}-hint`}>
                      Return percentage for period {idx + 1}.
                    </span>
                    <div className={`number-input${err ? " has-error" : ""}`}>
                      <input
                        id={`ar-${key}`}
                        type="text"
                        inputMode="decimal"
                        maxLength={32}
                        value={val}
                        aria-describedby={`ar-${key}-hint${err ? ` ar-${key}-error` : ""}`}
                        aria-invalid={err ? true : undefined}
                        onChange={(e) => updatePeriodicReturn(idx, e.target.value)}
                      />
                      <span className="number-input__suffix" aria-hidden="true">%</span>
                      {form.periodicReturns.length > 1 && (
                        <button
                          type="button"
                          className="reset-btn"
                          onClick={() => removePeriod(idx)}
                          aria-label={`Remove Period ${idx + 1}`}
                          style={{ padding: "2px 8px", fontSize: 12 }}
                        >
                          ×
                        </button>
                      )}
                    </div>
                    {err && (
                      <p className="field__error" id={`ar-${key}-error`} role="alert">
                        {err}
                      </p>
                    )}
                  </div>
                );
              })}
              {form.periodicReturns.length < 20 && (
                <div className="field" style={{ alignSelf: "end" }}>
                  <button type="button" className="reset-btn" onClick={addPeriod}>
                    + Add Period {form.periodicReturns.length + 1}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <div className="input-grid">
                <div className="field">
                  <label title="Portfolio balance on the start date." htmlFor="ar-startingBalance">
                    Starting Balance ($)
                  </label>
                  <span className="sr-only" id="ar-startingBalance-hint">
                    Starting account balance in US dollars.
                  </span>
                  <div className={`number-input${fieldError("startingBalance") ? " has-error" : ""}`}>
                    <input
                      id="ar-startingBalance"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.startingBalance}
                      aria-describedby={`ar-startingBalance-hint${fieldError("startingBalance") ? " ar-startingBalance-error" : ""}`}
                      aria-invalid={fieldError("startingBalance") ? true : undefined}
                      onChange={(e) => updateField("startingBalance", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">$</span>
                  </div>
                  {fieldError("startingBalance") && (
                    <p className="field__error" id="ar-startingBalance-error" role="alert">
                      {fieldError("startingBalance")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Start date in YYYY-MM-DD format." htmlFor="ar-startDate">
                    Start Date
                  </label>
                  <span className="sr-only" id="ar-startDate-hint">
                    Start date in YYYY-MM-DD format.
                  </span>
                  <div className={`number-input${fieldError("startDate") ? " has-error" : ""}`}>
                    <input
                      id="ar-startDate"
                      type="date"
                      maxLength={32}
                      value={form.startDate}
                      aria-describedby={`ar-startDate-hint${fieldError("startDate") ? " ar-startDate-error" : ""}`}
                      aria-invalid={fieldError("startDate") ? true : undefined}
                      onChange={(e) => updateField("startDate", e.target.value)}
                    />
                  </div>
                  {fieldError("startDate") && (
                    <p className="field__error" id="ar-startDate-error" role="alert">
                      {fieldError("startDate")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Portfolio balance on the end date." htmlFor="ar-endingBalance">
                    Ending Balance ($)
                  </label>
                  <span className="sr-only" id="ar-endingBalance-hint">
                    Ending account balance in US dollars.
                  </span>
                  <div className={`number-input${fieldError("endingBalance") ? " has-error" : ""}`}>
                    <input
                      id="ar-endingBalance"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.endingBalance}
                      aria-describedby={`ar-endingBalance-hint${fieldError("endingBalance") ? " ar-endingBalance-error" : ""}`}
                      aria-invalid={fieldError("endingBalance") ? true : undefined}
                      onChange={(e) => updateField("endingBalance", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">$</span>
                  </div>
                  {fieldError("endingBalance") && (
                    <p className="field__error" id="ar-endingBalance-error" role="alert">
                      {fieldError("endingBalance")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="End date in YYYY-MM-DD format." htmlFor="ar-endDate">
                    End Date
                  </label>
                  <span className="sr-only" id="ar-endDate-hint">
                    End date in YYYY-MM-DD format.
                  </span>
                  <div className={`number-input${fieldError("endDate") ? " has-error" : ""}`}>
                    <input
                      id="ar-endDate"
                      type="date"
                      maxLength={32}
                      value={form.endDate}
                      aria-describedby={`ar-endDate-hint${fieldError("endDate") ? " ar-endDate-error" : ""}`}
                      aria-invalid={fieldError("endDate") ? true : undefined}
                      onChange={(e) => updateField("endDate", e.target.value)}
                    />
                  </div>
                  {fieldError("endDate") && (
                    <p className="field__error" id="ar-endDate-error" role="alert">
                      {fieldError("endDate")}
                    </p>
                  )}
                </div>
              </div>

              <details className="mortgage-disclosure">
                <summary>Deposits &amp; withdrawals ({form.cashFlows.length} entries)</summary>
                <div className="input-grid">
                  {form.cashFlows.map((cf, idx) => {
                    const amtKey = `cf-amount-${idx}` as AverageReturnField;
                    const dateKey = `cf-date-${idx}` as AverageReturnField;
                    const amtErr = fieldError(amtKey);
                    const dateErr = fieldError(dateKey);
                    return (
                      <div key={`cf-${idx}`} style={{ display: "contents" }}>
                        <div className="field">
                          <label title="Whether this cash flow is a deposit or withdrawal." htmlFor={`ar-cf-action-${idx}`}>
                            Cash Flow {idx + 1} Type
                          </label>
                          <span className="sr-only" id={`ar-cf-action-${idx}-hint`}>
                            Select deposit or withdrawal for cash flow {idx + 1}.
                          </span>
                          <div className="number-input">
                            <select
                              id={`ar-cf-action-${idx}`}
                              aria-describedby={`ar-cf-action-${idx}-hint`}
                              value={cf.action}
                              onChange={(e) =>
                                updateCashFlow(idx, { action: e.target.value as CashFlowAction })
                              }
                            >
                              <option value="deposit">Deposit</option>
                              <option value="withdraw">Withdraw</option>
                            </select>
                          </div>
                        </div>

                        <div className="field">
                          <label title="Dollar amount of the deposit or withdrawal." htmlFor={`ar-${amtKey}`}>
                            Amount ($)
                          </label>
                          <span className="sr-only" id={`ar-${amtKey}-hint`}>
                            Cash flow {idx + 1} amount in US dollars.
                          </span>
                          <div className={`number-input${amtErr ? " has-error" : ""}`}>
                            <input
                              id={`ar-${amtKey}`}
                              type="text"
                              inputMode="decimal"
                              maxLength={32}
                              value={cf.amount}
                              aria-describedby={`ar-${amtKey}-hint${amtErr ? ` ar-${amtKey}-error` : ""}`}
                              aria-invalid={amtErr ? true : undefined}
                              onChange={(e) => updateCashFlow(idx, { amount: e.target.value })}
                            />
                            <span className="number-input__suffix" aria-hidden="true">$</span>
                          </div>
                          {amtErr && (
                            <p className="field__error" id={`ar-${amtKey}-error`} role="alert">
                              {amtErr}
                            </p>
                          )}
                        </div>

                        <div className="field">
                          <label title="Date of the deposit or withdrawal." htmlFor={`ar-${dateKey}`}>
                            Date
                          </label>
                          <span className="sr-only" id={`ar-${dateKey}-hint`}>
                            Date of cash flow {idx + 1} in YYYY-MM-DD format.
                          </span>
                          <div className={`number-input${dateErr ? " has-error" : ""}`}>
                            <input
                              id={`ar-${dateKey}`}
                              type="date"
                              maxLength={32}
                              value={cf.date}
                              aria-describedby={`ar-${dateKey}-hint${dateErr ? ` ar-${dateKey}-error` : ""}`}
                              aria-invalid={dateErr ? true : undefined}
                              onChange={(e) => updateCashFlow(idx, { date: e.target.value })}
                            />
                            <button
                              type="button"
                              className="reset-btn"
                              onClick={() => removeCashFlow(idx)}
                              aria-label={`Remove cash flow ${idx + 1}`}
                              style={{ padding: "2px 8px", fontSize: 12 }}
                            >
                              ×
                            </button>
                          </div>
                          {dateErr && (
                            <p className="field__error" id={`ar-${dateKey}-error`} role="alert">
                              {dateErr}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                  {form.cashFlows.length < 10 && (
                    <div className="field" style={{ alignSelf: "end" }}>
                      <button type="button" className="reset-btn" onClick={addCashFlow}>
                        + Add Cash Flow
                      </button>
                    </div>
                  )}
                </div>
              </details>
            </>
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
                <p className="answer-panel__label">{res.primaryLabel}</p>
                <p className="answer-panel__value">{res.primaryRatePercent.toFixed(2)}%</p>
                <p className="formula-caption">
                  {res.secondaryLabel}: <strong>{res.secondaryRatePercent.toFixed(2)}%</strong> · Cumulative:{" "}
                  <strong>{res.cumulativeReturnPercent.toFixed(2)}%</strong>
                </p>
              </>
            ) : (
              <>
                <p className="answer-panel__label">CHECK YOUR INPUT</p>
                <p className="answer-panel__error">
                  {!calculation.ok ? calculation.error : "Enter valid return inputs."}
                </p>
              </>
            )}
          </div>

          {res && (
            <div className="mortgage-summary-grid">
              <div className="mortgage-stat">
                <span>{res.mode === "periodic" ? "Geometric Mean (CAGR)" : "Annualized (XIRR)"}</span>
                <strong>{res.primaryRatePercent.toFixed(2)}%</strong>
              </div>
              <div className="mortgage-stat">
                <span>{res.secondaryLabel}</span>
                <strong>{res.secondaryRatePercent.toFixed(2)}%</strong>
              </div>
              <div className="mortgage-stat">
                <span>{res.stat1Label}</span>
                <strong>{res.stat1Value}</strong>
              </div>
              <div className="mortgage-stat">
                <span>{res.stat2Label}</span>
                <strong>{res.stat2Value}</strong>
              </div>
            </div>
          )}
        </div>
      </div>

      {res && res.schedule.length > 0 && (
        <details className="mortgage-disclosure">
          <summary>Return &amp; cash flow breakdown ({res.schedule.length} entries)</summary>
          <div className="table-scroll">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th scope="col">{res.mode === "periodic" ? "Period" : "Date"}</th>
                  <th scope="col">Event</th>
                  <th scope="col">{res.mode === "periodic" ? "Return" : "Amount"}</th>
                  <th scope="col">{res.mode === "periodic" ? "Value of $10,000" : "Net Capital / Balance"}</th>
                </tr>
              </thead>
              <tbody>
                {res.schedule.map((row, i) => (
                  <tr key={`${row.label}-${i}`}>
                    <td>{row.label}</td>
                    <td>{row.detail}</td>
                    <td>{row.periodReturnOrAmount}</td>
                    <td>{formatCurrency(row.cumulativeValue)}</td>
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
