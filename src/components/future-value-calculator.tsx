"use client";

import { useMemo, useState } from "react";
import {
  calculateFutureValue,
  formatCurrency,
  type DepositTiming,
  type FutureValueField,
  type FutureValueInput,
} from "@/lib/calculators/future-value-calculator";

const INITIAL_INPUT: FutureValueInput = {
  startingAmount: "1000",
  periodicDeposit: "100",
  numberOfPeriods: "10",
  interestRate: "6",
  depositTiming: "beginning",
};

export function FutureValueCalculator() {
  const [form, setForm] = useState<FutureValueInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateFutureValue(form), [form]);

  function updateField<K extends FutureValueField>(key: K, value: FutureValueInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: FutureValueField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="fv-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">TIME VALUE OF MONEY · COMPOUND GROWTH</p>
          <h2 id="fv-heading">Project future value of a lump sum and periodic deposits</h2>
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

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label title="Starting principal invested at time 0 (PV)." htmlFor="fv-startingAmount">
                Starting Amount (PV) ($)
              </label>
              <span className="sr-only" id="fv-startingAmount-hint">
                Starting amount or present value in US dollars.
              </span>
              <div className={`number-input${fieldError("startingAmount") ? " has-error" : ""}`}>
                <input
                  id="fv-startingAmount"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.startingAmount}
                  aria-describedby={`fv-startingAmount-hint${fieldError("startingAmount") ? " fv-startingAmount-error" : ""}`}
                  aria-invalid={fieldError("startingAmount") ? true : undefined}
                  onChange={(e) => updateField("startingAmount", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("startingAmount") && (
                <p className="field__error" id="fv-startingAmount-error" role="alert">
                  {fieldError("startingAmount")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Fixed deposit added each period (PMT)." htmlFor="fv-periodicDeposit">
                Periodic Deposit (PMT) ($)
              </label>
              <span className="sr-only" id="fv-periodicDeposit-hint">
                Periodic deposit amount added each period in US dollars.
              </span>
              <div className={`number-input${fieldError("periodicDeposit") ? " has-error" : ""}`}>
                <input
                  id="fv-periodicDeposit"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.periodicDeposit}
                  aria-describedby={`fv-periodicDeposit-hint${fieldError("periodicDeposit") ? " fv-periodicDeposit-error" : ""}`}
                  aria-invalid={fieldError("periodicDeposit") ? true : undefined}
                  onChange={(e) => updateField("periodicDeposit", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("periodicDeposit") && (
                <p className="field__error" id="fv-periodicDeposit-error" role="alert">
                  {fieldError("periodicDeposit")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Total number of compounding periods (N), from 1 to 120." htmlFor="fv-numberOfPeriods">
                Number of Periods (N)
              </label>
              <span className="sr-only" id="fv-numberOfPeriods-hint">
                Number of compounding periods from 1 to 120.
              </span>
              <div className={`number-input${fieldError("numberOfPeriods") ? " has-error" : ""}`}>
                <input
                  id="fv-numberOfPeriods"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.numberOfPeriods}
                  aria-describedby={`fv-numberOfPeriods-hint${fieldError("numberOfPeriods") ? " fv-numberOfPeriods-error" : ""}`}
                  aria-invalid={fieldError("numberOfPeriods") ? true : undefined}
                  onChange={(e) => updateField("numberOfPeriods", e.target.value)}
                />
              </div>
              {fieldError("numberOfPeriods") && (
                <p className="field__error" id="fv-numberOfPeriods-error" role="alert">
                  {fieldError("numberOfPeriods")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Interest rate per compounding period (I/Y)." htmlFor="fv-interestRate">
                Interest Rate per Period (I/Y) (%)
              </label>
              <span className="sr-only" id="fv-interestRate-hint">
                Interest rate per compounding period in percent.
              </span>
              <div className={`number-input${fieldError("interestRate") ? " has-error" : ""}`}>
                <input
                  id="fv-interestRate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.interestRate}
                  aria-describedby={`fv-interestRate-hint${fieldError("interestRate") ? " fv-interestRate-error" : ""}`}
                  aria-invalid={fieldError("interestRate") ? true : undefined}
                  onChange={(e) => updateField("interestRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("interestRate") && (
                <p className="field__error" id="fv-interestRate-error" role="alert">
                  {fieldError("interestRate")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Whether periodic deposits occur at the beginning or end of each period." htmlFor="fv-depositTiming">
                Deposit Timing
              </label>
              <span className="sr-only" id="fv-depositTiming-hint">
                Select whether periodic deposits are made at the beginning or end of each period.
              </span>
              <div className="number-input">
                <select
                  id="fv-depositTiming"
                  aria-describedby="fv-depositTiming-hint"
                  value={form.depositTiming}
                  onChange={(e) => updateField("depositTiming", e.target.value as DepositTiming)}
                >
                  <option value="beginning">Beginning of period (Annuity Due)</option>
                  <option value="end">End of period (Ordinary Annuity)</option>
                </select>
              </div>
            </div>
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
                <p className="answer-panel__label">FUTURE VALUE (FV) AFTER {res.numberOfPeriods} PERIODS</p>
                <p className="answer-panel__value">{formatCurrency(res.futureValue)}</p>
                <p className="formula-caption">
                  Total principal: <strong>{formatCurrency(res.totalPrincipal)}</strong> · Interest earned:{" "}
                  <strong>{formatCurrency(res.totalInterest)}</strong>
                </p>
              </>
            ) : (
              <>
                <p className="answer-panel__label">CHECK YOUR INPUT</p>
                <p className="answer-panel__error">
                  {!calculation.ok ? calculation.error : "Enter valid future value inputs."}
                </p>
              </>
            )}
          </div>

          {res && (
            <div className="mortgage-summary-grid">
              <div className="mortgage-stat">
                <span>Starting Amount (PV)</span>
                <strong>{formatCurrency(res.startingAmount)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Total Periodic Deposits</span>
                <strong>{formatCurrency(res.totalDeposits)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>FV of Starting Amount</span>
                <strong>{formatCurrency(res.pvFutureValue)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>FV of Deposits</span>
                <strong>{formatCurrency(res.pmtFutureValue)}</strong>
              </div>
            </div>
          )}
        </div>
      </div>

      {res && res.schedule.length > 0 && (
        <details className="mortgage-disclosure">
          <summary>Period-by-period growth schedule ({res.schedule.length} periods)</summary>
          <div className="table-scroll">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th scope="col">Period</th>
                  <th scope="col">Starting Balance</th>
                  <th scope="col">Deposit</th>
                  <th scope="col">Interest</th>
                  <th scope="col">Ending Balance</th>
                </tr>
              </thead>
              <tbody>
                {res.schedule.map((row) => (
                  <tr key={row.period}>
                    <td>{row.period}</td>
                    <td>{formatCurrency(row.startingBalance)}</td>
                    <td>{formatCurrency(row.deposit)}</td>
                    <td>{formatCurrency(row.interestEarned)}</td>
                    <td>{formatCurrency(row.endingBalance)}</td>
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
