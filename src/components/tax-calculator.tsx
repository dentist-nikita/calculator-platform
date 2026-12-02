"use client";

import { useMemo, useState } from "react";
import {
  calculateFederalTax,
  FILING_STATUS_LABELS,
  formatCurrency,
  formatPercent,
  type DeductionMode,
  type FilingStatus,
  type TaxCalculatorField,
  type TaxCalculatorInput,
  type TaxYear,
} from "@/lib/calculators/tax-calculator";

const INITIAL_INPUT: TaxCalculatorInput = {
  taxYear: "2026",
  filingStatus: "single",
  grossIncome: "85000",
  preTaxDeductions: "5000",
  deductionMode: "standard",
  itemizedDeductions: "0",
  taxCredits: "0",
  taxWithheld: "9000",
};

export function TaxCalculator() {
  const [form, setForm] = useState<TaxCalculatorInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateFederalTax(form), [form]);

  function updateField<K extends TaxCalculatorField>(key: K, value: TaxCalculatorInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: TaxCalculatorField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="tax-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">US FEDERAL INCOME TAX · 2025 &amp; 2026 IRS BRACKETS</p>
          <h2 id="tax-calculator-heading">Enter income &amp; filing details</h2>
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
              <label title="IRS tax year for brackets and standard deduction." htmlFor="tax-year">
                Tax Year
              </label>
              <span className="sr-only" id="tax-year-hint">
                Select 2026 (filed in 2027) or 2025 (filed in 2026).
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
              <label title="IRS filing status determines bracket thresholds and standard deduction." htmlFor="tax-filingStatus">
                Filing Status
              </label>
              <span className="sr-only" id="tax-filingStatus-hint">
                Select your federal filing status.
              </span>
              <div className="number-input">
                <select
                  id="tax-filingStatus"
                  value={form.filingStatus}
                  aria-describedby="tax-filingStatus-hint"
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

            <div className="field">
              <label title="Total annual wages, salary, and other ordinary taxable income." htmlFor="tax-grossIncome">
                Annual Gross Income ($)
              </label>
              <span className="sr-only" id="tax-grossIncome-hint">
                Total annual gross income before deductions.
              </span>
              <div className={`number-input${fieldError("grossIncome") ? " has-error" : ""}`}>
                <input
                  id="tax-grossIncome"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.grossIncome}
                  aria-describedby={`tax-grossIncome-hint${fieldError("grossIncome") ? " tax-grossIncome-error" : ""}`}
                  aria-invalid={fieldError("grossIncome") ? true : undefined}
                  onChange={(e) => updateField("grossIncome", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("grossIncome") && (
                <p className="field__error" id="tax-grossIncome-error" role="alert">
                  {fieldError("grossIncome")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Traditional 401(k), HSA, FSA, or pre-tax health insurance contributions." htmlFor="tax-preTaxDeductions">
                Pre-Tax Deductions ($)
              </label>
              <span className="sr-only" id="tax-preTaxDeductions-hint">
                Annual pre-tax contributions such as 401(k) or HSA.
              </span>
              <div className={`number-input${fieldError("preTaxDeductions") ? " has-error" : ""}`}>
                <input
                  id="tax-preTaxDeductions"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.preTaxDeductions}
                  aria-describedby={`tax-preTaxDeductions-hint${fieldError("preTaxDeductions") ? " tax-preTaxDeductions-error" : ""}`}
                  aria-invalid={fieldError("preTaxDeductions") ? true : undefined}
                  onChange={(e) => updateField("preTaxDeductions", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("preTaxDeductions") && (
                <p className="field__error" id="tax-preTaxDeductions-error" role="alert">
                  {fieldError("preTaxDeductions")}
                </p>
              )}
            </div>
          </div>

          <details className="optional-section">
            <summary>Deductions, credits &amp; withholding (optional)</summary>
            <div className="input-grid" style={{ marginTop: "0.75rem" }}>
              <div className="field">
                <label title="Choose Standard Deduction or enter custom Itemized Deductions." htmlFor="tax-deductionMode">
                  Deduction Method
                </label>
                <span className="sr-only" id="tax-deductionMode-hint">
                  Choose standard or itemized deduction.
                </span>
                <div className="mode-picker" role="group" aria-label="Deduction Method">
                  {(["standard", "itemized"] as DeductionMode[]).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      className={`mode-picker__btn${form.deductionMode === mode ? " is-active" : ""}`}
                      aria-pressed={form.deductionMode === mode}
                      onClick={() => updateField("deductionMode", mode)}
                    >
                      {mode === "standard" ? "Standard" : "Itemized"}
                    </button>
                  ))}
                </div>
              </div>

              {form.deductionMode === "itemized" && (
                <div className="field">
                  <label title="Total Schedule A itemized deductions (SALT, mortgage interest, charity)." htmlFor="tax-itemizedDeductions">
                    Itemized Deductions ($)
                  </label>
                  <span className="sr-only" id="tax-itemizedDeductions-hint">
                    Total annual itemized deductions.
                  </span>
                  <div className={`number-input${fieldError("itemizedDeductions") ? " has-error" : ""}`}>
                    <input
                      id="tax-itemizedDeductions"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.itemizedDeductions}
                      aria-describedby={`tax-itemizedDeductions-hint${fieldError("itemizedDeductions") ? " tax-itemizedDeductions-error" : ""}`}
                      aria-invalid={fieldError("itemizedDeductions") ? true : undefined}
                      onChange={(e) => updateField("itemizedDeductions", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">$</span>
                  </div>
                  {fieldError("itemizedDeductions") && (
                    <p className="field__error" id="tax-itemizedDeductions-error" role="alert">
                      {fieldError("itemizedDeductions")}
                    </p>
                  )}
                </div>
              )}

              <div className="field">
                <label title="Direct dollar-for-dollar tax credits (e.g., Child Tax Credit)." htmlFor="tax-taxCredits">
                  Tax Credits ($)
                </label>
                <span className="sr-only" id="tax-taxCredits-hint">
                  Total non-refundable federal tax credits.
                </span>
                <div className={`number-input${fieldError("taxCredits") ? " has-error" : ""}`}>
                  <input
                    id="tax-taxCredits"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.taxCredits}
                    aria-describedby={`tax-taxCredits-hint${fieldError("taxCredits") ? " tax-taxCredits-error" : ""}`}
                    aria-invalid={fieldError("taxCredits") ? true : undefined}
                    onChange={(e) => updateField("taxCredits", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("taxCredits") && (
                  <p className="field__error" id="tax-taxCredits-error" role="alert">
                    {fieldError("taxCredits")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Federal income tax already withheld from paychecks or paid quarterly." htmlFor="tax-taxWithheld">
                  Federal Tax Withheld ($)
                </label>
                <span className="sr-only" id="tax-taxWithheld-hint">
                  Total federal income tax withheld during the year.
                </span>
                <div className={`number-input${fieldError("taxWithheld") ? " has-error" : ""}`}>
                  <input
                    id="tax-taxWithheld"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.taxWithheld}
                    aria-describedby={`tax-taxWithheld-hint${fieldError("taxWithheld") ? " tax-taxWithheld-error" : ""}`}
                    aria-invalid={fieldError("taxWithheld") ? true : undefined}
                    onChange={(e) => updateField("taxWithheld", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("taxWithheld") && (
                  <p className="field__error" id="tax-taxWithheld-error" role="alert">
                    {fieldError("taxWithheld")}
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
                <p className="answer-panel__label">ESTIMATED FEDERAL INCOME TAX ({res.taxYear})</p>
                <p className="answer-panel__value">{formatCurrency(res.estimatedTax)}</p>
                <p className="answer-panel__explanation">
                  {res.refundOrOwed >= 0
                    ? `Estimated refund: ${formatCurrency(res.refundOrOwed)} (based on ${formatCurrency(res.taxWithheld)} withheld).`
                    : `Estimated tax owed: ${formatCurrency(Math.abs(res.refundOrOwed))} (based on ${formatCurrency(res.taxWithheld)} withheld).`}
                </p>
              </div>

              <div className="mortgage-summary-grid">
                <div className="mortgage-stat">
                  <span>Taxable Income</span>
                  <strong>{formatCurrency(res.taxableIncome)}</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Effective Tax Rate</span>
                  <strong>{formatPercent(res.effectiveTaxRate)}</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Marginal Bracket</span>
                  <strong>{res.marginalTaxRate}%</strong>
                </div>
                <div className="mortgage-stat">
                  <span>After-Tax Income</span>
                  <strong>{formatCurrency(res.afterTaxIncome)}</strong>
                </div>
              </div>

              <p className="formula-caption">
                Source: {res.sourceLabel} · {FILING_STATUS_LABELS[res.filingStatus]} ·{" "}
                {res.deductionMode === "standard" ? "Standard" : "Itemized"} deduction{" "}
                {formatCurrency(res.appliedDeduction)}.
              </p>
              <p className="mortgage-disclosure">
                Planning estimate only, not tax or legal advice. Excludes FICA payroll taxes,
                state/local income taxes, AMT, and capital gains rates.
              </p>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid tax inputs."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="schedule-section">
          <h3>Progressive Bracket Breakdown ({res.taxYear})</h3>
          <div className="table-scroll">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th scope="col">Bracket Rate</th>
                  <th scope="col">Taxable Income Range</th>
                  <th scope="col">Income in Bracket</th>
                  <th scope="col">Tax in Bracket</th>
                </tr>
              </thead>
              <tbody>
                {res.bracketBreakdown.map((row) => (
                  <tr key={row.rate}>
                    <td>{row.rate}%</td>
                    <td>
                      {formatCurrency(row.min)} –{" "}
                      {row.max !== null ? formatCurrency(row.max) : "and above"}
                    </td>
                    <td>{formatCurrency(row.taxableInBracket)}</td>
                    <td>{formatCurrency(row.taxInBracket)}</td>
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
