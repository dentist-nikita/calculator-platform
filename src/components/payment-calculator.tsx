"use client";

import { useMemo, useState } from "react";
import {
  calculatePayment,
  formatCurrency,
  formatTermDuration,
  type PaymentCalculatorInput,
  type PaymentField,
  type PaymentMode,
} from "@/lib/calculators/payment-calculator";

const INITIAL_INPUT: PaymentCalculatorInput = {
  mode: "fixed-term",
  loanAmount: "200000",
  loanTermYears: "15",
  monthlyPayment: "2000",
  interestRate: "6",
};

const MODE_LABELS: Record<PaymentMode, string> = {
  "fixed-term": "Solve for Monthly Payment",
  "fixed-payment": "Solve for Loan Term",
};

export function PaymentCalculator() {
  const [form, setForm] = useState<PaymentCalculatorInput>(INITIAL_INPUT);
  const [scheduleView, setScheduleView] = useState<"annual" | "monthly">("annual");

  const calculation = useMemo(() => calculatePayment(form), [form]);

  function updateField<K extends PaymentField>(key: K, value: PaymentCalculatorInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: PaymentField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="payment-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">PAYMENT TOOL · TERM OR MONTHLY PAY</p>
          <h2 id="payment-calculator-heading">Solve for payment or payoff time</h2>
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

      <div className="mode-picker" role="group" aria-label="Payment calculation mode">
        {(Object.keys(MODE_LABELS) as PaymentMode[]).map((modeKey) => (
          <button
            key={modeKey}
            type="button"
            className={`mode-picker__button${form.mode === modeKey ? " is-active" : ""}`}
            aria-pressed={form.mode === modeKey}
            onClick={() => updateField("mode", modeKey)}
          >
            {MODE_LABELS[modeKey]}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label title="Total principal amount borrowed." htmlFor="payment-loanAmount">
                Loan Amount ($)
              </label>
              <span className="sr-only" id="payment-loanAmount-hint">
                Enter the total principal amount borrowed in US dollars.
              </span>
              <div className={`number-input${fieldError("loanAmount") ? " has-error" : ""}`}>
                <input
                  id="payment-loanAmount"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.loanAmount}
                  aria-describedby={`payment-loanAmount-hint${fieldError("loanAmount") ? " payment-loanAmount-error" : ""}`}
                  aria-invalid={fieldError("loanAmount") ? true : undefined}
                  onChange={(e) => updateField("loanAmount", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  $
                </span>
              </div>
              {fieldError("loanAmount") && (
                <p className="field__error" id="payment-loanAmount-error" role="alert">
                  {fieldError("loanAmount")}
                </p>
              )}
            </div>

            {form.mode === "fixed-term" ? (
              <div className="field">
                <label title="Repayment duration in years." htmlFor="payment-loanTermYears">
                  Loan Term (Years)
                </label>
                <span className="sr-only" id="payment-loanTermYears-hint">
                  Enter the loan repayment duration in years, from 1 month up to 100 years.
                </span>
                <div className={`number-input${fieldError("loanTermYears") ? " has-error" : ""}`}>
                  <input
                    id="payment-loanTermYears"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.loanTermYears}
                    aria-describedby={`payment-loanTermYears-hint${fieldError("loanTermYears") ? " payment-loanTermYears-error" : ""}`}
                    aria-invalid={fieldError("loanTermYears") ? true : undefined}
                    onChange={(e) => updateField("loanTermYears", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">
                    yr
                  </span>
                </div>
                {fieldError("loanTermYears") && (
                  <p className="field__error" id="payment-loanTermYears-error" role="alert">
                    {fieldError("loanTermYears")}
                  </p>
                )}
              </div>
            ) : (
              <div className="field">
                <label title="Fixed amount you plan to pay each month." htmlFor="payment-monthlyPayment">
                  Monthly Pay ($)
                </label>
                <span className="sr-only" id="payment-monthlyPayment-hint">
                  Enter your fixed monthly payment in US dollars.
                </span>
                <div className={`number-input${fieldError("monthlyPayment") ? " has-error" : ""}`}>
                  <input
                    id="payment-monthlyPayment"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.monthlyPayment}
                    aria-describedby={`payment-monthlyPayment-hint${fieldError("monthlyPayment") ? " payment-monthlyPayment-error" : ""}`}
                    aria-invalid={fieldError("monthlyPayment") ? true : undefined}
                    onChange={(e) => updateField("monthlyPayment", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">
                    $
                  </span>
                </div>
                {fieldError("monthlyPayment") && (
                  <p className="field__error" id="payment-monthlyPayment-error" role="alert">
                    {fieldError("monthlyPayment")}
                  </p>
                )}
              </div>
            )}

            <div className="field">
              <label title="Annual nominal interest rate (APR)." htmlFor="payment-interestRate">
                Interest Rate (% APR)
              </label>
              <span className="sr-only" id="payment-interestRate-hint">
                Enter the annual interest rate percentage from 0 to 100.
              </span>
              <div className={`number-input${fieldError("interestRate") ? " has-error" : ""}`}>
                <input
                  id="payment-interestRate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.interestRate}
                  aria-describedby={`payment-interestRate-hint${fieldError("interestRate") ? " payment-interestRate-error" : ""}`}
                  aria-invalid={fieldError("interestRate") ? true : undefined}
                  onChange={(e) => updateField("interestRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  %
                </span>
              </div>
              {fieldError("interestRate") && (
                <p className="field__error" id="payment-interestRate-error" role="alert">
                  {fieldError("interestRate")}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              {res.mode === "fixed-term" ? (
                <>
                  <div
                    className="answer-panel answer-panel--success"
                    aria-live="polite"
                    aria-atomic="true"
                  >
                    <p className="answer-panel__label">MONTHLY PAYMENT</p>
                    <p className="answer-panel__value">{formatCurrency(res.monthlyPayment)}</p>
                    <p className="answer-panel__explanation">
                      {res.totalMonths} monthly payments ({formatTermDuration(res.totalMonths)}) at{" "}
                      {res.interestRate.toFixed(2)}% APR.
                    </p>
                  </div>
                  <p className="formula-caption">
                    <span>Formula</span> M = L × [i(1 + i)^N] ÷ [(1 + i)^N − 1]
                  </p>
                </>
              ) : (
                <>
                  <div
                    className="answer-panel answer-panel--success"
                    aria-live="polite"
                    aria-atomic="true"
                  >
                    <p className="answer-panel__label">TIME TO PAY OFF</p>
                    <p className="answer-panel__value">{formatTermDuration(res.exactMonths)}</p>
                    <p className="answer-panel__explanation">
                      {res.exactMonths.toFixed(2)} months ({res.totalMonths} scheduled payments) at{" "}
                      {formatCurrency(res.monthlyPayment)}/mo.
                    </p>
                  </div>
                  <p className="formula-caption">
                    <span>Formula</span> N = ln(M ÷ (M − L × i)) ÷ ln(1 + i)
                  </p>
                </>
              )}

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Loan Principal</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.loanAmount)}</strong>
                  <span className="mortgage-stat__sub">Original borrowed amount</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Interest</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.totalInterest)}</strong>
                  <span className="mortgage-stat__sub">
                    {((res.totalInterest / res.totalPayments) * 100).toFixed(1)}% of total paid
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total of {res.totalMonths} Payments</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.totalPayments)}</strong>
                  <span className="mortgage-stat__sub">Principal + interest combined</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">{!calculation.ok ? calculation.error : ""}</p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="mortgage-results">
          <div className="mortgage-schedule">
            <div className="mortgage-schedule__header">
              <h3>Amortization schedule</h3>
              <div className="mode-picker" role="group" aria-label="Schedule granularity">
                <button
                  type="button"
                  className={`mode-picker__button${scheduleView === "annual" ? " is-active" : ""}`}
                  aria-pressed={scheduleView === "annual"}
                  onClick={() => setScheduleView("annual")}
                >
                  Annual
                </button>
                <button
                  type="button"
                  className={`mode-picker__button${scheduleView === "monthly" ? " is-active" : ""}`}
                  aria-pressed={scheduleView === "monthly"}
                  onClick={() => setScheduleView("monthly")}
                >
                  Monthly
                </button>
              </div>
            </div>

            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">{scheduleView === "annual" ? "Year" : "Month"}</th>
                    <th scope="col">Payment</th>
                    <th scope="col">Principal</th>
                    <th scope="col">Interest</th>
                    <th scope="col">Ending Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {scheduleView === "annual"
                    ? res.annualSchedule.map((row) => (
                        <tr key={row.year}>
                          <td>Year {row.year}</td>
                          <td>{formatCurrency(row.payment)}</td>
                          <td>{formatCurrency(row.principal)}</td>
                          <td>{formatCurrency(row.interest)}</td>
                          <td>{formatCurrency(row.endingBalance)}</td>
                        </tr>
                      ))
                    : res.monthlySchedule.map((row) => (
                        <tr key={row.month}>
                          <td>Month {row.month}</td>
                          <td>{formatCurrency(row.payment)}</td>
                          <td>{formatCurrency(row.principal)}</td>
                          <td>{formatCurrency(row.interest)}</td>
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
