"use client";

import { useMemo, useState } from "react";
import {
  calculateRothIra,
  formatCurrency,
  IRS_IRA_LIMIT_2026,
  IRS_IRA_LIMIT_50_PLUS_2026,
  type RothIraField,
  type RothIraInput,
  type YesNoOption,
} from "@/lib/calculators/roth-ira-calculator";

const INITIAL_INPUT: RothIraInput = {
  currentBalance: "30000",
  annualContribution: "7000",
  maximizeContribution: "no",
  expectedReturn: "6.5",
  currentAge: "30",
  retirementAge: "65",
  marginalTaxRate: "22",
};

export function RothIraCalculator() {
  const [form, setForm] = useState<RothIraInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateRothIra(form), [form]);

  function updateField<K extends RothIraField>(key: K, value: RothIraInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: RothIraField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="roth-ira-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">ROTH IRA · TAX-FREE GROWTH VS. TAXABLE ACCOUNT</p>
          <h2 id="roth-ira-heading">Estimate your Roth IRA retirement balance</h2>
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

      <div className="mode-picker" role="group" aria-label="Annual contribution mode">
        {(
          [
            ["no", "Custom annual contribution"],
            ["yes", `Maximize 2026 IRS limit ($${IRS_IRA_LIMIT_2026.toLocaleString("en-US")} / $${IRS_IRA_LIMIT_50_PLUS_2026.toLocaleString("en-US")} at 50+)`],
          ] as [YesNoOption, string][]
        ).map(([val, label]) => (
          <button
            key={val}
            type="button"
            className={`mode-pill${form.maximizeContribution === val ? " is-active" : ""}`}
            aria-pressed={form.maximizeContribution === val}
            onClick={() => updateField("maximizeContribution", val)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label title="Current balance in your Roth IRA ($)." htmlFor="roth-currentBalance">
                Current Balance ($)
              </label>
              <span className="sr-only" id="roth-currentBalance-hint">
                Current Roth IRA balance in US dollars.
              </span>
              <div className={`number-input${fieldError("currentBalance") ? " has-error" : ""}`}>
                <input
                  id="roth-currentBalance"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.currentBalance}
                  aria-describedby={`roth-currentBalance-hint${fieldError("currentBalance") ? " roth-currentBalance-error" : ""}`}
                  aria-invalid={fieldError("currentBalance") ? true : undefined}
                  onChange={(e) => updateField("currentBalance", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("currentBalance") && (
                <p className="field__error" id="roth-currentBalance-error" role="alert">
                  {fieldError("currentBalance")}
                </p>
              )}
            </div>

            {form.maximizeContribution === "no" && (
              <div className="field">
                <label title="Annual contribution in dollars (2025 IRS limit $7,000; 2026 limit $7,500 under age 50)." htmlFor="roth-annualContribution">
                  Annual Contribution ($/yr)
                </label>
                <span className="sr-only" id="roth-annualContribution-hint">
                  Annual Roth IRA contribution in US dollars.
                </span>
                <div className={`number-input${fieldError("annualContribution") ? " has-error" : ""}`}>
                  <input
                    id="roth-annualContribution"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.annualContribution}
                    aria-describedby={`roth-annualContribution-hint${fieldError("annualContribution") ? " roth-annualContribution-error" : ""}`}
                    aria-invalid={fieldError("annualContribution") ? true : undefined}
                    onChange={(e) => updateField("annualContribution", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$/yr</span>
                </div>
                {fieldError("annualContribution") && (
                  <p className="field__error" id="roth-annualContribution-error" role="alert">
                    {fieldError("annualContribution")}
                  </p>
                )}
              </div>
            )}

            <div className="field">
              <label title="Expected average annual rate of return (%)." htmlFor="roth-expectedReturn">
                Expected Return (%)
              </label>
              <span className="sr-only" id="roth-expectedReturn-hint">
                Expected annual investment return percentage.
              </span>
              <div className={`number-input${fieldError("expectedReturn") ? " has-error" : ""}`}>
                <input
                  id="roth-expectedReturn"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.expectedReturn}
                  aria-describedby={`roth-expectedReturn-hint${fieldError("expectedReturn") ? " roth-expectedReturn-error" : ""}`}
                  aria-invalid={fieldError("expectedReturn") ? true : undefined}
                  onChange={(e) => updateField("expectedReturn", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("expectedReturn") && (
                <p className="field__error" id="roth-expectedReturn-error" role="alert">
                  {fieldError("expectedReturn")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Your current age in whole years." htmlFor="roth-currentAge">
                Current Age
              </label>
              <span className="sr-only" id="roth-currentAge-hint">
                Current age in whole years.
              </span>
              <div className={`number-input${fieldError("currentAge") ? " has-error" : ""}`}>
                <input
                  id="roth-currentAge"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.currentAge}
                  aria-describedby={`roth-currentAge-hint${fieldError("currentAge") ? " roth-currentAge-error" : ""}`}
                  aria-invalid={fieldError("currentAge") ? true : undefined}
                  onChange={(e) => updateField("currentAge", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yr</span>
              </div>
              {fieldError("currentAge") && (
                <p className="field__error" id="roth-currentAge-error" role="alert">
                  {fieldError("currentAge")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Target retirement age in whole years." htmlFor="roth-retirementAge">
                Retirement Age
              </label>
              <span className="sr-only" id="roth-retirementAge-hint">
                Planned retirement age in whole years.
              </span>
              <div className={`number-input${fieldError("retirementAge") ? " has-error" : ""}`}>
                <input
                  id="roth-retirementAge"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.retirementAge}
                  aria-describedby={`roth-retirementAge-hint${fieldError("retirementAge") ? " roth-retirementAge-error" : ""}`}
                  aria-invalid={fieldError("retirementAge") ? true : undefined}
                  onChange={(e) => updateField("retirementAge", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yr</span>
              </div>
              {fieldError("retirementAge") && (
                <p className="field__error" id="roth-retirementAge-error" role="alert">
                  {fieldError("retirementAge")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Marginal tax rate used to model annual tax drag on a comparable taxable account." htmlFor="roth-marginalTaxRate">
                Marginal Tax Rate (%)
              </label>
              <span className="sr-only" id="roth-marginalTaxRate-hint">
                Marginal tax rate percentage used for taxable account comparison.
              </span>
              <div className={`number-input${fieldError("marginalTaxRate") ? " has-error" : ""}`}>
                <input
                  id="roth-marginalTaxRate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.marginalTaxRate}
                  aria-describedby={`roth-marginalTaxRate-hint${fieldError("marginalTaxRate") ? " roth-marginalTaxRate-error" : ""}`}
                  aria-invalid={fieldError("marginalTaxRate") ? true : undefined}
                  onChange={(e) => updateField("marginalTaxRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("marginalTaxRate") && (
                <p className="field__error" id="roth-marginalTaxRate-error" role="alert">
                  {fieldError("marginalTaxRate")}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="calculator-workbench__result">
          <div
            className={`answer-panel${res ? " answer-panel--success" : ""}`}
            aria-live="polite"
            aria-atomic="true"
          >
            {res ? (
              <>
                <p className="answer-panel__label">ROTH IRA BALANCE AT AGE {form.retirementAge}</p>
                <p className="answer-panel__value">{formatCurrency(res.rothEndingBalance)}</p>
                <p className="formula-caption">
                  Tax-free advantage vs. taxable account:{" "}
                  <strong>{formatCurrency(res.taxSavingsAdvantage)}</strong>
                </p>
              </>
            ) : (
              <>
                <p className="answer-panel__label">CHECK YOUR INPUT</p>
                <p className="answer-panel__error">
                  {!calculation.ok ? calculation.error : "Enter valid Roth IRA inputs."}
                </p>
              </>
            )}
          </div>

          {res && (
            <div className="mortgage-summary-grid">
              <div className="mortgage-stat">
                <span>Comparable Taxable Account</span>
                <strong>{formatCurrency(res.taxableEndingBalance)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Total Principal + Contributions</span>
                <strong>{formatCurrency(res.totalPrincipalAndContributions)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Tax-Free Investment Earnings</span>
                <strong>{formatCurrency(res.totalRothEarnings)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Horizon</span>
                <strong>{res.yearsToRetirement} years</strong>
              </div>
            </div>
          )}
        </div>
      </div>

      {res && (
        <details className="mortgage-disclosure">
          <summary>Annual Roth IRA vs. taxable account schedule ({res.yearsToRetirement} years)</summary>
          <div className="table-scroll">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th>Age</th>
                  <th>Contribution</th>
                  <th>Roth Balance</th>
                  <th>Taxable Balance</th>
                  <th>Tax Advantage</th>
                </tr>
              </thead>
              <tbody>
                {res.annualSchedule.map((row) => (
                  <tr key={row.year}>
                    <td>{row.age}</td>
                    <td>{formatCurrency(row.annualContribution)}</td>
                    <td>{formatCurrency(row.rothBalance)}</td>
                    <td>{formatCurrency(row.taxableBalance)}</td>
                    <td>{formatCurrency(row.taxAdvantage)}</td>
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
