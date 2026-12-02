"use client";

import { useMemo, useState } from "react";
import {
  calculateRetirement,
  formatCurrency,
  type RetirementField,
  type RetirementInput,
} from "@/lib/calculators/retirement-calculator";

const INITIAL_INPUT: RetirementInput = {
  currentAge: "35",
  retirementAge: "67",
  lifeExpectancy: "88",
  currentSavings: "50000",
  monthlyContribution: "800",
  desiredMonthlyIncome: "4500",
  otherMonthlyIncome: "1800",
  preRetirementReturn: "7",
  postRetirementReturn: "5",
  inflationRate: "2.5",
};

export function RetirementCalculator() {
  const [form, setForm] = useState<RetirementInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateRetirement(form), [form]);

  function updateField<K extends RetirementField>(key: K, value: RetirementInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: RetirementField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="retirement-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">RETIREMENT PLANNING · ACCUMULATION &amp; LONGEVITY</p>
          <h2 id="retirement-heading">Estimate your retirement nest egg &amp; portfolio longevity</h2>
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
              <label title="Your current age in whole years." htmlFor="ret-currentAge">
                Current Age
              </label>
              <span className="sr-only" id="ret-currentAge-hint">
                Your current age in whole years.
              </span>
              <div className={`number-input${fieldError("currentAge") ? " has-error" : ""}`}>
                <input
                  id="ret-currentAge"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.currentAge}
                  aria-describedby={`ret-currentAge-hint${fieldError("currentAge") ? " ret-currentAge-error" : ""}`}
                  aria-invalid={fieldError("currentAge") ? true : undefined}
                  onChange={(e) => updateField("currentAge", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yr</span>
              </div>
              {fieldError("currentAge") && (
                <p className="field__error" id="ret-currentAge-error" role="alert">
                  {fieldError("currentAge")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Planned age when you retire and start portfolio withdrawals." htmlFor="ret-retirementAge">
                Retirement Age
              </label>
              <span className="sr-only" id="ret-retirementAge-hint">
                Planned retirement age in whole years.
              </span>
              <div className={`number-input${fieldError("retirementAge") ? " has-error" : ""}`}>
                <input
                  id="ret-retirementAge"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.retirementAge}
                  aria-describedby={`ret-retirementAge-hint${fieldError("retirementAge") ? " ret-retirementAge-error" : ""}`}
                  aria-invalid={fieldError("retirementAge") ? true : undefined}
                  onChange={(e) => updateField("retirementAge", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yr</span>
              </div>
              {fieldError("retirementAge") && (
                <p className="field__error" id="ret-retirementAge-error" role="alert">
                  {fieldError("retirementAge")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Planning horizon age for retirement withdrawals." htmlFor="ret-lifeExpectancy">
                Life Expectancy
              </label>
              <span className="sr-only" id="ret-lifeExpectancy-hint">
                Planning life expectancy age in whole years.
              </span>
              <div className={`number-input${fieldError("lifeExpectancy") ? " has-error" : ""}`}>
                <input
                  id="ret-lifeExpectancy"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.lifeExpectancy}
                  aria-describedby={`ret-lifeExpectancy-hint${fieldError("lifeExpectancy") ? " ret-lifeExpectancy-error" : ""}`}
                  aria-invalid={fieldError("lifeExpectancy") ? true : undefined}
                  onChange={(e) => updateField("lifeExpectancy", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yr</span>
              </div>
              {fieldError("lifeExpectancy") && (
                <p className="field__error" id="ret-lifeExpectancy-error" role="alert">
                  {fieldError("lifeExpectancy")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Current total retirement savings across 401(k), IRA, and brokerage accounts." htmlFor="ret-currentSavings">
                Current Savings ($)
              </label>
              <span className="sr-only" id="ret-currentSavings-hint">
                Current retirement savings in US dollars.
              </span>
              <div className={`number-input${fieldError("currentSavings") ? " has-error" : ""}`}>
                <input
                  id="ret-currentSavings"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.currentSavings}
                  aria-describedby={`ret-currentSavings-hint${fieldError("currentSavings") ? " ret-currentSavings-error" : ""}`}
                  aria-invalid={fieldError("currentSavings") ? true : undefined}
                  onChange={(e) => updateField("currentSavings", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("currentSavings") && (
                <p className="field__error" id="ret-currentSavings-error" role="alert">
                  {fieldError("currentSavings")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Total monthly contribution added until retirement." htmlFor="ret-monthlyContribution">
                Monthly Savings ($/mo)
              </label>
              <span className="sr-only" id="ret-monthlyContribution-hint">
                Monthly retirement contribution in US dollars.
              </span>
              <div className={`number-input${fieldError("monthlyContribution") ? " has-error" : ""}`}>
                <input
                  id="ret-monthlyContribution"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.monthlyContribution}
                  aria-describedby={`ret-monthlyContribution-hint${fieldError("monthlyContribution") ? " ret-monthlyContribution-error" : ""}`}
                  aria-invalid={fieldError("monthlyContribution") ? true : undefined}
                  onChange={(e) => updateField("monthlyContribution", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$/mo</span>
              </div>
              {fieldError("monthlyContribution") && (
                <p className="field__error" id="ret-monthlyContribution-error" role="alert">
                  {fieldError("monthlyContribution")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Total monthly retirement spending target expressed in today's dollars." htmlFor="ret-desiredMonthlyIncome">
                Desired Income (Today&apos;s $/mo)
              </label>
              <span className="sr-only" id="ret-desiredMonthlyIncome-hint">
                Desired monthly retirement income in today&apos;s US dollars.
              </span>
              <div className={`number-input${fieldError("desiredMonthlyIncome") ? " has-error" : ""}`}>
                <input
                  id="ret-desiredMonthlyIncome"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.desiredMonthlyIncome}
                  aria-describedby={`ret-desiredMonthlyIncome-hint${fieldError("desiredMonthlyIncome") ? " ret-desiredMonthlyIncome-error" : ""}`}
                  aria-invalid={fieldError("desiredMonthlyIncome") ? true : undefined}
                  onChange={(e) => updateField("desiredMonthlyIncome", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$/mo</span>
              </div>
              {fieldError("desiredMonthlyIncome") && (
                <p className="field__error" id="ret-desiredMonthlyIncome-error" role="alert">
                  {fieldError("desiredMonthlyIncome")}
                </p>
              )}
            </div>
          </div>

          <details className="mortgage-disclosure">
            <summary>Social Security / pension income, return rates &amp; inflation (optional)</summary>
            <div className="input-grid">
              <div className="field">
                <label title="Estimated monthly Social Security or pension income in today's dollars." htmlFor="ret-otherMonthlyIncome">
                  Other Monthly Income (Today&apos;s $)
                </label>
                <span className="sr-only" id="ret-otherMonthlyIncome-hint">
                  Other monthly retirement income such as Social Security in today&apos;s dollars.
                </span>
                <div className={`number-input${fieldError("otherMonthlyIncome") ? " has-error" : ""}`}>
                  <input
                    id="ret-otherMonthlyIncome"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.otherMonthlyIncome}
                    aria-describedby={`ret-otherMonthlyIncome-hint${fieldError("otherMonthlyIncome") ? " ret-otherMonthlyIncome-error" : ""}`}
                    aria-invalid={fieldError("otherMonthlyIncome") ? true : undefined}
                    onChange={(e) => updateField("otherMonthlyIncome", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$/mo</span>
                </div>
                {fieldError("otherMonthlyIncome") && (
                  <p className="field__error" id="ret-otherMonthlyIncome-error" role="alert">
                    {fieldError("otherMonthlyIncome")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Expected annual nominal return before retirement (%)." htmlFor="ret-preRetirementReturn">
                  Pre-Retirement Return (%)
                </label>
                <span className="sr-only" id="ret-preRetirementReturn-hint">
                  Expected annual investment return percentage before retirement.
                </span>
                <div className={`number-input${fieldError("preRetirementReturn") ? " has-error" : ""}`}>
                  <input
                    id="ret-preRetirementReturn"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.preRetirementReturn}
                    aria-describedby={`ret-preRetirementReturn-hint${fieldError("preRetirementReturn") ? " ret-preRetirementReturn-error" : ""}`}
                    aria-invalid={fieldError("preRetirementReturn") ? true : undefined}
                    onChange={(e) => updateField("preRetirementReturn", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("preRetirementReturn") && (
                  <p className="field__error" id="ret-preRetirementReturn-error" role="alert">
                    {fieldError("preRetirementReturn")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Expected annual nominal return during retirement (%)." htmlFor="ret-postRetirementReturn">
                  Post-Retirement Return (%)
                </label>
                <span className="sr-only" id="ret-postRetirementReturn-hint">
                  Expected annual investment return percentage during retirement.
                </span>
                <div className={`number-input${fieldError("postRetirementReturn") ? " has-error" : ""}`}>
                  <input
                    id="ret-postRetirementReturn"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.postRetirementReturn}
                    aria-describedby={`ret-postRetirementReturn-hint${fieldError("postRetirementReturn") ? " ret-postRetirementReturn-error" : ""}`}
                    aria-invalid={fieldError("postRetirementReturn") ? true : undefined}
                    onChange={(e) => updateField("postRetirementReturn", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("postRetirementReturn") && (
                  <p className="field__error" id="ret-postRetirementReturn-error" role="alert">
                    {fieldError("postRetirementReturn")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Expected annual inflation rate (%) used to adjust withdrawals and purchasing power." htmlFor="ret-inflationRate">
                  Inflation Rate (%)
                </label>
                <span className="sr-only" id="ret-inflationRate-hint">
                  Expected annual inflation rate percentage.
                </span>
                <div className={`number-input${fieldError("inflationRate") ? " has-error" : ""}`}>
                  <input
                    id="ret-inflationRate"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.inflationRate}
                    aria-describedby={`ret-inflationRate-hint${fieldError("inflationRate") ? " ret-inflationRate-error" : ""}`}
                    aria-invalid={fieldError("inflationRate") ? true : undefined}
                    onChange={(e) => updateField("inflationRate", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("inflationRate") && (
                  <p className="field__error" id="ret-inflationRate-error" role="alert">
                    {fieldError("inflationRate")}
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
                <p className="answer-panel__label">PROJECTED NEST EGG AT AGE {form.retirementAge}</p>
                <p className="answer-panel__value">{formatCurrency(res.nominalBalanceAtRetirement)}</p>
                <p className="formula-caption">
                  In today&apos;s dollars: <strong>{formatCurrency(res.realBalanceAtRetirement)}</strong> ·{" "}
                  {res.moneyLastsThroughLifeExpectancy
                    ? `Lasts through age ${form.lifeExpectancy}+`
                    : `Depletes around age ${res.depletionAge?.toFixed(1)}`}
                </p>
              </>
            ) : (
              <>
                <p className="answer-panel__label">CHECK YOUR INPUT</p>
                <p className="answer-panel__error">
                  {!calculation.ok ? calculation.error : "Enter valid retirement inputs."}
                </p>
              </>
            )}
          </div>

          {res && (
            <div className="mortgage-summary-grid">
              <div className="mortgage-stat">
                <span>Net Portfolio Need (Today&apos;s $)</span>
                <strong>{formatCurrency(res.netMonthlyNeedToday)}/mo</strong>
              </div>
              <div className="mortgage-stat">
                <span>Balance at Age {form.lifeExpectancy} (Nominal)</span>
                <strong>{formatCurrency(res.nominalEndingBalance)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Balance at Age {form.lifeExpectancy} (Today&apos;s $)</span>
                <strong>{formatCurrency(res.realEndingBalance)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Scenario Estimate Only</span>
                <strong>Not financial advice</strong>
              </div>
            </div>
          )}
        </div>
      </div>

      {res && (
        <details className="mortgage-disclosure">
          <summary>Year-by-year accumulation &amp; withdrawal schedule ({res.annualSchedule.length} years)</summary>
          <div className="table-scroll">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th>Age</th>
                  <th>Phase</th>
                  <th>Contribution / Withdrawal</th>
                  <th>Nominal Balance</th>
                  <th>Today&apos;s Dollars</th>
                </tr>
              </thead>
              <tbody>
                {res.annualSchedule.map((row) => (
                  <tr key={row.age}>
                    <td>{row.age}</td>
                    <td>{row.phase}</td>
                    <td>{formatCurrency(row.annualContributionOrWithdrawal)}</td>
                    <td>{formatCurrency(row.nominalEndingBalance)}</td>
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
