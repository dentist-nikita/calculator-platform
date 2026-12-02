"use client";

import { useMemo, useState } from "react";
import {
  calculateCollegeCost,
  COLLEGE_COST_PRESETS,
  formatCurrency,
  type CollegeCostField,
  type CollegeCostInput,
} from "@/lib/calculators/college-cost-calculator";

const INITIAL_INPUT: CollegeCostInput = {
  todayAnnualCost: "30990",
  costIncreaseRate: "5",
  collegeLengthYears: "4",
  startInYears: "3",
  percentFromSavings: "35",
  currentSavings: "10000",
  returnRate: "5",
  taxRateOnReturn: "25",
};

export function CollegeCostCalculator() {
  const [form, setForm] = useState<CollegeCostInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateCollegeCost(form), [form]);

  function updateField<K extends CollegeCostField>(key: K, value: CollegeCostInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: CollegeCostField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="college-cost-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">COLLEGE COST · TUITION INFLATION &amp; 529 SAVINGS</p>
          <h2 id="college-cost-heading">Project future college costs and monthly savings</h2>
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

      <div className="mode-picker" role="group" aria-label="College cost presets">
        {COLLEGE_COST_PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            className={form.todayAnnualCost === preset.value ? "is-active" : ""}
            aria-pressed={form.todayAnnualCost === preset.value}
            onClick={() => updateField("todayAnnualCost", preset.value)}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label title="Current annual cost of tuition, fees, and room & board." htmlFor="cc-todayAnnualCost">
                Today&apos;s Annual Cost ($)
              </label>
              <span className="sr-only" id="cc-todayAnnualCost-hint">
                Current annual college cost in US dollars.
              </span>
              <div className={`number-input${fieldError("todayAnnualCost") ? " has-error" : ""}`}>
                <input
                  id="cc-todayAnnualCost"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.todayAnnualCost}
                  aria-describedby={`cc-todayAnnualCost-hint${fieldError("todayAnnualCost") ? " cc-todayAnnualCost-error" : ""}`}
                  aria-invalid={fieldError("todayAnnualCost") ? true : undefined}
                  onChange={(e) => updateField("todayAnnualCost", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$/yr</span>
              </div>
              {fieldError("todayAnnualCost") && (
                <p className="field__error" id="cc-todayAnnualCost-error" role="alert">
                  {fieldError("todayAnnualCost")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Expected annual college cost inflation rate (%)." htmlFor="cc-costIncreaseRate">
                College Cost Inflation (%)
              </label>
              <span className="sr-only" id="cc-costIncreaseRate-hint">
                Expected annual percentage increase in college costs.
              </span>
              <div className={`number-input${fieldError("costIncreaseRate") ? " has-error" : ""}`}>
                <input
                  id="cc-costIncreaseRate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.costIncreaseRate}
                  aria-describedby={`cc-costIncreaseRate-hint${fieldError("costIncreaseRate") ? " cc-costIncreaseRate-error" : ""}`}
                  aria-invalid={fieldError("costIncreaseRate") ? true : undefined}
                  onChange={(e) => updateField("costIncreaseRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("costIncreaseRate") && (
                <p className="field__error" id="cc-costIncreaseRate-error" role="alert">
                  {fieldError("costIncreaseRate")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Number of years the student will attend college (1–10)." htmlFor="cc-collegeLengthYears">
                Attendance Duration (Years)
              </label>
              <span className="sr-only" id="cc-collegeLengthYears-hint">
                Number of years attending college.
              </span>
              <div className={`number-input${fieldError("collegeLengthYears") ? " has-error" : ""}`}>
                <input
                  id="cc-collegeLengthYears"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.collegeLengthYears}
                  aria-describedby={`cc-collegeLengthYears-hint${fieldError("collegeLengthYears") ? " cc-collegeLengthYears-error" : ""}`}
                  aria-invalid={fieldError("collegeLengthYears") ? true : undefined}
                  onChange={(e) => updateField("collegeLengthYears", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yr</span>
              </div>
              {fieldError("collegeLengthYears") && (
                <p className="field__error" id="cc-collegeLengthYears-error" role="alert">
                  {fieldError("collegeLengthYears")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Years remaining until freshman year begins (0–25)." htmlFor="cc-startInYears">
                Years Until Start
              </label>
              <span className="sr-only" id="cc-startInYears-hint">
                Whole years until college begins.
              </span>
              <div className={`number-input${fieldError("startInYears") ? " has-error" : ""}`}>
                <input
                  id="cc-startInYears"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.startInYears}
                  aria-describedby={`cc-startInYears-hint${fieldError("startInYears") ? " cc-startInYears-error" : ""}`}
                  aria-invalid={fieldError("startInYears") ? true : undefined}
                  onChange={(e) => updateField("startInYears", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yr</span>
              </div>
              {fieldError("startInYears") && (
                <p className="field__error" id="cc-startInYears-error" role="alert">
                  {fieldError("startInYears")}
                </p>
              )}
            </div>
          </div>

          <details className="mortgage-disclosure">
            <summary>Savings goal, current balance &amp; investment return (optional)</summary>
            <div className="input-grid">
              <div className="field">
                <label title="Percentage of total college cost you plan to cover with savings." htmlFor="cc-percentFromSavings">
                  Percent From Savings (%)
                </label>
                <span className="sr-only" id="cc-percentFromSavings-hint">
                  Target percentage of total college cost funded by savings.
                </span>
                <div className={`number-input${fieldError("percentFromSavings") ? " has-error" : ""}`}>
                  <input
                    id="cc-percentFromSavings"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.percentFromSavings}
                    aria-describedby={`cc-percentFromSavings-hint${fieldError("percentFromSavings") ? " cc-percentFromSavings-error" : ""}`}
                    aria-invalid={fieldError("percentFromSavings") ? true : undefined}
                    onChange={(e) => updateField("percentFromSavings", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("percentFromSavings") && (
                  <p className="field__error" id="cc-percentFromSavings-error" role="alert">
                    {fieldError("percentFromSavings")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Amount already saved for college today." htmlFor="cc-currentSavings">
                  Current Savings ($)
                </label>
                <span className="sr-only" id="cc-currentSavings-hint">
                  Existing college savings balance in US dollars.
                </span>
                <div className={`number-input${fieldError("currentSavings") ? " has-error" : ""}`}>
                  <input
                    id="cc-currentSavings"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.currentSavings}
                    aria-describedby={`cc-currentSavings-hint${fieldError("currentSavings") ? " cc-currentSavings-error" : ""}`}
                    aria-invalid={fieldError("currentSavings") ? true : undefined}
                    onChange={(e) => updateField("currentSavings", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("currentSavings") && (
                  <p className="field__error" id="cc-currentSavings-error" role="alert">
                    {fieldError("currentSavings")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Expected annual investment return rate before taxes." htmlFor="cc-returnRate">
                  Annual Return Rate (%)
                </label>
                <span className="sr-only" id="cc-returnRate-hint">
                  Expected annual investment return percentage.
                </span>
                <div className={`number-input${fieldError("returnRate") ? " has-error" : ""}`}>
                  <input
                    id="cc-returnRate"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.returnRate}
                    aria-describedby={`cc-returnRate-hint${fieldError("returnRate") ? " cc-returnRate-error" : ""}`}
                    aria-invalid={fieldError("returnRate") ? true : undefined}
                    onChange={(e) => updateField("returnRate", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("returnRate") && (
                  <p className="field__error" id="cc-returnRate-error" role="alert">
                    {fieldError("returnRate")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Tax rate on investment gains (set 0% for tax-free 529 plans)." htmlFor="cc-taxRateOnReturn">
                  Tax Rate on Return (%)
                </label>
                <span className="sr-only" id="cc-taxRateOnReturn-hint">
                  Tax rate on investment earnings (0% for 529 plans).
                </span>
                <div className={`number-input${fieldError("taxRateOnReturn") ? " has-error" : ""}`}>
                  <input
                    id="cc-taxRateOnReturn"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.taxRateOnReturn}
                    aria-describedby={`cc-taxRateOnReturn-hint${fieldError("taxRateOnReturn") ? " cc-taxRateOnReturn-error" : ""}`}
                    aria-invalid={fieldError("taxRateOnReturn") ? true : undefined}
                    onChange={(e) => updateField("taxRateOnReturn", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("taxRateOnReturn") && (
                  <p className="field__error" id="cc-taxRateOnReturn-error" role="alert">
                    {fieldError("taxRateOnReturn")}
                  </p>
                )}
              </div>
            </div>
          </details>
        </div>

        <div className="calculator-workbench__result">
          <div
            className={`answer-panel${res ? " answer-panel--success" : ""}`}
            aria-live="polite"
            aria-atomic="true"
          >
            {res ? (
              <>
                <p className="answer-panel__label">TOTAL PROJECTED COLLEGE COST</p>
                <p className="answer-panel__value">{formatCurrency(res.totalProjectedCost)}</p>
                <p className="formula-caption">
                  Required monthly savings:{" "}
                  <strong>{formatCurrency(res.requiredMonthlySavings)}/mo</strong> · Target ({form.percentFromSavings}%):{" "}
                  <strong>{formatCurrency(res.targetSavingsAmount)}</strong>
                </p>
              </>
            ) : (
              <>
                <p className="answer-panel__label">CHECK YOUR INPUT</p>
                <p className="answer-panel__error">
                  {!calculation.ok ? calculation.error : "Enter valid college cost inputs."}
                </p>
              </>
            )}
          </div>

          {res && (
            <div className="mortgage-summary-grid">
              <div className="mortgage-stat">
                <span>Year 1 Projected Cost</span>
                <strong>{formatCurrency(res.firstYearCost)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Savings Target</span>
                <strong>{formatCurrency(res.targetSavingsAmount)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Projected Savings at Start</span>
                <strong>{formatCurrency(res.projectedSavingsAtStart)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Savings Shortfall</span>
                <strong>{formatCurrency(res.savingsShortfall)}</strong>
              </div>
            </div>
          )}
        </div>
      </div>

      {res && res.yearlyBreakdown.length > 0 && (
        <details className="mortgage-disclosure">
          <summary>Year-by-year college cost breakdown ({res.yearlyBreakdown.length} years)</summary>
          <div className="table-scroll">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th>Attendance Year</th>
                  <th>Years From Now</th>
                  <th>Annual Cost</th>
                  <th>Cumulative Cost</th>
                </tr>
              </thead>
              <tbody>
                {res.yearlyBreakdown.map((row) => (
                  <tr key={row.attendanceYear}>
                    <td>Year {row.attendanceYear}</td>
                    <td>{row.yearsFromNow}</td>
                    <td>{formatCurrency(row.annualCost)}</td>
                    <td>{formatCurrency(row.cumulativeCost)}</td>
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
