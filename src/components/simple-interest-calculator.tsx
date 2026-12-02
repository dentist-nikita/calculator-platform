"use client";

import { useMemo, useState } from "react";
import {
  calculateSimpleInterest,
  formatCurrency,
  type RatePeriod,
  type SimpleInterestField,
  type SimpleInterestInput,
  type SimpleInterestSolveFor,
  type TermUnit,
} from "@/lib/calculators/simple-interest-calculator";

const INITIAL_FORM: SimpleInterestInput = {
  solveFor: "balance",
  balance: "30000",
  principal: "20000",
  rate: "3",
  ratePeriod: "year",
  term: "10",
  termUnit: "years",
};

const SOLVE_LABELS: Record<SimpleInterestSolveFor, string> = {
  balance: "End Balance",
  principal: "Principal",
  rate: "Interest Rate",
  term: "Term",
};

export function SimpleInterestCalculator() {
  const [form, setForm] = useState<SimpleInterestInput>(INITIAL_FORM);
  const calc = useMemo(() => calculateSimpleInterest(form), [form]);

  function updateField<K extends SimpleInterestField>(key: K, value: SimpleInterestInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: SimpleInterestField): string | undefined {
    return !calc.ok && calc.field === key ? calc.error : undefined;
  }

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="simple-interest-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">INTEREST TOOL · SIMPLE INTEREST</p>
          <h2 id="simple-interest-heading">Solve for {SOLVE_LABELS[form.solveFor]}</h2>
        </div>
        <div className="calculator-card__actions">
          <span className="local-badge">
            <span aria-hidden="true">●</span> Calculated on this device
          </span>
          <button type="button" className="reset-btn" onClick={() => setForm(INITIAL_FORM)}>
            Reset defaults
          </button>
        </div>
      </div>

      <div className="mode-picker" role="group" aria-label="Variable to solve for">
        {(Object.keys(SOLVE_LABELS) as SimpleInterestSolveFor[]).map((key) => (
          <button
            key={key}
            type="button"
            className={`mode-picker__button${form.solveFor === key ? " is-active" : ""}`}
            aria-pressed={form.solveFor === key}
            onClick={() => updateField("solveFor", key)}
          >
            {SOLVE_LABELS[key]}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            {form.solveFor !== "principal" && (
              <div className="field">
                <label title="Starting principal amount ($0 to $100,000,000)." htmlFor="si-principal">
                  Principal ($)
                </label>
                <span className="sr-only" id="si-principal-hint">
                  Starting principal amount ($0 to $100,000,000).
                </span>
                <div className={`number-input${fieldError("principal") ? " has-error" : ""}`}>
                  <input
                    id="si-principal"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.principal}
                    aria-describedby={`si-principal-hint${fieldError("principal") ? " si-principal-error" : ""}`}
                    aria-invalid={fieldError("principal") ? true : undefined}
                    onChange={(e) => updateField("principal", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("principal") && (
                  <p className="field__error" id="si-principal-error" role="alert">
                    {fieldError("principal")}
                  </p>
                )}
              </div>
            )}

            {form.solveFor !== "balance" && (
              <div className="field">
                <label title="Target ending balance ($0 to $1,000,000,000)." htmlFor="si-balance">
                  End Balance ($)
                </label>
                <span className="sr-only" id="si-balance-hint">
                  Target ending balance ($0 to $1,000,000,000).
                </span>
                <div className={`number-input${fieldError("balance") ? " has-error" : ""}`}>
                  <input
                    id="si-balance"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.balance}
                    aria-describedby={`si-balance-hint${fieldError("balance") ? " si-balance-error" : ""}`}
                    aria-invalid={fieldError("balance") ? true : undefined}
                    onChange={(e) => updateField("balance", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("balance") && (
                  <p className="field__error" id="si-balance-error" role="alert">
                    {fieldError("balance")}
                  </p>
                )}
              </div>
            )}

            {form.solveFor !== "rate" && (
              <div className="field">
                <label title="Simple interest rate (%)." htmlFor="si-rate">
                  Interest Rate (%)
                </label>
                <span className="sr-only" id="si-rate-hint">
                  Simple interest rate in percent.
                </span>
                <div className={`number-input${fieldError("rate") ? " has-error" : ""}`}>
                  <input
                    id="si-rate"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.rate}
                    aria-describedby={`si-rate-hint${fieldError("rate") ? " si-rate-error" : ""}`}
                    aria-invalid={fieldError("rate") ? true : undefined}
                    onChange={(e) => updateField("rate", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("rate") && (
                  <p className="field__error" id="si-rate-error" role="alert">
                    {fieldError("rate")}
                  </p>
                )}
              </div>
            )}

            <div className="field">
              <label title="Whether the interest rate is quoted per year or per month." htmlFor="si-ratePeriod">
                Rate Basis
              </label>
              <span className="sr-only" id="si-ratePeriod-hint">
                Whether the interest rate is quoted per year or per month.
              </span>
              <div className="number-input">
                <select
                  id="si-ratePeriod"
                  className="select-input"
                  value={form.ratePeriod}
                  aria-describedby="si-ratePeriod-hint"
                  onChange={(e) => updateField("ratePeriod", e.target.value as RatePeriod)}
                >
                  <option value="year">Per year</option>
                  <option value="month">Per month</option>
                </select>
              </div>
            </div>

            {form.solveFor !== "term" && (
              <div className="field">
                <label title="Duration of the loan or deposit." htmlFor="si-term">
                  Term Length
                </label>
                <span className="sr-only" id="si-term-hint">
                  Duration of the loan or deposit.
                </span>
                <div className={`number-input${fieldError("term") ? " has-error" : ""}`}>
                  <input
                    id="si-term"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.term}
                    aria-describedby={`si-term-hint${fieldError("term") ? " si-term-error" : ""}`}
                    aria-invalid={fieldError("term") ? true : undefined}
                    onChange={(e) => updateField("term", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">
                    {form.termUnit === "years" ? "yr" : "mo"}
                  </span>
                </div>
                {fieldError("term") && (
                  <p className="field__error" id="si-term-error" role="alert">
                    {fieldError("term")}
                  </p>
                )}
              </div>
            )}

            <div className="field">
              <label title="Unit for the term length (years or months)." htmlFor="si-termUnit">
                Term Unit
              </label>
              <span className="sr-only" id="si-termUnit-hint">
                Unit for the term length (years or months).
              </span>
              <div className="number-input">
                <select
                  id="si-termUnit"
                  className="select-input"
                  value={form.termUnit}
                  aria-describedby="si-termUnit-hint"
                  onChange={(e) => updateField("termUnit", e.target.value as TermUnit)}
                >
                  <option value="years">Years</option>
                  <option value="months">Months</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="calculator-workbench__result">
          {calc.ok ? (
            <>
              <div className="answer-panel answer-panel--success" aria-live="polite" aria-atomic="true">
                <p className="answer-panel__label">
                  {form.solveFor === "balance" && "END BALANCE"}
                  {form.solveFor === "principal" && "REQUIRED PRINCIPAL"}
                  {form.solveFor === "rate" && `INTEREST RATE (PER ${form.ratePeriod.toUpperCase()})`}
                  {form.solveFor === "term" && `TERM (${form.termUnit.toUpperCase()})`}
                </p>
                <p className="answer-panel__value">
                  {form.solveFor === "balance" && formatCurrency(calc.result.balance)}
                  {form.solveFor === "principal" && formatCurrency(calc.result.principal)}
                  {form.solveFor === "rate" &&
                    `${calc.result.rateInSelectedPeriodPercent.toFixed(3)}%`}
                  {form.solveFor === "term" &&
                    `${calc.result.termInSelectedUnit.toFixed(2)} ${form.termUnit}`}
                </p>
                <p className="answer-panel__explanation">
                  Total simple interest: {formatCurrency(calc.result.totalInterest)} · Annual rate:{" "}
                  {calc.result.annualRatePercent.toFixed(3)}% over {calc.result.termYears.toFixed(2)}{" "}
                  years.
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span> I = P × r × t · A = P × (1 + r × t)
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Principal</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(calc.result.principal)}
                  </strong>
                  <span className="mortgage-stat__sub">Starting amount</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Simple Interest</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(calc.result.totalInterest)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    End balance: {formatCurrency(calc.result.balance)}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">{calc.error}</p>
            </div>
          )}
        </div>
      </div>

      {calc.ok && calc.result.schedule.length > 0 && (
        <div className="mortgage-results">
          <div className="mortgage-schedule">
            <div className="mortgage-schedule__header">
              <h3>Annual simple interest schedule</h3>
            </div>
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">Year</th>
                    <th scope="col">Annual Interest</th>
                    <th scope="col">Cumulative Interest</th>
                    <th scope="col">Ending Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {calc.result.schedule.map((row) => (
                    <tr key={row.year}>
                      <td>{row.year}</td>
                      <td>{formatCurrency(row.interestEarned)}</td>
                      <td>{formatCurrency(row.cumulativeInterest)}</td>
                      <td>{formatCurrency(row.endingBalance)}</td>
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
