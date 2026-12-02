"use client";

import { useMemo, useState } from "react";
import {
  calculateRefinance,
  formatCurrency,
  type RefinanceField,
  type RefinanceInput,
  type RefinanceLoanMode,
} from "@/lib/calculators/refinance-calculator";

const INITIAL_INPUT: RefinanceInput = {
  mode: "remaining-balance",
  remainingBalance: "250000",
  currentMonthlyPayment: "1800",
  originalLoanAmount: "300000",
  originalTermYears: "30",
  remainingYears: "20",
  remainingMonths: "0",
  currentInterestRate: "7",
  newTermYears: "20",
  newInterestRate: "6",
  points: "2",
  closingCosts: "1500",
  cashOut: "0",
};

export function RefinanceCalculator() {
  const [form, setForm] = useState<RefinanceInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateRefinance(form), [form]);

  function updateField<K extends RefinanceField>(key: K, value: RefinanceInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: RefinanceField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="refinance-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">REFINANCE COMPARISON · BREAK-EVEN &amp; APR</p>
          <h2 id="refinance-calculator-heading">Compare your current loan &amp; new refinance terms</h2>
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

      <div className="mode-picker" role="group" aria-label="Current loan input mode">
        {(
          [
            ["remaining-balance", "I know my remaining balance"],
            ["original-loan", "I know the original loan amount"],
          ] as [RefinanceLoanMode, string][]
        ).map(([modeValue, label]) => (
          <button
            key={modeValue}
            type="button"
            className={`mode-pill${form.mode === modeValue ? " is-active" : ""}`}
            aria-pressed={form.mode === modeValue}
            onClick={() => updateField("mode", modeValue)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            {form.mode === "remaining-balance" ? (
              <>
                <div className="field">
                  <label title="Current unpaid principal balance ($)." htmlFor="refi-remainingBalance">
                    Remaining Balance ($)
                  </label>
                  <span className="sr-only" id="refi-remainingBalance-hint">
                    Current unpaid principal balance in dollars.
                  </span>
                  <div className={`number-input${fieldError("remainingBalance") ? " has-error" : ""}`}>
                    <input
                      id="refi-remainingBalance"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.remainingBalance}
                      aria-describedby={`refi-remainingBalance-hint${fieldError("remainingBalance") ? " refi-remainingBalance-error" : ""}`}
                      aria-invalid={fieldError("remainingBalance") ? true : undefined}
                      onChange={(e) => updateField("remainingBalance", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">$</span>
                  </div>
                  {fieldError("remainingBalance") && (
                    <p className="field__error" id="refi-remainingBalance-error" role="alert">
                      {fieldError("remainingBalance")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Current monthly principal and interest payment ($)." htmlFor="refi-currentMonthlyPayment">
                    Current Monthly Payment ($)
                  </label>
                  <span className="sr-only" id="refi-currentMonthlyPayment-hint">
                    Current monthly principal and interest payment in dollars.
                  </span>
                  <div className={`number-input${fieldError("currentMonthlyPayment") ? " has-error" : ""}`}>
                    <input
                      id="refi-currentMonthlyPayment"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.currentMonthlyPayment}
                      aria-describedby={`refi-currentMonthlyPayment-hint${fieldError("currentMonthlyPayment") ? " refi-currentMonthlyPayment-error" : ""}`}
                      aria-invalid={fieldError("currentMonthlyPayment") ? true : undefined}
                      onChange={(e) => updateField("currentMonthlyPayment", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">$/mo</span>
                  </div>
                  {fieldError("currentMonthlyPayment") && (
                    <p className="field__error" id="refi-currentMonthlyPayment-error" role="alert">
                      {fieldError("currentMonthlyPayment")}
                    </p>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="field">
                  <label title="Original principal amount when the current loan started." htmlFor="refi-originalLoanAmount">
                    Original Loan Amount ($)
                  </label>
                  <span className="sr-only" id="refi-originalLoanAmount-hint">
                    Original principal amount when the current loan started.
                  </span>
                  <div className={`number-input${fieldError("originalLoanAmount") ? " has-error" : ""}`}>
                    <input
                      id="refi-originalLoanAmount"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.originalLoanAmount}
                      aria-describedby={`refi-originalLoanAmount-hint${fieldError("originalLoanAmount") ? " refi-originalLoanAmount-error" : ""}`}
                      aria-invalid={fieldError("originalLoanAmount") ? true : undefined}
                      onChange={(e) => updateField("originalLoanAmount", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">$</span>
                  </div>
                  {fieldError("originalLoanAmount") && (
                    <p className="field__error" id="refi-originalLoanAmount-error" role="alert">
                      {fieldError("originalLoanAmount")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Original loan term in years (1 to 50)." htmlFor="refi-originalTermYears">
                    Original Loan Term (Years)
                  </label>
                  <span className="sr-only" id="refi-originalTermYears-hint">
                    Original loan term in whole years between 1 and 50.
                  </span>
                  <div className={`number-input${fieldError("originalTermYears") ? " has-error" : ""}`}>
                    <input
                      id="refi-originalTermYears"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.originalTermYears}
                      aria-describedby={`refi-originalTermYears-hint${fieldError("originalTermYears") ? " refi-originalTermYears-error" : ""}`}
                      aria-invalid={fieldError("originalTermYears") ? true : undefined}
                      onChange={(e) => updateField("originalTermYears", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">yr</span>
                  </div>
                  {fieldError("originalTermYears") && (
                    <p className="field__error" id="refi-originalTermYears-error" role="alert">
                      {fieldError("originalTermYears")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Whole years remaining on your current loan." htmlFor="refi-remainingYears">
                    Time Remaining (Years)
                  </label>
                  <span className="sr-only" id="refi-remainingYears-hint">
                    Whole years remaining on your current loan.
                  </span>
                  <div className={`number-input${fieldError("remainingYears") ? " has-error" : ""}`}>
                    <input
                      id="refi-remainingYears"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.remainingYears}
                      aria-describedby={`refi-remainingYears-hint${fieldError("remainingYears") ? " refi-remainingYears-error" : ""}`}
                      aria-invalid={fieldError("remainingYears") ? true : undefined}
                      onChange={(e) => updateField("remainingYears", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">yr</span>
                  </div>
                  {fieldError("remainingYears") && (
                    <p className="field__error" id="refi-remainingYears-error" role="alert">
                      {fieldError("remainingYears")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Additional months remaining on your current loan." htmlFor="refi-remainingMonths">
                    Time Remaining (Months)
                  </label>
                  <span className="sr-only" id="refi-remainingMonths-hint">
                    Additional months remaining on your current loan.
                  </span>
                  <div className={`number-input${fieldError("remainingMonths") ? " has-error" : ""}`}>
                    <input
                      id="refi-remainingMonths"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.remainingMonths}
                      aria-describedby={`refi-remainingMonths-hint${fieldError("remainingMonths") ? " refi-remainingMonths-error" : ""}`}
                      aria-invalid={fieldError("remainingMonths") ? true : undefined}
                      onChange={(e) => updateField("remainingMonths", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">mo</span>
                  </div>
                  {fieldError("remainingMonths") && (
                    <p className="field__error" id="refi-remainingMonths-error" role="alert">
                      {fieldError("remainingMonths")}
                    </p>
                  )}
                </div>
              </>
            )}

            <div className="field">
              <label title="Current loan annual interest rate (% APR)." htmlFor="refi-currentInterestRate">
                Current Interest Rate (% APR)
              </label>
              <span className="sr-only" id="refi-currentInterestRate-hint">
                Current loan annual percentage rate from 0 to 100.
              </span>
              <div className={`number-input${fieldError("currentInterestRate") ? " has-error" : ""}`}>
                <input
                  id="refi-currentInterestRate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.currentInterestRate}
                  aria-describedby={`refi-currentInterestRate-hint${fieldError("currentInterestRate") ? " refi-currentInterestRate-error" : ""}`}
                  aria-invalid={fieldError("currentInterestRate") ? true : undefined}
                  onChange={(e) => updateField("currentInterestRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("currentInterestRate") && (
                <p className="field__error" id="refi-currentInterestRate-error" role="alert">
                  {fieldError("currentInterestRate")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="New refinance loan term in years (1 to 50)." htmlFor="refi-newTermYears">
                New Loan Term (Years)
              </label>
              <span className="sr-only" id="refi-newTermYears-hint">
                New refinance loan term in whole years between 1 and 50.
              </span>
              <div className={`number-input${fieldError("newTermYears") ? " has-error" : ""}`}>
                <input
                  id="refi-newTermYears"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.newTermYears}
                  aria-describedby={`refi-newTermYears-hint${fieldError("newTermYears") ? " refi-newTermYears-error" : ""}`}
                  aria-invalid={fieldError("newTermYears") ? true : undefined}
                  onChange={(e) => updateField("newTermYears", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yr</span>
              </div>
              {fieldError("newTermYears") && (
                <p className="field__error" id="refi-newTermYears-error" role="alert">
                  {fieldError("newTermYears")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="New refinance annual interest rate (% APR)." htmlFor="refi-newInterestRate">
                New Interest Rate (% APR)
              </label>
              <span className="sr-only" id="refi-newInterestRate-hint">
                New refinance annual percentage rate from 0 to 100.
              </span>
              <div className={`number-input${fieldError("newInterestRate") ? " has-error" : ""}`}>
                <input
                  id="refi-newInterestRate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.newInterestRate}
                  aria-describedby={`refi-newInterestRate-hint${fieldError("newInterestRate") ? " refi-newInterestRate-error" : ""}`}
                  aria-invalid={fieldError("newInterestRate") ? true : undefined}
                  onChange={(e) => updateField("newInterestRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("newInterestRate") && (
                <p className="field__error" id="refi-newInterestRate-error" role="alert">
                  {fieldError("newInterestRate")}
                </p>
              )}
            </div>
          </div>

          <details className="mortgage-disclosure">
            <summary>Optional points, closing costs &amp; cash-out</summary>
            <div className="mortgage-disclosure__body">
              <div className="input-grid">
                <div className="field">
                  <label title="Discount points paid upfront (% of new loan amount)." htmlFor="refi-points">
                    Discount Points (%)
                  </label>
                  <span className="sr-only" id="refi-points-hint">
                    Discount points paid upfront as a percentage of the new loan amount.
                  </span>
                  <div className={`number-input${fieldError("points") ? " has-error" : ""}`}>
                    <input
                      id="refi-points"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.points}
                      aria-describedby={`refi-points-hint${fieldError("points") ? " refi-points-error" : ""}`}
                      aria-invalid={fieldError("points") ? true : undefined}
                      onChange={(e) => updateField("points", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">%</span>
                  </div>
                  {fieldError("points") && (
                    <p className="field__error" id="refi-points-error" role="alert">
                      {fieldError("points")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Lender, title, appraisal, and origination fees ($)." htmlFor="refi-closingCosts">
                    Closing Costs &amp; Fees ($)
                  </label>
                  <span className="sr-only" id="refi-closingCosts-hint">
                    Lender, title, appraisal, and origination fees in dollars.
                  </span>
                  <div className={`number-input${fieldError("closingCosts") ? " has-error" : ""}`}>
                    <input
                      id="refi-closingCosts"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.closingCosts}
                      aria-describedby={`refi-closingCosts-hint${fieldError("closingCosts") ? " refi-closingCosts-error" : ""}`}
                      aria-invalid={fieldError("closingCosts") ? true : undefined}
                      onChange={(e) => updateField("closingCosts", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">$</span>
                  </div>
                  {fieldError("closingCosts") && (
                    <p className="field__error" id="refi-closingCosts-error" role="alert">
                      {fieldError("closingCosts")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Extra cash borrowed above your remaining balance ($)." htmlFor="refi-cashOut">
                    Cash-Out Amount ($)
                  </label>
                  <span className="sr-only" id="refi-cashOut-hint">
                    Extra cash borrowed above your remaining balance in dollars.
                  </span>
                  <div className={`number-input${fieldError("cashOut") ? " has-error" : ""}`}>
                    <input
                      id="refi-cashOut"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.cashOut}
                      aria-describedby={`refi-cashOut-hint${fieldError("cashOut") ? " refi-cashOut-error" : ""}`}
                      aria-invalid={fieldError("cashOut") ? true : undefined}
                      onChange={(e) => updateField("cashOut", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">$</span>
                  </div>
                  {fieldError("cashOut") && (
                    <p className="field__error" id="refi-cashOut-error" role="alert">
                      {fieldError("cashOut")}
                    </p>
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
                <p className="answer-panel__label">NEW MONTHLY PAYMENT</p>
                <p className="answer-panel__value">{formatCurrency(res.newMonthlyPayment)}</p>
                <p className="answer-panel__explanation">
                  {res.monthlySavings >= 0
                    ? `Saves ${formatCurrency(res.monthlySavings)}/mo vs. your current ${formatCurrency(res.currentMonthlyPayment)}/mo payment.`
                    : `Increases payment by ${formatCurrency(Math.abs(res.monthlySavings))}/mo vs. your current ${formatCurrency(res.currentMonthlyPayment)}/mo payment.`}
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span> Break-Even = Total Upfront Costs ÷ Monthly Savings
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Lifetime Net Savings</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.lifetimeSavings)}</strong>
                  <span className="mortgage-stat__sub">Interest saved minus upfront costs</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Break-Even Point</span>
                  <strong className="mortgage-stat__value">
                    {res.breakEvenMonths !== null
                      ? `${Math.ceil(res.breakEvenMonths)} mo`
                      : "No break-even"}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.breakEvenMonths !== null
                      ? `${(res.breakEvenMonths / 12).toFixed(1)} years to recoup costs`
                      : "New payment is not lower"}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Upfront Costs</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.totalUpfrontCosts)}</strong>
                  <span className="mortgage-stat__sub">
                    {formatCurrency(res.pointsCost)} points + {formatCurrency(res.closingCosts)} fees
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Effective New APR</span>
                  <strong className="mortgage-stat__value">{res.newAprPercent.toFixed(3)}%</strong>
                  <span className="mortgage-stat__sub">
                    New loan: {formatCurrency(res.newLoanAmount)}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Fix the highlighted input to calculate."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="mortgage-summary-grid">
          <div className="mortgage-stat">
            <span className="mortgage-stat__label">Current Remaining Term</span>
            <strong className="mortgage-stat__value">
              {Math.floor(res.currentRemainingMonths / 12)} yr {Math.round(res.currentRemainingMonths % 12)} mo
            </strong>
            <span className="mortgage-stat__sub">
              {res.currentRemainingMonths.toFixed(1)} months left on {formatCurrency(res.remainingBalance)}
            </span>
          </div>
          <div className="mortgage-stat">
            <span className="mortgage-stat__label">Current Remaining Interest</span>
            <strong className="mortgage-stat__value">{formatCurrency(res.currentTotalInterest)}</strong>
            <span className="mortgage-stat__sub">
              Total remaining payments: {formatCurrency(res.currentTotalPayments)}
            </span>
          </div>
          <div className="mortgage-stat">
            <span className="mortgage-stat__label">New Loan Total Interest</span>
            <strong className="mortgage-stat__value">{formatCurrency(res.newTotalInterest)}</strong>
            <span className="mortgage-stat__sub">
              Over {res.newTermMonths} months ({form.newTermYears} yr)
            </span>
          </div>
          <div className="mortgage-stat">
            <span className="mortgage-stat__label">New Total of Payments</span>
            <strong className="mortgage-stat__value">{formatCurrency(res.newTotalPayments)}</strong>
            <span className="mortgage-stat__sub">
              Principal + interest on {formatCurrency(res.newLoanAmount)}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
