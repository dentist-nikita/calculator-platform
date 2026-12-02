"use client";

import { useMemo, useState } from "react";
import {
  calculateRentAffordability,
  formatCurrency,
  type IncomeUnit,
  type RentField,
  type RentInput,
} from "@/lib/calculators/rent-calculator";

const INITIAL_INPUT: RentInput = {
  income: "80000",
  incomeUnit: "year",
  monthlyDebt: "0",
};

export function RentCalculator() {
  const [form, setForm] = useState<RentInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateRentAffordability(form), [form]);

  function updateField<K extends RentField>(key: K, value: RentInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: RentField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="rent-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">RENT AFFORDABILITY · 30% &amp; 28/36 RULES</p>
          <h2 id="rent-calculator-heading">Estimate affordable monthly rent from income &amp; debt</h2>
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
              <label title="Gross pre-tax household income." htmlFor="rent-income">
                Pre-Tax Income ($)
              </label>
              <span className="sr-only" id="rent-income-hint">
                Gross pre-tax household income.
              </span>
              <div className={`number-input${fieldError("income") ? " has-error" : ""}`}>
                <input
                  id="rent-income"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.income}
                  aria-describedby={`rent-income-hint${fieldError("income") ? " rent-income-error" : ""}`}
                  aria-invalid={fieldError("income") ? true : undefined}
                  onChange={(e) => updateField("income", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("income") && (
                <p className="field__error" id="rent-income-error" role="alert">{fieldError("income")}</p>
              )}
            </div>

            <div className="field">
              <label title="Whether your entered income is annual or monthly." htmlFor="rent-incomeUnit">
                Income Period
              </label>
              <span className="sr-only" id="rent-incomeUnit-hint">
                Whether your entered income is annual or monthly.
              </span>
              <div className="number-input">
                <select
                  id="rent-incomeUnit"
                  value={form.incomeUnit}
                  aria-describedby="rent-incomeUnit-hint"
                  onChange={(e) => updateField("incomeUnit", e.target.value as IncomeUnit)}
                >
                  <option value="year">Per year</option>
                  <option value="month">Per month</option>
                </select>
              </div>
            </div>

            <div className="field">
              <label title="Monthly auto loans, student loans, credit card minimums, etc." htmlFor="rent-monthlyDebt">
                Monthly Debt Payments ($)
              </label>
              <span className="sr-only" id="rent-monthlyDebt-hint">
                Monthly auto loans, student loans, credit card minimums, etc.
              </span>
              <div className={`number-input${fieldError("monthlyDebt") ? " has-error" : ""}`}>
                <input
                  id="rent-monthlyDebt"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.monthlyDebt}
                  aria-describedby={`rent-monthlyDebt-hint${fieldError("monthlyDebt") ? " rent-monthlyDebt-error" : ""}`}
                  aria-invalid={fieldError("monthlyDebt") ? true : undefined}
                  onChange={(e) => updateField("monthlyDebt", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("monthlyDebt") && (
                <p className="field__error" id="rent-monthlyDebt-error" role="alert">{fieldError("monthlyDebt")}</p>
              )}
            </div>
          </div>
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div className="answer-panel answer-panel--success" aria-live="polite" aria-atomic="true">
                <p className="answer-panel__label">RECOMMENDED MAX MONTHLY RENT</p>
                <p className="answer-panel__value">{formatCurrency(res.recommendedMaxRent)}</p>
                <p className="answer-panel__explanation">
                  {res.debtConstrained
                    ? `Limited by the 36% total debt-to-income cap after ${formatCurrency(res.monthlyDebt)}/mo in existing debt.`
                    : `Based on the 30% gross income guideline (${formatCurrency(res.grossMonthlyIncome)}/mo gross).`}
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span> Rent = min(0.30 × GrossMonthly, max(0, 0.36 × GrossMonthly − Debt))
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Comfortable Target (25%–28%)</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(res.comfortableLowRent)} – {formatCurrency(res.comfortableHighRent)}
                  </strong>
                  <span className="mortgage-stat__sub">Leaves more room for savings &amp; utilities</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">30% Gross Guideline</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.hud30PercentRent)}</strong>
                  <span className="mortgage-stat__sub">Standard HUD housing-cost benchmark</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">36% DTI Ceiling (After Debt)</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.dti36MaxRent)}</strong>
                  <span className="mortgage-stat__sub">
                    Current debt ratio: {res.currentDebtRatioPercent.toFixed(1)}%
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Upper Stretch Limit (40%)</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.stretch40PercentRent)}</strong>
                  <span className="mortgage-stat__sub">High-cost metro upper bound</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid income and debt figures."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
