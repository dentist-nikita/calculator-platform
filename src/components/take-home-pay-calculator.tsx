"use client";

import { useMemo, useState } from "react";
import {
  calculateTakeHomePay,
  FILING_STATUS_LABELS,
  PAY_FREQUENCY_CONFIG,
  type PayFrequency,
  type TakeHomePayField,
  type TakeHomePayInput,
} from "@/lib/calculators/take-home-pay-calculator";
import {
  formatCurrency,
  formatPercent,
  type FilingStatus,
  type TaxYear,
} from "@/lib/calculators/tax-calculator";

const INITIAL_INPUT: TakeHomePayInput = {
  taxYear: "2026",
  filingStatus: "single",
  annualGross: "80000",
  payFrequency: "biweekly",
  preTax401kPercent: "5",
  preTaxHsaHealth: "1200",
  stateTaxRate: "4.5",
  localTaxRate: "0",
};

export function TakeHomePayCalculator() {
  const [form, setForm] = useState<TakeHomePayInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateTakeHomePay(form), [form]);

  function updateField<K extends TakeHomePayField>(key: K, value: TakeHomePayInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: TakeHomePayField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="paycheck-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">US PAYCHECK ESTIMATOR · FEDERAL + FICA + STATE</p>
          <h2 id="paycheck-calculator-heading">Enter salary, pay frequency &amp; deductions</h2>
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
              <label title="IRS and SSA tax year for brackets and Social Security wage base." htmlFor="pay-taxYear">
                Tax Year
              </label>
              <span className="sr-only" id="pay-taxYear-hint">
                Select 2026 or 2025 federal tax and Social Security rules.
              </span>
              <div className="mode-picker" role="group" aria-label="Tax Year">
                {(["2026", "2025"] as TaxYear[]).map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    className={`mode-picker__btn${form.taxYear === yr ? " is-active" : ""}`}
                    aria-pressed={form.taxYear === yr}
                    onClick={() => updateField("taxYear", yr)}
                  >
                    {yr}
                  </button>
                ))}
              </div>
            </div>

            <div className="field">
              <label title="How often you receive a paycheck." htmlFor="pay-frequency">
                Pay Frequency
              </label>
              <span className="sr-only" id="pay-frequency-hint">
                Number of paychecks per year.
              </span>
              <div className="number-input">
                <select
                  id="pay-frequency"
                  value={form.payFrequency}
                  aria-describedby="pay-frequency-hint"
                  onChange={(e) => updateField("payFrequency", e.target.value as PayFrequency)}
                  style={{ width: "100%", background: "transparent", border: 0, font: "inherit", color: "inherit" }}
                >
                  {(Object.keys(PAY_FREQUENCY_CONFIG) as PayFrequency[]).map((freq) => (
                    <option key={freq} value={freq}>
                      {PAY_FREQUENCY_CONFIG[freq].label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="field">
              <label title="Annual gross salary before taxes or payroll deductions." htmlFor="pay-annualGross">
                Annual Gross Salary ($)
              </label>
              <span className="sr-only" id="pay-annualGross-hint">
                Total annual gross salary in US dollars.
              </span>
              <div className={`number-input${fieldError("annualGross") ? " has-error" : ""}`}>
                <input
                  id="pay-annualGross"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.annualGross}
                  aria-describedby={`pay-annualGross-hint${fieldError("annualGross") ? " pay-annualGross-error" : ""}`}
                  aria-invalid={fieldError("annualGross") ? true : undefined}
                  onChange={(e) => updateField("annualGross", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("annualGross") && (
                <p className="field__error" id="pay-annualGross-error" role="alert">
                  {fieldError("annualGross")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Federal filing status used for standard deduction and tax brackets." htmlFor="pay-filingStatus">
                Filing Status
              </label>
              <span className="sr-only" id="pay-filingStatus-hint">
                Select federal tax filing status.
              </span>
              <div className="number-input">
                <select
                  id="pay-filingStatus"
                  value={form.filingStatus}
                  aria-describedby="pay-filingStatus-hint"
                  onChange={(e) => updateField("filingStatus", e.target.value as FilingStatus)}
                  style={{ width: "100%", background: "transparent", border: 0, font: "inherit", color: "inherit" }}
                >
                  {(Object.keys(FILING_STATUS_LABELS) as FilingStatus[]).map((status) => (
                    <option key={status} value={status}>
                      {FILING_STATUS_LABELS[status]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <details className="optional-section">
            <summary>Pre-tax deductions &amp; state/local taxes (optional)</summary>
            <div className="input-grid" style={{ marginTop: "0.75rem" }}>
              <div className="field">
                <label title="Percentage of gross pay contributed to a traditional 401(k)." htmlFor="pay-preTax401kPercent">
                  401(k) Contribution (%)
                </label>
                <span className="sr-only" id="pay-preTax401kPercent-hint">
                  Traditional 401(k) percentage (0 to 100%).
                </span>
                <div className={`number-input${fieldError("preTax401kPercent") ? " has-error" : ""}`}>
                  <input
                    id="pay-preTax401kPercent"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.preTax401kPercent}
                    aria-describedby={`pay-preTax401kPercent-hint${fieldError("preTax401kPercent") ? " pay-preTax401kPercent-error" : ""}`}
                    aria-invalid={fieldError("preTax401kPercent") ? true : undefined}
                    onChange={(e) => updateField("preTax401kPercent", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("preTax401kPercent") && (
                  <p className="field__error" id="pay-preTax401kPercent-error" role="alert">
                    {fieldError("preTax401kPercent")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Annual Section 125 health insurance and HSA payroll deductions." htmlFor="pay-preTaxHsaHealth">
                  HSA / Health ($/yr)
                </label>
                <span className="sr-only" id="pay-preTaxHsaHealth-hint">
                  Annual pre-tax HSA and health insurance premiums.
                </span>
                <div className={`number-input${fieldError("preTaxHsaHealth") ? " has-error" : ""}`}>
                  <input
                    id="pay-preTaxHsaHealth"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.preTaxHsaHealth}
                    aria-describedby={`pay-preTaxHsaHealth-hint${fieldError("preTaxHsaHealth") ? " pay-preTaxHsaHealth-error" : ""}`}
                    aria-invalid={fieldError("preTaxHsaHealth") ? true : undefined}
                    onChange={(e) => updateField("preTaxHsaHealth", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("preTaxHsaHealth") && (
                  <p className="field__error" id="pay-preTaxHsaHealth-error" role="alert">
                    {fieldError("preTaxHsaHealth")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Estimated flat effective state income tax rate (0% for no-tax states)." htmlFor="pay-stateTaxRate">
                  State Tax Rate (%)
                </label>
                <span className="sr-only" id="pay-stateTaxRate-hint">
                  Effective state income tax percentage (0 to 25%).
                </span>
                <div className={`number-input${fieldError("stateTaxRate") ? " has-error" : ""}`}>
                  <input
                    id="pay-stateTaxRate"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.stateTaxRate}
                    aria-describedby={`pay-stateTaxRate-hint${fieldError("stateTaxRate") ? " pay-stateTaxRate-error" : ""}`}
                    aria-invalid={fieldError("stateTaxRate") ? true : undefined}
                    onChange={(e) => updateField("stateTaxRate", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("stateTaxRate") && (
                  <p className="field__error" id="pay-stateTaxRate-error" role="alert">
                    {fieldError("stateTaxRate")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Estimated local or city income tax rate." htmlFor="pay-localTaxRate">
                  Local / City Tax (%)
                </label>
                <span className="sr-only" id="pay-localTaxRate-hint">
                  Local or city income tax percentage (0 to 15%).
                </span>
                <div className={`number-input${fieldError("localTaxRate") ? " has-error" : ""}`}>
                  <input
                    id="pay-localTaxRate"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.localTaxRate}
                    aria-describedby={`pay-localTaxRate-hint${fieldError("localTaxRate") ? " pay-localTaxRate-error" : ""}`}
                    aria-invalid={fieldError("localTaxRate") ? true : undefined}
                    onChange={(e) => updateField("localTaxRate", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("localTaxRate") && (
                  <p className="field__error" id="pay-localTaxRate-error" role="alert">
                    {fieldError("localTaxRate")}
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
                <p className="answer-panel__label">
                  ESTIMATED TAKE-HOME ({PAY_FREQUENCY_CONFIG[res.payFrequency].label.toUpperCase()})
                </p>
                <p className="answer-panel__value">{formatCurrency(res.perPaycheckNet)}</p>
                <p className="answer-panel__explanation">
                  {formatCurrency(res.annualNet)} net per year ({formatPercent(res.takeHomePercent)} of{" "}
                  {formatCurrency(res.annualGross)} gross) after {formatCurrency(res.totalTaxes)} in
                  total taxes.
                </p>
              </div>

              <div className="mortgage-summary-grid">
                <div className="mortgage-stat">
                  <span>Gross Paycheck</span>
                  <strong>{formatCurrency(res.perPaycheckGross)}</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Federal Tax / yr</span>
                  <strong>{formatCurrency(res.federalIncomeTax)}</strong>
                </div>
                <div className="mortgage-stat">
                  <span>FICA (SS + Med) / yr</span>
                  <strong>
                    {formatCurrency(
                      res.socialSecurityTax + res.medicareTax + res.additionalMedicareTax
                    )}
                  </strong>
                </div>
                <div className="mortgage-stat">
                  <span>Effective Tax Rate</span>
                  <strong>{formatPercent(res.effectiveTotalTaxRate)}</strong>
                </div>
              </div>

              <p className="formula-caption">
                {res.taxYear} IRS &amp; SSA rules · Social Security 6.2% up to{" "}
                {formatCurrency(res.socialSecurityWageBase)} · Medicare 1.45% (+0.9% over threshold).
              </p>
              <p className="mortgage-disclosure">
                Planning estimate only, not payroll or tax advice. Actual withholding depends on W-4
                elections and state bracket tables.
              </p>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid paycheck inputs."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="schedule-section">
          <h3>Paycheck Breakdown ({PAY_FREQUENCY_CONFIG[res.payFrequency].label})</h3>
          <div className="table-scroll">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th scope="col">Item</th>
                  <th scope="col">Per Paycheck</th>
                  <th scope="col">Annual Total</th>
                </tr>
              </thead>
              <tbody>
                {res.lineItems.map((item) => (
                  <tr key={item.label}>
                    <td>{item.label}</td>
                    <td>{formatCurrency(item.perPaycheck)}</td>
                    <td>{formatCurrency(item.annual)}</td>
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
