"use client";

import { useMemo, useState } from "react";
import {
  calculatePresentValue,
  formatCurrency,
  type PresentValueField,
  type PresentValueInput,
  type PresentValueMode,
  type PresentValueTiming,
} from "@/lib/calculators/present-value-calculator";

const INITIAL_INPUT: PresentValueInput = {
  mode: "lump-sum",
  futureValue: "1000",
  periodicDeposit: "100",
  numberOfPeriods: "10",
  interestRate: "6",
  depositTiming: "beginning",
};

export function PresentValueCalculator() {
  const [form, setForm] = useState<PresentValueInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculatePresentValue(form), [form]);

  function updateField<K extends PresentValueField>(key: K, value: PresentValueInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: PresentValueField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="pv-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">TIME VALUE OF MONEY · DISCOUNTED VALUE</p>
          <h2 id="pv-heading">Calculate present value of future cash flows</h2>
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

      <div className="mode-picker" role="group" aria-label="Present value calculation mode">
        <button
          type="button"
          aria-pressed={form.mode === "lump-sum"}
          onClick={() => updateField("mode", "lump-sum" as PresentValueMode)}
        >
          Future Lump Sum
        </button>
        <button
          type="button"
          aria-pressed={form.mode === "annuity"}
          onClick={() => updateField("mode", "annuity" as PresentValueMode)}
        >
          Periodic Deposits
        </button>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            {form.mode === "lump-sum" ? (
              <div className="field">
                <label title="Target future dollar amount to discount back to today (FV)." htmlFor="pv-futureValue">
                  Future Value (FV) ($)
                </label>
                <span className="sr-only" id="pv-futureValue-hint">
                  Future value amount in US dollars.
                </span>
                <div className={`number-input${fieldError("futureValue") ? " has-error" : ""}`}>
                  <input
                    id="pv-futureValue"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.futureValue}
                    aria-describedby={`pv-futureValue-hint${fieldError("futureValue") ? " pv-futureValue-error" : ""}`}
                    aria-invalid={fieldError("futureValue") ? true : undefined}
                    onChange={(e) => updateField("futureValue", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("futureValue") && (
                  <p className="field__error" id="pv-futureValue-error" role="alert">
                    {fieldError("futureValue")}
                  </p>
                )}
              </div>
            ) : (
              <div className="field">
                <label title="Fixed payment or deposit received/paid each period (PMT)." htmlFor="pv-periodicDeposit">
                  Periodic Deposit (PMT) ($)
                </label>
                <span className="sr-only" id="pv-periodicDeposit-hint">
                  Periodic payment or deposit in US dollars.
                </span>
                <div className={`number-input${fieldError("periodicDeposit") ? " has-error" : ""}`}>
                  <input
                    id="pv-periodicDeposit"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.periodicDeposit}
                    aria-describedby={`pv-periodicDeposit-hint${fieldError("periodicDeposit") ? " pv-periodicDeposit-error" : ""}`}
                    aria-invalid={fieldError("periodicDeposit") ? true : undefined}
                    onChange={(e) => updateField("periodicDeposit", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("periodicDeposit") && (
                  <p className="field__error" id="pv-periodicDeposit-error" role="alert">
                    {fieldError("periodicDeposit")}
                  </p>
                )}
              </div>
            )}

            <div className="field">
              <label title="Total number of discounting periods (N), from 1 to 120." htmlFor="pv-numberOfPeriods">
                Number of Periods (N)
              </label>
              <span className="sr-only" id="pv-numberOfPeriods-hint">
                Number of discounting periods from 1 to 120.
              </span>
              <div className={`number-input${fieldError("numberOfPeriods") ? " has-error" : ""}`}>
                <input
                  id="pv-numberOfPeriods"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.numberOfPeriods}
                  aria-describedby={`pv-numberOfPeriods-hint${fieldError("numberOfPeriods") ? " pv-numberOfPeriods-error" : ""}`}
                  aria-invalid={fieldError("numberOfPeriods") ? true : undefined}
                  onChange={(e) => updateField("numberOfPeriods", e.target.value)}
                />
              </div>
              {fieldError("numberOfPeriods") && (
                <p className="field__error" id="pv-numberOfPeriods-error" role="alert">
                  {fieldError("numberOfPeriods")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Discount rate or interest rate per period (I/Y)." htmlFor="pv-interestRate">
                Discount Rate (I/Y) (%)
              </label>
              <span className="sr-only" id="pv-interestRate-hint">
                Discount rate per period in percent.
              </span>
              <div className={`number-input${fieldError("interestRate") ? " has-error" : ""}`}>
                <input
                  id="pv-interestRate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.interestRate}
                  aria-describedby={`pv-interestRate-hint${fieldError("interestRate") ? " pv-interestRate-error" : ""}`}
                  aria-invalid={fieldError("interestRate") ? true : undefined}
                  onChange={(e) => updateField("interestRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("interestRate") && (
                <p className="field__error" id="pv-interestRate-error" role="alert">
                  {fieldError("interestRate")}
                </p>
              )}
            </div>

            {form.mode === "annuity" && (
              <div className="field">
                <label title="Whether periodic cash flows occur at the beginning or end of each period." htmlFor="pv-depositTiming">
                  Payment Timing
                </label>
                <span className="sr-only" id="pv-depositTiming-hint">
                  Select whether periodic payments occur at the beginning or end of each period.
                </span>
                <div className="number-input">
                  <select
                    id="pv-depositTiming"
                    aria-describedby="pv-depositTiming-hint"
                    value={form.depositTiming}
                    onChange={(e) => updateField("depositTiming", e.target.value as PresentValueTiming)}
                  >
                    <option value="beginning">Beginning of period (Annuity Due)</option>
                    <option value="end">End of period (Ordinary Annuity)</option>
                  </select>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="calculator-workbench__result">
          <div
            className={`answer-panel${res ? " answer-panel--success" : ""}`}
            aria-live="polite"
            aria-atomic="true"
          >
            {res ? (
              <>
                <p className="answer-panel__label">
                  {res.mode === "lump-sum" ? "PRESENT VALUE OF LUMP SUM" : "PRESENT VALUE OF DEPOSITS"}
                </p>
                <p className="answer-panel__value">{formatCurrency(res.presentValue)}</p>
                <p className="formula-caption">
                  Future total: <strong>{formatCurrency(res.totalFutureCashFlow)}</strong> · Total discount:{" "}
                  <strong>{formatCurrency(res.totalDiscount)}</strong>
                </p>
              </>
            ) : (
              <>
                <p className="answer-panel__label">CHECK YOUR INPUT</p>
                <p className="answer-panel__error">
                  {!calculation.ok ? calculation.error : "Enter valid present value inputs."}
                </p>
              </>
            )}
          </div>

          {res && (
            <div className="mortgage-summary-grid">
              <div className="mortgage-stat">
                <span>Present Value (PV)</span>
                <strong>{formatCurrency(res.presentValue)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Total Future Cash Flow</span>
                <strong>{formatCurrency(res.totalFutureCashFlow)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Time-Value Discount</span>
                <strong>{formatCurrency(res.totalDiscount)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Periods · Rate</span>
                <strong>
                  {res.numberOfPeriods} @ {res.interestRate}%
                </strong>
              </div>
            </div>
          )}
        </div>
      </div>

      {res && res.schedule.length > 0 && (
        <details className="mortgage-disclosure">
          <summary>Discounting schedule ({res.schedule.length} periods)</summary>
          <div className="table-scroll">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th scope="col">Period</th>
                  <th scope="col">Cash Flow</th>
                  <th scope="col">Discount Factor</th>
                  <th scope="col">{res.mode === "lump-sum" ? "Value at Period" : "Payment PV"}</th>
                  <th scope="col">Cumulative PV</th>
                </tr>
              </thead>
              <tbody>
                {res.schedule.map((row) => (
                  <tr key={row.period}>
                    <td>{row.period}</td>
                    <td>{formatCurrency(row.cashFlow)}</td>
                    <td>{row.discountFactor.toFixed(6)}</td>
                    <td>{formatCurrency(row.presentValue)}</td>
                    <td>{formatCurrency(row.cumulativePresentValue)}</td>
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
