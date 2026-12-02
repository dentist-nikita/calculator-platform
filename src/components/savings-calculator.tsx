"use client";

import { useMemo, useState } from "react";
import {
  COMPOUNDING_OPTIONS,
  formatCurrency,
  formatPercent,
  type CompoundingFrequency,
} from "@/lib/calculators/compound-interest-calculator";
import {
  calculateSavings,
  type SavingsField,
  type SavingsInput,
} from "@/lib/calculators/savings-calculator";

const INITIAL_INPUT: SavingsInput = {
  initialDeposit: "20000",
  annualContribution: "5000",
  monthlyContribution: "0",
  interestRate: "3",
  compoundingFrequency: "annually",
  years: "10",
  taxRate: "0",
  inflationRate: "0",
  annualIncreaseRate: "0",
  monthlyIncreaseRate: "0",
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

export function SavingsCalculator() {
  const [form, setForm] = useState<SavingsInput>(INITIAL_INPUT);

  const calc = useMemo(() => calculateSavings(form), [form]);

  function updateField<K extends SavingsField>(key: K, value: SavingsInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: SavingsField): string | undefined {
    return !calc.ok && calc.field === key ? calc.error : undefined;
  }

  function handleReset() {
    setForm(INITIAL_INPUT);
  }

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="savings-calc-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">SAVINGS TOOL · APY, TAX &amp; INFLATION</p>
          <h2 id="savings-calc-heading">Savings accumulation scenario</h2>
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
                title="Initial lump-sum deposit ($0 to $100,000,000)."
                htmlFor="sav-initialDeposit"
              >
                Initial Deposit ($)
              </label>
              <span className="sr-only" id="sav-initialDeposit-hint">
                Initial lump-sum deposit ($0 to $100,000,000).
              </span>
              <div className={`number-input${fieldError("initialDeposit") ? " has-error" : ""}`}>
                <input
                  id="sav-initialDeposit"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.initialDeposit}
                  aria-describedby={`sav-initialDeposit-hint${
                    fieldError("initialDeposit") ? " sav-initialDeposit-error" : ""
                  }`}
                  aria-invalid={fieldError("initialDeposit") ? true : undefined}
                  onChange={(e) => updateField("initialDeposit", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  $
                </span>
              </div>
              {fieldError("initialDeposit") && (
                <p className="field__error" id="sav-initialDeposit-error" role="alert">
                  {fieldError("initialDeposit")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                title="Recurring monthly deposit ($0 to $100,000,000)."
                htmlFor="sav-monthlyContribution"
              >
                Monthly Deposit ($/mo)
              </label>
              <span className="sr-only" id="sav-monthlyContribution-hint">
                Recurring monthly deposit ($0 to $100,000,000).
              </span>
              <div
                className={`number-input${
                  fieldError("monthlyContribution") ? " has-error" : ""
                }`}
              >
                <input
                  id="sav-monthlyContribution"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.monthlyContribution}
                  aria-describedby={`sav-monthlyContribution-hint${
                    fieldError("monthlyContribution") ? " sav-monthlyContribution-error" : ""
                  }`}
                  aria-invalid={fieldError("monthlyContribution") ? true : undefined}
                  onChange={(e) => updateField("monthlyContribution", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  $/mo
                </span>
              </div>
              {fieldError("monthlyContribution") && (
                <p className="field__error" id="sav-monthlyContribution-error" role="alert">
                  {fieldError("monthlyContribution")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                title="Recurring annual deposit ($0 to $100,000,000)."
                htmlFor="sav-annualContribution"
              >
                Annual Deposit ($/yr)
              </label>
              <span className="sr-only" id="sav-annualContribution-hint">
                Recurring annual deposit ($0 to $100,000,000).
              </span>
              <div
                className={`number-input${
                  fieldError("annualContribution") ? " has-error" : ""
                }`}
              >
                <input
                  id="sav-annualContribution"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.annualContribution}
                  aria-describedby={`sav-annualContribution-hint${
                    fieldError("annualContribution") ? " sav-annualContribution-error" : ""
                  }`}
                  aria-invalid={fieldError("annualContribution") ? true : undefined}
                  onChange={(e) => updateField("annualContribution", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  $/yr
                </span>
              </div>
              {fieldError("annualContribution") && (
                <p className="field__error" id="sav-annualContribution-error" role="alert">
                  {fieldError("annualContribution")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                title="Annual interest rate (0% to 100%). Choose Annually for APY or another frequency for nominal APR."
                htmlFor="sav-interestRate"
              >
                Interest Rate (APY / APR %)
              </label>
              <span className="sr-only" id="sav-interestRate-hint">
                Annual interest rate (0% to 100%).
              </span>
              <div className={`number-input${fieldError("interestRate") ? " has-error" : ""}`}>
                <input
                  id="sav-interestRate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.interestRate}
                  aria-describedby={`sav-interestRate-hint${
                    fieldError("interestRate") ? " sav-interestRate-error" : ""
                  }`}
                  aria-invalid={fieldError("interestRate") ? true : undefined}
                  onChange={(e) => updateField("interestRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  %
                </span>
              </div>
              {fieldError("interestRate") && (
                <p className="field__error" id="sav-interestRate-error" role="alert">
                  {fieldError("interestRate")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                title="Compounding frequency for the stated rate."
                htmlFor="sav-compoundingFrequency"
              >
                Compounding
              </label>
              <span className="sr-only" id="sav-compoundingFrequency-hint">
                Compounding frequency for the stated rate.
              </span>
              <div className="number-input">
                <select
                  id="sav-compoundingFrequency"
                  style={SELECT_STYLE}
                  value={form.compoundingFrequency}
                  aria-describedby="sav-compoundingFrequency-hint"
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
              <label title="Number of years to save (0 to 100)." htmlFor="sav-years">
                Years to Save
              </label>
              <span className="sr-only" id="sav-years-hint">
                Number of years to save (0 to 100).
              </span>
              <div className={`number-input${fieldError("years") ? " has-error" : ""}`}>
                <input
                  id="sav-years"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.years}
                  aria-describedby={`sav-years-hint${
                    fieldError("years") ? " sav-years-error" : ""
                  }`}
                  aria-invalid={fieldError("years") ? true : undefined}
                  onChange={(e) => updateField("years", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  yr
                </span>
              </div>
              {fieldError("years") && (
                <p className="field__error" id="sav-years-error" role="alert">
                  {fieldError("years")}
                </p>
              )}
            </div>
          </div>

          <details className="mortgage-disclosure">
            <summary>Tax, inflation &amp; deposit growth (optional)</summary>
            <div className="mortgage-disclosure__body">
              <div className="input-grid">
                <div className="field">
                  <label
                    title="Marginal income tax rate applied to interest earned (0% to 99.99%)."
                    htmlFor="sav-taxRate"
                  >
                    Tax Rate on Interest (%)
                  </label>
                  <span className="sr-only" id="sav-taxRate-hint">
                    Marginal income tax rate applied to interest earned (0% to 99.99%).
                  </span>
                  <div className={`number-input${fieldError("taxRate") ? " has-error" : ""}`}>
                    <input
                      id="sav-taxRate"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.taxRate}
                      aria-describedby={`sav-taxRate-hint${
                        fieldError("taxRate") ? " sav-taxRate-error" : ""
                      }`}
                      aria-invalid={fieldError("taxRate") ? true : undefined}
                      onChange={(e) => updateField("taxRate", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      %
                    </span>
                  </div>
                  {fieldError("taxRate") && (
                    <p className="field__error" id="sav-taxRate-error" role="alert">
                      {fieldError("taxRate")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label
                    title="Expected annual inflation rate for real purchasing power (0% to 50%)."
                    htmlFor="sav-inflationRate"
                  >
                    Inflation Rate (%)
                  </label>
                  <span className="sr-only" id="sav-inflationRate-hint">
                    Expected annual inflation rate for real purchasing power (0% to 50%).
                  </span>
                  <div
                    className={`number-input${fieldError("inflationRate") ? " has-error" : ""}`}
                  >
                    <input
                      id="sav-inflationRate"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.inflationRate}
                      aria-describedby={`sav-inflationRate-hint${
                        fieldError("inflationRate") ? " sav-inflationRate-error" : ""
                      }`}
                      aria-invalid={fieldError("inflationRate") ? true : undefined}
                      onChange={(e) => updateField("inflationRate", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      %
                    </span>
                  </div>
                  {fieldError("inflationRate") && (
                    <p className="field__error" id="sav-inflationRate-error" role="alert">
                      {fieldError("inflationRate")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label
                    title="Annual percentage increase in your annual deposit (0% to 50%)."
                    htmlFor="sav-annualIncreaseRate"
                  >
                    Annual Deposit Increase (%)
                  </label>
                  <span className="sr-only" id="sav-annualIncreaseRate-hint">
                    Annual percentage increase in your annual deposit (0% to 50%).
                  </span>
                  <div
                    className={`number-input${
                      fieldError("annualIncreaseRate") ? " has-error" : ""
                    }`}
                  >
                    <input
                      id="sav-annualIncreaseRate"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.annualIncreaseRate}
                      aria-describedby={`sav-annualIncreaseRate-hint${
                        fieldError("annualIncreaseRate") ? " sav-annualIncreaseRate-error" : ""
                      }`}
                      aria-invalid={fieldError("annualIncreaseRate") ? true : undefined}
                      onChange={(e) => updateField("annualIncreaseRate", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      %
                    </span>
                  </div>
                  {fieldError("annualIncreaseRate") && (
                    <p className="field__error" id="sav-annualIncreaseRate-error" role="alert">
                      {fieldError("annualIncreaseRate")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label
                    title="Annual percentage increase in your monthly deposit (0% to 50%)."
                    htmlFor="sav-monthlyIncreaseRate"
                  >
                    Monthly Deposit Increase (%)
                  </label>
                  <span className="sr-only" id="sav-monthlyIncreaseRate-hint">
                    Annual percentage increase in your monthly deposit (0% to 50%).
                  </span>
                  <div
                    className={`number-input${
                      fieldError("monthlyIncreaseRate") ? " has-error" : ""
                    }`}
                  >
                    <input
                      id="sav-monthlyIncreaseRate"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.monthlyIncreaseRate}
                      aria-describedby={`sav-monthlyIncreaseRate-hint${
                        fieldError("monthlyIncreaseRate")
                          ? " sav-monthlyIncreaseRate-error"
                          : ""
                      }`}
                      aria-invalid={fieldError("monthlyIncreaseRate") ? true : undefined}
                      onChange={(e) => updateField("monthlyIncreaseRate", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      %
                    </span>
                  </div>
                  {fieldError("monthlyIncreaseRate") && (
                    <p className="field__error" id="sav-monthlyIncreaseRate-error" role="alert">
                      {fieldError("monthlyIncreaseRate")}
                    </p>
                  )}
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
                  Effective APY: {formatPercent(calc.result.effectiveAnnualRatePercent)} · Net
                  interest earned: {formatCurrency(calc.result.totalNetInterest)}
                  {calc.result.totalTaxPaid > 0
                    ? ` (after ${formatCurrency(calc.result.totalTaxPaid)} tax)`
                    : ""}
                  .
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span> APY = (1 + r/n)^n − 1 · Net balance = Deposits + Interest −
                Annual Tax
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Deposits</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(calc.result.totalPrincipalAndDeposits)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    Initial {formatCurrency(calc.result.initialDeposit)} +{" "}
                    {formatCurrency(calc.result.totalDeposits)} recurring
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Net Interest Earned</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(calc.result.totalNetInterest)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    Gross {formatCurrency(calc.result.totalGrossInterest)} − Tax{" "}
                    {formatCurrency(calc.result.totalTaxPaid)}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Purchasing Power (Today&apos;s $)</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(calc.result.purchasingPower)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    Adjusted for {form.inflationRate || "0"}% annual inflation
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
            <caption className="sr-only">Annual savings accumulation schedule</caption>
            <thead>
              <tr>
                <th scope="col">Year</th>
                <th scope="col">Deposits</th>
                <th scope="col">Gross Interest</th>
                <th scope="col">Tax</th>
                <th scope="col">Ending Balance</th>
                <th scope="col">Real Balance</th>
              </tr>
            </thead>
            <tbody>
              {calc.result.annualSchedule.map((row) => (
                <tr key={row.year}>
                  <td>{row.year}</td>
                  <td>{formatCurrency(row.deposits)}</td>
                  <td>{formatCurrency(row.grossInterest)}</td>
                  <td>{formatCurrency(row.taxPaid)}</td>
                  <td>{formatCurrency(row.endingBalance)}</td>
                  <td>{formatCurrency(row.realEndingBalance)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
