"use client";

import { useMemo, useState } from "react";
import {
  COMPOUNDING_OPTIONS,
  formatCurrency,
  formatPercent,
  type CompoundingFrequency,
} from "@/lib/calculators/compound-interest-calculator";
import {
  calculateInvestment,
  type ContributionFrequency,
  type ContributionTiming,
  type InvestmentField,
  type InvestmentInput,
} from "@/lib/calculators/investment-calculator";

const INITIAL_INPUT: InvestmentInput = {
  startingAmount: "20000",
  years: "10",
  returnRate: "6",
  compoundingFrequency: "annually",
  additionalContribution: "1000",
  contributionFrequency: "monthly",
  contributionTiming: "end",
};

const SELECT_STYLE: React.CSSProperties = {
  width: "100%",
  height: "100%",
  border: 0,
  outline: 0,
  background: "transparent",
  padding: "0 12px",
  fontSize: "15px",
  color: "#23332d",
};

export function InvestmentCalculator() {
  const [form, setForm] = useState<InvestmentInput>(INITIAL_INPUT);

  const calc = useMemo(() => calculateInvestment(form), [form]);

  function updateField<K extends InvestmentField>(key: K, value: InvestmentInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: InvestmentField): string | undefined {
    return !calc.ok && calc.field === key ? calc.error : undefined;
  }

  function handleReset() {
    setForm(INITIAL_INPUT);
  }

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="investment-calc-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">INVESTMENT TOOL · GROWTH &amp; SCHEDULE</p>
          <h2 id="investment-calc-heading">Investment growth scenario</h2>
        </div>
        <div className="calculator-card__actions">
          <span className="local-badge">
            <span aria-hidden="true">●</span> Calculated on this device
          </span>
          <button type="button" className="reset-btn" onClick={handleReset}>
            Reset defaults
          </button>
        </div>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label
                title="Initial lump sum invested ($0 to $100,000,000)."
                htmlFor="inv-startingAmount"
              >
                Starting Amount ($)
              </label>
              <span className="sr-only" id="inv-startingAmount-hint">
                Initial lump sum invested ($0 to $100,000,000).
              </span>
              <div className={`number-input${fieldError("startingAmount") ? " has-error" : ""}`}>
                <input
                  id="inv-startingAmount"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.startingAmount}
                  aria-describedby={`inv-startingAmount-hint${
                    fieldError("startingAmount") ? " inv-startingAmount-error" : ""
                  }`}
                  aria-invalid={fieldError("startingAmount") ? true : undefined}
                  onChange={(e) => updateField("startingAmount", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  $
                </span>
              </div>
              {fieldError("startingAmount") && (
                <p className="field__error" id="inv-startingAmount-error" role="alert">
                  {fieldError("startingAmount")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                title="Investment horizon in whole years (0 to 100)."
                htmlFor="inv-years"
              >
                Investment Length (Years)
              </label>
              <span className="sr-only" id="inv-years-hint">
                Investment horizon in whole years (0 to 100).
              </span>
              <div className={`number-input${fieldError("years") ? " has-error" : ""}`}>
                <input
                  id="inv-years"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.years}
                  aria-describedby={`inv-years-hint${
                    fieldError("years") ? " inv-years-error" : ""
                  }`}
                  aria-invalid={fieldError("years") ? true : undefined}
                  onChange={(e) => updateField("years", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  yr
                </span>
              </div>
              {fieldError("years") && (
                <p className="field__error" id="inv-years-error" role="alert">
                  {fieldError("years")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                title="Expected nominal annual return rate (0% to 100%)."
                htmlFor="inv-returnRate"
              >
                Return Rate (%)
              </label>
              <span className="sr-only" id="inv-returnRate-hint">
                Expected nominal annual return rate (0% to 100%).
              </span>
              <div className={`number-input${fieldError("returnRate") ? " has-error" : ""}`}>
                <input
                  id="inv-returnRate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.returnRate}
                  aria-describedby={`inv-returnRate-hint${
                    fieldError("returnRate") ? " inv-returnRate-error" : ""
                  }`}
                  aria-invalid={fieldError("returnRate") ? true : undefined}
                  onChange={(e) => updateField("returnRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  %
                </span>
              </div>
              {fieldError("returnRate") && (
                <p className="field__error" id="inv-returnRate-error" role="alert">
                  {fieldError("returnRate")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                title="How often returns compound per year."
                htmlFor="inv-compoundingFrequency"
              >
                Compounding Frequency
              </label>
              <span className="sr-only" id="inv-compoundingFrequency-hint">
                How often returns compound per year.
              </span>
              <div className="number-input">
                <select
                  id="inv-compoundingFrequency"
                  style={SELECT_STYLE}
                  value={form.compoundingFrequency}
                  aria-describedby="inv-compoundingFrequency-hint"
                  onChange={(e) =>
                    updateField("compoundingFrequency", e.target.value as CompoundingFrequency)
                  }
                >
                  {COMPOUNDING_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="field">
              <label
                title="Recurring contribution amount ($0 to $100,000,000)."
                htmlFor="inv-additionalContribution"
              >
                Additional Contribution ($)
              </label>
              <span className="sr-only" id="inv-additionalContribution-hint">
                Recurring contribution amount ($0 to $100,000,000).
              </span>
              <div
                className={`number-input${
                  fieldError("additionalContribution") ? " has-error" : ""
                }`}
              >
                <input
                  id="inv-additionalContribution"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.additionalContribution}
                  aria-describedby={`inv-additionalContribution-hint${
                    fieldError("additionalContribution")
                      ? " inv-additionalContribution-error"
                      : ""
                  }`}
                  aria-invalid={fieldError("additionalContribution") ? true : undefined}
                  onChange={(e) => updateField("additionalContribution", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  $
                </span>
              </div>
              {fieldError("additionalContribution") && (
                <p className="field__error" id="inv-additionalContribution-error" role="alert">
                  {fieldError("additionalContribution")}
                </p>
              )}
            </div>

            <div className="field">
              <span className="field__label">Contribution Schedule</span>
              <span className="sr-only" id="inv-contributionFrequency-hint">
                Choose monthly or annual contributions.
              </span>
              <div
                className="mode-picker"
                role="group"
                aria-label="Contribution frequency"
                aria-describedby="inv-contributionFrequency-hint"
                style={{ margin: 0 }}
              >
                {(["monthly", "annually"] as const).map((freq: ContributionFrequency) => (
                  <button
                    key={freq}
                    type="button"
                    className={`mode-picker__button${
                      form.contributionFrequency === freq ? " is-active" : ""
                    }`}
                    aria-pressed={form.contributionFrequency === freq}
                    onClick={() => updateField("contributionFrequency", freq)}
                  >
                    {freq === "monthly" ? "Monthly" : "Annually"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <details className="mortgage-disclosure">
            <summary>Contribution timing (beginning vs. end)</summary>
            <div className="mortgage-disclosure__body">
              <div className="input-grid">
                <div className="field">
                  <span className="field__label">Contribute at Period</span>
                  <span className="sr-only" id="inv-timing-hint">
                    Choose whether contributions occur at the beginning or end of each period.
                  </span>
                  <div
                    className="mode-picker"
                    role="group"
                    aria-label="Contribution timing"
                    aria-describedby="inv-timing-hint"
                    style={{ margin: 0 }}
                  >
                    {(["end", "beginning"] as const).map((timing: ContributionTiming) => (
                      <button
                        key={timing}
                        type="button"
                        className={`mode-picker__button${
                          form.contributionTiming === timing ? " is-active" : ""
                        }`}
                        aria-pressed={form.contributionTiming === timing}
                        onClick={() => updateField("contributionTiming", timing)}
                      >
                        {timing === "beginning" ? "Beginning" : "End"}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </details>
        </div>

        <div className="calculator-workbench__result">
          {calc.ok ? (
            <>
              <div
                className="answer-panel answer-panel--success"
                aria-live="polite"
                aria-atomic="true"
              >
                <p className="answer-panel__label">PROJECTED ENDING BALANCE</p>
                <p className="answer-panel__value">
                  {formatCurrency(calc.result.endingBalance)}
                </p>
                <p className="answer-panel__explanation">
                  Effective annual yield (APY):{" "}
                  {formatPercent(calc.result.effectiveAnnualRatePercent)} · Total investment
                  return: {formatCurrency(calc.result.totalInterest)}.
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span> EAR = (1 + r/n)^n − 1 · Periodic compounding with{" "}
                {form.contributionFrequency} {form.contributionTiming}-of-period deposits
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Starting Amount</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(calc.result.startingAmount)}
                  </strong>
                  <span className="mortgage-stat__sub">Initial principal</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Contributions</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(calc.result.totalContributions)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    Total invested: {formatCurrency(calc.result.totalPrincipalAndContributions)}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Interest Earned</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(calc.result.totalInterest)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {calc.result.endingBalance > 0
                      ? `${((calc.result.totalInterest / calc.result.endingBalance) * 100).toFixed(1)}% of ending balance`
                      : "0.0% of ending balance"}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">{calc.error}</p>
            </div>
          )}
        </div>
      </div>

      {calc.ok && calc.result.annualSchedule.length > 0 && (
        <div className="table-scroll" style={{ marginTop: "20px" }}>
          <table className="schedule-table">
            <caption className="sr-only">Annual investment accumulation schedule</caption>
            <thead>
              <tr>
                <th scope="col">Year</th>
                <th scope="col">Starting Balance</th>
                <th scope="col">Contributions</th>
                <th scope="col">Interest Earned</th>
                <th scope="col">Ending Balance</th>
              </tr>
            </thead>
            <tbody>
              {calc.result.annualSchedule.map((row) => (
                <tr key={row.year}>
                  <td>{row.year}</td>
                  <td>{formatCurrency(row.startingBalance)}</td>
                  <td>{formatCurrency(row.contributions)}</td>
                  <td>{formatCurrency(row.interestEarned)}</td>
                  <td>{formatCurrency(row.endingBalance)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
