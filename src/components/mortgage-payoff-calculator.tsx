"use client";

import { useMemo, useState } from "react";
import {
  calculateMortgagePayoff,
  formatCurrency,
  formatMonthsAsYearsMonths,
  type MortgagePayoffField,
  type MortgagePayoffInput,
  type PayoffInputMode,
  type PayoffStrategy,
} from "@/lib/calculators/mortgage-payoff-calculator";

const INITIAL_INPUT: MortgagePayoffInput = {
  inputMode: "known",
  payoffStrategy: "extra",
  originalLoanAmount: "400000",
  originalTermYears: "30",
  interestRate: "6",
  remainingYears: "25",
  remainingMonths: "0",
  unpaidPrincipal: "230000",
  monthlyPayment: "1500",
  extraMonthly: "500",
  extraAnnual: "0",
  extraOneTime: "0",
};

export function MortgagePayoffCalculator() {
  const [form, setForm] = useState<MortgagePayoffInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateMortgagePayoff(form), [form]);

  function updateField<K extends MortgagePayoffField>(key: K, value: MortgagePayoffInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: MortgagePayoffField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="mortgage-payoff-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">MORTGAGE ACCELERATION · US FIXED-RATE</p>
          <h2 id="mortgage-payoff-heading">Model extra payments, biweekly, or lump-sum payoff</h2>
        </div>
        <div className="calculator-card__actions">
          <span className="local-badge"><span aria-hidden="true">●</span> Calculated on this device</span>
          <button type="button" className="reset-btn" onClick={() => setForm(INITIAL_INPUT)}>
            Reset defaults
          </button>
        </div>
      </div>

      <div className="mode-picker" role="group" aria-label="Remaining term mode">
        {(
          [
            { id: "known", label: "Know remaining term" },
            { id: "unknown", label: "Know unpaid balance & payment" },
          ] as { id: PayoffInputMode; label: string }[]
        ).map((mode) => (
          <button
            key={mode.id}
            type="button"
            className={`mode-picker__button${form.inputMode === mode.id ? " is-active" : ""}`}
            aria-pressed={form.inputMode === mode.id}
            onClick={() => updateField("inputMode", mode.id)}
          >
            {mode.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            {form.inputMode === "known" ? (
              <>
                <div className="field">
                  <label title="Original mortgage principal at origination." htmlFor="mp-originalLoanAmount">
                    Original Loan Amount ($)
                  </label>
                  <span className="sr-only" id="mp-originalLoanAmount-hint">
                    Original mortgage principal at origination.
                  </span>
                  <div className={`number-input${fieldError("originalLoanAmount") ? " has-error" : ""}`}>
                    <input
                      id="mp-originalLoanAmount"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.originalLoanAmount}
                      aria-describedby={`mp-originalLoanAmount-hint${fieldError("originalLoanAmount") ? " mp-originalLoanAmount-error" : ""}`}
                      aria-invalid={fieldError("originalLoanAmount") ? true : undefined}
                      onChange={(e) => updateField("originalLoanAmount", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">$</span>
                  </div>
                  {fieldError("originalLoanAmount") && (
                    <p className="field__error" id="mp-originalLoanAmount-error" role="alert">
                      {fieldError("originalLoanAmount")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Original mortgage term in years (1 to 50)." htmlFor="mp-originalTermYears">
                    Original Term (Years)
                  </label>
                  <span className="sr-only" id="mp-originalTermYears-hint">
                    Original mortgage term in years (1 to 50).
                  </span>
                  <div className={`number-input${fieldError("originalTermYears") ? " has-error" : ""}`}>
                    <input
                      id="mp-originalTermYears"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.originalTermYears}
                      aria-describedby={`mp-originalTermYears-hint${fieldError("originalTermYears") ? " mp-originalTermYears-error" : ""}`}
                      aria-invalid={fieldError("originalTermYears") ? true : undefined}
                      onChange={(e) => updateField("originalTermYears", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">yr</span>
                  </div>
                  {fieldError("originalTermYears") && (
                    <p className="field__error" id="mp-originalTermYears-error" role="alert">
                      {fieldError("originalTermYears")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Remaining years on your current loan." htmlFor="mp-remainingYears">
                    Remaining Years
                  </label>
                  <span className="sr-only" id="mp-remainingYears-hint">
                    Remaining years on your current loan.
                  </span>
                  <div className={`number-input${fieldError("remainingYears") ? " has-error" : ""}`}>
                    <input
                      id="mp-remainingYears"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.remainingYears}
                      aria-describedby={`mp-remainingYears-hint${fieldError("remainingYears") ? " mp-remainingYears-error" : ""}`}
                      aria-invalid={fieldError("remainingYears") ? true : undefined}
                      onChange={(e) => updateField("remainingYears", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">yr</span>
                  </div>
                  {fieldError("remainingYears") && (
                    <p className="field__error" id="mp-remainingYears-error" role="alert">
                      {fieldError("remainingYears")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Additional remaining months (0 to 11)." htmlFor="mp-remainingMonths">
                    Remaining Months
                  </label>
                  <span className="sr-only" id="mp-remainingMonths-hint">
                    Additional remaining months (0 to 11).
                  </span>
                  <div className={`number-input${fieldError("remainingMonths") ? " has-error" : ""}`}>
                    <input
                      id="mp-remainingMonths"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.remainingMonths}
                      aria-describedby={`mp-remainingMonths-hint${fieldError("remainingMonths") ? " mp-remainingMonths-error" : ""}`}
                      aria-invalid={fieldError("remainingMonths") ? true : undefined}
                      onChange={(e) => updateField("remainingMonths", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">mo</span>
                  </div>
                  {fieldError("remainingMonths") && (
                    <p className="field__error" id="mp-remainingMonths-error" role="alert">
                      {fieldError("remainingMonths")}
                    </p>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="field">
                  <label title="Current unpaid principal balance on your mortgage." htmlFor="mp-unpaidPrincipal">
                    Unpaid Principal Balance ($)
                  </label>
                  <span className="sr-only" id="mp-unpaidPrincipal-hint">
                    Current unpaid principal balance on your mortgage.
                  </span>
                  <div className={`number-input${fieldError("unpaidPrincipal") ? " has-error" : ""}`}>
                    <input
                      id="mp-unpaidPrincipal"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.unpaidPrincipal}
                      aria-describedby={`mp-unpaidPrincipal-hint${fieldError("unpaidPrincipal") ? " mp-unpaidPrincipal-error" : ""}`}
                      aria-invalid={fieldError("unpaidPrincipal") ? true : undefined}
                      onChange={(e) => updateField("unpaidPrincipal", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">$</span>
                  </div>
                  {fieldError("unpaidPrincipal") && (
                    <p className="field__error" id="mp-unpaidPrincipal-error" role="alert">
                      {fieldError("unpaidPrincipal")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Current monthly principal and interest payment." htmlFor="mp-monthlyPayment">
                    Monthly P&amp;I Payment ($)
                  </label>
                  <span className="sr-only" id="mp-monthlyPayment-hint">
                    Current monthly principal and interest payment.
                  </span>
                  <div className={`number-input${fieldError("monthlyPayment") ? " has-error" : ""}`}>
                    <input
                      id="mp-monthlyPayment"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.monthlyPayment}
                      aria-describedby={`mp-monthlyPayment-hint${fieldError("monthlyPayment") ? " mp-monthlyPayment-error" : ""}`}
                      aria-invalid={fieldError("monthlyPayment") ? true : undefined}
                      onChange={(e) => updateField("monthlyPayment", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">$</span>
                  </div>
                  {fieldError("monthlyPayment") && (
                    <p className="field__error" id="mp-monthlyPayment-error" role="alert">
                      {fieldError("monthlyPayment")}
                    </p>
                  )}
                </div>
              </>
            )}

            <div className="field">
              <label title="Annual mortgage interest rate (0% to 100%)." htmlFor="mp-interestRate">
                Interest Rate (% APR)
              </label>
              <span className="sr-only" id="mp-interestRate-hint">
                Annual mortgage interest rate (0% to 100%).
              </span>
              <div className={`number-input${fieldError("interestRate") ? " has-error" : ""}`}>
                <input
                  id="mp-interestRate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.interestRate}
                  aria-describedby={`mp-interestRate-hint${fieldError("interestRate") ? " mp-interestRate-error" : ""}`}
                  aria-invalid={fieldError("interestRate") ? true : undefined}
                  onChange={(e) => updateField("interestRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("interestRate") && (
                <p className="field__error" id="mp-interestRate-error" role="alert">
                  {fieldError("interestRate")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Choose how you want to accelerate payoff." htmlFor="mp-payoffStrategy">
                Payoff Strategy
              </label>
              <span className="sr-only" id="mp-payoffStrategy-hint">
                Choose how you want to accelerate payoff.
              </span>
              <div className="number-input">
                <select
                  id="mp-payoffStrategy"
                  value={form.payoffStrategy}
                  aria-describedby="mp-payoffStrategy-hint"
                  onChange={(e) => updateField("payoffStrategy", e.target.value as PayoffStrategy)}
                >
                  <option value="extra">Extra payments</option>
                  <option value="biweekly">Biweekly payments</option>
                  <option value="together">Pay off altogether today</option>
                  <option value="original">Normal repayment</option>
                </select>
              </div>
            </div>
          </div>

          {form.payoffStrategy === "extra" && (
            <div className="input-grid" style={{ marginTop: "14px" }}>
              <div className="field">
                <label title="Extra principal paid every month." htmlFor="mp-extraMonthly">
                  Extra Monthly ($)
                </label>
                <span className="sr-only" id="mp-extraMonthly-hint">
                  Extra principal paid every month.
                </span>
                <div className={`number-input${fieldError("extraMonthly") ? " has-error" : ""}`}>
                  <input
                    id="mp-extraMonthly"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.extraMonthly}
                    aria-describedby={`mp-extraMonthly-hint${fieldError("extraMonthly") ? " mp-extraMonthly-error" : ""}`}
                    aria-invalid={fieldError("extraMonthly") ? true : undefined}
                    onChange={(e) => updateField("extraMonthly", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("extraMonthly") && (
                  <p className="field__error" id="mp-extraMonthly-error" role="alert">
                    {fieldError("extraMonthly")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Extra principal paid once every 12 months." htmlFor="mp-extraAnnual">
                  Extra Yearly ($)
                </label>
                <span className="sr-only" id="mp-extraAnnual-hint">
                  Extra principal paid once every 12 months.
                </span>
                <div className={`number-input${fieldError("extraAnnual") ? " has-error" : ""}`}>
                  <input
                    id="mp-extraAnnual"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.extraAnnual}
                    aria-describedby={`mp-extraAnnual-hint${fieldError("extraAnnual") ? " mp-extraAnnual-error" : ""}`}
                    aria-invalid={fieldError("extraAnnual") ? true : undefined}
                    onChange={(e) => updateField("extraAnnual", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("extraAnnual") && (
                  <p className="field__error" id="mp-extraAnnual-error" role="alert">
                    {fieldError("extraAnnual")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="One-time lump sum applied immediately to principal." htmlFor="mp-extraOneTime">
                  One-Time Extra ($)
                </label>
                <span className="sr-only" id="mp-extraOneTime-hint">
                  One-time lump sum applied immediately to principal.
                </span>
                <div className={`number-input${fieldError("extraOneTime") ? " has-error" : ""}`}>
                  <input
                    id="mp-extraOneTime"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.extraOneTime}
                    aria-describedby={`mp-extraOneTime-hint${fieldError("extraOneTime") ? " mp-extraOneTime-error" : ""}`}
                    aria-invalid={fieldError("extraOneTime") ? true : undefined}
                    onChange={(e) => updateField("extraOneTime", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("extraOneTime") && (
                  <p className="field__error" id="mp-extraOneTime-error" role="alert">
                    {fieldError("extraOneTime")}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div className="answer-panel answer-panel--success" aria-live="polite" aria-atomic="true">
                <p className="answer-panel__label">NEW PAYOFF TIME</p>
                <p className="answer-panel__value">{formatMonthsAsYearsMonths(res.newMonthsRemaining)}</p>
                <p className="answer-panel__explanation">
                  Saves {formatMonthsAsYearsMonths(res.monthsSaved)} and {formatCurrency(res.interestSaved)} in
                  interest compared with your normal schedule ({formatMonthsAsYearsMonths(res.originalMonthsRemaining)}).
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span> B_k = B_(k−1) × (1 + r) − (M + Extra_k)
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Remaining Principal</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.remainingPrincipal)}</strong>
                  <span className="mortgage-stat__sub">
                    Scheduled P&amp;I: {formatCurrency(res.scheduledMonthlyPayment)} / mo
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Interest Saved</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.interestSaved)}</strong>
                  <span className="mortgage-stat__sub">
                    New interest: {formatCurrency(res.newTotalInterest)} vs. {formatCurrency(res.originalTotalInterest)}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Payments (New)</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.newTotalPayments)}</strong>
                  <span className="mortgage-stat__sub">
                    Original remaining payments: {formatCurrency(res.originalTotalPayments)}
                  </span>
                </div>
                {res.biweeklyPayment !== null && (
                  <div className="mortgage-stat">
                    <span className="mortgage-stat__label">Biweekly Payment</span>
                    <strong className="mortgage-stat__value">{formatCurrency(res.biweeklyPayment)}</strong>
                    <span className="mortgage-stat__sub">26 payments per year (13 monthly equivalents)</span>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid mortgage details to calculate payoff."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && res.schedule.length > 0 && (
        <details className="mortgage-disclosure" style={{ marginTop: "18px" }}>
          <summary>Annual Payoff Schedule ({res.schedule.length} years)</summary>
          <div className="mortgage-disclosure__body">
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th>Year</th>
                    <th>Principal Paid</th>
                    <th>Interest Paid</th>
                    <th>Ending Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {res.schedule.map((row) => (
                    <tr key={row.year}>
                      <td>{row.year}</td>
                      <td>{formatCurrency(row.principalPaid)}</td>
                      <td>{formatCurrency(row.interestPaid)}</td>
                      <td>{formatCurrency(row.endingBalance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </details>
      )}
    </section>
  );
}
