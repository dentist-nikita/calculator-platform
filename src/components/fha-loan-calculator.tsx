"use client";

import { useMemo, useState } from "react";
import {
  calculateFhaLoan,
  formatCurrency,
  type AmountUnit,
  type FhaLoanField,
  type FhaLoanInput,
  type MipDurationMode,
} from "@/lib/calculators/fha-loan-calculator";

const INITIAL_INPUT: FhaLoanInput = {
  homePrice: "400000",
  downPayment: "3.5",
  downPaymentUnit: "percent",
  loanTermYears: "30",
  interestRate: "6.5",
  upfrontMipPercent: "1.75",
  financeUpfrontMip: true,
  annualMipPercent: "0.55",
  annualMipDuration: "auto",
  propertyTax: "1.2",
  propertyTaxUnit: "percent",
  homeInsurance: "1800",
  hoaMonthly: "0",
  extraMonthly: "0",
};

export function FhaLoanCalculator() {
  const [form, setForm] = useState<FhaLoanInput>(INITIAL_INPUT);
  const [scheduleView, setScheduleView] = useState<"annual" | "monthly">("annual");

  const calculation = useMemo(() => calculateFhaLoan(form), [form]);

  function updateField<K extends FhaLoanField>(key: K, value: FhaLoanInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: FhaLoanField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  function renderUnitToggle(unitKey: "downPaymentUnit" | "propertyTaxUnit", label: string) {
    const current = form[unitKey];
    return (
      <div className="unit-toggle" role="group" aria-label={label}>
        <button
          type="button"
          className={`unit-toggle__btn${current === "percent" ? " is-active" : ""}`}
          aria-pressed={current === "percent"}
          onClick={() => updateField(unitKey, "percent" as AmountUnit)}
        >
          %
        </button>
        <button
          type="button"
          className={`unit-toggle__btn${current === "amount" ? " is-active" : ""}`}
          aria-pressed={current === "amount"}
          onClick={() => updateField(unitKey, "amount" as AmountUnit)}
        >
          $
        </button>
      </div>
    );
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="fha-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">FHA MORTGAGE · UFMIP + ANNUAL MIP + ESCROW</p>
          <h2 id="fha-calculator-heading">Enter FHA loan &amp; property details</h2>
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
              <label title="Purchase price of the home." htmlFor="fha-homePrice">
                Home Price ($)
              </label>
              <span className="sr-only" id="fha-homePrice-hint">
                Purchase price of the home.
              </span>
              <div className={`number-input${fieldError("homePrice") ? " has-error" : ""}`}>
                <input
                  id="fha-homePrice"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.homePrice}
                  aria-describedby={`fha-homePrice-hint${fieldError("homePrice") ? " fha-homePrice-error" : ""}`}
                  aria-invalid={fieldError("homePrice") ? true : undefined}
                  onChange={(e) => updateField("homePrice", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("homePrice") && (
                <p className="field__error" id="fha-homePrice-error" role="alert">
                  {fieldError("homePrice")}
                </p>
              )}
            </div>

            <div className="field">
              <div className="field__label-row">
                <label title="FHA requires at least 3.5% down payment." htmlFor="fha-downPayment">
                  Down Payment (min 3.5%)
                </label>
                {renderUnitToggle("downPaymentUnit", "Down payment unit")}
              </div>
              <span className="sr-only" id="fha-downPayment-hint">
                Minimum 3.5% of home price for FHA financing.
              </span>
              <div className={`number-input${fieldError("downPayment") ? " has-error" : ""}`}>
                <input
                  id="fha-downPayment"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.downPayment}
                  aria-describedby={`fha-downPayment-hint${fieldError("downPayment") ? " fha-downPayment-error" : ""}`}
                  aria-invalid={fieldError("downPayment") ? true : undefined}
                  onChange={(e) => updateField("downPayment", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  {form.downPaymentUnit === "percent" ? "%" : "$"}
                </span>
              </div>
              {fieldError("downPayment") && (
                <p className="field__error" id="fha-downPayment-error" role="alert">
                  {fieldError("downPayment")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Whole years from 1 to 40 (standard: 15 or 30)." htmlFor="fha-loanTermYears">
                Loan Term (Years)
              </label>
              <span className="sr-only" id="fha-loanTermYears-hint">
                Whole years from 1 to 40.
              </span>
              <div className={`number-input${fieldError("loanTermYears") ? " has-error" : ""}`}>
                <input
                  id="fha-loanTermYears"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.loanTermYears}
                  aria-describedby={`fha-loanTermYears-hint${fieldError("loanTermYears") ? " fha-loanTermYears-error" : ""}`}
                  aria-invalid={fieldError("loanTermYears") ? true : undefined}
                  onChange={(e) => updateField("loanTermYears", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yr</span>
              </div>
              {fieldError("loanTermYears") && (
                <p className="field__error" id="fha-loanTermYears-error" role="alert">
                  {fieldError("loanTermYears")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Annual fixed mortgage interest rate (APR %)." htmlFor="fha-interestRate">
                Interest Rate (%)
              </label>
              <span className="sr-only" id="fha-interestRate-hint">
                Annual interest rate percentage.
              </span>
              <div className={`number-input${fieldError("interestRate") ? " has-error" : ""}`}>
                <input
                  id="fha-interestRate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.interestRate}
                  aria-describedby={`fha-interestRate-hint${fieldError("interestRate") ? " fha-interestRate-error" : ""}`}
                  aria-invalid={fieldError("interestRate") ? true : undefined}
                  onChange={(e) => updateField("interestRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("interestRate") && (
                <p className="field__error" id="fha-interestRate-error" role="alert">
                  {fieldError("interestRate")}
                </p>
              )}
            </div>
          </div>

          <details className="optional-section">
            <summary>FHA MIP settings, taxes, insurance, HOA &amp; extra principal</summary>
            <div className="input-grid" style={{ marginTop: "0.75rem" }}>
              <div className="field">
                <label title="Standard FHA Upfront MIP is 1.75% of the base loan amount." htmlFor="fha-upfrontMipPercent">
                  Upfront FHA MIP (%)
                </label>
                <span className="sr-only" id="fha-upfrontMipPercent-hint">
                  Upfront MIP percentage (standard 1.75%).
                </span>
                <div className={`number-input${fieldError("upfrontMipPercent") ? " has-error" : ""}`}>
                  <input
                    id="fha-upfrontMipPercent"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.upfrontMipPercent}
                    aria-describedby={`fha-upfrontMipPercent-hint${fieldError("upfrontMipPercent") ? " fha-upfrontMipPercent-error" : ""}`}
                    aria-invalid={fieldError("upfrontMipPercent") ? true : undefined}
                    onChange={(e) => updateField("upfrontMipPercent", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("upfrontMipPercent") && (
                  <p className="field__error" id="fha-upfrontMipPercent-error" role="alert">
                    {fieldError("upfrontMipPercent")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Most FHA borrowers roll the 1.75% UFMIP into the loan balance." htmlFor="fha-financeUpfrontMip">
                  Finance UFMIP into Loan
                </label>
                <span className="sr-only" id="fha-financeUpfrontMip-hint">
                  Choose whether to roll Upfront MIP into the financed loan balance.
                </span>
                <div className="mode-picker" role="group" aria-label="Finance UFMIP into Loan">
                  <button
                    type="button"
                    className={`mode-picker__btn${form.financeUpfrontMip ? " is-active" : ""}`}
                    aria-pressed={form.financeUpfrontMip}
                    onClick={() => updateField("financeUpfrontMip", true)}
                  >
                    Yes (Financed)
                  </button>
                  <button
                    type="button"
                    className={`mode-picker__btn${!form.financeUpfrontMip ? " is-active" : ""}`}
                    aria-pressed={!form.financeUpfrontMip}
                    onClick={() => updateField("financeUpfrontMip", false)}
                  >
                    No (At Closing)
                  </button>
                </div>
              </div>

              <div className="field">
                <label title="HUD ML 2023-05 standard annual MIP is 0.55% (>95% LTV) or 0.50% (<=95% LTV)." htmlFor="fha-annualMipPercent">
                  Annual FHA MIP (%)
                </label>
                <span className="sr-only" id="fha-annualMipPercent-hint">
                  Annual MIP rate percentage.
                </span>
                <div className={`number-input${fieldError("annualMipPercent") ? " has-error" : ""}`}>
                  <input
                    id="fha-annualMipPercent"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.annualMipPercent}
                    aria-describedby={`fha-annualMipPercent-hint${fieldError("annualMipPercent") ? " fha-annualMipPercent-error" : ""}`}
                    aria-invalid={fieldError("annualMipPercent") ? true : undefined}
                    onChange={(e) => updateField("annualMipPercent", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("annualMipPercent") && (
                  <p className="field__error" id="fha-annualMipPercent-error" role="alert">
                    {fieldError("annualMipPercent")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Auto applies HUD 11-year rule when LTV <= 90%, otherwise full loan term." htmlFor="fha-annualMipDuration">
                  Annual MIP Duration
                </label>
                <span className="sr-only" id="fha-annualMipDuration-hint">
                  Duration of annual FHA MIP payments.
                </span>
                <div className="number-input">
                  <select
                    id="fha-annualMipDuration"
                    value={form.annualMipDuration}
                    aria-describedby="fha-annualMipDuration-hint"
                    onChange={(e) => updateField("annualMipDuration", e.target.value as MipDurationMode)}
                    style={{ width: "100%", background: "transparent", border: 0, font: "inherit", color: "inherit" }}
                  >
                    <option value="auto">Auto (HUD Rule: 11 yr if ≥10% down)</option>
                    <option value="full">Full Loan Term</option>
                    <option value="11years">11 Years (132 months)</option>
                    <option value="none">No Annual MIP</option>
                  </select>
                </div>
              </div>

              <div className="field">
                <div className="field__label-row">
                  <label title="Annual property taxes (% of home price or flat $)." htmlFor="fha-propertyTax">
                    Property Tax (Annual)
                  </label>
                  {renderUnitToggle("propertyTaxUnit", "Property tax unit")}
                </div>
                <span className="sr-only" id="fha-propertyTax-hint">
                  Annual property taxes.
                </span>
                <div className={`number-input${fieldError("propertyTax") ? " has-error" : ""}`}>
                  <input
                    id="fha-propertyTax"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.propertyTax}
                    aria-describedby={`fha-propertyTax-hint${fieldError("propertyTax") ? " fha-propertyTax-error" : ""}`}
                    aria-invalid={fieldError("propertyTax") ? true : undefined}
                    onChange={(e) => updateField("propertyTax", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">
                    {form.propertyTaxUnit === "percent" ? "%" : "$"}
                  </span>
                </div>
                {fieldError("propertyTax") && (
                  <p className="field__error" id="fha-propertyTax-error" role="alert">
                    {fieldError("propertyTax")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Annual homeowners insurance premium." htmlFor="fha-homeInsurance">
                  Home Insurance ($/yr)
                </label>
                <span className="sr-only" id="fha-homeInsurance-hint">
                  Annual homeowners insurance cost.
                </span>
                <div className={`number-input${fieldError("homeInsurance") ? " has-error" : ""}`}>
                  <input
                    id="fha-homeInsurance"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.homeInsurance}
                    aria-describedby={`fha-homeInsurance-hint${fieldError("homeInsurance") ? " fha-homeInsurance-error" : ""}`}
                    aria-invalid={fieldError("homeInsurance") ? true : undefined}
                    onChange={(e) => updateField("homeInsurance", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("homeInsurance") && (
                  <p className="field__error" id="fha-homeInsurance-error" role="alert">
                    {fieldError("homeInsurance")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Monthly Homeowners Association (HOA) dues." htmlFor="fha-hoaMonthly">
                  HOA Fee ($/mo)
                </label>
                <span className="sr-only" id="fha-hoaMonthly-hint">
                  Monthly HOA fee.
                </span>
                <div className={`number-input${fieldError("hoaMonthly") ? " has-error" : ""}`}>
                  <input
                    id="fha-hoaMonthly"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.hoaMonthly}
                    aria-describedby={`fha-hoaMonthly-hint${fieldError("hoaMonthly") ? " fha-hoaMonthly-error" : ""}`}
                    aria-invalid={fieldError("hoaMonthly") ? true : undefined}
                    onChange={(e) => updateField("hoaMonthly", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("hoaMonthly") && (
                  <p className="field__error" id="fha-hoaMonthly-error" role="alert">
                    {fieldError("hoaMonthly")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Optional extra monthly principal payment." htmlFor="fha-extraMonthly">
                  Extra Monthly Principal ($)
                </label>
                <span className="sr-only" id="fha-extraMonthly-hint">
                  Optional extra monthly payment toward loan principal.
                </span>
                <div className={`number-input${fieldError("extraMonthly") ? " has-error" : ""}`}>
                  <input
                    id="fha-extraMonthly"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.extraMonthly}
                    aria-describedby={`fha-extraMonthly-hint${fieldError("extraMonthly") ? " fha-extraMonthly-error" : ""}`}
                    aria-invalid={fieldError("extraMonthly") ? true : undefined}
                    onChange={(e) => updateField("extraMonthly", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("extraMonthly") && (
                  <p className="field__error" id="fha-extraMonthly-error" role="alert">
                    {fieldError("extraMonthly")}
                  </p>
                )}
              </div>
            </div>
          </details>
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div className="answer-panel answer-panel--success" aria-live="polite" aria-atomic="true">
                <p className="answer-panel__label">TOTAL ESTIMATED MONTHLY PAYMENT</p>
                <p className="answer-panel__value">{formatCurrency(res.totalMonthlyPayment)}</p>
                <p className="answer-panel__explanation">
                  P&amp;I {formatCurrency(res.monthlyPI)} + Annual MIP{" "}
                  {formatCurrency(res.monthlyMip)} + Taxes/Ins/HOA{" "}
                  {formatCurrency(res.monthlyPropertyTax + res.monthlyInsurance + res.hoaMonthly)}.
                </p>
              </div>

              <div className="mortgage-summary-grid">
                <div className="mortgage-stat">
                  <span>Base Loan (LTV {res.initialLtv.toFixed(1)}%)</span>
                  <strong>{formatCurrency(res.baseLoanAmount)}</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Upfront MIP (1.75%)</span>
                  <strong>
                    {formatCurrency(res.upfrontMipAmount)}{" "}
                    {res.financedUpfrontMip ? "(Financed)" : "(Upfront)"}
                  </strong>
                </div>
                <div className="mortgage-stat">
                  <span>Total Financed Loan</span>
                  <strong>{formatCurrency(res.totalLoanAmount)}</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Total Interest</span>
                  <strong>{formatCurrency(res.totalInterest)}</strong>
                </div>
              </div>

              <p className="formula-caption">
                HUD Mortgagee Letter 2023-05 MIP structure · Annual MIP active for{" "}
                {res.mipMonths === 0
                  ? "0 months"
                  : `${res.mipMonths} months (${(res.mipMonths / 12).toFixed(1)} yrs)`}.
              </p>
              <p className="mortgage-disclosure">
                Planning estimate only, not a lender loan estimate or commitment. FHA loan limits
                vary by US county.
              </p>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid FHA loan inputs."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="schedule-section">
          <div className="calculator-card__topline" style={{ marginBottom: "0.75rem" }}>
            <h3>FHA Amortization Schedule</h3>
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
                  <th scope="col">{scheduleView === "annual" ? "Year" : "Month"}</th>
                  <th scope="col">Principal</th>
                  <th scope="col">Interest</th>
                  <th scope="col">Annual MIP</th>
                  <th scope="col">Ending Balance</th>
                </tr>
              </thead>
              <tbody>
                {scheduleView === "annual"
                  ? res.annualSchedule.map((row) => (
                      <tr key={row.year}>
                        <td>{row.year}</td>
                        <td>{formatCurrency(row.principal)}</td>
                        <td>{formatCurrency(row.interest)}</td>
                        <td>{formatCurrency(row.mip)}</td>
                        <td>{formatCurrency(row.endingBalance)}</td>
                      </tr>
                    ))
                  : res.monthlySchedule.slice(0, 360).map((row) => (
                      <tr key={row.month}>
                        <td>{row.month}</td>
                        <td>{formatCurrency(row.principal)}</td>
                        <td>{formatCurrency(row.interest)}</td>
                        <td>{formatCurrency(row.mip)}</td>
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
