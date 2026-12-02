"use client";

import { useMemo, useState } from "react";
import {
  calculateRealEstate,
  formatCurrency,
  type RealEstateField,
  type RealEstateInput,
} from "@/lib/calculators/real-estate-calculator";

const INITIAL_INPUT: RealEstateInput = {
  homePrice: "450000",
  downPaymentPercent: "20",
  interestRate: "6.5",
  loanTermYears: "30",
  propertyTaxRate: "1.2",
  homeInsuranceAnnual: "1800",
  hoaMonthly: "0",
  maintenancePercent: "1",
  closingCostPercent: "3",
};

export function RealEstateCalculator() {
  const [form, setForm] = useState<RealEstateInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateRealEstate(form), [form]);

  function updateField<K extends RealEstateField>(key: K, value: RealEstateInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: RealEstateField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="real-estate-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">REAL ESTATE OWNERSHIP · PITI &amp; CLOSING</p>
          <h2 id="real-estate-calculator-heading">Estimate monthly ownership cost &amp; cash to close</h2>
        </div>
        <div className="calculator-card__actions">
          <span className="local-badge"><span aria-hidden="true">●</span> Calculated on this device</span>
          <button type="button" className="reset-btn" onClick={() => setForm(INITIAL_INPUT)}>
            Reset defaults
          </button>
        </div>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label title="Property purchase price." htmlFor="re-homePrice">Home Price ($)</label>
              <span className="sr-only" id="re-homePrice-hint">Property purchase price.</span>
              <div className={`number-input${fieldError("homePrice") ? " has-error" : ""}`}>
                <input
                  id="re-homePrice"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.homePrice}
                  aria-describedby={`re-homePrice-hint${fieldError("homePrice") ? " re-homePrice-error" : ""}`}
                  aria-invalid={fieldError("homePrice") ? true : undefined}
                  onChange={(e) => updateField("homePrice", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("homePrice") && (
                <p className="field__error" id="re-homePrice-error" role="alert">{fieldError("homePrice")}</p>
              )}
            </div>

            <div className="field">
              <label title="Percentage of home price paid upfront." htmlFor="re-downPaymentPercent">
                Down Payment (%)
              </label>
              <span className="sr-only" id="re-downPaymentPercent-hint">
                Percentage of home price paid upfront.
              </span>
              <div className={`number-input${fieldError("downPaymentPercent") ? " has-error" : ""}`}>
                <input
                  id="re-downPaymentPercent"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.downPaymentPercent}
                  aria-describedby={`re-downPaymentPercent-hint${fieldError("downPaymentPercent") ? " re-downPaymentPercent-error" : ""}`}
                  aria-invalid={fieldError("downPaymentPercent") ? true : undefined}
                  onChange={(e) => updateField("downPaymentPercent", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("downPaymentPercent") && (
                <p className="field__error" id="re-downPaymentPercent-error" role="alert">
                  {fieldError("downPaymentPercent")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Annual mortgage interest rate (0% to 100%)." htmlFor="re-interestRate">
                Interest Rate (% APR)
              </label>
              <span className="sr-only" id="re-interestRate-hint">
                Annual mortgage interest rate (0% to 100%).
              </span>
              <div className={`number-input${fieldError("interestRate") ? " has-error" : ""}`}>
                <input
                  id="re-interestRate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.interestRate}
                  aria-describedby={`re-interestRate-hint${fieldError("interestRate") ? " re-interestRate-error" : ""}`}
                  aria-invalid={fieldError("interestRate") ? true : undefined}
                  onChange={(e) => updateField("interestRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("interestRate") && (
                <p className="field__error" id="re-interestRate-error" role="alert">{fieldError("interestRate")}</p>
              )}
            </div>

            <div className="field">
              <label title="Mortgage term in years (1 to 50)." htmlFor="re-loanTermYears">
                Loan Term (Years)
              </label>
              <span className="sr-only" id="re-loanTermYears-hint">
                Mortgage term in years (1 to 50).
              </span>
              <div className={`number-input${fieldError("loanTermYears") ? " has-error" : ""}`}>
                <input
                  id="re-loanTermYears"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.loanTermYears}
                  aria-describedby={`re-loanTermYears-hint${fieldError("loanTermYears") ? " re-loanTermYears-error" : ""}`}
                  aria-invalid={fieldError("loanTermYears") ? true : undefined}
                  onChange={(e) => updateField("loanTermYears", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yr</span>
              </div>
              {fieldError("loanTermYears") && (
                <p className="field__error" id="re-loanTermYears-error" role="alert">{fieldError("loanTermYears")}</p>
              )}
            </div>
          </div>

          <details className="mortgage-disclosure">
            <summary>Taxes, insurance, HOA, maintenance &amp; closing costs</summary>
            <div className="mortgage-disclosure__body">
              <div className="input-grid">
                <div className="field">
                  <label title="Annual property tax as a percentage of home value." htmlFor="re-propertyTaxRate">
                    Property Tax (%/yr)
                  </label>
                  <span className="sr-only" id="re-propertyTaxRate-hint">
                    Annual property tax as a percentage of home value.
                  </span>
                  <div className={`number-input${fieldError("propertyTaxRate") ? " has-error" : ""}`}>
                    <input
                      id="re-propertyTaxRate"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.propertyTaxRate}
                      aria-describedby={`re-propertyTaxRate-hint${fieldError("propertyTaxRate") ? " re-propertyTaxRate-error" : ""}`}
                      aria-invalid={fieldError("propertyTaxRate") ? true : undefined}
                      onChange={(e) => updateField("propertyTaxRate", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">%</span>
                  </div>
                  {fieldError("propertyTaxRate") && (
                    <p className="field__error" id="re-propertyTaxRate-error" role="alert">
                      {fieldError("propertyTaxRate")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Annual homeowners insurance premium." htmlFor="re-homeInsuranceAnnual">
                    Home Insurance ($/yr)
                  </label>
                  <span className="sr-only" id="re-homeInsuranceAnnual-hint">
                    Annual homeowners insurance premium.
                  </span>
                  <div className={`number-input${fieldError("homeInsuranceAnnual") ? " has-error" : ""}`}>
                    <input
                      id="re-homeInsuranceAnnual"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.homeInsuranceAnnual}
                      aria-describedby={`re-homeInsuranceAnnual-hint${fieldError("homeInsuranceAnnual") ? " re-homeInsuranceAnnual-error" : ""}`}
                      aria-invalid={fieldError("homeInsuranceAnnual") ? true : undefined}
                      onChange={(e) => updateField("homeInsuranceAnnual", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">$</span>
                  </div>
                  {fieldError("homeInsuranceAnnual") && (
                    <p className="field__error" id="re-homeInsuranceAnnual-error" role="alert">
                      {fieldError("homeInsuranceAnnual")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Monthly homeowners association fee." htmlFor="re-hoaMonthly">
                    HOA Fee ($/mo)
                  </label>
                  <span className="sr-only" id="re-hoaMonthly-hint">
                    Monthly homeowners association fee.
                  </span>
                  <div className={`number-input${fieldError("hoaMonthly") ? " has-error" : ""}`}>
                    <input
                      id="re-hoaMonthly"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.hoaMonthly}
                      aria-describedby={`re-hoaMonthly-hint${fieldError("hoaMonthly") ? " re-hoaMonthly-error" : ""}`}
                      aria-invalid={fieldError("hoaMonthly") ? true : undefined}
                      onChange={(e) => updateField("hoaMonthly", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">$</span>
                  </div>
                  {fieldError("hoaMonthly") && (
                    <p className="field__error" id="re-hoaMonthly-error" role="alert">{fieldError("hoaMonthly")}</p>
                  )}
                </div>

                <div className="field">
                  <label title="Annual maintenance reserve as % of home price." htmlFor="re-maintenancePercent">
                    Maintenance (%/yr)
                  </label>
                  <span className="sr-only" id="re-maintenancePercent-hint">
                    Annual maintenance reserve as % of home price.
                  </span>
                  <div className={`number-input${fieldError("maintenancePercent") ? " has-error" : ""}`}>
                    <input
                      id="re-maintenancePercent"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.maintenancePercent}
                      aria-describedby={`re-maintenancePercent-hint${fieldError("maintenancePercent") ? " re-maintenancePercent-error" : ""}`}
                      aria-invalid={fieldError("maintenancePercent") ? true : undefined}
                      onChange={(e) => updateField("maintenancePercent", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">%</span>
                  </div>
                  {fieldError("maintenancePercent") && (
                    <p className="field__error" id="re-maintenancePercent-error" role="alert">
                      {fieldError("maintenancePercent")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Estimated buyer closing costs as % of home price." htmlFor="re-closingCostPercent">
                    Closing Costs (%)
                  </label>
                  <span className="sr-only" id="re-closingCostPercent-hint">
                    Estimated buyer closing costs as % of home price.
                  </span>
                  <div className={`number-input${fieldError("closingCostPercent") ? " has-error" : ""}`}>
                    <input
                      id="re-closingCostPercent"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.closingCostPercent}
                      aria-describedby={`re-closingCostPercent-hint${fieldError("closingCostPercent") ? " re-closingCostPercent-error" : ""}`}
                      aria-invalid={fieldError("closingCostPercent") ? true : undefined}
                      onChange={(e) => updateField("closingCostPercent", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">%</span>
                  </div>
                  {fieldError("closingCostPercent") && (
                    <p className="field__error" id="re-closingCostPercent-error" role="alert">
                      {fieldError("closingCostPercent")}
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
                <p className="answer-panel__label">TOTAL MONTHLY OWNERSHIP COST</p>
                <p className="answer-panel__value">{formatCurrency(res.totalMonthlyHousingCost)}</p>
                <p className="answer-panel__explanation">
                  Monthly PITI + HOA is {formatCurrency(res.monthlyPiti)}, plus {formatCurrency(res.monthlyMaintenance)}/mo
                  maintenance reserve.
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span> Monthly Cost = P&amp;I + Tax/12 + Insurance/12 + HOA + Maintenance/12
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Monthly P&amp;I</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.monthlyPrincipalAndInterest)}</strong>
                  <span className="mortgage-stat__sub">Loan amount: {formatCurrency(res.loanAmount)}</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Cash Needed at Closing</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.totalCashNeeded)}</strong>
                  <span className="mortgage-stat__sub">
                    Down: {formatCurrency(res.downPaymentAmount)} · Closing: {formatCurrency(res.closingCostAmount)}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Tax &amp; Insurance / mo</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(res.monthlyPropertyTax + res.monthlyInsurance)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    Tax: {formatCurrency(res.monthlyPropertyTax)} · Ins: {formatCurrency(res.monthlyInsurance)}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Loan Interest</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.totalInterest)}</strong>
                  <span className="mortgage-stat__sub">
                    Over {form.loanTermYears} years ({formatCurrency(res.annualHousingCost)}/yr total)
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid property details."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
