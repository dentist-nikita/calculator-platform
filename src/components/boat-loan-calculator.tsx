"use client";

import { useMemo, useState } from "react";
import {
  calculateBoatLoan,
  formatCurrency,
  type BoatLoanField,
  type BoatLoanInput,
  type BoatLoanMode,
  type BoatLoanTermUnit,
  type DownPaymentUnit,
} from "@/lib/calculators/boat-loan-calculator";

const INITIAL_INPUT: BoatLoanInput = {
  mode: "boat-price",
  boatPrice: "35000",
  targetMonthlyPayment: "325",
  loanTerm: "10",
  loanTermUnit: "years",
  interestRate: "7",
  downPayment: "7000",
  downPaymentUnit: "$",
  tradeInValue: "0",
  salesTaxRate: "7",
  titleAndFees: "2000",
  includeFeesInLoan: false,
};

export function BoatLoanCalculator() {
  const [form, setForm] = useState<BoatLoanInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateBoatLoan(form), [form]);

  function updateField<K extends BoatLoanField>(key: K, value: BoatLoanInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: BoatLoanField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="boat-loan-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">MARINE FINANCING · PAYMENT &amp; AFFORDABILITY</p>
          <h2 id="boat-loan-heading">Calculate boat loan payments or affordable price</h2>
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

      <div className="mode-picker" role="group" aria-label="Boat loan calculation mode">
        {(
          [
            { id: "boat-price", label: "By Boat Price" },
            { id: "monthly-payment", label: "By Target Payment" },
          ] as { id: BoatLoanMode; label: string }[]
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            className={form.mode === m.id ? "is-active" : ""}
            aria-pressed={form.mode === m.id}
            onClick={() => updateField("mode", m.id)}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            {form.mode === "boat-price" ? (
              <div className="field">
                <label title="Negotiated purchase price of the boat." htmlFor="boat-price">
                  Boat Price ($)
                </label>
                <span className="sr-only" id="boat-price-hint">
                  Negotiated boat purchase price in US dollars.
                </span>
                <div className={`number-input${fieldError("boatPrice") ? " has-error" : ""}`}>
                  <input
                    id="boat-price"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.boatPrice}
                    aria-describedby={`boat-price-hint${fieldError("boatPrice") ? " boat-price-error" : ""}`}
                    aria-invalid={fieldError("boatPrice") ? true : undefined}
                    onChange={(e) => updateField("boatPrice", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("boatPrice") && (
                  <p className="field__error" id="boat-price-error" role="alert">
                    {fieldError("boatPrice")}
                  </p>
                )}
              </div>
            ) : (
              <div className="field">
                <label title="Target monthly boat loan payment." htmlFor="boat-targetMonthlyPayment">
                  Target Monthly Payment ($)
                </label>
                <span className="sr-only" id="boat-targetMonthlyPayment-hint">
                  Target monthly boat loan payment in US dollars.
                </span>
                <div className={`number-input${fieldError("targetMonthlyPayment") ? " has-error" : ""}`}>
                  <input
                    id="boat-targetMonthlyPayment"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.targetMonthlyPayment}
                    aria-describedby={`boat-targetMonthlyPayment-hint${fieldError("targetMonthlyPayment") ? " boat-targetMonthlyPayment-error" : ""}`}
                    aria-invalid={fieldError("targetMonthlyPayment") ? true : undefined}
                    onChange={(e) => updateField("targetMonthlyPayment", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$/mo</span>
                </div>
                {fieldError("targetMonthlyPayment") && (
                  <p className="field__error" id="boat-targetMonthlyPayment-error" role="alert">
                    {fieldError("targetMonthlyPayment")}
                  </p>
                )}
              </div>
            )}

            <div className="field">
              <label title="Annual interest rate (APR %)." htmlFor="boat-interestRate">
                Interest Rate (%)
              </label>
              <span className="sr-only" id="boat-interestRate-hint">
                Annual interest rate percentage.
              </span>
              <div className={`number-input${fieldError("interestRate") ? " has-error" : ""}`}>
                <input
                  id="boat-interestRate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.interestRate}
                  aria-describedby={`boat-interestRate-hint${fieldError("interestRate") ? " boat-interestRate-error" : ""}`}
                  aria-invalid={fieldError("interestRate") ? true : undefined}
                  onChange={(e) => updateField("interestRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("interestRate") && (
                <p className="field__error" id="boat-interestRate-error" role="alert">
                  {fieldError("interestRate")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Loan term in years (1–30) or months (1–360)." htmlFor="boat-loanTerm">
                Loan Term ({form.loanTermUnit})
              </label>
              <span className="sr-only" id="boat-loanTerm-hint">
                Loan repayment term length.
              </span>
              <div className={`number-input${fieldError("loanTerm") ? " has-error" : ""}`}>
                <input
                  id="boat-loanTerm"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.loanTerm}
                  aria-describedby={`boat-loanTerm-hint${fieldError("loanTerm") ? " boat-loanTerm-error" : ""}`}
                  aria-invalid={fieldError("loanTerm") ? true : undefined}
                  onChange={(e) => updateField("loanTerm", e.target.value)}
                />
                <select
                  aria-label="Loan term unit"
                  value={form.loanTermUnit}
                  onChange={(e) => updateField("loanTermUnit", e.target.value as BoatLoanTermUnit)}
                >
                  <option value="years">yr</option>
                  <option value="months">mo</option>
                </select>
              </div>
              {fieldError("loanTerm") && (
                <p className="field__error" id="boat-loanTerm-error" role="alert">
                  {fieldError("loanTerm")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Upfront cash down payment ($ or %)." htmlFor="boat-downPayment">
                Down Payment ({form.downPaymentUnit})
              </label>
              <span className="sr-only" id="boat-downPayment-hint">
                Down payment amount in dollars or percentage.
              </span>
              <div className={`number-input${fieldError("downPayment") ? " has-error" : ""}`}>
                <input
                  id="boat-downPayment"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.downPayment}
                  aria-describedby={`boat-downPayment-hint${fieldError("downPayment") ? " boat-downPayment-error" : ""}`}
                  aria-invalid={fieldError("downPayment") ? true : undefined}
                  onChange={(e) => updateField("downPayment", e.target.value)}
                />
                <select
                  aria-label="Down payment unit"
                  value={form.downPaymentUnit}
                  onChange={(e) => updateField("downPaymentUnit", e.target.value as DownPaymentUnit)}
                >
                  <option value="$">$</option>
                  <option value="%">%</option>
                </select>
              </div>
              {fieldError("downPayment") && (
                <p className="field__error" id="boat-downPayment-error" role="alert">
                  {fieldError("downPayment")}
                </p>
              )}
            </div>
          </div>

          <details className="mortgage-disclosure">
            <summary>Trade-in, sales tax &amp; registration fees (optional)</summary>
            <div className="input-grid">
              <div className="field">
                <label title="Trade-in credit for an existing boat." htmlFor="boat-tradeInValue">
                  Trade-In Value ($)
                </label>
                <span className="sr-only" id="boat-tradeInValue-hint">
                  Trade-in value in US dollars.
                </span>
                <div className={`number-input${fieldError("tradeInValue") ? " has-error" : ""}`}>
                  <input
                    id="boat-tradeInValue"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.tradeInValue}
                    aria-describedby={`boat-tradeInValue-hint${fieldError("tradeInValue") ? " boat-tradeInValue-error" : ""}`}
                    aria-invalid={fieldError("tradeInValue") ? true : undefined}
                    onChange={(e) => updateField("tradeInValue", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("tradeInValue") && (
                  <p className="field__error" id="boat-tradeInValue-error" role="alert">
                    {fieldError("tradeInValue")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="State and local sales tax rate (%)." htmlFor="boat-salesTaxRate">
                  Sales Tax Rate (%)
                </label>
                <span className="sr-only" id="boat-salesTaxRate-hint">
                  Sales tax percentage rate.
                </span>
                <div className={`number-input${fieldError("salesTaxRate") ? " has-error" : ""}`}>
                  <input
                    id="boat-salesTaxRate"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.salesTaxRate}
                    aria-describedby={`boat-salesTaxRate-hint${fieldError("salesTaxRate") ? " boat-salesTaxRate-error" : ""}`}
                    aria-invalid={fieldError("salesTaxRate") ? true : undefined}
                    onChange={(e) => updateField("salesTaxRate", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("salesTaxRate") && (
                  <p className="field__error" id="boat-salesTaxRate-error" role="alert">
                    {fieldError("salesTaxRate")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Marine title, registration, and documentation fees ($)." htmlFor="boat-titleAndFees">
                  Title &amp; Fees ($)
                </label>
                <span className="sr-only" id="boat-titleAndFees-hint">
                  Title and registration fees in US dollars.
                </span>
                <div className={`number-input${fieldError("titleAndFees") ? " has-error" : ""}`}>
                  <input
                    id="boat-titleAndFees"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.titleAndFees}
                    aria-describedby={`boat-titleAndFees-hint${fieldError("titleAndFees") ? " boat-titleAndFees-error" : ""}`}
                    aria-invalid={fieldError("titleAndFees") ? true : undefined}
                    onChange={(e) => updateField("titleAndFees", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("titleAndFees") && (
                  <p className="field__error" id="boat-titleAndFees-error" role="alert">
                    {fieldError("titleAndFees")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Pay sales tax and fees upfront or roll them into the loan." htmlFor="boat-includeFeesInLoan">
                  Tax &amp; Fees Handling
                </label>
                <span className="sr-only" id="boat-includeFeesInLoan-hint">
                  Choose whether to pay tax and fees upfront or roll them into the loan.
                </span>
                <div className="number-input">
                  <select
                    id="boat-includeFeesInLoan"
                    aria-describedby="boat-includeFeesInLoan-hint"
                    value={form.includeFeesInLoan ? "roll" : "upfront"}
                    onChange={(e) => updateField("includeFeesInLoan", e.target.value === "roll")}
                  >
                    <option value="upfront">Pay tax &amp; fees upfront</option>
                    <option value="roll">Roll tax &amp; fees into loan</option>
                  </select>
                </div>
              </div>
            </div>
          </details>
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
                  {res.mode === "boat-price" ? "MONTHLY LOAN PAYMENT" : "AFFORDABLE BOAT PRICE"}
                </p>
                <p className="answer-panel__value">
                  {formatCurrency(
                    res.mode === "boat-price" ? res.monthlyPayment : res.boatPrice
                  )}
                </p>
                <p className="formula-caption">
                  Loan amount: <strong>{formatCurrency(res.loanAmount)}</strong> · Upfront cash due:{" "}
                  <strong>{formatCurrency(res.upfrontCashDue)}</strong>
                </p>
              </>
            ) : (
              <>
                <p className="answer-panel__label">CHECK YOUR INPUT</p>
                <p className="answer-panel__error">
                  {!calculation.ok ? calculation.error : "Enter valid boat loan inputs."}
                </p>
              </>
            )}
          </div>

          {res && (
            <div className="mortgage-summary-grid">
              <div className="mortgage-stat">
                <span>Down Payment</span>
                <strong>{formatCurrency(res.downPaymentAmount)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Sales Tax</span>
                <strong>{formatCurrency(res.salesTaxAmount)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Total Interest</span>
                <strong>{formatCurrency(res.totalInterest)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Total Cost (Boat + Int. + Fees)</span>
                <strong>{formatCurrency(res.totalCost)}</strong>
              </div>
            </div>
          )}
        </div>
      </div>

      {res && res.annualSchedule.length > 0 && (
        <details className="mortgage-disclosure">
          <summary>Annual amortization schedule ({res.annualSchedule.length} years)</summary>
          <div className="table-scroll">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th>Year</th>
                  <th>Payment</th>
                  <th>Principal</th>
                  <th>Interest</th>
                  <th>Ending Balance</th>
                </tr>
              </thead>
              <tbody>
                {res.annualSchedule.map((row) => (
                  <tr key={row.year}>
                    <td>{row.year}</td>
                    <td>{formatCurrency(row.payment)}</td>
                    <td>{formatCurrency(row.principal)}</td>
                    <td>{formatCurrency(row.interest)}</td>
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
