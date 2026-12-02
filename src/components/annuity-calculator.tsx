"use client";

import { useMemo, useState } from "react";
import {
  calculateAnnuity,
  formatCurrency,
  type AnnuityAdditionTiming,
  type AnnuityField,
  type AnnuityInput,
} from "@/lib/calculators/annuity-calculator";

const INITIAL_INPUT: AnnuityInput = {
  startingPrincipal: "20000",
  annualAddition: "10000",
  monthlyAddition: "0",
  additionTiming: "beginning",
  annualGrowthRate: "6",
  years: "10",
};

export function AnnuityCalculator() {
  const [form, setForm] = useState<AnnuityInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateAnnuity(form), [form]);

  function updateField<K extends AnnuityField>(key: K, value: AnnuityInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: AnnuityField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="annuity-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">DEFERRED ANNUITY ACCUMULATION</p>
          <h2 id="annuity-heading">Project annuity growth with annual and monthly additions</h2>
        </div>
        <div className="calculator-card__actions">
          <span className="local-badge"><span aria-hidden="true">●</span> Calculated on this device</span>
          <button type="button" className="reset-btn" onClick={() => setForm(INITIAL_INPUT)}>
            Reset defaults
          </button>
        </div>
      </div>

      <div className="mode-picker" role="group" aria-label="Addition timing">
        {(
          [
            { id: "beginning", label: "Add at beginning of period" },
            { id: "end", label: "Add at end of period" },
          ] as { id: AnnuityAdditionTiming; label: string }[]
        ).map((timing) => (
          <button
            key={timing.id}
            type="button"
            className={`mode-picker__button${form.additionTiming === timing.id ? " is-active" : ""}`}
            aria-pressed={form.additionTiming === timing.id}
            onClick={() => updateField("additionTiming", timing.id)}
          >
            {timing.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label title="Initial lump-sum principal invested in the annuity ($0 to $100,000,000)." htmlFor="an-startingPrincipal">
                Starting Principal ($)
              </label>
              <span className="sr-only" id="an-startingPrincipal-hint">
                Initial lump-sum principal invested in the annuity ($0 to $100,000,000).
              </span>
              <div className={`number-input${fieldError("startingPrincipal") ? " has-error" : ""}`}>
                <input
                  id="an-startingPrincipal"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.startingPrincipal}
                  aria-describedby={`an-startingPrincipal-hint${fieldError("startingPrincipal") ? " an-startingPrincipal-error" : ""}`}
                  aria-invalid={fieldError("startingPrincipal") ? true : undefined}
                  onChange={(e) => updateField("startingPrincipal", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("startingPrincipal") && (
                <p className="field__error" id="an-startingPrincipal-error" role="alert">
                  {fieldError("startingPrincipal")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Recurring annual contribution ($0 to $10,000,000)." htmlFor="an-annualAddition">
                Annual Addition ($/yr)
              </label>
              <span className="sr-only" id="an-annualAddition-hint">
                Recurring annual contribution ($0 to $10,000,000).
              </span>
              <div className={`number-input${fieldError("annualAddition") ? " has-error" : ""}`}>
                <input
                  id="an-annualAddition"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.annualAddition}
                  aria-describedby={`an-annualAddition-hint${fieldError("annualAddition") ? " an-annualAddition-error" : ""}`}
                  aria-invalid={fieldError("annualAddition") ? true : undefined}
                  onChange={(e) => updateField("annualAddition", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$/yr</span>
              </div>
              {fieldError("annualAddition") && (
                <p className="field__error" id="an-annualAddition-error" role="alert">
                  {fieldError("annualAddition")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Recurring monthly contribution ($0 to $1,000,000)." htmlFor="an-monthlyAddition">
                Monthly Addition ($/mo)
              </label>
              <span className="sr-only" id="an-monthlyAddition-hint">
                Recurring monthly contribution ($0 to $1,000,000).
              </span>
              <div className={`number-input${fieldError("monthlyAddition") ? " has-error" : ""}`}>
                <input
                  id="an-monthlyAddition"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.monthlyAddition}
                  aria-describedby={`an-monthlyAddition-hint${fieldError("monthlyAddition") ? " an-monthlyAddition-error" : ""}`}
                  aria-invalid={fieldError("monthlyAddition") ? true : undefined}
                  onChange={(e) => updateField("monthlyAddition", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$/mo</span>
              </div>
              {fieldError("monthlyAddition") && (
                <p className="field__error" id="an-monthlyAddition-error" role="alert">
                  {fieldError("monthlyAddition")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Expected annual compound growth rate (0% to 50%)." htmlFor="an-annualGrowthRate">
                Annual Growth Rate (%)
              </label>
              <span className="sr-only" id="an-annualGrowthRate-hint">
                Expected annual compound growth rate (0% to 50%).
              </span>
              <div className={`number-input${fieldError("annualGrowthRate") ? " has-error" : ""}`}>
                <input
                  id="an-annualGrowthRate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.annualGrowthRate}
                  aria-describedby={`an-annualGrowthRate-hint${fieldError("annualGrowthRate") ? " an-annualGrowthRate-error" : ""}`}
                  aria-invalid={fieldError("annualGrowthRate") ? true : undefined}
                  onChange={(e) => updateField("annualGrowthRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("annualGrowthRate") && (
                <p className="field__error" id="an-annualGrowthRate-error" role="alert">
                  {fieldError("annualGrowthRate")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Number of years to accumulate (1 to 80)." htmlFor="an-years">
                Accumulation Years
              </label>
              <span className="sr-only" id="an-years-hint">
                Number of years to accumulate (1 to 80).
              </span>
              <div className={`number-input${fieldError("years") ? " has-error" : ""}`}>
                <input
                  id="an-years"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.years}
                  aria-describedby={`an-years-hint${fieldError("years") ? " an-years-error" : ""}`}
                  aria-invalid={fieldError("years") ? true : undefined}
                  onChange={(e) => updateField("years", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yr</span>
              </div>
              {fieldError("years") && (
                <p className="field__error" id="an-years-error" role="alert">
                  {fieldError("years")}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div className="answer-panel answer-panel--success" aria-live="polite" aria-atomic="true">
                <p className="answer-panel__label">PROJECTED ENDING BALANCE</p>
                <p className="answer-panel__value">{formatCurrency(res.endingBalance)}</p>
                <p className="answer-panel__explanation">
                  After {res.years} {res.years === 1 ? "year" : "years"} at {res.annualGrowthRate}% annual
                  growth ({res.additionTiming === "beginning" ? "beginning" : "end"}-of-period additions).
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span> r_m = (1 + r_annual)^(1/12) − 1 · monthly compounded
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Starting Principal</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.startingPrincipal)}</strong>
                  <span className="mortgage-stat__sub">Initial lump sum</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Additions</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.totalAdditions)}</strong>
                  <span className="mortgage-stat__sub">
                    Principal + additions: {formatCurrency(res.totalPrincipalAndAdditions)}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Interest Earned</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.totalInterestEarned)}</strong>
                  <span className="mortgage-stat__sub">
                    {res.endingBalance > 0
                      ? `${((res.totalInterestEarned / res.endingBalance) * 100).toFixed(1)}% of ending balance`
                      : "0.0% of ending balance"}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid annuity parameters to calculate."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && res.schedule.length > 0 && (
        <details className="mortgage-disclosure" style={{ marginTop: "18px" }}>
          <summary>Annual Accumulation Schedule ({res.schedule.length} years)</summary>
          <div className="mortgage-disclosure__body">
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th>Year</th>
                    <th>Starting Balance</th>
                    <th>Additions</th>
                    <th>Interest Earned</th>
                    <th>Ending Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {res.schedule.map((row) => (
                    <tr key={row.year}>
                      <td>{row.year}</td>
                      <td>{formatCurrency(row.startingBalance)}</td>
                      <td>{formatCurrency(row.additions)}</td>
                      <td>{formatCurrency(row.interestEarned)}</td>
                      <td>{formatCurrency(row.endingBalance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </details>
      )}
    </section>
  );
}
