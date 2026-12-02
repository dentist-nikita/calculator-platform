"use client";

import { useMemo, useState } from "react";
import {
  calculateCashBackOrLowInterest,
  formatCurrency,
  type CashBackOrLowInterestField,
  type CashBackOrLowInterestInput,
} from "@/lib/calculators/cash-back-or-low-interest-calculator";

const INITIAL_INPUT: CashBackOrLowInterestInput = {
  cashBackAmount: "1000",
  highInterestRate: "5",
  lowInterestRate: "2",
  vehiclePrice: "50000",
  loanTermMonths: "60",
  downPayment: "10000",
  tradeInValue: "0",
  salesTaxRate: "7",
  titleAndFees: "2000",
  includeFeesInLoan: true,
};

export function CashBackOrLowInterestCalculator() {
  const [form, setForm] = useState<CashBackOrLowInterestInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateCashBackOrLowInterest(form), [form]);

  function updateField<K extends CashBackOrLowInterestField>(
    key: K,
    value: CashBackOrLowInterestInput[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: CashBackOrLowInterestField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  const winnerHeading = res
    ? res.betterOption === "low-interest"
      ? "Low-Interest Financing Saves More"
      : res.betterOption === "cash-back"
      ? "Cash Back Rebate Saves More"
      : "Both Offers Cost the Same"
    : "—";

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="cbli-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">DEALER INCENTIVE COMPARISON · REBATE VS. LOW APR</p>
          <h2 id="cbli-calculator-heading">Compare cash back vs. low-interest auto financing</h2>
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
              <label title="Dealer cash rebate offered if you take the standard APR." htmlFor="cbli-cashback">
                Cash Back Rebate ($)
              </label>
              <span className="sr-only" id="cbli-cashback-hint">
                Cash back rebate amount in dollars.
              </span>
              <div className={`number-input${fieldError("cashBackAmount") ? " has-error" : ""}`}>
                <input
                  id="cbli-cashback"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.cashBackAmount}
                  aria-describedby={`cbli-cashback-hint${fieldError("cashBackAmount") ? " cbli-cashback-error" : ""}`}
                  aria-invalid={fieldError("cashBackAmount") ? true : undefined}
                  onChange={(e) => updateField("cashBackAmount", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("cashBackAmount") && (
                <p className="field__error" id="cbli-cashback-error" role="alert">
                  {fieldError("cashBackAmount")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Standard APR paired with the cash back rebate." htmlFor="cbli-highRate">
                Standard Interest Rate (%)
              </label>
              <span className="sr-only" id="cbli-highRate-hint">
                Annual interest rate percentage for the cash back offer.
              </span>
              <div className={`number-input${fieldError("highInterestRate") ? " has-error" : ""}`}>
                <input
                  id="cbli-highRate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.highInterestRate}
                  aria-describedby={`cbli-highRate-hint${fieldError("highInterestRate") ? " cbli-highRate-error" : ""}`}
                  aria-invalid={fieldError("highInterestRate") ? true : undefined}
                  onChange={(e) => updateField("highInterestRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("highInterestRate") && (
                <p className="field__error" id="cbli-highRate-error" role="alert">
                  {fieldError("highInterestRate")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Promotional low APR offered instead of cash back." htmlFor="cbli-lowRate">
                Low Interest Rate (%)
              </label>
              <span className="sr-only" id="cbli-lowRate-hint">
                Promotional low annual interest rate percentage.
              </span>
              <div className={`number-input${fieldError("lowInterestRate") ? " has-error" : ""}`}>
                <input
                  id="cbli-lowRate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.lowInterestRate}
                  aria-describedby={`cbli-lowRate-hint${fieldError("lowInterestRate") ? " cbli-lowRate-error" : ""}`}
                  aria-invalid={fieldError("lowInterestRate") ? true : undefined}
                  onChange={(e) => updateField("lowInterestRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("lowInterestRate") && (
                <p className="field__error" id="cbli-lowRate-error" role="alert">
                  {fieldError("lowInterestRate")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Negotiated vehicle purchase price." htmlFor="cbli-price">
                Auto Price ($)
              </label>
              <span className="sr-only" id="cbli-price-hint">
                Negotiated vehicle price in US dollars.
              </span>
              <div className={`number-input${fieldError("vehiclePrice") ? " has-error" : ""}`}>
                <input
                  id="cbli-price"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.vehiclePrice}
                  aria-describedby={`cbli-price-hint${fieldError("vehiclePrice") ? " cbli-price-error" : ""}`}
                  aria-invalid={fieldError("vehiclePrice") ? true : undefined}
                  onChange={(e) => updateField("vehiclePrice", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("vehiclePrice") && (
                <p className="field__error" id="cbli-price-error" role="alert">
                  {fieldError("vehiclePrice")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Loan term in months (e.g., 36, 48, 60, 72)." htmlFor="cbli-term">
                Loan Term (Months)
              </label>
              <span className="sr-only" id="cbli-term-hint">
                Loan repayment term in whole months, 1 to 120.
              </span>
              <div className={`number-input${fieldError("loanTermMonths") ? " has-error" : ""}`}>
                <input
                  id="cbli-term"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.loanTermMonths}
                  aria-describedby={`cbli-term-hint${fieldError("loanTermMonths") ? " cbli-term-error" : ""}`}
                  aria-invalid={fieldError("loanTermMonths") ? true : undefined}
                  onChange={(e) => updateField("loanTermMonths", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">mos</span>
              </div>
              {fieldError("loanTermMonths") && (
                <p className="field__error" id="cbli-term-error" role="alert">
                  {fieldError("loanTermMonths")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Cash down payment." htmlFor="cbli-down">
                Down Payment ($)
              </label>
              <span className="sr-only" id="cbli-down-hint">
                Cash down payment in dollars.
              </span>
              <div className={`number-input${fieldError("downPayment") ? " has-error" : ""}`}>
                <input
                  id="cbli-down"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.downPayment}
                  aria-describedby={`cbli-down-hint${fieldError("downPayment") ? " cbli-down-error" : ""}`}
                  aria-invalid={fieldError("downPayment") ? true : undefined}
                  onChange={(e) => updateField("downPayment", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("downPayment") && (
                <p className="field__error" id="cbli-down-error" role="alert">
                  {fieldError("downPayment")}
                </p>
              )}
            </div>
          </div>

          <details className="advanced-options">
            <summary>Optional trade-in, sales tax &amp; title/registration fees</summary>
            <div className="input-grid" style={{ marginTop: "0.75rem" }}>
              <div className="field">
                <label title="Trade-in vehicle value." htmlFor="cbli-trade">
                  Trade-in Value ($)
                </label>
                <span className="sr-only" id="cbli-trade-hint">
                  Trade-in vehicle allowance in dollars.
                </span>
                <div className={`number-input${fieldError("tradeInValue") ? " has-error" : ""}`}>
                  <input
                    id="cbli-trade"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.tradeInValue}
                    aria-describedby={`cbli-trade-hint${fieldError("tradeInValue") ? " cbli-trade-error" : ""}`}
                    aria-invalid={fieldError("tradeInValue") ? true : undefined}
                    onChange={(e) => updateField("tradeInValue", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("tradeInValue") && (
                  <p className="field__error" id="cbli-trade-error" role="alert">
                    {fieldError("tradeInValue")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="State and local auto sales tax rate." htmlFor="cbli-tax">
                  Sales Tax (%)
                </label>
                <span className="sr-only" id="cbli-tax-hint">
                  Sales tax rate percentage.
                </span>
                <div className={`number-input${fieldError("salesTaxRate") ? " has-error" : ""}`}>
                  <input
                    id="cbli-tax"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.salesTaxRate}
                    aria-describedby={`cbli-tax-hint${fieldError("salesTaxRate") ? " cbli-tax-error" : ""}`}
                    aria-invalid={fieldError("salesTaxRate") ? true : undefined}
                    onChange={(e) => updateField("salesTaxRate", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("salesTaxRate") && (
                  <p className="field__error" id="cbli-tax-error" role="alert">
                    {fieldError("salesTaxRate")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Title, registration, and dealer documentation fees." htmlFor="cbli-fees">
                  Title, Reg &amp; Fees ($)
                </label>
                <span className="sr-only" id="cbli-fees-hint">
                  Title, registration, and dealer fees in dollars.
                </span>
                <div className={`number-input${fieldError("titleAndFees") ? " has-error" : ""}`}>
                  <input
                    id="cbli-fees"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.titleAndFees}
                    aria-describedby={`cbli-fees-hint${fieldError("titleAndFees") ? " cbli-fees-error" : ""}`}
                    aria-invalid={fieldError("titleAndFees") ? true : undefined}
                    onChange={(e) => updateField("titleAndFees", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("titleAndFees") && (
                  <p className="field__error" id="cbli-fees-error" role="alert">
                    {fieldError("titleAndFees")}
                  </p>
                )}
              </div>

              <div className="field field--full">
                <label className="checkbox-label" htmlFor="cbli-include-fees">
                  <input
                    id="cbli-include-fees"
                    type="checkbox"
                    checked={form.includeFeesInLoan}
                    onChange={(e) => updateField("includeFeesInLoan", e.target.checked)}
                  />
                  <span>Include sales tax and title/registration fees in loan</span>
                </label>
              </div>
            </div>
          </details>
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div className="answer-panel answer-panel--success" aria-live="polite" aria-atomic="true">
                <p className="answer-panel__label">{winnerHeading.toUpperCase()}</p>
                <p className="answer-panel__value">
                  {res.betterOption === "equal" ? "$0.00 diff" : `Save ${formatCurrency(res.netSavings)}`}
                </p>
                <p className="answer-panel__explanation">
                  Cash back: {formatCurrency(res.cashBackOffer.monthlyPayment)}/mo · Low APR:{" "}
                  {formatCurrency(res.lowInterestOffer.monthlyPayment)}/mo (
                  {formatCurrency(res.monthlyDifference)}/mo difference).
                </p>
              </div>

              <div className="mortgage-summary-grid">
                <div className="mortgage-stat">
                  <span>Cash Back Total Cost</span>
                  <strong>{formatCurrency(res.cashBackOffer.totalCost)}</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Low APR Total Cost</span>
                  <strong>{formatCurrency(res.lowInterestOffer.totalCost)}</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Cash Back Interest</span>
                  <strong>{formatCurrency(res.cashBackOffer.totalInterest)}</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Low APR Interest</span>
                  <strong>{formatCurrency(res.lowInterestOffer.totalInterest)}</strong>
                </div>
              </div>

              <p className="formula-caption">
                Taxes &amp; fees are {form.includeFeesInLoan ? "financed in the loan" : "paid upfront at signing"}.
              </p>
              <p className="mortgage-disclosure">
                Planning estimate only. Sales tax treatment on manufacturer rebates varies by US
                state.
              </p>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid auto financing inputs."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="schedule-section">
          <h3 style={{ marginBottom: "0.75rem" }}>Side-by-Side Offer Comparison</h3>
          <div className="table-scroll">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th>Metric</th>
                  <th>Cash Back Offer</th>
                  <th>Low-Interest Offer</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Loan Amount</td>
                  <td>{formatCurrency(res.cashBackOffer.loanAmount)}</td>
                  <td>{formatCurrency(res.lowInterestOffer.loanAmount)}</td>
                </tr>
                <tr>
                  <td>Sales Tax</td>
                  <td>{formatCurrency(res.cashBackOffer.salesTaxAmount)}</td>
                  <td>{formatCurrency(res.lowInterestOffer.salesTaxAmount)}</td>
                </tr>
                <tr>
                  <td>Upfront Cash Due</td>
                  <td>{formatCurrency(res.cashBackOffer.upfrontCashDue)}</td>
                  <td>{formatCurrency(res.lowInterestOffer.upfrontCashDue)}</td>
                </tr>
                <tr>
                  <td>Monthly Payment</td>
                  <td>{formatCurrency(res.cashBackOffer.monthlyPayment)}</td>
                  <td>{formatCurrency(res.lowInterestOffer.monthlyPayment)}</td>
                </tr>
                <tr>
                  <td>Total Interest Paid</td>
                  <td>{formatCurrency(res.cashBackOffer.totalInterest)}</td>
                  <td>{formatCurrency(res.lowInterestOffer.totalInterest)}</td>
                </tr>
                <tr>
                  <td>Total Vehicle Cost</td>
                  <td>{formatCurrency(res.cashBackOffer.totalCost)}</td>
                  <td>{formatCurrency(res.lowInterestOffer.totalCost)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
