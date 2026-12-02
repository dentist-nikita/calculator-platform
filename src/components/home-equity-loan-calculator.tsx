"use client";

import { useMemo, useState } from "react";
import {
  calculateHomeEquityLoan,
  formatCurrency,
  type ClosingCostPaymentMode,
  type CostUnit,
  type HomeEquityLoanField,
  type HomeEquityLoanInput,
} from "@/lib/calculators/home-equity-loan-calculator";

const INITIAL_INPUT: HomeEquityLoanInput = {
  loanAmount: "150000",
  interestRate: "8",
  loanTermYears: "15",
  includeClosingCosts: false,
  closingCosts: "7500",
  closingCostUnit: "amount",
  closingCostMode: "deduct",
  homeValue: "600000",
  mortgageBalance: "250000",
  maxLtvPercent: "80",
};

export function HomeEquityLoanCalculator() {
  const [form, setForm] = useState<HomeEquityLoanInput>(INITIAL_INPUT);
  const [scheduleView, setScheduleView] = useState<"annual" | "monthly">("annual");

  const calculation = useMemo(() => calculateHomeEquityLoan(form), [form]);

  function updateField<K extends HomeEquityLoanField>(key: K, value: HomeEquityLoanInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: HomeEquityLoanField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="home-equity-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">FIXED-RATE SECOND MORTGAGE · APR &amp; LTV</p>
          <h2 id="home-equity-calculator-heading">Enter home equity loan details</h2>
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
              <label title="Fixed lump-sum amount you plan to borrow." htmlFor="heloan-amount">
                Loan Amount ($)
              </label>
              <span className="sr-only" id="heloan-amount-hint">
                Fixed lump-sum home equity loan amount in US dollars.
              </span>
              <div className={`number-input${fieldError("loanAmount") ? " has-error" : ""}`}>
                <input
                  id="heloan-amount"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.loanAmount}
                  aria-describedby={`heloan-amount-hint${fieldError("loanAmount") ? " heloan-amount-error" : ""}`}
                  aria-invalid={fieldError("loanAmount") ? true : undefined}
                  onChange={(e) => updateField("loanAmount", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("loanAmount") && (
                <p className="field__error" id="heloan-amount-error" role="alert">
                  {fieldError("loanAmount")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Annual fixed interest rate on the home equity loan." htmlFor="heloan-rate">
                Interest Rate (%)
              </label>
              <span className="sr-only" id="heloan-rate-hint">
                Annual nominal interest rate percentage.
              </span>
              <div className={`number-input${fieldError("interestRate") ? " has-error" : ""}`}>
                <input
                  id="heloan-rate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.interestRate}
                  aria-describedby={`heloan-rate-hint${fieldError("interestRate") ? " heloan-rate-error" : ""}`}
                  aria-invalid={fieldError("interestRate") ? true : undefined}
                  onChange={(e) => updateField("interestRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("interestRate") && (
                <p className="field__error" id="heloan-rate-error" role="alert">
                  {fieldError("interestRate")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Repayment term in years (typically 5 to 30 years)." htmlFor="heloan-term">
                Loan Term (Years)
              </label>
              <span className="sr-only" id="heloan-term-hint">
                Whole number of years to repay the loan, between 1 and 40.
              </span>
              <div className={`number-input${fieldError("loanTermYears") ? " has-error" : ""}`}>
                <input
                  id="heloan-term"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.loanTermYears}
                  aria-describedby={`heloan-term-hint${fieldError("loanTermYears") ? " heloan-term-error" : ""}`}
                  aria-invalid={fieldError("loanTermYears") ? true : undefined}
                  onChange={(e) => updateField("loanTermYears", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yrs</span>
              </div>
              {fieldError("loanTermYears") && (
                <p className="field__error" id="heloan-term-error" role="alert">
                  {fieldError("loanTermYears")}
                </p>
              )}
            </div>
          </div>

          <details className="advanced-options">
            <summary>Optional closing costs &amp; home equity (LTV) check</summary>
            <div className="input-grid" style={{ marginTop: "0.75rem" }}>
              <div className="field field--full">
                <label className="checkbox-label" htmlFor="heloan-include-costs">
                  <input
                    id="heloan-include-costs"
                    type="checkbox"
                    checked={form.includeClosingCosts}
                    onChange={(e) => updateField("includeClosingCosts", e.target.checked)}
                  />
                  <span>Include closing costs / origination fees in APR</span>
                </label>
              </div>

              {form.includeClosingCosts && (
                <>
                  <div className="field">
                    <div className="field__label-row">
                      <label title="Origination, appraisal, and title closing costs." htmlFor="heloan-costs">
                        Closing Costs
                      </label>
                      <div className="unit-toggle" role="group" aria-label="Closing cost unit">
                        <button
                          type="button"
                          className={`unit-toggle__btn${form.closingCostUnit === "amount" ? " is-active" : ""}`}
                          aria-pressed={form.closingCostUnit === "amount"}
                          onClick={() => updateField("closingCostUnit", "amount" as CostUnit)}
                        >
                          $
                        </button>
                        <button
                          type="button"
                          className={`unit-toggle__btn${form.closingCostUnit === "percent" ? " is-active" : ""}`}
                          aria-pressed={form.closingCostUnit === "percent"}
                          onClick={() => updateField("closingCostUnit", "percent" as CostUnit)}
                        >
                          %
                        </button>
                      </div>
                    </div>
                    <span className="sr-only" id="heloan-costs-hint">
                      Closing costs as a dollar amount or percentage of the loan.
                    </span>
                    <div className={`number-input${fieldError("closingCosts") ? " has-error" : ""}`}>
                      <input
                        id="heloan-costs"
                        type="text"
                        inputMode="decimal"
                        maxLength={32}
                        value={form.closingCosts}
                        aria-describedby={`heloan-costs-hint${fieldError("closingCosts") ? " heloan-costs-error" : ""}`}
                        aria-invalid={fieldError("closingCosts") ? true : undefined}
                        onChange={(e) => updateField("closingCosts", e.target.value)}
                      />
                      <span className="number-input__suffix" aria-hidden="true">
                        {form.closingCostUnit === "percent" ? "%" : "$"}
                      </span>
                    </div>
                    {fieldError("closingCosts") && (
                      <p className="field__error" id="heloan-costs-error" role="alert">
                        {fieldError("closingCosts")}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label title="How closing costs are paid." htmlFor="heloan-cost-mode">
                      Closing Cost Handling
                    </label>
                    <span className="sr-only" id="heloan-cost-mode-hint">
                      Choose whether closing costs are deducted from proceeds, paid upfront, or financed.
                    </span>
                    <select
                      id="heloan-cost-mode"
                      className="select-input"
                      value={form.closingCostMode}
                      aria-describedby="heloan-cost-mode-hint"
                      onChange={(e) =>
                        updateField("closingCostMode", e.target.value as ClosingCostPaymentMode)
                      }
                    >
                      <option value="deduct">Deducted from loan proceeds</option>
                      <option value="upfront">Paid upfront out of pocket</option>
                      <option value="finance">Financed into loan balance</option>
                    </select>
                  </div>
                </>
              )}

              <div className="field">
                <label title="Estimated current market value of your home." htmlFor="heloan-homeValue">
                  Home Value ($)
                </label>
                <span className="sr-only" id="heloan-homeValue-hint">
                  Current estimated market value of your home.
                </span>
                <div className={`number-input${fieldError("homeValue") ? " has-error" : ""}`}>
                  <input
                    id="heloan-homeValue"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.homeValue}
                    aria-describedby={`heloan-homeValue-hint${fieldError("homeValue") ? " heloan-homeValue-error" : ""}`}
                    aria-invalid={fieldError("homeValue") ? true : undefined}
                    onChange={(e) => updateField("homeValue", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("homeValue") && (
                  <p className="field__error" id="heloan-homeValue-error" role="alert">
                    {fieldError("homeValue")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Remaining principal balance on your primary mortgage." htmlFor="heloan-mortgageBalance">
                  Mortgage Balance ($)
                </label>
                <span className="sr-only" id="heloan-mortgageBalance-hint">
                  Remaining principal balance on existing mortgages.
                </span>
                <div className={`number-input${fieldError("mortgageBalance") ? " has-error" : ""}`}>
                  <input
                    id="heloan-mortgageBalance"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.mortgageBalance}
                    aria-describedby={`heloan-mortgageBalance-hint${fieldError("mortgageBalance") ? " heloan-mortgageBalance-error" : ""}`}
                    aria-invalid={fieldError("mortgageBalance") ? true : undefined}
                    onChange={(e) => updateField("mortgageBalance", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("mortgageBalance") && (
                  <p className="field__error" id="heloan-mortgageBalance-error" role="alert">
                    {fieldError("mortgageBalance")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Maximum combined loan-to-value (CLTV) allowed by lender." htmlFor="heloan-maxLtv">
                  Max Combined LTV (%)
                </label>
                <span className="sr-only" id="heloan-maxLtv-hint">
                  Lender combined loan-to-value limit percentage.
                </span>
                <select
                  id="heloan-maxLtv"
                  className="select-input"
                  value={form.maxLtvPercent}
                  aria-describedby="heloan-maxLtv-hint"
                  onChange={(e) => updateField("maxLtvPercent", e.target.value)}
                >
                  <option value="90">90%</option>
                  <option value="85">85%</option>
                  <option value="80">80% (Standard)</option>
                  <option value="75">75%</option>
                  <option value="70">70%</option>
                  <option value="60">60%</option>
                </select>
              </div>
            </div>
          </details>
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div className="answer-panel answer-panel--success" aria-live="polite" aria-atomic="true">
                <p className="answer-panel__label">MONTHLY PAYMENT (P&amp;I)</p>
                <p className="answer-panel__value">{formatCurrency(res.monthlyPayment)}</p>
                <p className="answer-panel__explanation">
                  {res.loanTermYears}-year fixed at {res.interestRate.toFixed(2)}% rate · Effective
                  APR {res.effectiveApr.toFixed(2)}%.
                </p>
              </div>

              <div className="mortgage-summary-grid">
                <div className="mortgage-stat">
                  <span>Total Interest</span>
                  <strong>{formatCurrency(res.totalInterest)}</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Total Cost</span>
                  <strong>{formatCurrency(res.totalCost)}</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Net Cash Proceeds</span>
                  <strong>{formatCurrency(res.netProceeds)}</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Max Borrowable ({res.maxLtvPercent}% LTV)</span>
                  <strong>{formatCurrency(res.maxBorrowableEquity)}</strong>
                </div>
              </div>

              <p className="formula-caption">
                Combined LTV: {res.combinedLtvPercent.toFixed(1)}%
                {res.exceedsMaxLtv
                  ? ` — exceeds ${res.maxLtvPercent}% limit by ${formatCurrency(res.financedLoanAmount - res.maxBorrowableEquity)}.`
                  : ` — within ${res.maxLtvPercent}% lender limit.`}
              </p>
              <p className="mortgage-disclosure">
                Planning estimate only, not a lender Loan Estimate. Effective APR follows Regulation
                Z present-value methodology.
              </p>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid home equity loan inputs."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="schedule-section">
          <div className="calculator-card__topline" style={{ marginBottom: "0.75rem" }}>
            <h3>Home Equity Amortization Schedule</h3>
            <div className="mode-picker" role="group" aria-label="Schedule view">
              <button
                type="button"
                className={`mode-picker__btn${scheduleView === "annual" ? " is-active" : ""}`}
                aria-pressed={scheduleView === "annual"}
                onClick={() => setScheduleView("annual")}
              >
                Annual
              </button>
              <button
                type="button"
                className={`mode-picker__btn${scheduleView === "monthly" ? " is-active" : ""}`}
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
                  <th>{scheduleView === "annual" ? "Year" : "Month"}</th>
                  <th>Payment</th>
                  <th>Principal</th>
                  <th>Interest</th>
                  <th>Ending Balance</th>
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
      )}
    </section>
  );
}
