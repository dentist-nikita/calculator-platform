"use client";

import { useMemo, useState } from "react";
import {
  calculateRentalProperty,
  formatCurrency,
  type RentalPropertyField,
  type RentalPropertyInput,
} from "@/lib/calculators/rental-property-calculator";

const INITIAL_INPUT: RentalPropertyInput = {
  purchasePrice: "200000",
  useLoan: true,
  downPaymentPercent: "20",
  interestRate: "6",
  loanTermYears: "30",
  closingCost: "6000",
  needRepairs: false,
  repairCost: "20000",
  afterRepairValue: "260000",
  monthlyRent: "2000",
  otherMonthlyIncome: "0",
  vacancyRate: "5",
  managementFeePercent: "0",
  propertyTaxAnnual: "3000",
  insuranceAnnual: "1200",
  hoaAnnual: "0",
  maintenanceAnnual: "2000",
  otherExpensesAnnual: "500",
  incomeGrowthPercent: "3",
  expenseGrowthPercent: "3",
  appreciationPercent: "3",
  holdingYears: "20",
  sellingCostPercent: "8",
};

export function RentalPropertyCalculator() {
  const [form, setForm] = useState<RentalPropertyInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateRentalProperty(form), [form]);

  function updateField<K extends RentalPropertyField>(key: K, value: RentalPropertyInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: RentalPropertyField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="rental-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">CASH FLOW · CAP RATE · CASH-ON-CASH · IRR</p>
          <h2 id="rental-calculator-heading">Enter rental property &amp; financing details</h2>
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
              <label title="Property purchase price." htmlFor="rp-price">
                Purchase Price ($)
              </label>
              <span className="sr-only" id="rp-price-hint">
                Property purchase price in US dollars.
              </span>
              <div className={`number-input${fieldError("purchasePrice") ? " has-error" : ""}`}>
                <input
                  id="rp-price"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.purchasePrice}
                  aria-describedby={`rp-price-hint${fieldError("purchasePrice") ? " rp-price-error" : ""}`}
                  aria-invalid={fieldError("purchasePrice") ? true : undefined}
                  onChange={(e) => updateField("purchasePrice", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("purchasePrice") && (
                <p className="field__error" id="rp-price-error" role="alert">
                  {fieldError("purchasePrice")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Expected gross monthly rent." htmlFor="rp-rent">
                Monthly Rent ($)
              </label>
              <span className="sr-only" id="rp-rent-hint">
                Expected monthly rental income in dollars.
              </span>
              <div className={`number-input${fieldError("monthlyRent") ? " has-error" : ""}`}>
                <input
                  id="rp-rent"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.monthlyRent}
                  aria-describedby={`rp-rent-hint${fieldError("monthlyRent") ? " rp-rent-error" : ""}`}
                  aria-invalid={fieldError("monthlyRent") ? true : undefined}
                  onChange={(e) => updateField("monthlyRent", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("monthlyRent") && (
                <p className="field__error" id="rp-rent-error" role="alert">
                  {fieldError("monthlyRent")}
                </p>
              )}
            </div>

            <div className="field field--full">
              <label className="checkbox-label" htmlFor="rp-useloan">
                <input
                  id="rp-useloan"
                  type="checkbox"
                  checked={form.useLoan}
                  onChange={(e) => updateField("useLoan", e.target.checked)}
                />
                <span>Use mortgage financing</span>
              </label>
            </div>

            {form.useLoan && (
              <>
                <div className="field">
                  <label title="Down payment percentage of purchase price." htmlFor="rp-down">
                    Down Payment (%)
                  </label>
                  <span className="sr-only" id="rp-down-hint">
                    Down payment percentage.
                  </span>
                  <div className={`number-input${fieldError("downPaymentPercent") ? " has-error" : ""}`}>
                    <input
                      id="rp-down"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.downPaymentPercent}
                      aria-describedby={`rp-down-hint${fieldError("downPaymentPercent") ? " rp-down-error" : ""}`}
                      aria-invalid={fieldError("downPaymentPercent") ? true : undefined}
                      onChange={(e) => updateField("downPaymentPercent", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">%</span>
                  </div>
                  {fieldError("downPaymentPercent") && (
                    <p className="field__error" id="rp-down-error" role="alert">
                      {fieldError("downPaymentPercent")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Mortgage annual interest rate." htmlFor="rp-rate">
                    Interest Rate (%)
                  </label>
                  <span className="sr-only" id="rp-rate-hint">
                    Mortgage annual interest rate percentage.
                  </span>
                  <div className={`number-input${fieldError("interestRate") ? " has-error" : ""}`}>
                    <input
                      id="rp-rate"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.interestRate}
                      aria-describedby={`rp-rate-hint${fieldError("interestRate") ? " rp-rate-error" : ""}`}
                      aria-invalid={fieldError("interestRate") ? true : undefined}
                      onChange={(e) => updateField("interestRate", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">%</span>
                  </div>
                  {fieldError("interestRate") && (
                    <p className="field__error" id="rp-rate-error" role="alert">
                      {fieldError("interestRate")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Mortgage loan term in years." htmlFor="rp-term">
                    Loan Term (Years)
                  </label>
                  <span className="sr-only" id="rp-term-hint">
                    Mortgage loan term in whole years.
                  </span>
                  <div className={`number-input${fieldError("loanTermYears") ? " has-error" : ""}`}>
                    <input
                      id="rp-term"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.loanTermYears}
                      aria-describedby={`rp-term-hint${fieldError("loanTermYears") ? " rp-term-error" : ""}`}
                      aria-invalid={fieldError("loanTermYears") ? true : undefined}
                      onChange={(e) => updateField("loanTermYears", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">yrs</span>
                  </div>
                  {fieldError("loanTermYears") && (
                    <p className="field__error" id="rp-term-error" role="alert">
                      {fieldError("loanTermYears")}
                    </p>
                  )}
                </div>
              </>
            )}

            <div className="field">
              <label title="Upfront buyer closing costs." htmlFor="rp-closing">
                Closing Cost ($)
              </label>
              <span className="sr-only" id="rp-closing-hint">
                Upfront closing costs in dollars.
              </span>
              <div className={`number-input${fieldError("closingCost") ? " has-error" : ""}`}>
                <input
                  id="rp-closing"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.closingCost}
                  aria-describedby={`rp-closing-hint${fieldError("closingCost") ? " rp-closing-error" : ""}`}
                  aria-invalid={fieldError("closingCost") ? true : undefined}
                  onChange={(e) => updateField("closingCost", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("closingCost") && (
                <p className="field__error" id="rp-closing-error" role="alert">
                  {fieldError("closingCost")}
                </p>
              )}
            </div>
          </div>

          <details className="advanced-options">
            <summary>Operating expenses, vacancy, repairs &amp; exit assumptions</summary>
            <div className="input-grid" style={{ marginTop: "0.75rem" }}>
              <div className="field">
                <label title="Annual property taxes." htmlFor="rp-tax">
                  Property Tax ($/yr)
                </label>
                <span className="sr-only" id="rp-tax-hint">Annual property taxes in dollars.</span>
                <div className={`number-input${fieldError("propertyTaxAnnual") ? " has-error" : ""}`}>
                  <input
                    id="rp-tax"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.propertyTaxAnnual}
                    aria-describedby={`rp-tax-hint${fieldError("propertyTaxAnnual") ? " rp-tax-error" : ""}`}
                    aria-invalid={fieldError("propertyTaxAnnual") ? true : undefined}
                    onChange={(e) => updateField("propertyTaxAnnual", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("propertyTaxAnnual") && (
                  <p className="field__error" id="rp-tax-error" role="alert">{fieldError("propertyTaxAnnual")}</p>
                )}
              </div>

              <div className="field">
                <label title="Annual landlord insurance premium." htmlFor="rp-ins">
                  Insurance ($/yr)
                </label>
                <span className="sr-only" id="rp-ins-hint">Annual insurance cost in dollars.</span>
                <div className={`number-input${fieldError("insuranceAnnual") ? " has-error" : ""}`}>
                  <input
                    id="rp-ins"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.insuranceAnnual}
                    aria-describedby={`rp-ins-hint${fieldError("insuranceAnnual") ? " rp-ins-error" : ""}`}
                    aria-invalid={fieldError("insuranceAnnual") ? true : undefined}
                    onChange={(e) => updateField("insuranceAnnual", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("insuranceAnnual") && (
                  <p className="field__error" id="rp-ins-error" role="alert">{fieldError("insuranceAnnual")}</p>
                )}
              </div>

              <div className="field">
                <label title="Annual repairs and maintenance budget." htmlFor="rp-maint">
                  Maintenance ($/yr)
                </label>
                <span className="sr-only" id="rp-maint-hint">Annual maintenance cost in dollars.</span>
                <div className={`number-input${fieldError("maintenanceAnnual") ? " has-error" : ""}`}>
                  <input
                    id="rp-maint"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.maintenanceAnnual}
                    aria-describedby={`rp-maint-hint${fieldError("maintenanceAnnual") ? " rp-maint-error" : ""}`}
                    aria-invalid={fieldError("maintenanceAnnual") ? true : undefined}
                    onChange={(e) => updateField("maintenanceAnnual", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("maintenanceAnnual") && (
                  <p className="field__error" id="rp-maint-error" role="alert">{fieldError("maintenanceAnnual")}</p>
                )}
              </div>

              <div className="field">
                <label title="Annual HOA fees." htmlFor="rp-hoa">
                  HOA Fee ($/yr)
                </label>
                <span className="sr-only" id="rp-hoa-hint">Annual HOA fee in dollars.</span>
                <div className={`number-input${fieldError("hoaAnnual") ? " has-error" : ""}`}>
                  <input
                    id="rp-hoa"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.hoaAnnual}
                    aria-describedby={`rp-hoa-hint${fieldError("hoaAnnual") ? " rp-hoa-error" : ""}`}
                    aria-invalid={fieldError("hoaAnnual") ? true : undefined}
                    onChange={(e) => updateField("hoaAnnual", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("hoaAnnual") && (
                  <p className="field__error" id="rp-hoa-error" role="alert">{fieldError("hoaAnnual")}</p>
                )}
              </div>

              <div className="field">
                <label title="Other annual operating costs." htmlFor="rp-other-exp">
                  Other Costs ($/yr)
                </label>
                <span className="sr-only" id="rp-other-exp-hint">Other annual operating expenses in dollars.</span>
                <div className={`number-input${fieldError("otherExpensesAnnual") ? " has-error" : ""}`}>
                  <input
                    id="rp-other-exp"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.otherExpensesAnnual}
                    aria-describedby={`rp-other-exp-hint${fieldError("otherExpensesAnnual") ? " rp-other-exp-error" : ""}`}
                    aria-invalid={fieldError("otherExpensesAnnual") ? true : undefined}
                    onChange={(e) => updateField("otherExpensesAnnual", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("otherExpensesAnnual") && (
                  <p className="field__error" id="rp-other-exp-error" role="alert">{fieldError("otherExpensesAnnual")}</p>
                )}
              </div>

              <div className="field">
                <label title="Expected annual vacancy rate (% of gross rent)." htmlFor="rp-vacancy">
                  Vacancy Rate (%)
                </label>
                <span className="sr-only" id="rp-vacancy-hint">Expected annual vacancy rate percentage.</span>
                <div className={`number-input${fieldError("vacancyRate") ? " has-error" : ""}`}>
                  <input
                    id="rp-vacancy"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.vacancyRate}
                    aria-describedby={`rp-vacancy-hint${fieldError("vacancyRate") ? " rp-vacancy-error" : ""}`}
                    aria-invalid={fieldError("vacancyRate") ? true : undefined}
                    onChange={(e) => updateField("vacancyRate", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("vacancyRate") && (
                  <p className="field__error" id="rp-vacancy-error" role="alert">{fieldError("vacancyRate")}</p>
                )}
              </div>

              <div className="field">
                <label title="Property management fee (% of collected rent)." htmlFor="rp-mgmt">
                  Management Fee (%)
                </label>
                <span className="sr-only" id="rp-mgmt-hint">Property management fee percentage.</span>
                <div className={`number-input${fieldError("managementFeePercent") ? " has-error" : ""}`}>
                  <input
                    id="rp-mgmt"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.managementFeePercent}
                    aria-describedby={`rp-mgmt-hint${fieldError("managementFeePercent") ? " rp-mgmt-error" : ""}`}
                    aria-invalid={fieldError("managementFeePercent") ? true : undefined}
                    onChange={(e) => updateField("managementFeePercent", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("managementFeePercent") && (
                  <p className="field__error" id="rp-mgmt-error" role="alert">{fieldError("managementFeePercent")}</p>
                )}
              </div>

              <div className="field">
                <label title="Other monthly income (laundry, parking, storage)." htmlFor="rp-other-inc">
                  Other Monthly Income ($)
                </label>
                <span className="sr-only" id="rp-other-inc-hint">Other monthly rental income in dollars.</span>
                <div className={`number-input${fieldError("otherMonthlyIncome") ? " has-error" : ""}`}>
                  <input
                    id="rp-other-inc"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.otherMonthlyIncome}
                    aria-describedby={`rp-other-inc-hint${fieldError("otherMonthlyIncome") ? " rp-other-inc-error" : ""}`}
                    aria-invalid={fieldError("otherMonthlyIncome") ? true : undefined}
                    onChange={(e) => updateField("otherMonthlyIncome", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("otherMonthlyIncome") && (
                  <p className="field__error" id="rp-other-inc-error" role="alert">{fieldError("otherMonthlyIncome")}</p>
                )}
              </div>

              <div className="field field--full">
                <label className="checkbox-label" htmlFor="rp-repairs">
                  <input
                    id="rp-repairs"
                    type="checkbox"
                    checked={form.needRepairs}
                    onChange={(e) => updateField("needRepairs", e.target.checked)}
                  />
                  <span>Include upfront renovation / repair budget</span>
                </label>
              </div>

              {form.needRepairs && (
                <>
                  <div className="field">
                    <label title="Upfront repair and renovation cost." htmlFor="rp-repair-cost">
                      Repair Cost ($)
                    </label>
                    <span className="sr-only" id="rp-repair-cost-hint">Upfront repair cost in dollars.</span>
                    <div className={`number-input${fieldError("repairCost") ? " has-error" : ""}`}>
                      <input
                        id="rp-repair-cost"
                        type="text"
                        inputMode="decimal"
                        maxLength={32}
                        value={form.repairCost}
                        aria-describedby={`rp-repair-cost-hint${fieldError("repairCost") ? " rp-repair-cost-error" : ""}`}
                        aria-invalid={fieldError("repairCost") ? true : undefined}
                        onChange={(e) => updateField("repairCost", e.target.value)}
                      />
                      <span className="number-input__suffix" aria-hidden="true">$</span>
                    </div>
                    {fieldError("repairCost") && (
                      <p className="field__error" id="rp-repair-cost-error" role="alert">{fieldError("repairCost")}</p>
                    )}
                  </div>

                  <div className="field">
                    <label title="After-repair market value (ARV)." htmlFor="rp-arv">
                      Value After Repairs ($)
                    </label>
                    <span className="sr-only" id="rp-arv-hint">Estimated property value after repairs.</span>
                    <div className={`number-input${fieldError("afterRepairValue") ? " has-error" : ""}`}>
                      <input
                        id="rp-arv"
                        type="text"
                        inputMode="decimal"
                        maxLength={32}
                        value={form.afterRepairValue}
                        aria-describedby={`rp-arv-hint${fieldError("afterRepairValue") ? " rp-arv-error" : ""}`}
                        aria-invalid={fieldError("afterRepairValue") ? true : undefined}
                        onChange={(e) => updateField("afterRepairValue", e.target.value)}
                      />
                      <span className="number-input__suffix" aria-hidden="true">$</span>
                    </div>
                    {fieldError("afterRepairValue") && (
                      <p className="field__error" id="rp-arv-error" role="alert">{fieldError("afterRepairValue")}</p>
                    )}
                  </div>
                </>
              )}

              <div className="field">
                <label title="Expected annual rent growth rate." htmlFor="rp-inc-growth">
                  Rent Growth (%/yr)
                </label>
                <span className="sr-only" id="rp-inc-growth-hint">Annual rent growth rate percentage.</span>
                <div className={`number-input${fieldError("incomeGrowthPercent") ? " has-error" : ""}`}>
                  <input
                    id="rp-inc-growth"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.incomeGrowthPercent}
                    aria-describedby={`rp-inc-growth-hint${fieldError("incomeGrowthPercent") ? " rp-inc-growth-error" : ""}`}
                    aria-invalid={fieldError("incomeGrowthPercent") ? true : undefined}
                    onChange={(e) => updateField("incomeGrowthPercent", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("incomeGrowthPercent") && (
                  <p className="field__error" id="rp-inc-growth-error" role="alert">{fieldError("incomeGrowthPercent")}</p>
                )}
              </div>

              <div className="field">
                <label title="Expected annual operating expense inflation." htmlFor="rp-exp-growth">
                  Expense Growth (%/yr)
                </label>
                <span className="sr-only" id="rp-exp-growth-hint">Annual operating expense growth percentage.</span>
                <div className={`number-input${fieldError("expenseGrowthPercent") ? " has-error" : ""}`}>
                  <input
                    id="rp-exp-growth"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.expenseGrowthPercent}
                    aria-describedby={`rp-exp-growth-hint${fieldError("expenseGrowthPercent") ? " rp-exp-growth-error" : ""}`}
                    aria-invalid={fieldError("expenseGrowthPercent") ? true : undefined}
                    onChange={(e) => updateField("expenseGrowthPercent", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("expenseGrowthPercent") && (
                  <p className="field__error" id="rp-exp-growth-error" role="alert">{fieldError("expenseGrowthPercent")}</p>
                )}
              </div>

              <div className="field">
                <label title="Expected annual property appreciation rate." htmlFor="rp-apprec">
                  Appreciation (%/yr)
                </label>
                <span className="sr-only" id="rp-apprec-hint">Annual property appreciation percentage.</span>
                <div className={`number-input${fieldError("appreciationPercent") ? " has-error" : ""}`}>
                  <input
                    id="rp-apprec"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.appreciationPercent}
                    aria-describedby={`rp-apprec-hint${fieldError("appreciationPercent") ? " rp-apprec-error" : ""}`}
                    aria-invalid={fieldError("appreciationPercent") ? true : undefined}
                    onChange={(e) => updateField("appreciationPercent", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("appreciationPercent") && (
                  <p className="field__error" id="rp-apprec-error" role="alert">{fieldError("appreciationPercent")}</p>
                )}
              </div>

              <div className="field">
                <label title="Planned holding period before sale." htmlFor="rp-hold">
                  Holding Length (Years)
                </label>
                <span className="sr-only" id="rp-hold-hint">Holding length in whole years, 1 to 40.</span>
                <div className={`number-input${fieldError("holdingYears") ? " has-error" : ""}`}>
                  <input
                    id="rp-hold"
                    type="text"
                    inputMode="numeric"
                    maxLength={32}
                    value={form.holdingYears}
                    aria-describedby={`rp-hold-hint${fieldError("holdingYears") ? " rp-hold-error" : ""}`}
                    aria-invalid={fieldError("holdingYears") ? true : undefined}
                    onChange={(e) => updateField("holdingYears", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">yrs</span>
                </div>
                {fieldError("holdingYears") && (
                  <p className="field__error" id="rp-hold-error" role="alert">{fieldError("holdingYears")}</p>
                )}
              </div>

              <div className="field">
                <label title="Agent commissions and closing costs at sale (% of sale price)." htmlFor="rp-sell-cost">
                  Cost to Sell (%)
                </label>
                <span className="sr-only" id="rp-sell-cost-hint">Selling cost percentage at exit.</span>
                <div className={`number-input${fieldError("sellingCostPercent") ? " has-error" : ""}`}>
                  <input
                    id="rp-sell-cost"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.sellingCostPercent}
                    aria-describedby={`rp-sell-cost-hint${fieldError("sellingCostPercent") ? " rp-sell-cost-error" : ""}`}
                    aria-invalid={fieldError("sellingCostPercent") ? true : undefined}
                    onChange={(e) => updateField("sellingCostPercent", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("sellingCostPercent") && (
                  <p className="field__error" id="rp-sell-cost-error" role="alert">{fieldError("sellingCostPercent")}</p>
                )}
              </div>
            </div>
          </details>
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div className="answer-panel answer-panel--success" aria-live="polite" aria-atomic="true">
                <p className="answer-panel__label">YEAR 1 MONTHLY CASH FLOW</p>
                <p className="answer-panel__value">{formatCurrency(res.monthlyCashFlowYear1)}/mo</p>
                <p className="answer-panel__explanation">
                  NOI {formatCurrency(res.noiYear1)}/yr − Debt Service{" "}
                  {formatCurrency(res.monthlyMortgagePI * 12)}/yr ={" "}
                  {formatCurrency(res.annualCashFlowYear1)}/yr.
                </p>
              </div>

              <div className="mortgage-summary-grid">
                <div className="mortgage-stat">
                  <span>Cap Rate (Purchase)</span>
                  <strong>{res.capRatePurchase.toFixed(2)}%</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Cash-on-Cash (Yr 1)</span>
                  <strong>{res.cashOnCashReturn.toFixed(2)}%</strong>
                </div>
                <div className="mortgage-stat">
                  <span>{res.holdingYears}-Yr IRR</span>
                  <strong>{res.irrPercent !== null ? `${res.irrPercent.toFixed(2)}%` : "N/A"}</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Total Initial Cash</span>
                  <strong>{formatCurrency(res.totalInitialCash)}</strong>
                </div>
              </div>

              <p className="formula-caption">
                Year 1 Mortgage P&amp;I: {formatCurrency(res.monthlyMortgagePI)}/mo · Total{" "}
                {res.holdingYears}-Yr Profit: {formatCurrency(res.totalProfitAtExit)}.
              </p>
              <p className="mortgage-disclosure">
                Pre-tax investment projection. Income taxes, depreciation, and capital gains are not
                modeled.
              </p>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid rental property inputs."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="schedule-section">
          <h3 style={{ marginBottom: "0.75rem" }}>
            {res.holdingYears}-Year Cash Flow &amp; Equity Projection
          </h3>
          <div className="table-scroll">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th>Year</th>
                  <th>Effective Income</th>
                  <th>Operating Exp.</th>
                  <th>NOI</th>
                  <th>Cash Flow</th>
                  <th>Property Equity</th>
                </tr>
              </thead>
              <tbody>
                {res.annualSchedule.map((row) => (
                  <tr key={row.year}>
                    <td>Year {row.year}</td>
                    <td>{formatCurrency(row.grossIncome)}</td>
                    <td>{formatCurrency(row.operatingExpenses)}</td>
                    <td>{formatCurrency(row.noi)}</td>
                    <td>{formatCurrency(row.cashFlow)}</td>
                    <td>{formatCurrency(row.equity)}</td>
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
