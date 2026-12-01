"use client";

import { useMemo, useState } from "react";
import {
  COMPOUNDING_OPTIONS,
  formatPercent,
  type CompoundingFrequency,
} from "@/lib/calculators/compound-interest-calculator";
import {
  calculateInterest,
  formatCurrency,
  type ContributionTiming,
  type InterestField,
  type InterestInput,
} from "@/lib/calculators/interest-calculator";

const INITIAL_INPUT: InterestInput = {
  initialInvestment: "20000",
  annualContribution: "5000",
  monthlyContribution: "0",
  contributionTiming: "beginning",
  interestRate: "5",
  compoundingFrequency: "annually",
  years: "5",
  months: "0",
  taxRate: "0",
  inflationRate: "3",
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

export function InterestCalculator() {
  const [form, setForm] = useState<InterestInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateInterest(form), [form]);

  function updateField<K extends InterestField>(key: K, value: InterestInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: InterestField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="interest-calc-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">INVESTMENT TOOL · SCHEDULE &amp; REAL RETURN</p>
          <h2 id="interest-calc-heading">Enter investment &amp; contribution details</h2>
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
          <label title="Starting principal balance ($0 to $100,000,000)." htmlFor="int-initialInvestment">Initial Investment ($)</label>
          <span className="sr-only" id="int-initialInvestment-hint">
            Starting principal balance ($0 to $100,000,000).
          </span>
          <div className={`number-input${fieldError("initialInvestment") ? " has-error" : ""}`}>
            <input
              id="int-initialInvestment"
              type="text"
              inputMode="decimal"
              maxLength={32}
              value={form.initialInvestment}
              aria-describedby={`int-initialInvestment-hint${
                fieldError("initialInvestment") ? " int-initialInvestment-error" : ""
              }`}
              aria-invalid={fieldError("initialInvestment") ? true : undefined}
              onChange={(e) => updateField("initialInvestment", e.target.value)}
            />
            <span className="number-input__suffix" aria-hidden="true">$</span>
          </div>
          {fieldError("initialInvestment") && (
            <p className="field__error" id="int-initialInvestment-error">
              {fieldError("initialInvestment")}
            </p>
          )}
        </div>

        <div className="field">
          <label title="Optional yearly addition ($0 to $10,000,000)." htmlFor="int-annualContribution">Annual Contribution ($/yr)</label>
          <span className="sr-only" id="int-annualContribution-hint">
            Optional yearly addition ($0 to $10,000,000).
          </span>
          <div className={`number-input${fieldError("annualContribution") ? " has-error" : ""}`}>
            <input
              id="int-annualContribution"
              type="text"
              inputMode="decimal"
              maxLength={32}
              value={form.annualContribution}
              aria-describedby={`int-annualContribution-hint${
                fieldError("annualContribution") ? " int-annualContribution-error" : ""
              }`}
              aria-invalid={fieldError("annualContribution") ? true : undefined}
              onChange={(e) => updateField("annualContribution", e.target.value)}
            />
            <span className="number-input__suffix" aria-hidden="true">$/yr</span>
          </div>
          {fieldError("annualContribution") && (
            <p className="field__error" id="int-annualContribution-error">
              {fieldError("annualContribution")}
            </p>
          )}
        </div>

        <div className="field">
          <label title="Optional monthly addition ($0 to $10,000,000)." htmlFor="int-monthlyContribution">Monthly Contribution ($/mo)</label>
          <span className="sr-only" id="int-monthlyContribution-hint">
            Optional monthly addition ($0 to $10,000,000).
          </span>
          <div className={`number-input${fieldError("monthlyContribution") ? " has-error" : ""}`}>
            <input
              id="int-monthlyContribution"
              type="text"
              inputMode="decimal"
              maxLength={32}
              value={form.monthlyContribution}
              aria-describedby={`int-monthlyContribution-hint${
                fieldError("monthlyContribution") ? " int-monthlyContribution-error" : ""
              }`}
              aria-invalid={fieldError("monthlyContribution") ? true : undefined}
              onChange={(e) => updateField("monthlyContribution", e.target.value)}
            />
            <span className="number-input__suffix" aria-hidden="true">$/mo</span>
          </div>
          {fieldError("monthlyContribution") && (
            <p className="field__error" id="int-monthlyContribution-error">
              {fieldError("monthlyContribution")}
            </p>
          )}
        </div>

        <div className="field">
          <label title="Annual nominal interest rate (0% to 100%)." htmlFor="int-interestRate">Interest Rate (APR %)</label>
          <span className="sr-only" id="int-interestRate-hint">
            Annual nominal interest rate (0% to 100%).
          </span>
          <div className={`number-input${fieldError("interestRate") ? " has-error" : ""}`}>
            <input
              id="int-interestRate"
              type="text"
              inputMode="decimal"
              maxLength={32}
              value={form.interestRate}
              aria-describedby={`int-interestRate-hint${
                fieldError("interestRate") ? " int-interestRate-error" : ""
              }`}
              aria-invalid={fieldError("interestRate") ? true : undefined}
              onChange={(e) => updateField("interestRate", e.target.value)}
            />
            <span className="number-input__suffix" aria-hidden="true">%</span>
          </div>
          {fieldError("interestRate") && (
            <p className="field__error" id="int-interestRate-error">
              {fieldError("interestRate")}
            </p>
          )}
        </div>

        <div className="field">
          <label title="How often interest compounds per year." htmlFor="int-compoundingFrequency">Compounding Frequency</label>
          <span className="sr-only" id="int-compoundingFrequency-hint">
            How often interest compounds per year.
          </span>
          <div className="number-input">
            <select
              id="int-compoundingFrequency"
              style={SELECT_STYLE}
              value={form.compoundingFrequency}
              aria-describedby="int-compoundingFrequency-hint"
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
          <label title="Whole years from 0 to 100." htmlFor="int-years">Investment Length (Years)</label>
          <span className="sr-only" id="int-years-hint">
            Whole years from 0 to 100.
          </span>
          <div className={`number-input${fieldError("years") ? " has-error" : ""}`}>
            <input
              id="int-years"
              type="text"
              inputMode="numeric"
              maxLength={32}
              value={form.years}
              aria-describedby={`int-years-hint${fieldError("years") ? " int-years-error" : ""}`}
              aria-invalid={fieldError("years") ? true : undefined}
              onChange={(e) => updateField("years", e.target.value)}
            />
            <span className="number-input__suffix" aria-hidden="true">yr</span>
          </div>
          {fieldError("years") && (
            <p className="field__error" id="int-years-error">
              {fieldError("years")}
            </p>
          )}
        </div>

        <div className="field">
          <label title="Extra months (0 to 11)." htmlFor="int-months">Additional Months</label>
          <span className="sr-only" id="int-months-hint">
            Extra months (0 to 11).
          </span>
          <div className={`number-input${fieldError("months") ? " has-error" : ""}`}>
            <input
              id="int-months"
              type="text"
              inputMode="numeric"
              maxLength={32}
              value={form.months}
              aria-describedby={`int-months-hint${fieldError("months") ? " int-months-error" : ""}`}
              aria-invalid={fieldError("months") ? true : undefined}
              onChange={(e) => updateField("months", e.target.value)}
            />
            <span className="number-input__suffix" aria-hidden="true">mo</span>
          </div>
          {fieldError("months") && (
            <p className="field__error" id="int-months-error">
              {fieldError("months")}
            </p>
          )}
        </div>

        <div className="field">
          <span className="field__label">Contribution Timing</span>
          <span className="sr-only" id="int-timing-hint">
            Contribute at the start or end of each period.
          </span>
          <div
            className="mode-picker"
            role="group"
            aria-label="Contribution timing"
            aria-describedby="int-timing-hint"
            style={{ margin: 0 }}
          >
            {(["beginning", "end"] as const).map((timing: ContributionTiming) => (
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

      <details className="mortgage-disclosure">
        <summary>Tax &amp; inflation adjustments (optional)</summary>
        <div className="mortgage-disclosure__body">
          <div className="input-grid">
            <div className="field">
              <label title="Tax applied to interest earned (0% to 99.99%)." htmlFor="int-taxRate">Marginal Tax Rate (%)</label>
              <span className="sr-only" id="int-taxRate-hint">
                Tax applied to interest earned (0% to 99.99%).
              </span>
              <div className={`number-input${fieldError("taxRate") ? " has-error" : ""}`}>
                <input
                  id="int-taxRate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.taxRate}
                  aria-describedby={`int-taxRate-hint${
                    fieldError("taxRate") ? " int-taxRate-error" : ""
                  }`}
                  aria-invalid={fieldError("taxRate") ? true : undefined}
                  onChange={(e) => updateField("taxRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("taxRate") && (
                <p className="field__error" id="int-taxRate-error">
                  {fieldError("taxRate")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Annual inflation rate for purchasing power (0% to 50%)." htmlFor="int-inflationRate">Inflation Rate (%)</label>
              <span className="sr-only" id="int-inflationRate-hint">
                Annual inflation rate for purchasing power (0% to 50%).
              </span>
              <div className={`number-input${fieldError("inflationRate") ? " has-error" : ""}`}>
                <input
                  id="int-inflationRate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.inflationRate}
                  aria-describedby={`int-inflationRate-hint${
                    fieldError("inflationRate") ? " int-inflationRate-error" : ""
                  }`}
                  aria-invalid={fieldError("inflationRate") ? true : undefined}
                  onChange={(e) => updateField("inflationRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("inflationRate") && (
                <p className="field__error" id="int-inflationRate-error">
                  {fieldError("inflationRate")}
                </p>
              )}
            </div>
          </div>
        </div>
      </details>
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div className="answer-panel answer-panel--success" aria-live="polite" aria-atomic="true">
                <p className="answer-panel__label">ENDING BALANCE</p>
                <p className="answer-panel__value">{formatCurrency(res.endingBalance)}</p>
                <p className="answer-panel__explanation">
                  Inflation-adjusted purchasing power: {formatCurrency(res.purchasingPower)} · Effective
                  annual yield (APY): {formatPercent(res.effectiveAnnualRatePercent)}.
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span> r_m = (1 + APY)^(1/12) − 1 · Real Value = Ending Balance ÷ (1 + π)^t
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Principal &amp; Deposits</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(res.totalPrincipalAndContributions)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    Initial {formatCurrency(res.initialInvestment)} +{" "}
                    {formatCurrency(res.totalContributions)} contributions
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Net Interest</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(res.totalNetInterest)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.totalTaxPaid > 0
                      ? `After ${formatCurrency(res.totalTaxPaid)} in interest taxes`
                      : `Gross interest before tax: ${formatCurrency(res.totalGrossInterest)}`}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Buying Power (Real Value)</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(res.purchasingPower)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    In today&apos;s dollars at {form.inflationRate || "0"}% annual inflation
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">{!calculation.ok ? calculation.error : ""}</p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="mortgage-results">
          <div className="mortgage-schedule">
            <div className="mortgage-schedule__header">
              <h3>Annual accumulation schedule</h3>
            </div>
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">Year</th>
                    <th scope="col">Annual Deposit</th>
                    <th scope="col">Net Interest</th>
                    <th scope="col">Ending Balance</th>
                    <th scope="col">Purchasing Power</th>
                  </tr>
                </thead>
                <tbody>
                  {res.annualSchedule.map((row) => (
                    <tr key={row.year}>
                      <td>Year {row.year}</td>
                      <td>{formatCurrency(row.deposit)}</td>
                      <td>{formatCurrency(row.interest)}</td>
                      <td>{formatCurrency(row.endingBalance)}</td>
                      <td>{formatCurrency(row.realEndingBalance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
