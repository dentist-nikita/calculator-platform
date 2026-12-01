"use client";

import { useMemo, useState } from "react";
import {
  calculateAutoLoan,
  formatCurrency,
  type AutoLoanField,
  type AutoLoanInput,
} from "@/lib/calculators/auto-loan-calculator";

const INITIAL_INPUT: AutoLoanInput = {
  vehiclePrice: "50000",
  loanTermMonths: "60",
  interestRate: "5",
  cashIncentives: "0",
  downPayment: "10000",
  tradeInValue: "0",
  tradeInOwed: "0",
  salesTaxRate: "7",
  titleAndFees: "2000",
  includeTaxesAndFees: false,
};

export function AutoLoanCalculator() {
  const [form, setForm] = useState<AutoLoanInput>(INITIAL_INPUT);
  const [scheduleView, setScheduleView] = useState<"annual" | "monthly">("annual");

  const calculation = useMemo(() => calculateAutoLoan(form), [form]);

  function updateField<K extends AutoLoanField>(key: K, value: AutoLoanInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: AutoLoanField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="auto-loan-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">AUTO LOAN TOOL · US VEHICLE FINANCING</p>
          <h2 id="auto-loan-calculator-heading">Enter vehicle price &amp; financing terms</h2>
        </div>
        <div className="calculator-card__actions">
          <span className="local-badge"><span aria-hidden="true">●</span> Calculated on this device</span>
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
          <label title="Negotiated vehicle purchase price." htmlFor="auto-vehiclePrice">Auto Price ($)</label>
          <span className="sr-only" id="auto-vehiclePrice-hint">Negotiated vehicle purchase price.</span>
          <div className={`number-input${fieldError("vehiclePrice") ? " has-error" : ""}`}>
            <input
              id="auto-vehiclePrice"
              type="text"
              inputMode="decimal"
              maxLength={32}
              value={form.vehiclePrice}
              aria-describedby={`auto-vehiclePrice-hint${fieldError("vehiclePrice") ? " auto-vehiclePrice-error" : ""}`}
              aria-invalid={fieldError("vehiclePrice") ? true : undefined}
              onChange={(e) => updateField("vehiclePrice", e.target.value)}
            />
            <span className="number-input__suffix" aria-hidden="true">$</span>
          </div>
          {fieldError("vehiclePrice") && (
            <p className="field__error" id="auto-vehiclePrice-error" role="alert">{fieldError("vehiclePrice")}</p>
          )}
        </div>

        <div className="field">
          <label title="Whole months from 1 to 120 (e.g., 36, 48, 60, 72)." htmlFor="auto-loanTermMonths">Loan Term (Months)</label>
          <span className="sr-only" id="auto-loanTermMonths-hint">Whole months from 1 to 120 (e.g., 36, 48, 60, 72).</span>
          <div className={`number-input${fieldError("loanTermMonths") ? " has-error" : ""}`}>
            <input
              id="auto-loanTermMonths"
              type="text"
              inputMode="numeric"
              maxLength={32}
              value={form.loanTermMonths}
              aria-describedby={`auto-loanTermMonths-hint${fieldError("loanTermMonths") ? " auto-loanTermMonths-error" : ""}`}
              aria-invalid={fieldError("loanTermMonths") ? true : undefined}
              onChange={(e) => updateField("loanTermMonths", e.target.value)}
            />
            <span className="number-input__suffix" aria-hidden="true">mo</span>
          </div>
          {fieldError("loanTermMonths") && (
            <p className="field__error" id="auto-loanTermMonths-error" role="alert">{fieldError("loanTermMonths")}</p>
          )}
        </div>

        <div className="field">
          <label title="Annual percentage rate (0% to 100%)." htmlFor="auto-interestRate">Interest Rate (% APR)</label>
          <span className="sr-only" id="auto-interestRate-hint">Annual percentage rate (0% to 100%).</span>
          <div className={`number-input${fieldError("interestRate") ? " has-error" : ""}`}>
            <input
              id="auto-interestRate"
              type="text"
              inputMode="decimal"
              maxLength={32}
              value={form.interestRate}
              aria-describedby={`auto-interestRate-hint${fieldError("interestRate") ? " auto-interestRate-error" : ""}`}
              aria-invalid={fieldError("interestRate") ? true : undefined}
              onChange={(e) => updateField("interestRate", e.target.value)}
            />
            <span className="number-input__suffix" aria-hidden="true">%</span>
          </div>
          {fieldError("interestRate") && (
            <p className="field__error" id="auto-interestRate-error" role="alert">{fieldError("interestRate")}</p>
          )}
        </div>

        <div className="field">
          <label title="Cash paid upfront at signing." htmlFor="auto-downPayment">Down Payment ($)</label>
          <span className="sr-only" id="auto-downPayment-hint">Cash paid upfront at signing.</span>
          <div className={`number-input${fieldError("downPayment") ? " has-error" : ""}`}>
            <input
              id="auto-downPayment"
              type="text"
              inputMode="decimal"
              maxLength={32}
              value={form.downPayment}
              aria-describedby={`auto-downPayment-hint${fieldError("downPayment") ? " auto-downPayment-error" : ""}`}
              aria-invalid={fieldError("downPayment") ? true : undefined}
              onChange={(e) => updateField("downPayment", e.target.value)}
            />
            <span className="number-input__suffix" aria-hidden="true">$</span>
          </div>
          {fieldError("downPayment") && (
            <p className="field__error" id="auto-downPayment-error" role="alert">{fieldError("downPayment")}</p>
          )}
        </div>

        <div className="field">
          <label title="State &amp; local tax rate (0% to 25%)." htmlFor="auto-salesTaxRate">Sales Tax (%)</label>
          <span className="sr-only" id="auto-salesTaxRate-hint">State &amp; local tax rate (0% to 25%).</span>
          <div className={`number-input${fieldError("salesTaxRate") ? " has-error" : ""}`}>
            <input
              id="auto-salesTaxRate"
              type="text"
              inputMode="decimal"
              maxLength={32}
              value={form.salesTaxRate}
              aria-describedby={`auto-salesTaxRate-hint${fieldError("salesTaxRate") ? " auto-salesTaxRate-error" : ""}`}
              aria-invalid={fieldError("salesTaxRate") ? true : undefined}
              onChange={(e) => updateField("salesTaxRate", e.target.value)}
            />
            <span className="number-input__suffix" aria-hidden="true">%</span>
          </div>
          {fieldError("salesTaxRate") && (
            <p className="field__error" id="auto-salesTaxRate-error" role="alert">{fieldError("salesTaxRate")}</p>
          )}
        </div>

        <div className="field">
          <label title="Doc, title, and registration fees." htmlFor="auto-titleAndFees">Title, Registration &amp; Fees ($)</label>
          <span className="sr-only" id="auto-titleAndFees-hint">Doc, title, and registration fees.</span>
          <div className={`number-input${fieldError("titleAndFees") ? " has-error" : ""}`}>
            <input
              id="auto-titleAndFees"
              type="text"
              inputMode="decimal"
              maxLength={32}
              value={form.titleAndFees}
              aria-describedby={`auto-titleAndFees-hint${fieldError("titleAndFees") ? " auto-titleAndFees-error" : ""}`}
              aria-invalid={fieldError("titleAndFees") ? true : undefined}
              onChange={(e) => updateField("titleAndFees", e.target.value)}
            />
            <span className="number-input__suffix" aria-hidden="true">$</span>
          </div>
          {fieldError("titleAndFees") && (
            <p className="field__error" id="auto-titleAndFees-error" role="alert">{fieldError("titleAndFees")}</p>
          )}
        </div>
      </div>

      <details className="mortgage-disclosure">
        <summary>Trade-in, cash incentives &amp; tax financing options</summary>
        <div className="mortgage-disclosure__body">
          <label title="Manufacturer or dealer cash rebate." className="checkbox-row" htmlFor="auto-includeTaxesAndFees">
            <input
              id="auto-includeTaxesAndFees"
              type="checkbox"
              checked={form.includeTaxesAndFees}
              onChange={(e) => updateField("includeTaxesAndFees", e.target.checked)}
            />
            <span>Include sales tax and title/registration fees in the financed loan</span>
          </label>

          <div className="input-grid">
            <div className="field">
              <label htmlFor="auto-cashIncentives">Cash Incentives / Rebates ($)</label>
              <span className="sr-only" id="auto-cashIncentives-hint">Manufacturer or dealer cash rebate.</span>
              <div className={`number-input${fieldError("cashIncentives") ? " has-error" : ""}`}>
                <input
                  id="auto-cashIncentives"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.cashIncentives}
                  aria-describedby={`auto-cashIncentives-hint${fieldError("cashIncentives") ? " auto-cashIncentives-error" : ""}`}
                  aria-invalid={fieldError("cashIncentives") ? true : undefined}
                  onChange={(e) => updateField("cashIncentives", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("cashIncentives") && (
                <p className="field__error" id="auto-cashIncentives-error" role="alert">{fieldError("cashIncentives")}</p>
              )}
            </div>

            <div className="field">
              <label title="Agreed allowance for your current vehicle." htmlFor="auto-tradeInValue">Trade-in Value ($)</label>
              <span className="sr-only" id="auto-tradeInValue-hint">Agreed allowance for your current vehicle.</span>
              <div className={`number-input${fieldError("tradeInValue") ? " has-error" : ""}`}>
                <input
                  id="auto-tradeInValue"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.tradeInValue}
                  aria-describedby={`auto-tradeInValue-hint${fieldError("tradeInValue") ? " auto-tradeInValue-error" : ""}`}
                  aria-invalid={fieldError("tradeInValue") ? true : undefined}
                  onChange={(e) => updateField("tradeInValue", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("tradeInValue") && (
                <p className="field__error" id="auto-tradeInValue-error" role="alert">{fieldError("tradeInValue")}</p>
              )}
            </div>

            <div className="field">
              <label title="Remaining payoff balance on your trade-in." htmlFor="auto-tradeInOwed">Amount Owed on Trade-in ($)</label>
              <span className="sr-only" id="auto-tradeInOwed-hint">Remaining payoff balance on your trade-in.</span>
              <div className={`number-input${fieldError("tradeInOwed") ? " has-error" : ""}`}>
                <input
                  id="auto-tradeInOwed"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.tradeInOwed}
                  aria-describedby={`auto-tradeInOwed-hint${fieldError("tradeInOwed") ? " auto-tradeInOwed-error" : ""}`}
                  aria-invalid={fieldError("tradeInOwed") ? true : undefined}
                  onChange={(e) => updateField("tradeInOwed", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("tradeInOwed") && (
                <p className="field__error" id="auto-tradeInOwed-error" role="alert">{fieldError("tradeInOwed")}</p>
              )}
            </div>
          </div>
        </div>
      </details>
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div className="answer-panel answer-panel--success" aria-live="polite" aria-atomic="true">
                <p className="answer-panel__label">ESTIMATED MONTHLY PAYMENT</p>
                <p className="answer-panel__value">{formatCurrency(res.monthlyPayment)}</p>
                <p className="answer-panel__explanation">
                  For a {formatCurrency(res.loanAmount)} auto loan over {res.loanTermMonths} months at {form.interestRate}% APR{" "}
                  ({form.includeTaxesAndFees ? "taxes & fees financed" : "taxes & fees paid upfront"}).
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span> M = L × [r(1 + r)^n] ÷ [(1 + r)^n − 1]
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Loan Amount</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.loanAmount)}</strong>
                  <span className="mortgage-stat__sub">
                    {form.includeTaxesAndFees ? "Includes sales tax & fees" : "Excludes upfront tax & fees"}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Upfront Cash Due</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.upfrontPayment)}</strong>
                  <span className="mortgage-stat__sub">
                    Sales tax: {formatCurrency(res.salesTaxAmount)} · Fees: {formatCurrency(res.titleAndFees)}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Loan Interest</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.totalInterest)}</strong>
                  <span className="mortgage-stat__sub">
                    Total of {res.loanTermMonths} payments: {formatCurrency(res.totalLoanPayments)}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Out-of-Pocket</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.totalOutOfPocketCost)}</strong>
                  <span className="mortgage-stat__sub">Upfront cash + all loan payments</span>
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
              <div className="mode-picker" role="group" aria-label="Amortization schedule granularity">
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
                          <td>Mo {row.month} (Yr {row.year})</td>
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
