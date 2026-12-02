"use client";

import { useMemo, useState } from "react";
import {
  calculateHouseAffordability,
  DTI_PRESET_LABELS,
  formatCurrency,
  formatCurrencyCents,
  type AffordabilityMode,
  type AmountUnit,
  type DtiPreset,
  type HouseAffordabilityField,
  type HouseAffordabilityInput,
} from "@/lib/calculators/house-affordability-calculator";

const INITIAL_INPUT: HouseAffordabilityInput = {
  mode: "income",
  annualIncome: "120000",
  monthlyBudget: "3500",
  loanTermYears: "30",
  interestRate: "7.125",
  monthlyDebt: "0",
  downPayment: "20",
  downPaymentUnit: "percent",
  dtiPreset: "conventional",
  customDtiPercent: "30",
  includeTaxesAndFees: true,
  propertyTax: "1.5",
  propertyTaxUnit: "percent",
  hoa: "0",
  hoaUnit: "amount",
  insurance: "0.5",
  insuranceUnit: "percent",
};

export function HouseAffordabilityCalculator() {
  const [form, setForm] = useState<HouseAffordabilityInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateHouseAffordability(form), [form]);

  function updateField<K extends HouseAffordabilityField>(
    key: K,
    value: HouseAffordabilityInput[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: HouseAffordabilityField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="house-affordability-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HOME AFFORDABILITY · 28/36, FHA, VA &amp; BUDGET</p>
          <h2 id="house-affordability-heading">Estimate how much house you can afford</h2>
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

      <div className="mode-picker" role="group" aria-label="Affordability calculation mode">
        {(
          [
            ["income", "Based on Income & DTI"],
            ["budget", "Based on Monthly Budget"],
          ] as [AffordabilityMode, string][]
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
            {form.mode === "income" ? (
              <>
                <div className="field">
                  <label title="Gross annual household income before taxes ($)." htmlFor="ha-annualIncome">
                    Annual Household Income ($)
                  </label>
                  <span className="sr-only" id="ha-annualIncome-hint">
                    Gross annual household income before taxes in dollars.
                  </span>
                  <div className={`number-input${fieldError("annualIncome") ? " has-error" : ""}`}>
                    <input
                      id="ha-annualIncome"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.annualIncome}
                      aria-describedby={`ha-annualIncome-hint${fieldError("annualIncome") ? " ha-annualIncome-error" : ""}`}
                      aria-invalid={fieldError("annualIncome") ? true : undefined}
                      onChange={(e) => updateField("annualIncome", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">$/yr</span>
                  </div>
                  {fieldError("annualIncome") && (
                    <p className="field__error" id="ha-annualIncome-error" role="alert">
                      {fieldError("annualIncome")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Recurring monthly debt payments (auto, student, credit cards)." htmlFor="ha-monthlyDebt">
                    Monthly Debt Payments ($)
                  </label>
                  <span className="sr-only" id="ha-monthlyDebt-hint">
                    Recurring monthly non-housing debt payments in dollars.
                  </span>
                  <div className={`number-input${fieldError("monthlyDebt") ? " has-error" : ""}`}>
                    <input
                      id="ha-monthlyDebt"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.monthlyDebt}
                      aria-describedby={`ha-monthlyDebt-hint${fieldError("monthlyDebt") ? " ha-monthlyDebt-error" : ""}`}
                      aria-invalid={fieldError("monthlyDebt") ? true : undefined}
                      onChange={(e) => updateField("monthlyDebt", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">$/mo</span>
                  </div>
                  {fieldError("monthlyDebt") && (
                    <p className="field__error" id="ha-monthlyDebt-error" role="alert">
                      {fieldError("monthlyDebt")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Lender debt-to-income underwriting rule." htmlFor="ha-dtiPreset">
                    Debt-to-Income (DTI) Rule
                  </label>
                  <span className="sr-only" id="ha-dtiPreset-hint">
                    Select conventional, FHA, VA, or custom DTI ratio rule.
                  </span>
                  <select
                    id="ha-dtiPreset"
                    value={form.dtiPreset}
                    aria-describedby="ha-dtiPreset-hint"
                    onChange={(e) => updateField("dtiPreset", e.target.value as DtiPreset)}
                  >
                    {(Object.keys(DTI_PRESET_LABELS) as DtiPreset[]).map((preset) => (
                      <option key={preset} value={preset}>
                        {DTI_PRESET_LABELS[preset]}
                      </option>
                    ))}
                  </select>
                </div>

                {form.dtiPreset === "custom" && (
                  <div className="field">
                    <label title="Custom maximum DTI percentage (1% to 80%)." htmlFor="ha-customDtiPercent">
                      Custom DTI Ratio (%)
                    </label>
                    <span className="sr-only" id="ha-customDtiPercent-hint">
                      Custom maximum debt-to-income ratio percentage.
                    </span>
                    <div className={`number-input${fieldError("customDtiPercent") ? " has-error" : ""}`}>
                      <input
                        id="ha-customDtiPercent"
                        type="text"
                        inputMode="decimal"
                        maxLength={32}
                        value={form.customDtiPercent}
                        aria-describedby={`ha-customDtiPercent-hint${fieldError("customDtiPercent") ? " ha-customDtiPercent-error" : ""}`}
                        aria-invalid={fieldError("customDtiPercent") ? true : undefined}
                        onChange={(e) => updateField("customDtiPercent", e.target.value)}
                      />
                      <span className="number-input__suffix" aria-hidden="true">%</span>
                    </div>
                    {fieldError("customDtiPercent") && (
                      <p className="field__error" id="ha-customDtiPercent-error" role="alert">
                        {fieldError("customDtiPercent")}
                      </p>
                    )}
                  </div>
                )}
              </>
            ) : (
              <div className="field">
                <label title="Maximum monthly housing payment you want to spend ($)." htmlFor="ha-monthlyBudget">
                  Monthly Housing Budget ($)
                </label>
                <span className="sr-only" id="ha-monthlyBudget-hint">
                  Maximum monthly housing budget in dollars.
                </span>
                <div className={`number-input${fieldError("monthlyBudget") ? " has-error" : ""}`}>
                  <input
                    id="ha-monthlyBudget"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.monthlyBudget}
                    aria-describedby={`ha-monthlyBudget-hint${fieldError("monthlyBudget") ? " ha-monthlyBudget-error" : ""}`}
                    aria-invalid={fieldError("monthlyBudget") ? true : undefined}
                    onChange={(e) => updateField("monthlyBudget", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$/mo</span>
                </div>
                {fieldError("monthlyBudget") && (
                  <p className="field__error" id="ha-monthlyBudget-error" role="alert">
                    {fieldError("monthlyBudget")}
                  </p>
                )}
              </div>
            )}

            <div className="field">
              <label title="Down payment as a percentage of home price or fixed dollar amount." htmlFor="ha-downPayment">
                Down Payment ({form.downPaymentUnit === "percent" ? "%" : "$"})
              </label>
              <span className="sr-only" id="ha-downPayment-hint">
                Down payment amount or percentage of home price.
              </span>
              <div className={`number-input${fieldError("downPayment") ? " has-error" : ""}`}>
                <input
                  id="ha-downPayment"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.downPayment}
                  aria-describedby={`ha-downPayment-hint${fieldError("downPayment") ? " ha-downPayment-error" : ""}`}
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
                <p className="field__error" id="ha-downPayment-error" role="alert">
                  {fieldError("downPayment")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Mortgage interest rate (% APR)." htmlFor="ha-interestRate">
                Interest Rate (% APR)
              </label>
              <span className="sr-only" id="ha-interestRate-hint">
                Annual mortgage interest rate percentage.
              </span>
              <div className={`number-input${fieldError("interestRate") ? " has-error" : ""}`}>
                <input
                  id="ha-interestRate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.interestRate}
                  aria-describedby={`ha-interestRate-hint${fieldError("interestRate") ? " ha-interestRate-error" : ""}`}
                  aria-invalid={fieldError("interestRate") ? true : undefined}
                  onChange={(e) => updateField("interestRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("interestRate") && (
                <p className="field__error" id="ha-interestRate-error" role="alert">
                  {fieldError("interestRate")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Mortgage loan term in years (1 to 50)." htmlFor="ha-loanTermYears">
                Loan Term (Years)
              </label>
              <span className="sr-only" id="ha-loanTermYears-hint">
                Mortgage loan term in whole years from 1 to 50.
              </span>
              <div className={`number-input${fieldError("loanTermYears") ? " has-error" : ""}`}>
                <input
                  id="ha-loanTermYears"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.loanTermYears}
                  aria-describedby={`ha-loanTermYears-hint${fieldError("loanTermYears") ? " ha-loanTermYears-error" : ""}`}
                  aria-invalid={fieldError("loanTermYears") ? true : undefined}
                  onChange={(e) => updateField("loanTermYears", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yr</span>
              </div>
              {fieldError("loanTermYears") && (
                <p className="field__error" id="ha-loanTermYears-error" role="alert">
                  {fieldError("loanTermYears")}
                </p>
              )}
            </div>
          </div>

          <details className="mortgage-disclosure">
            <summary>Property tax, homeowners insurance &amp; HOA fees</summary>
            <div className="mortgage-disclosure__body">
              {form.mode === "budget" && (
                <label className="checkbox-field" htmlFor="ha-includeTaxesAndFees">
                  <input
                    id="ha-includeTaxesAndFees"
                    type="checkbox"
                    checked={form.includeTaxesAndFees}
                    onChange={(e) => updateField("includeTaxesAndFees", e.target.checked)}
                  />
                  <span>Include property tax, insurance &amp; HOA inside monthly budget</span>
                </label>
              )}

              <div className="input-grid">
                <div className="field">
                  <label title="Annual property tax (% of home price or $/year)." htmlFor="ha-propertyTax">
                    Property Tax ({form.propertyTaxUnit === "percent" ? "%/yr" : "$/yr"})
                  </label>
                  <span className="sr-only" id="ha-propertyTax-hint">
                    Annual property tax as a percentage of home price or annual dollar amount.
                  </span>
                  <div className={`number-input${fieldError("propertyTax") ? " has-error" : ""}`}>
                    <input
                      id="ha-propertyTax"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.propertyTax}
                      aria-describedby={`ha-propertyTax-hint${fieldError("propertyTax") ? " ha-propertyTax-error" : ""}`}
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
                    <p className="field__error" id="ha-propertyTax-error" role="alert">
                      {fieldError("propertyTax")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Annual homeowners insurance (% of home price or $/year)." htmlFor="ha-insurance">
                    Homeowners Insurance ({form.insuranceUnit === "percent" ? "%/yr" : "$/yr"})
                  </label>
                  <span className="sr-only" id="ha-insurance-hint">
                    Annual homeowners insurance as a percentage of home price or annual dollar amount.
                  </span>
                  <div className={`number-input${fieldError("insurance") ? " has-error" : ""}`}>
                    <input
                      id="ha-insurance"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.insurance}
                      aria-describedby={`ha-insurance-hint${fieldError("insurance") ? " ha-insurance-error" : ""}`}
                      aria-invalid={fieldError("insurance") ? true : undefined}
                      onChange={(e) => updateField("insurance", e.target.value)}
                    />
                    <select
                      aria-label="Insurance unit"
                      value={form.insuranceUnit}
                      onChange={(e) => updateField("insuranceUnit", e.target.value as AmountUnit)}
                    >
                      <option value="percent">%</option>
                      <option value="amount">$</option>
                    </select>
                  </div>
                  {fieldError("insurance") && (
                    <p className="field__error" id="ha-insurance-error" role="alert">
                      {fieldError("insurance")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="HOA or co-op dues (% of home price/yr or $/month)." htmlFor="ha-hoa">
                    HOA / Co-op Fee ({form.hoaUnit === "percent" ? "%/yr" : "$/mo"})
                  </label>
                  <span className="sr-only" id="ha-hoa-hint">
                    HOA or co-op dues as a monthly dollar amount or annual percentage of home price.
                  </span>
                  <div className={`number-input${fieldError("hoa") ? " has-error" : ""}`}>
                    <input
                      id="ha-hoa"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.hoa}
                      aria-describedby={`ha-hoa-hint${fieldError("hoa") ? " ha-hoa-error" : ""}`}
                      aria-invalid={fieldError("hoa") ? true : undefined}
                      onChange={(e) => updateField("hoa", e.target.value)}
                    />
                    <select
                      aria-label="HOA fee unit"
                      value={form.hoaUnit}
                      onChange={(e) => updateField("hoaUnit", e.target.value as AmountUnit)}
                    >
                      <option value="amount">$</option>
                      <option value="percent">%</option>
                    </select>
                  </div>
                  {fieldError("hoa") && (
                    <p className="field__error" id="ha-hoa-error" role="alert">
                      {fieldError("hoa")}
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
                <p className="answer-panel__label">AFFORDABLE HOME PRICE</p>
                <p className="answer-panel__value">{formatCurrency(res.affordableHomePrice)}</p>
                <p className="answer-panel__explanation">
                  {res.debtExceedsDtiLimit
                    ? "Monthly debt exceeds your selected DTI limit, leaving $0 for housing."
                    : `Est. monthly housing payment ${formatCurrencyCents(res.totalMonthlyPayment)} with ${formatCurrency(res.downPaymentAmount)} (${res.downPaymentPercent.toFixed(1)}%) down.`}
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span> Max Budget = min(Income × Front DTI, Income × Back DTI − Debt)
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Max Mortgage Loan</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.loanAmount)}</strong>
                  <span className="mortgage-stat__sub">
                    P&amp;I: {formatCurrencyCents(res.monthlyPI)}/mo
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Down Payment</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.downPaymentAmount)}</strong>
                  <span className="mortgage-stat__sub">{res.downPaymentPercent.toFixed(1)}% of home price</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Monthly Taxes &amp; Fees</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrencyCents(res.monthlyPropertyTax + res.monthlyInsurance + res.monthlyHoa)}
                  </strong>
                  <span className="mortgage-stat__sub">Tax, insurance &amp; HOA combined</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Cash Needed at Closing</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.cashNeededAtClosing)}</strong>
                  <span className="mortgage-stat__sub">
                    Includes ~3% closing ({formatCurrency(res.closingCostsEstimate)})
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
            <span className="mortgage-stat__label">Monthly Principal &amp; Interest</span>
            <strong className="mortgage-stat__value">{formatCurrencyCents(res.monthlyPI)}</strong>
            <span className="mortgage-stat__sub">
              {form.loanTermYears}-yr fixed at {form.interestRate}% APR
            </span>
          </div>
          <div className="mortgage-stat">
            <span className="mortgage-stat__label">Monthly Property Tax</span>
            <strong className="mortgage-stat__value">{formatCurrencyCents(res.monthlyPropertyTax)}</strong>
            <span className="mortgage-stat__sub">Escrow estimate</span>
          </div>
          <div className="mortgage-stat">
            <span className="mortgage-stat__label">Insurance &amp; HOA</span>
            <strong className="mortgage-stat__value">
              {formatCurrencyCents(res.monthlyInsurance + res.monthlyHoa)}
            </strong>
            <span className="mortgage-stat__sub">
              Ins. {formatCurrencyCents(res.monthlyInsurance)} + HOA {formatCurrencyCents(res.monthlyHoa)}
            </span>
          </div>
          <div className="mortgage-stat">
            <span className="mortgage-stat__label">Front-End / Back-End DTI</span>
            <strong className="mortgage-stat__value">
              {res.frontEndDtiPercent !== null && res.backEndDtiPercent !== null
                ? `${res.frontEndDtiPercent.toFixed(1)}% / ${res.backEndDtiPercent.toFixed(1)}%`
                : "Budget mode"}
            </strong>
            <span className="mortgage-stat__sub">
              Max housing budget: {formatCurrencyCents(res.maxMonthlyHousingBudget)}/mo
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
