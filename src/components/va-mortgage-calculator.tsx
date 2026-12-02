"use client";

import { useMemo, useState } from "react";
import {
  calculateVaMortgage,
  formatCurrency,
  type AmountUnit,
  type FundingFeePaymentOption,
  type VaMortgageField,
  type VaMortgageInput,
  type VaUseType,
  type YesNoOption,
} from "@/lib/calculators/va-mortgage-calculator";

const INITIAL_INPUT: VaMortgageInput = {
  homePrice: "500000",
  downPayment: "0",
  downPaymentUnit: "percent",
  loanTermYears: "30",
  interestRate: "6.5",
  firstTimeUse: "first",
  fundingFeeExempt: "no",
  fundingFeeOption: "financed",
  propertyTax: "1.2",
  propertyTaxUnit: "percent",
  homeInsurance: "2400",
  hoaMonthly: "0",
  otherCostsAnnual: "0",
};

export function VaMortgageCalculator() {
  const [form, setForm] = useState<VaMortgageInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateVaMortgage(form), [form]);

  function updateField<K extends VaMortgageField>(key: K, value: VaMortgageInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: VaMortgageField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="va-mortgage-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">VA HOME LOAN · 0%+ DOWN &amp; FUNDING FEE</p>
          <h2 id="va-mortgage-heading">Estimate your monthly VA mortgage payment</h2>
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

      <div className="mode-picker" role="group" aria-label="VA loan usage">
        {(
          [
            ["first", "First-time VA loan use"],
            ["subsequent", "Subsequent VA loan use"],
          ] as [VaUseType, string][]
        ).map(([val, label]) => (
          <button
            key={val}
            type="button"
            className={`mode-pill${form.firstTimeUse === val ? " is-active" : ""}`}
            aria-pressed={form.firstTimeUse === val}
            onClick={() => updateField("firstTimeUse", val)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label title="Purchase price of the home in USD." htmlFor="va-homePrice">
                Home Price ($)
              </label>
              <span className="sr-only" id="va-homePrice-hint">
                Purchase price of the home in US dollars.
              </span>
              <div className={`number-input${fieldError("homePrice") ? " has-error" : ""}`}>
                <input
                  id="va-homePrice"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.homePrice}
                  aria-describedby={`va-homePrice-hint${fieldError("homePrice") ? " va-homePrice-error" : ""}`}
                  aria-invalid={fieldError("homePrice") ? true : undefined}
                  onChange={(e) => updateField("homePrice", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("homePrice") && (
                <p className="field__error" id="va-homePrice-error" role="alert">
                  {fieldError("homePrice")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="VA loans allow 0% down; 5%+ or 10%+ reduces the VA funding fee." htmlFor="va-downPayment">
                Down Payment
              </label>
              <span className="sr-only" id="va-downPayment-hint">
                Down payment as a percentage or dollar amount. VA loans allow 0% down.
              </span>
              <div className={`number-input${fieldError("downPayment") ? " has-error" : ""}`}>
                <input
                  id="va-downPayment"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.downPayment}
                  aria-describedby={`va-downPayment-hint${fieldError("downPayment") ? " va-downPayment-error" : ""}`}
                  aria-invalid={fieldError("downPayment") ? true : undefined}
                  onChange={(e) => updateField("downPayment", e.target.value)}
                />
                <select
                  aria-label="Down payment unit"
                  value={form.downPaymentUnit}
                  onChange={(e) => updateField("downPaymentUnit", e.target.value as AmountUnit)}
                >
                  <option value="percent">%</option>
                  <option value="amount">$</option>
                </select>
              </div>
              {fieldError("downPayment") && (
                <p className="field__error" id="va-downPayment-error" role="alert">
                  {fieldError("downPayment")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Repayment term in years (typically 15 or 30 years)." htmlFor="va-loanTermYears">
                Loan Term (Years)
              </label>
              <span className="sr-only" id="va-loanTermYears-hint">
                Mortgage repayment term in whole years between 1 and 50.
              </span>
              <div className={`number-input${fieldError("loanTermYears") ? " has-error" : ""}`}>
                <input
                  id="va-loanTermYears"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.loanTermYears}
                  aria-describedby={`va-loanTermYears-hint${fieldError("loanTermYears") ? " va-loanTermYears-error" : ""}`}
                  aria-invalid={fieldError("loanTermYears") ? true : undefined}
                  onChange={(e) => updateField("loanTermYears", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yr</span>
              </div>
              {fieldError("loanTermYears") && (
                <p className="field__error" id="va-loanTermYears-error" role="alert">
                  {fieldError("loanTermYears")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Annual fixed mortgage interest rate (APR)." htmlFor="va-interestRate">
                Interest Rate (%)
              </label>
              <span className="sr-only" id="va-interestRate-hint">
                Annual mortgage interest rate percentage.
              </span>
              <div className={`number-input${fieldError("interestRate") ? " has-error" : ""}`}>
                <input
                  id="va-interestRate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.interestRate}
                  aria-describedby={`va-interestRate-hint${fieldError("interestRate") ? " va-interestRate-error" : ""}`}
                  aria-invalid={fieldError("interestRate") ? true : undefined}
                  onChange={(e) => updateField("interestRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("interestRate") && (
                <p className="field__error" id="va-interestRate-error" role="alert">
                  {fieldError("interestRate")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Veterans receiving VA disability compensation or eligible surviving spouses are exempt from the funding fee." htmlFor="va-fundingFeeExempt">
                Funding Fee Exempt?
              </label>
              <span className="sr-only" id="va-fundingFeeExempt-hint">
                Select Yes if exempt from the VA funding fee due to service-connected disability or surviving spouse status.
              </span>
              <div className="number-input">
                <select
                  id="va-fundingFeeExempt"
                  aria-describedby="va-fundingFeeExempt-hint"
                  value={form.fundingFeeExempt}
                  onChange={(e) => updateField("fundingFeeExempt", e.target.value as YesNoOption)}
                >
                  <option value="no">No (Standard VA Fee)</option>
                  <option value="yes">Yes (0% Exempt)</option>
                </select>
              </div>
            </div>

            <div className="field">
              <label title="Finance the VA funding fee into the loan principal or pay it upfront at closing." htmlFor="va-fundingFeeOption">
                Funding Fee Payment
              </label>
              <span className="sr-only" id="va-fundingFeeOption-hint">
                Choose whether to roll the VA funding fee into the loan or pay it upfront at closing.
              </span>
              <div className="number-input">
                <select
                  id="va-fundingFeeOption"
                  aria-describedby="va-fundingFeeOption-hint"
                  value={form.fundingFeeOption}
                  onChange={(e) => updateField("fundingFeeOption", e.target.value as FundingFeePaymentOption)}
                >
                  <option value="financed">Financed into Loan</option>
                  <option value="upfront">Paid Upfront at Closing</option>
                </select>
              </div>
            </div>
          </div>

          <details className="mortgage-disclosure">
            <summary>Property taxes, insurance, HOA &amp; other escrow costs (optional)</summary>
            <div className="input-grid">
              <div className="field">
                <label title="Annual property taxes as a percentage of home price or flat dollar amount." htmlFor="va-propertyTax">
                  Property Taxes (Annual)
                </label>
                <span className="sr-only" id="va-propertyTax-hint">
                  Annual property taxes in percent of home value or dollars per year.
                </span>
                <div className={`number-input${fieldError("propertyTax") ? " has-error" : ""}`}>
                  <input
                    id="va-propertyTax"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.propertyTax}
                    aria-describedby={`va-propertyTax-hint${fieldError("propertyTax") ? " va-propertyTax-error" : ""}`}
                    aria-invalid={fieldError("propertyTax") ? true : undefined}
                    onChange={(e) => updateField("propertyTax", e.target.value)}
                  />
                  <select
                    aria-label="Property tax unit"
                    value={form.propertyTaxUnit}
                    onChange={(e) => updateField("propertyTaxUnit", e.target.value as AmountUnit)}
                  >
                    <option value="percent">%</option>
                    <option value="amount">$</option>
                  </select>
                </div>
                {fieldError("propertyTax") && (
                  <p className="field__error" id="va-propertyTax-error" role="alert">
                    {fieldError("propertyTax")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Annual homeowners insurance premium in dollars." htmlFor="va-homeInsurance">
                  Home Insurance ($/yr)
                </label>
                <span className="sr-only" id="va-homeInsurance-hint">
                  Annual homeowners insurance premium in US dollars.
                </span>
                <div className={`number-input${fieldError("homeInsurance") ? " has-error" : ""}`}>
                  <input
                    id="va-homeInsurance"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.homeInsurance}
                    aria-describedby={`va-homeInsurance-hint${fieldError("homeInsurance") ? " va-homeInsurance-error" : ""}`}
                    aria-invalid={fieldError("homeInsurance") ? true : undefined}
                    onChange={(e) => updateField("homeInsurance", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$/yr</span>
                </div>
                {fieldError("homeInsurance") && (
                  <p className="field__error" id="va-homeInsurance-error" role="alert">
                    {fieldError("homeInsurance")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Monthly homeowners association (HOA) dues." htmlFor="va-hoaMonthly">
                  HOA Fee ($/mo)
                </label>
                <span className="sr-only" id="va-hoaMonthly-hint">
                  Monthly HOA fee in US dollars.
                </span>
                <div className={`number-input${fieldError("hoaMonthly") ? " has-error" : ""}`}>
                  <input
                    id="va-hoaMonthly"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.hoaMonthly}
                    aria-describedby={`va-hoaMonthly-hint${fieldError("hoaMonthly") ? " va-hoaMonthly-error" : ""}`}
                    aria-invalid={fieldError("hoaMonthly") ? true : undefined}
                    onChange={(e) => updateField("hoaMonthly", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$/mo</span>
                </div>
                {fieldError("hoaMonthly") && (
                  <p className="field__error" id="va-hoaMonthly-error" role="alert">
                    {fieldError("hoaMonthly")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Other annual homeownership costs such as flood insurance." htmlFor="va-otherCostsAnnual">
                  Other Annual Costs ($/yr)
                </label>
                <span className="sr-only" id="va-otherCostsAnnual-hint">
                  Other annual housing costs in US dollars per year.
                </span>
                <div className={`number-input${fieldError("otherCostsAnnual") ? " has-error" : ""}`}>
                  <input
                    id="va-otherCostsAnnual"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.otherCostsAnnual}
                    aria-describedby={`va-otherCostsAnnual-hint${fieldError("otherCostsAnnual") ? " va-otherCostsAnnual-error" : ""}`}
                    aria-invalid={fieldError("otherCostsAnnual") ? true : undefined}
                    onChange={(e) => updateField("otherCostsAnnual", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$/yr</span>
                </div>
                {fieldError("otherCostsAnnual") && (
                  <p className="field__error" id="va-otherCostsAnnual-error" role="alert">
                    {fieldError("otherCostsAnnual")}
                  </p>
                )}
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
                <p className="answer-panel__label">ESTIMATED TOTAL MONTHLY PAYMENT</p>
                <p className="answer-panel__value">{formatCurrency(res.totalMonthlyPayment)}</p>
                <p className="formula-caption">
                  Principal &amp; Interest: <strong>{formatCurrency(res.monthlyPI)}</strong> · Escrow &amp; HOA:{" "}
                  <strong>{formatCurrency(res.monthlyEscrowTotal)}</strong>
                </p>
              </>
            ) : (
              <>
                <p className="answer-panel__label">CHECK YOUR INPUT</p>
                <p className="answer-panel__error">
                  {!calculation.ok ? calculation.error : "Enter valid VA loan details."}
                </p>
              </>
            )}
          </div>

          {res && (
            <div className="mortgage-summary-grid">
              <div className="mortgage-stat">
                <span>VA Funding Fee ({res.fundingFeeRatePercent.toFixed(2)}%)</span>
                <strong>{formatCurrency(res.fundingFeeAmount)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Total Loan Amount</span>
                <strong>{formatCurrency(res.totalLoanAmount)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Upfront Cash (Down + Fee)</span>
                <strong>{formatCurrency(res.upfrontCashAtClosing)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Total Interest ({res.loanTermYears} yr)</span>
                <strong>{formatCurrency(res.totalInterest)}</strong>
              </div>
            </div>
          )}
        </div>
      </div>

      {res && (
        <details className="mortgage-disclosure">
          <summary>Annual VA mortgage amortization schedule ({res.loanTermYears} years)</summary>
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
                {res.annualSchedule.map((row) => (
                  <tr key={row.year}>
                    <td>{row.year}</td>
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
