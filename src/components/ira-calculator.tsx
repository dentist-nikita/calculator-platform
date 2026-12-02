"use client";

import { useMemo, useState } from "react";
import {
  calculateIra,
  formatCurrency,
  type IraField,
  type IraInput,
} from "@/lib/calculators/ira-calculator";

const INITIAL_INPUT: IraInput = {
  currentBalance: "30000",
  annualContribution: "7500",
  expectedReturn: "6.5",
  currentAge: "30",
  retirementAge: "65",
  currentTaxRate: "22",
  retirementTaxRate: "15",
};

export function IraCalculator() {
  const [form, setForm] = useState<IraInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateIra(form), [form]);

  function updateField<K extends IraField>(key: K, value: IraInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: IraField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="ira-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">TRADITIONAL IRA VS. ROTH IRA · AFTER-TAX COMPARISON</p>
          <h2 id="ira-heading">Compare Traditional and Roth IRA after-tax value</h2>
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
              <label title="Current IRA balance in pre-tax dollars ($)." htmlFor="ira-currentBalance">
                Current Balance ($)
              </label>
              <span className="sr-only" id="ira-currentBalance-hint">
                Current IRA balance in US dollars.
              </span>
              <div className={`number-input${fieldError("currentBalance") ? " has-error" : ""}`}>
                <input
                  id="ira-currentBalance"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.currentBalance}
                  aria-describedby={`ira-currentBalance-hint${fieldError("currentBalance") ? " ira-currentBalance-error" : ""}`}
                  aria-invalid={fieldError("currentBalance") ? true : undefined}
                  onChange={(e) => updateField("currentBalance", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("currentBalance") && (
                <p className="field__error" id="ira-currentBalance-error" role="alert">
                  {fieldError("currentBalance")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Annual pre-tax contribution budget ($); Roth contribution is scaled by (1 - current tax rate) for an apples-to-apples comparison." htmlFor="ira-annualContribution">
                Annual Pre-Tax Contribution ($)
              </label>
              <span className="sr-only" id="ira-annualContribution-hint">
                Annual pre-tax IRA contribution in US dollars.
              </span>
              <div className={`number-input${fieldError("annualContribution") ? " has-error" : ""}`}>
                <input
                  id="ira-annualContribution"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.annualContribution}
                  aria-describedby={`ira-annualContribution-hint${fieldError("annualContribution") ? " ira-annualContribution-error" : ""}`}
                  aria-invalid={fieldError("annualContribution") ? true : undefined}
                  onChange={(e) => updateField("annualContribution", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$/yr</span>
              </div>
              {fieldError("annualContribution") && (
                <p className="field__error" id="ira-annualContribution-error" role="alert">
                  {fieldError("annualContribution")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Expected average annual return (%)." htmlFor="ira-expectedReturn">
                Expected Return (%)
              </label>
              <span className="sr-only" id="ira-expectedReturn-hint">
                Expected annual rate of return percentage.
              </span>
              <div className={`number-input${fieldError("expectedReturn") ? " has-error" : ""}`}>
                <input
                  id="ira-expectedReturn"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.expectedReturn}
                  aria-describedby={`ira-expectedReturn-hint${fieldError("expectedReturn") ? " ira-expectedReturn-error" : ""}`}
                  aria-invalid={fieldError("expectedReturn") ? true : undefined}
                  onChange={(e) => updateField("expectedReturn", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("expectedReturn") && (
                <p className="field__error" id="ira-expectedReturn-error" role="alert">
                  {fieldError("expectedReturn")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Your current age in whole years." htmlFor="ira-currentAge">
                Current Age
              </label>
              <span className="sr-only" id="ira-currentAge-hint">
                Current age in whole years.
              </span>
              <div className={`number-input${fieldError("currentAge") ? " has-error" : ""}`}>
                <input
                  id="ira-currentAge"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.currentAge}
                  aria-describedby={`ira-currentAge-hint${fieldError("currentAge") ? " ira-currentAge-error" : ""}`}
                  aria-invalid={fieldError("currentAge") ? true : undefined}
                  onChange={(e) => updateField("currentAge", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yr</span>
              </div>
              {fieldError("currentAge") && (
                <p className="field__error" id="ira-currentAge-error" role="alert">
                  {fieldError("currentAge")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Target retirement age in whole years." htmlFor="ira-retirementAge">
                Retirement Age
              </label>
              <span className="sr-only" id="ira-retirementAge-hint">
                Expected retirement age in whole years.
              </span>
              <div className={`number-input${fieldError("retirementAge") ? " has-error" : ""}`}>
                <input
                  id="ira-retirementAge"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.retirementAge}
                  aria-describedby={`ira-retirementAge-hint${fieldError("retirementAge") ? " ira-retirementAge-error" : ""}`}
                  aria-invalid={fieldError("retirementAge") ? true : undefined}
                  onChange={(e) => updateField("retirementAge", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yr</span>
              </div>
              {fieldError("retirementAge") && (
                <p className="field__error" id="ira-retirementAge-error" role="alert">
                  {fieldError("retirementAge")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Your current marginal income tax rate (%)." htmlFor="ira-currentTaxRate">
                Current Marginal Tax Rate (%)
              </label>
              <span className="sr-only" id="ira-currentTaxRate-hint">
                Current marginal tax rate percentage.
              </span>
              <div className={`number-input${fieldError("currentTaxRate") ? " has-error" : ""}`}>
                <input
                  id="ira-currentTaxRate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.currentTaxRate}
                  aria-describedby={`ira-currentTaxRate-hint${fieldError("currentTaxRate") ? " ira-currentTaxRate-error" : ""}`}
                  aria-invalid={fieldError("currentTaxRate") ? true : undefined}
                  onChange={(e) => updateField("currentTaxRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("currentTaxRate") && (
                <p className="field__error" id="ira-currentTaxRate-error" role="alert">
                  {fieldError("currentTaxRate")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Expected effective tax rate on Traditional IRA withdrawals in retirement (%)." htmlFor="ira-retirementTaxRate">
                Retirement Tax Rate (%)
              </label>
              <span className="sr-only" id="ira-retirementTaxRate-hint">
                Expected tax rate percentage in retirement.
              </span>
              <div className={`number-input${fieldError("retirementTaxRate") ? " has-error" : ""}`}>
                <input
                  id="ira-retirementTaxRate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.retirementTaxRate}
                  aria-describedby={`ira-retirementTaxRate-hint${fieldError("retirementTaxRate") ? " ira-retirementTaxRate-error" : ""}`}
                  aria-invalid={fieldError("retirementTaxRate") ? true : undefined}
                  onChange={(e) => updateField("retirementTaxRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("retirementTaxRate") && (
                <p className="field__error" id="ira-retirementTaxRate-error" role="alert">
                  {fieldError("retirementTaxRate")}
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
                <p className="answer-panel__label">
                  {res.winner === "traditional"
                    ? "TRADITIONAL IRA LEADS AFTER TAX"
                    : res.winner === "roth"
                      ? "ROTH IRA LEADS AFTER TAX"
                      : "EXACT AFTER-TAX TIE"}
                </p>
                <p className="answer-panel__value">
                  {res.winner === "tie"
                    ? formatCurrency(res.rothBalance)
                    : `+${formatCurrency(res.winnerAdvantageAmount)}`}
                </p>
                <p className="formula-caption">
                  Traditional (after tax): <strong>{formatCurrency(res.traditionalAfterTaxBalance)}</strong> · Roth:{" "}
                  <strong>{formatCurrency(res.rothBalance)}</strong>
                </p>
              </>
            ) : (
              <>
                <p className="answer-panel__label">CHECK YOUR INPUT</p>
                <p className="answer-panel__error">
                  {!calculation.ok ? calculation.error : "Enter valid IRA comparison inputs."}
                </p>
              </>
            )}
          </div>

          {res && (
            <div className="mortgage-summary-grid">
              <div className="mortgage-stat">
                <span>Traditional Pre-Tax Balance</span>
                <strong>{formatCurrency(res.traditionalPreTaxBalance)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Traditional After-Tax Value</span>
                <strong>{formatCurrency(res.traditionalAfterTaxBalance)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Roth IRA Tax-Free Balance</span>
                <strong>{formatCurrency(res.rothBalance)}</strong>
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
          <summary>Annual Traditional vs. Roth IRA schedule ({res.yearsToRetirement} years)</summary>
          <div className="table-scroll">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th>Age</th>
                  <th>Traditional (Pre-Tax)</th>
                  <th>Traditional (After-Tax)</th>
                  <th>Roth IRA</th>
                  <th>Roth − Trad (After-Tax)</th>
                </tr>
              </thead>
              <tbody>
                {res.annualSchedule.map((row) => (
                  <tr key={row.year}>
                    <td>{row.age}</td>
                    <td>{formatCurrency(row.traditionalPreTaxBalance)}</td>
                    <td>{formatCurrency(row.traditionalAfterTaxBalance)}</td>
                    <td>{formatCurrency(row.rothBalance)}</td>
                    <td>{formatCurrency(row.rothAdvantage)}</td>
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
