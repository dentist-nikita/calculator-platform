"use client";

import { useMemo, useState } from "react";
import {
  calculate401k,
  formatCurrency,
  IRS_401K_BASE_LIMIT_2026,
  IRS_401K_CATCHUP_50_PLUS_2026,
  type Plan401kField,
  type Plan401kInput,
  type YesNoOption,
} from "@/lib/calculators/401k-calculator";

const INITIAL_INPUT: Plan401kInput = {
  currentAge: "30",
  retirementAge: "65",
  annualSalary: "75000",
  currentBalance: "35000",
  contributionPercent: "10",
  employerMatchPercent: "50",
  employerMatchLimitPercent: "6",
  salaryGrowthRate: "3",
  annualReturnRate: "6.5",
  inflationRate: "2.5",
  enforceIrsLimit: "yes",
};

export function Plan401kCalculator() {
  const [form, setForm] = useState<Plan401kInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculate401k(form), [form]);

  function updateField<K extends Plan401kField>(key: K, value: Plan401kInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: Plan401kField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="plan401k-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">401(K) RETIREMENT · EMPLOYER MATCH &amp; IRS LIMITS</p>
          <h2 id="plan401k-heading">Project your 401(k) balance at retirement</h2>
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
              <label title="Your current age in whole years (18–99)." htmlFor="k401-currentAge">
                Current Age
              </label>
              <span className="sr-only" id="k401-currentAge-hint">
                Your current age in whole years.
              </span>
              <div className={`number-input${fieldError("currentAge") ? " has-error" : ""}`}>
                <input
                  id="k401-currentAge"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.currentAge}
                  aria-describedby={`k401-currentAge-hint${fieldError("currentAge") ? " k401-currentAge-error" : ""}`}
                  aria-invalid={fieldError("currentAge") ? true : undefined}
                  onChange={(e) => updateField("currentAge", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yr</span>
              </div>
              {fieldError("currentAge") && (
                <p className="field__error" id="k401-currentAge-error" role="alert">
                  {fieldError("currentAge")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Target age when you plan to stop contributing." htmlFor="k401-retirementAge">
                Retirement Age
              </label>
              <span className="sr-only" id="k401-retirementAge-hint">
                Expected retirement age in whole years.
              </span>
              <div className={`number-input${fieldError("retirementAge") ? " has-error" : ""}`}>
                <input
                  id="k401-retirementAge"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.retirementAge}
                  aria-describedby={`k401-retirementAge-hint${fieldError("retirementAge") ? " k401-retirementAge-error" : ""}`}
                  aria-invalid={fieldError("retirementAge") ? true : undefined}
                  onChange={(e) => updateField("retirementAge", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yr</span>
              </div>
              {fieldError("retirementAge") && (
                <p className="field__error" id="k401-retirementAge-error" role="alert">
                  {fieldError("retirementAge")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Current gross annual salary before 401(k) deductions." htmlFor="k401-annualSalary">
                Annual Salary ($)
              </label>
              <span className="sr-only" id="k401-annualSalary-hint">
                Current gross annual salary in US dollars.
              </span>
              <div className={`number-input${fieldError("annualSalary") ? " has-error" : ""}`}>
                <input
                  id="k401-annualSalary"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.annualSalary}
                  aria-describedby={`k401-annualSalary-hint${fieldError("annualSalary") ? " k401-annualSalary-error" : ""}`}
                  aria-invalid={fieldError("annualSalary") ? true : undefined}
                  onChange={(e) => updateField("annualSalary", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("annualSalary") && (
                <p className="field__error" id="k401-annualSalary-error" role="alert">
                  {fieldError("annualSalary")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Existing balance in your 401(k) account today." htmlFor="k401-currentBalance">
                Current 401(k) Balance ($)
              </label>
              <span className="sr-only" id="k401-currentBalance-hint">
                Current 401k balance in US dollars.
              </span>
              <div className={`number-input${fieldError("currentBalance") ? " has-error" : ""}`}>
                <input
                  id="k401-currentBalance"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.currentBalance}
                  aria-describedby={`k401-currentBalance-hint${fieldError("currentBalance") ? " k401-currentBalance-error" : ""}`}
                  aria-invalid={fieldError("currentBalance") ? true : undefined}
                  onChange={(e) => updateField("currentBalance", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("currentBalance") && (
                <p className="field__error" id="k401-currentBalance-error" role="alert">
                  {fieldError("currentBalance")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Percentage of salary you contribute each year (2025 IRS limit $23,500; 2026 limit $24,500)." htmlFor="k401-contributionPercent">
                Your Contribution (%)
              </label>
              <span className="sr-only" id="k401-contributionPercent-hint">
                Employee contribution percentage of annual salary.
              </span>
              <div className={`number-input${fieldError("contributionPercent") ? " has-error" : ""}`}>
                <input
                  id="k401-contributionPercent"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.contributionPercent}
                  aria-describedby={`k401-contributionPercent-hint${fieldError("contributionPercent") ? " k401-contributionPercent-error" : ""}`}
                  aria-invalid={fieldError("contributionPercent") ? true : undefined}
                  onChange={(e) => updateField("contributionPercent", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("contributionPercent") && (
                <p className="field__error" id="k401-contributionPercent-error" role="alert">
                  {fieldError("contributionPercent")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Employer match percentage on your matched salary contributions (e.g., 50% or 100%)." htmlFor="k401-employerMatchPercent">
                Employer Match (%)
              </label>
              <span className="sr-only" id="k401-employerMatchPercent-hint">
                Percentage that your employer matches on your eligible contribution.
              </span>
              <div className={`number-input${fieldError("employerMatchPercent") ? " has-error" : ""}`}>
                <input
                  id="k401-employerMatchPercent"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.employerMatchPercent}
                  aria-describedby={`k401-employerMatchPercent-hint${fieldError("employerMatchPercent") ? " k401-employerMatchPercent-error" : ""}`}
                  aria-invalid={fieldError("employerMatchPercent") ? true : undefined}
                  onChange={(e) => updateField("employerMatchPercent", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("employerMatchPercent") && (
                <p className="field__error" id="k401-employerMatchPercent-error" role="alert">
                  {fieldError("employerMatchPercent")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Maximum % of your salary eligible for employer matching (e.g., up to 6% of salary)." htmlFor="k401-employerMatchLimitPercent">
                Employer Match Cap (% Salary)
              </label>
              <span className="sr-only" id="k401-employerMatchLimitPercent-hint">
                Maximum percentage of salary that qualifies for the employer match.
              </span>
              <div className={`number-input${fieldError("employerMatchLimitPercent") ? " has-error" : ""}`}>
                <input
                  id="k401-employerMatchLimitPercent"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.employerMatchLimitPercent}
                  aria-describedby={`k401-employerMatchLimitPercent-hint${fieldError("employerMatchLimitPercent") ? " k401-employerMatchLimitPercent-error" : ""}`}
                  aria-invalid={fieldError("employerMatchLimitPercent") ? true : undefined}
                  onChange={(e) => updateField("employerMatchLimitPercent", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("employerMatchLimitPercent") && (
                <p className="field__error" id="k401-employerMatchLimitPercent-error" role="alert">
                  {fieldError("employerMatchLimitPercent")}
                </p>
              )}
            </div>
          </div>

          <details className="mortgage-disclosure">
            <summary>Salary growth, return rate, inflation &amp; IRS cap (optional)</summary>
            <div className="input-grid">
              <div className="field">
                <label title="Expected annual salary raise percentage." htmlFor="k401-salaryGrowthRate">
                  Annual Salary Increase (%)
                </label>
                <span className="sr-only" id="k401-salaryGrowthRate-hint">
                  Expected annual percentage increase in salary.
                </span>
                <div className={`number-input${fieldError("salaryGrowthRate") ? " has-error" : ""}`}>
                  <input
                    id="k401-salaryGrowthRate"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.salaryGrowthRate}
                    aria-describedby={`k401-salaryGrowthRate-hint${fieldError("salaryGrowthRate") ? " k401-salaryGrowthRate-error" : ""}`}
                    aria-invalid={fieldError("salaryGrowthRate") ? true : undefined}
                    onChange={(e) => updateField("salaryGrowthRate", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("salaryGrowthRate") && (
                  <p className="field__error" id="k401-salaryGrowthRate-error" role="alert">
                    {fieldError("salaryGrowthRate")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Expected average annual investment return before inflation." htmlFor="k401-annualReturnRate">
                  Expected Annual Return (%)
                </label>
                <span className="sr-only" id="k401-annualReturnRate-hint">
                  Expected annual investment return percentage.
                </span>
                <div className={`number-input${fieldError("annualReturnRate") ? " has-error" : ""}`}>
                  <input
                    id="k401-annualReturnRate"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.annualReturnRate}
                    aria-describedby={`k401-annualReturnRate-hint${fieldError("annualReturnRate") ? " k401-annualReturnRate-error" : ""}`}
                    aria-invalid={fieldError("annualReturnRate") ? true : undefined}
                    onChange={(e) => updateField("annualReturnRate", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("annualReturnRate") && (
                  <p className="field__error" id="k401-annualReturnRate-error" role="alert">
                    {fieldError("annualReturnRate")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Expected annual inflation rate used to estimate purchasing power in today's dollars." htmlFor="k401-inflationRate">
                  Expected Inflation (%)
                </label>
                <span className="sr-only" id="k401-inflationRate-hint">
                  Expected annual inflation rate percentage.
                </span>
                <div className={`number-input${fieldError("inflationRate") ? " has-error" : ""}`}>
                  <input
                    id="k401-inflationRate"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.inflationRate}
                    aria-describedby={`k401-inflationRate-hint${fieldError("inflationRate") ? " k401-inflationRate-error" : ""}`}
                    aria-invalid={fieldError("inflationRate") ? true : undefined}
                    onChange={(e) => updateField("inflationRate", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("inflationRate") && (
                  <p className="field__error" id="k401-inflationRate-error" role="alert">
                    {fieldError("inflationRate")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title={`2026 IRS elective deferral limit is $${IRS_401K_BASE_LIMIT_2026.toLocaleString("en-US")} (+$${IRS_401K_CATCHUP_50_PLUS_2026.toLocaleString("en-US")} at age 50+). 2025 limit was $23,500 (+$7,500).`} htmlFor="k401-enforceIrsLimit">
                  Apply 2026 IRS Limit
                </label>
                <span className="sr-only" id="k401-enforceIrsLimit-hint">
                  Choose whether to cap annual employee contributions at the 2026 IRS elective deferral limit.
                </span>
                <div className="number-input">
                  <select
                    id="k401-enforceIrsLimit"
                    aria-describedby="k401-enforceIrsLimit-hint"
                    value={form.enforceIrsLimit}
                    onChange={(e) => updateField("enforceIrsLimit", e.target.value as YesNoOption)}
                  >
                    <option value="yes">Yes ($24,500 / $32,500 at 50+)</option>
                    <option value="no">No (Uncapped %)</option>
                  </select>
                </div>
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
                <p className="answer-panel__label">PROJECTED BALANCE AT AGE {form.retirementAge}</p>
                <p className="answer-panel__value">{formatCurrency(res.endingBalance)}</p>
                <p className="formula-caption">
                  In today&apos;s dollars: <strong>{formatCurrency(res.realEndingBalance)}</strong> · Est. 4% payout:{" "}
                  <strong>{formatCurrency(res.realMonthlyIncome4Pct)}/mo</strong>
                </p>
              </>
            ) : (
              <>
                <p className="answer-panel__label">CHECK YOUR INPUT</p>
                <p className="answer-panel__error">
                  {!calculation.ok ? calculation.error : "Enter valid 401(k) inputs."}
                </p>
              </>
            )}
          </div>

          {res && (
            <div className="mortgage-summary-grid">
              <div className="mortgage-stat">
                <span>Your Contributions</span>
                <strong>{formatCurrency(res.totalEmployeeContributions)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Employer Match Total</span>
                <strong>{formatCurrency(res.totalEmployerContributions)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Investment Growth</span>
                <strong>{formatCurrency(res.totalInvestmentGrowth)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Year 1 Match Received</span>
                <strong>{formatCurrency(res.firstYearEmployerContribution)}</strong>
              </div>
            </div>
          )}
        </div>
      </div>

      {res && (
        <details className="mortgage-disclosure">
          <summary>Annual 401(k) growth schedule ({res.yearsToRetirement} years)</summary>
          <div className="table-scroll">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th>Age</th>
                  <th>Salary</th>
                  <th>Employee</th>
                  <th>Employer</th>
                  <th>Ending Balance</th>
                  <th>Today&apos;s Dollars</th>
                </tr>
              </thead>
              <tbody>
                {res.annualSchedule.map((row) => (
                  <tr key={row.year}>
                    <td>{row.age}</td>
                    <td>{formatCurrency(row.salary)}</td>
                    <td>{formatCurrency(row.employeeContribution)}</td>
                    <td>{formatCurrency(row.employerContribution)}</td>
                    <td>{formatCurrency(row.endingBalance)}</td>
                    <td>{formatCurrency(row.realEndingBalance)}</td>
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
