"use client";

import { useMemo, useState } from "react";
import {
  calculateMortgage,
  formatCurrency,
  type AmountUnit,
  type MortgageField,
  type MortgageInput,
} from "@/lib/calculators/mortgage";

const INITIAL_INPUT: MortgageInput = {
  homePrice: "400000",
  downPayment: "20",
  downPaymentUnit: "percent",
  loanTermYears: "30",
  interestRate: "6",
  includeCosts: true,
  propertyTax: "1.2",
  propertyTaxUnit: "percent",
  homeInsurance: "1500",
  homeInsuranceUnit: "amount",
  pmi: "0",
  pmiUnit: "amount",
  hoaMonthly: "0",
  otherCostsAnnual: "0",
  extraMonthly: "0",
  extraYearly: "0",
  extraOneTime: "0",
};

export function MortgageCalculator() {
  const [form, setForm] = useState<MortgageInput>(INITIAL_INPUT);
  const [scheduleView, setScheduleView] = useState<"annual" | "monthly">("annual");

  const calculation = useMemo(() => calculateMortgage(form), [form]);

  function updateField<K extends MortgageField>(key: K, value: MortgageInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: MortgageField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  function renderUnitToggle(
    unitKey: "downPaymentUnit" | "propertyTaxUnit" | "homeInsuranceUnit" | "pmiUnit",
    label: string
  ) {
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
    <section className="calculator-card" id="calculator" aria-labelledby="mortgage-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">MORTGAGE TOOL · US FIXED-RATE</p>
          <h2 id="mortgage-calculator-heading">Enter loan &amp; home details</h2>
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
          <label title="Purchase price of the property." htmlFor="mortgage-homePrice">Home Price ($)</label>
          <span className="sr-only" id="mortgage-homePrice-hint">Purchase price of the property.</span>
          <div className={`number-input${fieldError("homePrice") ? " has-error" : ""}`}>
            <input
              id="mortgage-homePrice"
              type="text"
              inputMode="decimal"
              maxLength={32}
              value={form.homePrice}
              aria-describedby={`mortgage-homePrice-hint${fieldError("homePrice") ? " mortgage-homePrice-error" : ""}`}
              aria-invalid={fieldError("homePrice") ? true : undefined}
              onChange={(e) => updateField("homePrice", e.target.value)}
            />
            <span className="number-input__suffix" aria-hidden="true">$</span>
          </div>
          {fieldError("homePrice") && (
            <p className="field__error" id="mortgage-homePrice-error" role="alert">{fieldError("homePrice")}</p>
          )}
        </div>

        <div className="field">
          <div className="field__label-row">
            <label title="Whole years from 1 to 50 (common: 15 or 30)." htmlFor="mortgage-downPayment">Down Payment</label>
            {renderUnitToggle("downPaymentUnit", "Down payment unit")}
          </div>
          <span className="sr-only" id="mortgage-downPayment-hint">
            {form.downPaymentUnit === "percent" ? "Percentage of home price (< 100%)." : "Upfront dollar amount (< home price)."}
          </span>
          <div className={`number-input${fieldError("downPayment") ? " has-error" : ""}`}>
            <input
              id="mortgage-downPayment"
              type="text"
              inputMode="decimal"
              maxLength={32}
              value={form.downPayment}
              aria-describedby={`mortgage-downPayment-hint${fieldError("downPayment") ? " mortgage-downPayment-error" : ""}`}
              aria-invalid={fieldError("downPayment") ? true : undefined}
              onChange={(e) => updateField("downPayment", e.target.value)}
            />
            <span className="number-input__suffix" aria-hidden="true">{form.downPaymentUnit === "percent" ? "%" : "$"}</span>
          </div>
          {fieldError("downPayment") && (
            <p className="field__error" id="mortgage-downPayment-error" role="alert">{fieldError("downPayment")}</p>
          )}
        </div>

        <div className="field">
          <label htmlFor="mortgage-loanTermYears">Loan Term (Years)</label>
          <span className="sr-only" id="mortgage-loanTermYears-hint">Whole years from 1 to 50 (common: 15 or 30).</span>
          <div className={`number-input${fieldError("loanTermYears") ? " has-error" : ""}`}>
            <input
              id="mortgage-loanTermYears"
              type="text"
              inputMode="numeric"
              maxLength={32}
              value={form.loanTermYears}
              aria-describedby={`mortgage-loanTermYears-hint${fieldError("loanTermYears") ? " mortgage-loanTermYears-error" : ""}`}
              aria-invalid={fieldError("loanTermYears") ? true : undefined}
              onChange={(e) => updateField("loanTermYears", e.target.value)}
            />
            <span className="number-input__suffix" aria-hidden="true">yr</span>
          </div>
          {fieldError("loanTermYears") && (
            <p className="field__error" id="mortgage-loanTermYears-error" role="alert">{fieldError("loanTermYears")}</p>
          )}
        </div>

        <div className="field">
          <label title="Annual nominal interest rate (0% to 50%)." htmlFor="mortgage-interestRate">Interest Rate (APR %)</label>
          <span className="sr-only" id="mortgage-interestRate-hint">Annual nominal interest rate (0% to 50%).</span>
          <div className={`number-input${fieldError("interestRate") ? " has-error" : ""}`}>
            <input
              id="mortgage-interestRate"
              type="text"
              inputMode="decimal"
              maxLength={32}
              value={form.interestRate}
              aria-describedby={`mortgage-interestRate-hint${fieldError("interestRate") ? " mortgage-interestRate-error" : ""}`}
              aria-invalid={fieldError("interestRate") ? true : undefined}
              onChange={(e) => updateField("interestRate", e.target.value)}
            />
            <span className="number-input__suffix" aria-hidden="true">%</span>
          </div>
          {fieldError("interestRate") && (
            <p className="field__error" id="mortgage-interestRate-error" role="alert">{fieldError("interestRate")}</p>
          )}
        </div>
      </div>

      <details className="mortgage-disclosure">
        <summary>Taxes, insurance &amp; HOA costs (optional)</summary>
        <div className="mortgage-disclosure__body">
          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={form.includeCosts}
              onChange={(e) => updateField("includeCosts", e.target.checked)}
            />
            <span>Include property taxes, home insurance, PMI, and HOA in monthly estimate</span>
          </label>
          {form.includeCosts && (
            <div className="input-grid">
              <div className="field">
                <div className="field__label-row">
                  <label htmlFor="mortgage-propertyTax">Property Tax (Annual)</label>
                  {renderUnitToggle("propertyTaxUnit", "Property tax unit")}
                </div>
                <div className={`number-input${fieldError("propertyTax") ? " has-error" : ""}`}>
                  <input
                    id="mortgage-propertyTax"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.propertyTax}
                    aria-describedby={fieldError("propertyTax") ? "mortgage-propertyTax-error" : undefined}
                    aria-invalid={fieldError("propertyTax") ? true : undefined}
                    onChange={(e) => updateField("propertyTax", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">{form.propertyTaxUnit === "percent" ? "%" : "$"}</span>
                </div>
                {fieldError("propertyTax") && <p className="field__error" id="mortgage-propertyTax-error" role="alert">{fieldError("propertyTax")}</p>}
              </div>

              <div className="field">
                <div className="field__label-row">
                  <label htmlFor="mortgage-homeInsurance">Home Insurance (Annual)</label>
                  {renderUnitToggle("homeInsuranceUnit", "Home insurance unit")}
                </div>
                <div className={`number-input${fieldError("homeInsurance") ? " has-error" : ""}`}>
                  <input
                    id="mortgage-homeInsurance"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.homeInsurance}
                    aria-describedby={fieldError("homeInsurance") ? "mortgage-homeInsurance-error" : undefined}
                    aria-invalid={fieldError("homeInsurance") ? true : undefined}
                    onChange={(e) => updateField("homeInsurance", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">{form.homeInsuranceUnit === "percent" ? "%" : "$"}</span>
                </div>
                {fieldError("homeInsurance") && <p className="field__error" id="mortgage-homeInsurance-error" role="alert">{fieldError("homeInsurance")}</p>}
              </div>

              <div className="field">
                <div className="field__label-row">
                  <label htmlFor="mortgage-pmi">PMI Insurance (Annual)</label>
                  {renderUnitToggle("pmiUnit", "PMI unit")}
                </div>
                <div className={`number-input${fieldError("pmi") ? " has-error" : ""}`}>
                  <input
                    id="mortgage-pmi"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.pmi}
                    aria-describedby={fieldError("pmi") ? "mortgage-pmi-error" : undefined}
                    aria-invalid={fieldError("pmi") ? true : undefined}
                    onChange={(e) => updateField("pmi", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">{form.pmiUnit === "percent" ? "%" : "$"}</span>
                </div>
                {fieldError("pmi") && <p className="field__error" id="mortgage-pmi-error" role="alert">{fieldError("pmi")}</p>}
              </div>

              <div className="field">
                <label htmlFor="mortgage-hoaMonthly">HOA Fee (Monthly $)</label>
                <div className={`number-input${fieldError("hoaMonthly") ? " has-error" : ""}`}>
                  <input
                    id="mortgage-hoaMonthly"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.hoaMonthly}
                    aria-describedby={fieldError("hoaMonthly") ? "mortgage-hoaMonthly-error" : undefined}
                    aria-invalid={fieldError("hoaMonthly") ? true : undefined}
                    onChange={(e) => updateField("hoaMonthly", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("hoaMonthly") && <p className="field__error" id="mortgage-hoaMonthly-error" role="alert">{fieldError("hoaMonthly")}</p>}
              </div>

              <div className="field">
                <label htmlFor="mortgage-otherCostsAnnual">Other Costs (Annual $)</label>
                <div className={`number-input${fieldError("otherCostsAnnual") ? " has-error" : ""}`}>
                  <input
                    id="mortgage-otherCostsAnnual"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.otherCostsAnnual}
                    aria-describedby={fieldError("otherCostsAnnual") ? "mortgage-otherCostsAnnual-error" : undefined}
                    aria-invalid={fieldError("otherCostsAnnual") ? true : undefined}
                    onChange={(e) => updateField("otherCostsAnnual", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("otherCostsAnnual") && <p className="field__error" id="mortgage-otherCostsAnnual-error" role="alert">{fieldError("otherCostsAnnual")}</p>}
              </div>
            </div>
          )}
        </div>
      </details>

      <details className="mortgage-disclosure">
        <summary>Extra principal payments (optional)</summary>
        <div className="mortgage-disclosure__body">
          <div className="input-grid">
            <div className="field">
              <label htmlFor="mortgage-extraMonthly">Extra Monthly ($)</label>
              <div className={`number-input${fieldError("extraMonthly") ? " has-error" : ""}`}>
                <input
                  id="mortgage-extraMonthly"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.extraMonthly}
                  aria-describedby={fieldError("extraMonthly") ? "mortgage-extraMonthly-error" : undefined}
                  aria-invalid={fieldError("extraMonthly") ? true : undefined}
                  onChange={(e) => updateField("extraMonthly", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("extraMonthly") && <p className="field__error" id="mortgage-extraMonthly-error" role="alert">{fieldError("extraMonthly")}</p>}
            </div>

            <div className="field">
              <label htmlFor="mortgage-extraYearly">Extra Yearly ($)</label>
              <div className={`number-input${fieldError("extraYearly") ? " has-error" : ""}`}>
                <input
                  id="mortgage-extraYearly"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.extraYearly}
                  aria-describedby={fieldError("extraYearly") ? "mortgage-extraYearly-error" : undefined}
                  aria-invalid={fieldError("extraYearly") ? true : undefined}
                  onChange={(e) => updateField("extraYearly", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("extraYearly") && <p className="field__error" id="mortgage-extraYearly-error" role="alert">{fieldError("extraYearly")}</p>}
            </div>

            <div className="field">
              <label htmlFor="mortgage-extraOneTime">One-Time Extra ($ in Month 1)</label>
              <div className={`number-input${fieldError("extraOneTime") ? " has-error" : ""}`}>
                <input
                  id="mortgage-extraOneTime"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.extraOneTime}
                  aria-describedby={fieldError("extraOneTime") ? "mortgage-extraOneTime-error" : undefined}
                  aria-invalid={fieldError("extraOneTime") ? true : undefined}
                  onChange={(e) => updateField("extraOneTime", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("extraOneTime") && <p className="field__error" id="mortgage-extraOneTime-error" role="alert">{fieldError("extraOneTime")}</p>}
            </div>
          </div>
        </div>
      </details>
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div className="answer-panel answer-panel--success" aria-live="polite" aria-atomic="true">
                <p className="answer-panel__label">MONTHLY PRINCIPAL &amp; INTEREST</p>
                <p className="answer-panel__value">{formatCurrency(res.monthlyPI)}</p>
                <p className="answer-panel__explanation">
                  {form.includeCosts
                    ? `Est. total monthly with taxes & fees: ${formatCurrency(res.totalMonthlyPayment)}.`
                    : `${formatCurrency(res.loanAmount)} loan · ${form.loanTermYears} yr · ${form.interestRate}% APR.`}
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span> M = L × [r(1 + r)^n] ÷ [(1 + r)^n − 1]
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Loan Amount</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.loanAmount)}</strong>
                  <span className="mortgage-stat__sub">
                    Down: {formatCurrency(res.downPaymentAmount)} ({res.downPaymentPercent.toFixed(1)}%)
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Interest</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.totalInterest)}</strong>
                  <span className="mortgage-stat__sub">
                    {res.interestSaved > 0.01
                      ? `Saves ${formatCurrency(res.interestSaved)}`
                      : `Total P&I: ${formatCurrency(res.totalPaidPI)}`}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Payoff Time</span>
                  <strong className="mortgage-stat__value">
                    {Math.floor(res.payoffMonths / 12)} yr {res.payoffMonths % 12} mo
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.monthsSaved > 0
                      ? `${res.monthsSaved} mo faster`
                      : `${res.payoffMonths} payments`}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Monthly</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(form.includeCosts ? res.totalMonthlyPayment : res.monthlyPI)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {form.includeCosts ? "P&I + escrow/HOA" : "P&I only"}
                  </span>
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

          {form.includeCosts && (
            <div className="mortgage-breakdown">
              <h3>Estimated monthly payment breakdown</h3>
              <ul>
                <li><span>Principal &amp; Interest</span><strong>{formatCurrency(res.monthlyPI)}</strong></li>
                <li><span>Property Taxes</span><strong>{formatCurrency(res.monthlyPropertyTax)}</strong></li>
                <li><span>Home Insurance</span><strong>{formatCurrency(res.monthlyHomeInsurance)}</strong></li>
                <li><span>PMI (until 80% LTV)</span><strong>{formatCurrency(res.monthlyPMIInitial)}</strong></li>
                <li><span>HOA Fee</span><strong>{formatCurrency(res.monthlyHOA)}</strong></li>
                <li><span>Other Costs</span><strong>{formatCurrency(res.monthlyOtherCosts)}</strong></li>
                <li className="mortgage-breakdown__total"><span>Total Monthly Estimate</span><strong>{formatCurrency(res.totalMonthlyPayment)}</strong></li>
              </ul>
            </div>
          )}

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
                    <th scope="col">Principal</th>
                    <th scope="col">Interest</th>
                    <th scope="col">Extra Principal</th>
                    <th scope="col">Ending Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {scheduleView === "annual"
                    ? res.annualSchedule.map((row) => (
                        <tr key={row.year}>
                          <td>Year {row.year}</td>
                          <td>{formatCurrency(row.principal)}</td>
                          <td>{formatCurrency(row.interest)}</td>
                          <td>{formatCurrency(row.extraPrincipal)}</td>
                          <td>{formatCurrency(row.endingBalance)}</td>
                        </tr>
                      ))
                    : res.monthlySchedule.map((row) => (
                        <tr key={row.month}>
                          <td>Mo {row.month} (Yr {row.year})</td>
                          <td>{formatCurrency(row.principal)}</td>
                          <td>{formatCurrency(row.interest)}</td>
                          <td>{formatCurrency(row.extraPrincipal)}</td>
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
