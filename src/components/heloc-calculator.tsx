"use client";

import { useMemo, useState } from "react";
import {
  calculateHeloc,
  formatCurrency,
  type CostUnit,
  type HelocClosingCostMode,
  type HelocField,
  type HelocInput,
} from "@/lib/calculators/heloc-calculator";

const INITIAL_INPUT: HelocInput = {
  loanAmount: "50000",
  interestRate: "8",
  drawPeriodYears: "5",
  repayPeriodYears: "15",
  includeClosingCosts: false,
  closingCosts: "2000",
  closingCostUnit: "amount",
  closingCostMode: "upfront",
  annualFee: "50",
  homeValue: "600000",
  mortgageBalance: "250000",
  maxLtvPercent: "80",
};

export function HelocCalculator() {
  const [form, setForm] = useState<HelocInput>(INITIAL_INPUT);
  const [scheduleView, setScheduleView] = useState<"annual" | "monthly">("annual");

  const calculation = useMemo(() => calculateHeloc(form), [form]);

  function updateField<K extends HelocField>(key: K, value: HelocInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: HelocField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="heloc-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">DRAW + REPAYMENT PHASES · LTV &amp; APR</p>
          <h2 id="heloc-calculator-heading">Enter HELOC credit line details</h2>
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
              <label title="Amount you plan to draw from the HELOC." htmlFor="heloc-amount">
                HELOC Draw Amount ($)
              </label>
              <span className="sr-only" id="heloc-amount-hint">
                Dollar amount drawn from the home equity line of credit.
              </span>
              <div className={`number-input${fieldError("loanAmount") ? " has-error" : ""}`}>
                <input
                  id="heloc-amount"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.loanAmount}
                  aria-describedby={`heloc-amount-hint${fieldError("loanAmount") ? " heloc-amount-error" : ""}`}
                  aria-invalid={fieldError("loanAmount") ? true : undefined}
                  onChange={(e) => updateField("loanAmount", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("loanAmount") && (
                <p className="field__error" id="heloc-amount-error" role="alert">
                  {fieldError("loanAmount")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Annual interest rate on the credit line." htmlFor="heloc-rate">
                Interest Rate (%)
              </label>
              <span className="sr-only" id="heloc-rate-hint">
                Annual nominal interest rate percentage.
              </span>
              <div className={`number-input${fieldError("interestRate") ? " has-error" : ""}`}>
                <input
                  id="heloc-rate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.interestRate}
                  aria-describedby={`heloc-rate-hint${fieldError("interestRate") ? " heloc-rate-error" : ""}`}
                  aria-invalid={fieldError("interestRate") ? true : undefined}
                  onChange={(e) => updateField("interestRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("interestRate") && (
                <p className="field__error" id="heloc-rate-error" role="alert">
                  {fieldError("interestRate")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Interest-only draw period in years (0 to 20)." htmlFor="heloc-draw">
                Draw Period (Years)
              </label>
              <span className="sr-only" id="heloc-draw-hint">
                Interest-only draw period in whole years, 0 to 20.
              </span>
              <div className={`number-input${fieldError("drawPeriodYears") ? " has-error" : ""}`}>
                <input
                  id="heloc-draw"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.drawPeriodYears}
                  aria-describedby={`heloc-draw-hint${fieldError("drawPeriodYears") ? " heloc-draw-error" : ""}`}
                  aria-invalid={fieldError("drawPeriodYears") ? true : undefined}
                  onChange={(e) => updateField("drawPeriodYears", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yrs</span>
              </div>
              {fieldError("drawPeriodYears") && (
                <p className="field__error" id="heloc-draw-error" role="alert">
                  {fieldError("drawPeriodYears")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Principal and interest repayment period in years (1 to 40)." htmlFor="heloc-repay">
                Repayment Period (Years)
              </label>
              <span className="sr-only" id="heloc-repay-hint">
                Amortizing repayment period in whole years, 1 to 40.
              </span>
              <div className={`number-input${fieldError("repayPeriodYears") ? " has-error" : ""}`}>
                <input
                  id="heloc-repay"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.repayPeriodYears}
                  aria-describedby={`heloc-repay-hint${fieldError("repayPeriodYears") ? " heloc-repay-error" : ""}`}
                  aria-invalid={fieldError("repayPeriodYears") ? true : undefined}
                  onChange={(e) => updateField("repayPeriodYears", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yrs</span>
              </div>
              {fieldError("repayPeriodYears") && (
                <p className="field__error" id="heloc-repay-error" role="alert">
                  {fieldError("repayPeriodYears")}
                </p>
              )}
            </div>
          </div>

          <details className="advanced-options">
            <summary>Optional closing costs, annual fee &amp; LTV limit</summary>
            <div className="input-grid" style={{ marginTop: "0.75rem" }}>
              <div className="field field--full">
                <label className="checkbox-label" htmlFor="heloc-include-costs">
                  <input
                    id="heloc-include-costs"
                    type="checkbox"
                    checked={form.includeClosingCosts}
                    onChange={(e) => updateField("includeClosingCosts", e.target.checked)}
                  />
                  <span>Include closing costs and annual maintenance fee</span>
                </label>
              </div>

              {form.includeClosingCosts && (
                <>
                  <div className="field">
                    <div className="field__label-row">
                      <label title="Upfront or financed closing costs." htmlFor="heloc-costs">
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
                    <span className="sr-only" id="heloc-costs-hint">
                      Closing costs in dollars or percent of the HELOC amount.
                    </span>
                    <div className={`number-input${fieldError("closingCosts") ? " has-error" : ""}`}>
                      <input
                        id="heloc-costs"
                        type="text"
                        inputMode="decimal"
                        maxLength={32}
                        value={form.closingCosts}
                        aria-describedby={`heloc-costs-hint${fieldError("closingCosts") ? " heloc-costs-error" : ""}`}
                        aria-invalid={fieldError("closingCosts") ? true : undefined}
                        onChange={(e) => updateField("closingCosts", e.target.value)}
                      />
                      <span className="number-input__suffix" aria-hidden="true">
                        {form.closingCostUnit === "percent" ? "%" : "$"}
                      </span>
                    </div>
                    {fieldError("closingCosts") && (
                      <p className="field__error" id="heloc-costs-error" role="alert">
                        {fieldError("closingCosts")}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label title="Whether closing costs are paid upfront or financed." htmlFor="heloc-cost-mode">
                      Closing Cost Payment
                    </label>
                    <span className="sr-only" id="heloc-cost-mode-hint">
                      Select upfront payment or financed into the HELOC balance.
                    </span>
                    <select
                      id="heloc-cost-mode"
                      className="select-input"
                      value={form.closingCostMode}
                      aria-describedby="heloc-cost-mode-hint"
                      onChange={(e) =>
                        updateField("closingCostMode", e.target.value as HelocClosingCostMode)
                      }
                    >
                      <option value="upfront">Paid upfront</option>
                      <option value="finance">Financed into balance</option>
                    </select>
                  </div>

                  <div className="field">
                    <label title="Annual HELOC maintenance or inactivity fee." htmlFor="heloc-annual-fee">
                      Annual Fee ($)
                    </label>
                    <span className="sr-only" id="heloc-annual-fee-hint">
                      Annual HELOC account fee in dollars.
                    </span>
                    <div className={`number-input${fieldError("annualFee") ? " has-error" : ""}`}>
                      <input
                        id="heloc-annual-fee"
                        type="text"
                        inputMode="decimal"
                        maxLength={32}
                        value={form.annualFee}
                        aria-describedby={`heloc-annual-fee-hint${fieldError("annualFee") ? " heloc-annual-fee-error" : ""}`}
                        aria-invalid={fieldError("annualFee") ? true : undefined}
                        onChange={(e) => updateField("annualFee", e.target.value)}
                      />
                      <span className="number-input__suffix" aria-hidden="true">$</span>
                    </div>
                    {fieldError("annualFee") && (
                      <p className="field__error" id="heloc-annual-fee-error" role="alert">
                        {fieldError("annualFee")}
                      </p>
                    )}
                  </div>
                </>
              )}

              <div className="field">
                <label title="Current market value of your home." htmlFor="heloc-homeValue">
                  Home Value ($)
                </label>
                <span className="sr-only" id="heloc-homeValue-hint">
                  Estimated current market value of your home.
                </span>
                <div className={`number-input${fieldError("homeValue") ? " has-error" : ""}`}>
                  <input
                    id="heloc-homeValue"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.homeValue}
                    aria-describedby={`heloc-homeValue-hint${fieldError("homeValue") ? " heloc-homeValue-error" : ""}`}
                    aria-invalid={fieldError("homeValue") ? true : undefined}
                    onChange={(e) => updateField("homeValue", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("homeValue") && (
                  <p className="field__error" id="heloc-homeValue-error" role="alert">
                    {fieldError("homeValue")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Remaining balance on existing mortgage(s)." htmlFor="heloc-mortgageBalance">
                  Mortgage Balance ($)
                </label>
                <span className="sr-only" id="heloc-mortgageBalance-hint">
                  Outstanding mortgage balance.
                </span>
                <div className={`number-input${fieldError("mortgageBalance") ? " has-error" : ""}`}>
                  <input
                    id="heloc-mortgageBalance"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.mortgageBalance}
                    aria-describedby={`heloc-mortgageBalance-hint${fieldError("mortgageBalance") ? " heloc-mortgageBalance-error" : ""}`}
                    aria-invalid={fieldError("mortgageBalance") ? true : undefined}
                    onChange={(e) => updateField("mortgageBalance", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("mortgageBalance") && (
                  <p className="field__error" id="heloc-mortgageBalance-error" role="alert">
                    {fieldError("mortgageBalance")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Maximum combined LTV allowed by lender." htmlFor="heloc-maxLtv">
                  Max Combined LTV (%)
                </label>
                <span className="sr-only" id="heloc-maxLtv-hint">
                  Maximum combined loan-to-value limit.
                </span>
                <select
                  id="heloc-maxLtv"
                  className="select-input"
                  value={form.maxLtvPercent}
                  aria-describedby="heloc-maxLtv-hint"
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
                <p className="answer-panel__label">REPAYMENT PERIOD PAYMENT</p>
                <p className="answer-panel__value">{formatCurrency(res.monthlyRepayPayment)}/mo</p>
                <p className="answer-panel__explanation">
                  Draw period (yrs 1–{res.drawPeriodYears}):{" "}
                  <strong>{formatCurrency(res.monthlyDrawPayment)}/mo</strong> interest-only ·
                  Effective APR {res.effectiveApr.toFixed(2)}%.
                </p>
              </div>

              <div className="mortgage-summary-grid">
                <div className="mortgage-stat">
                  <span>Draw Payment (Interest-Only)</span>
                  <strong>{formatCurrency(res.monthlyDrawPayment)}</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Total Interest</span>
                  <strong>{formatCurrency(res.totalInterest)}</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Total Cost</span>
                  <strong>{formatCurrency(res.totalCost)}</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Max Credit Line ({res.maxLtvPercent}% LTV)</span>
                  <strong>{formatCurrency(res.maxCreditLine)}</strong>
                </div>
              </div>

              <p className="formula-caption">
                Combined LTV: {res.combinedLtvPercent.toFixed(1)}%
                {res.exceedsMaxLtv
                  ? ` — exceeds ${res.maxLtvPercent}% limit by ${formatCurrency(res.financedPrincipal - res.maxCreditLine)}.`
                  : ` — within ${res.maxLtvPercent}% lender limit.`}
              </p>
              <p className="mortgage-disclosure">
                Assumes full draw on day one and a constant rate. Most HELOCs carry variable rates
                tied to the Prime Rate.
              </p>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid HELOC inputs."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="schedule-section">
          <div className="calculator-card__topline" style={{ marginBottom: "0.75rem" }}>
            <h3>HELOC Amortization Schedule</h3>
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
                  <th>Phase</th>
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
                        <td>{row.phase}</td>
                        <td>{formatCurrency(row.payment)}</td>
                        <td>{formatCurrency(row.principal)}</td>
                        <td>{formatCurrency(row.interest)}</td>
                        <td>{formatCurrency(row.endingBalance)}</td>
                      </tr>
                    ))
                  : res.monthlySchedule.map((row) => (
                      <tr key={row.month}>
                        <td>Month {row.month}</td>
                        <td>{row.phase}</td>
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
