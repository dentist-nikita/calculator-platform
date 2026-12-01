"use client";

import { useMemo, useState } from "react";
import {
  COMPOUNDING_OPTIONS,
  calculateCompoundGrowth,
  convertCompoundingRate,
  formatCurrency,
  formatPercent,
  type CompoundGrowthField,
  type CompoundGrowthInput,
  type CompoundInterestMode,
  type CompoundingFrequency,
  type RateConversionField,
  type RateConversionInput,
} from "@/lib/calculators/compound-interest-calculator";

const INITIAL_GROWTH: CompoundGrowthInput = {
  principal: "10000",
  interestRate: "6",
  compoundingFrequency: "monthly",
  years: "10",
  monthlyContribution: "200",
};

const INITIAL_CONVERSION: RateConversionInput = {
  rate: "6",
  fromFrequency: "monthly",
  toFrequency: "annually",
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

export function CompoundInterestCalculator() {
  const [mode, setMode] = useState<CompoundInterestMode>("growth");
  const [growthForm, setGrowthForm] = useState<CompoundGrowthInput>(INITIAL_GROWTH);
  const [convertForm, setConvertForm] = useState<RateConversionInput>(INITIAL_CONVERSION);

  const growthCalc = useMemo(() => calculateCompoundGrowth(growthForm), [growthForm]);
  const convertCalc = useMemo(() => convertCompoundingRate(convertForm), [convertForm]);

  function updateGrowth<K extends CompoundGrowthField>(key: K, value: CompoundGrowthInput[K]) {
    setGrowthForm((prev) => ({ ...prev, [key]: value }));
  }

  function updateConvert<K extends RateConversionField>(key: K, value: RateConversionInput[K]) {
    setConvertForm((prev) => ({ ...prev, [key]: value }));
  }

  function growthError(key: CompoundGrowthField): string | undefined {
    return !growthCalc.ok && growthCalc.field === key ? growthCalc.error : undefined;
  }

  function convertError(key: RateConversionField): string | undefined {
    return !convertCalc.ok && convertCalc.field === key ? convertCalc.error : undefined;
  }

  function handleReset() {
    if (mode === "growth") {
      setGrowthForm(INITIAL_GROWTH);
    } else {
      setConvertForm(INITIAL_CONVERSION);
    }
  }

  const fromLabel =
    COMPOUNDING_OPTIONS.find((o) => o.value === convertForm.fromFrequency)?.label ??
    convertForm.fromFrequency;
  const toLabel =
    COMPOUNDING_OPTIONS.find((o) => o.value === convertForm.toFrequency)?.label ??
    convertForm.toFrequency;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="compound-interest-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">INVESTMENT TOOL · COMPOUND GROWTH &amp; APY</p>
          <h2 id="compound-interest-heading">
            {mode === "growth" ? "Compound growth scenario" : "Equivalent rate (APY) converter"}
          </h2>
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

      <div className="mode-picker" role="group" aria-label="Calculator mode">
        <button
          type="button"
          className={`mode-picker__button${mode === "growth" ? " is-active" : ""}`}
          aria-pressed={mode === "growth"}
          onClick={() => setMode("growth")}
        >
          Growth Scenario
        </button>
        <button
          type="button"
          className={`mode-picker__button${mode === "convert" ? " is-active" : ""}`}
          aria-pressed={mode === "convert"}
          onClick={() => setMode("convert")}
        >
          Equivalent Rate (APY)
        </button>
      </div>

      {mode === "growth" ? (
        <>
          <div className="calculator-workbench">
            <div className="calculator-workbench__inputs">
              <div className="input-grid">
            <div className="field">
              <label title="Starting investment amount ($0 to $100,000,000)." htmlFor="ci-principal">Initial Principal ($)</label>
              <span className="sr-only" id="ci-principal-hint">
                Starting investment amount ($0 to $100,000,000).
              </span>
              <div className={`number-input${growthError("principal") ? " has-error" : ""}`}>
                <input
                  id="ci-principal"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={growthForm.principal}
                  aria-describedby={`ci-principal-hint${growthError("principal") ? " ci-principal-error" : ""}`}
                  aria-invalid={growthError("principal") ? true : undefined}
                  onChange={(e) => updateGrowth("principal", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {growthError("principal") && (
                <p className="field__error" id="ci-principal-error">
                  {growthError("principal")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Nominal annual interest rate (0% to 100%)." htmlFor="ci-interestRate">Interest Rate (APR %)</label>
              <span className="sr-only" id="ci-interestRate-hint">
                Nominal annual interest rate (0% to 100%).
              </span>
              <div className={`number-input${growthError("interestRate") ? " has-error" : ""}`}>
                <input
                  id="ci-interestRate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={growthForm.interestRate}
                  aria-describedby={`ci-interestRate-hint${growthError("interestRate") ? " ci-interestRate-error" : ""}`}
                  aria-invalid={growthError("interestRate") ? true : undefined}
                  onChange={(e) => updateGrowth("interestRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {growthError("interestRate") && (
                <p className="field__error" id="ci-interestRate-error">
                  {growthError("interestRate")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="How often interest is compounded per year." htmlFor="ci-compoundingFrequency">Compounding Frequency</label>
              <span className="sr-only" id="ci-compoundingFrequency-hint">
                How often interest is compounded per year.
              </span>
              <div className="number-input">
                <select
                  id="ci-compoundingFrequency"
                  style={SELECT_STYLE}
                  value={growthForm.compoundingFrequency}
                  aria-describedby="ci-compoundingFrequency-hint"
                  onChange={(e) =>
                    updateGrowth("compoundingFrequency", e.target.value as CompoundingFrequency)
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
              <label title="Duration in years (0 to 100)." htmlFor="ci-years">Investment Length (Years)</label>
              <span className="sr-only" id="ci-years-hint">
                Duration in years (0 to 100).
              </span>
              <div className={`number-input${growthError("years") ? " has-error" : ""}`}>
                <input
                  id="ci-years"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={growthForm.years}
                  aria-describedby={`ci-years-hint${growthError("years") ? " ci-years-error" : ""}`}
                  aria-invalid={growthError("years") ? true : undefined}
                  onChange={(e) => updateGrowth("years", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yr</span>
              </div>
              {growthError("years") && (
                <p className="field__error" id="ci-years-error">
                  {growthError("years")}
                </p>
              )}
            </div>
          </div>

          <details className="mortgage-disclosure">
            <summary>Monthly contribution (optional)</summary>
            <div className="mortgage-disclosure__body">
              <div className="input-grid">
                <div className="field">
                  <label title="Optional recurring deposit at the end of each month." htmlFor="ci-monthlyContribution">Monthly Contribution ($/mo)</label>
                  <span className="sr-only" id="ci-monthlyContribution-hint">
                    Optional recurring deposit at the end of each month.
                  </span>
                  <div
                    className={`number-input${
                      growthError("monthlyContribution") ? " has-error" : ""
                    }`}
                  >
                    <input
                      id="ci-monthlyContribution"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={growthForm.monthlyContribution}
                      aria-describedby={`ci-monthlyContribution-hint${
                        growthError("monthlyContribution") ? " ci-monthlyContribution-error" : ""
                      }`}
                      aria-invalid={growthError("monthlyContribution") ? true : undefined}
                      onChange={(e) => updateGrowth("monthlyContribution", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">$/mo</span>
                  </div>
                  {growthError("monthlyContribution") && (
                    <p className="field__error" id="ci-monthlyContribution-error">
                      {growthError("monthlyContribution")}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </details>
            </div>

            <div className="calculator-workbench__result">
              {growthCalc.ok ? (
                <>
                  <div
                    className="answer-panel answer-panel--success"
                    aria-live="polite"
                    aria-atomic="true"
                  >
                    <p className="answer-panel__label">PROJECTED ENDING BALANCE</p>
                    <p className="answer-panel__value">
                      {formatCurrency(growthCalc.result.endingBalance)}
                    </p>
                    <p className="answer-panel__explanation">
                      Effective annual yield (APY):{" "}
                      {formatPercent(growthCalc.result.effectiveAnnualRatePercent)} · Total compound
                      interest earned: {formatCurrency(growthCalc.result.totalInterest)}.
                    </p>
                  </div>
                  <p className="formula-caption">
                    <span>Formula</span> FV = P(1 + r/n)^(nt) + C × [((1 + rₘ)^M − 1) ÷ rₘ]
                  </p>

                  <div className="calculator-workbench__stats">
                    <div className="mortgage-stat">
                      <span className="mortgage-stat__label">Total Principal &amp; Deposits</span>
                      <strong className="mortgage-stat__value">
                        {formatCurrency(growthCalc.result.totalContributions)}
                      </strong>
                      <span className="mortgage-stat__sub">
                        Initial {formatCurrency(growthCalc.result.principal)} +{" "}
                        {formatCurrency(
                          growthCalc.result.totalContributions - growthCalc.result.principal
                        )}{" "}
                        deposits
                      </span>
                    </div>
                    <div className="mortgage-stat">
                      <span className="mortgage-stat__label">Total Compound Interest</span>
                      <strong className="mortgage-stat__value">
                        {formatCurrency(growthCalc.result.totalInterest)}
                      </strong>
                      <span className="mortgage-stat__sub">
                        {growthCalc.result.endingBalance > 0
                          ? `${((growthCalc.result.totalInterest / growthCalc.result.endingBalance) * 100).toFixed(1)}% of ending balance`
                          : "0.0% of ending balance"}
                      </span>
                    </div>
                    <div className="mortgage-stat">
                      <span className="mortgage-stat__label">Effective Annual Yield (APY)</span>
                      <strong className="mortgage-stat__value">
                        {formatPercent(growthCalc.result.effectiveAnnualRatePercent)}
                      </strong>
                      <span className="mortgage-stat__sub">
                        Equivalent annual rate after compounding
                      </span>
                    </div>
                  </div>
                </>
              ) : (
                <div className="answer-panel" aria-live="polite" aria-atomic="true">
                  <p className="answer-panel__label">CHECK YOUR INPUT</p>
                  <p className="answer-panel__explanation">{growthCalc.error}</p>
                </div>
              )}
            </div>
          </div>

          {growthCalc.ok && growthCalc.result.annualSchedule.length > 0 && (
            <div className="mortgage-results">
              <div className="mortgage-schedule">
                <div className="mortgage-schedule__header">
                  <h3>Annual growth breakdown</h3>
                </div>
                <div className="table-scroll">
                  <table className="schedule-table">
                    <thead>
                      <tr>
                        <th scope="col">Year</th>
                        <th scope="col">Cumulative Deposits</th>
                        <th scope="col">Cumulative Interest</th>
                        <th scope="col">Ending Balance</th>
                      </tr>
                    </thead>
                    <tbody>
                      {growthCalc.result.annualSchedule.map((row) => (
                        <tr key={row.year}>
                          <td>Year {row.year}</td>
                          <td>{formatCurrency(row.contributions)}</td>
                          <td>{formatCurrency(row.interestEarned)}</td>
                          <td>{formatCurrency(row.endingBalance)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </>
      ) : (
        <>
          <div className="calculator-workbench">
            <div className="calculator-workbench__inputs">
              <div className="input-grid">
            <div className="field">
              <label title="Nominal interest rate to convert (0% to 100%)." htmlFor="ci-convert-rate">Input Interest Rate (%)</label>
              <span className="sr-only" id="ci-convert-rate-hint">
                Nominal interest rate to convert (0% to 100%).
              </span>
              <div className={`number-input${convertError("rate") ? " has-error" : ""}`}>
                <input
                  id="ci-convert-rate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={convertForm.rate}
                  aria-describedby={`ci-convert-rate-hint${convertError("rate") ? " ci-convert-rate-error" : ""}`}
                  aria-invalid={convertError("rate") ? true : undefined}
                  onChange={(e) => updateConvert("rate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {convertError("rate") && (
                <p className="field__error" id="ci-convert-rate-error">
                  {convertError("rate")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Compounding frequency of the rate you entered." htmlFor="ci-fromFrequency">Input Compounding Frequency</label>
              <span className="sr-only" id="ci-fromFrequency-hint">
                Compounding frequency of the rate you entered.
              </span>
              <div className="number-input">
                <select
                  id="ci-fromFrequency"
                  style={SELECT_STYLE}
                  value={convertForm.fromFrequency}
                  aria-describedby="ci-fromFrequency-hint"
                  onChange={(e) =>
                    updateConvert("fromFrequency", e.target.value as CompoundingFrequency)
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
              <label title="Target frequency to express the equivalent rate." htmlFor="ci-toFrequency">Target Compounding Frequency</label>
              <span className="sr-only" id="ci-toFrequency-hint">
                Target frequency to express the equivalent rate.
              </span>
              <div className="number-input">
                <select
                  id="ci-toFrequency"
                  style={SELECT_STYLE}
                  value={convertForm.toFrequency}
                  aria-describedby="ci-toFrequency-hint"
                  onChange={(e) =>
                    updateConvert("toFrequency", e.target.value as CompoundingFrequency)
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
              </div>
            </div>

            <div className="calculator-workbench__result">
              {convertCalc.ok ? (
                <>
                  <div
                    className="answer-panel answer-panel--success"
                    aria-live="polite"
                    aria-atomic="true"
                  >
                    <p className="answer-panel__label">EQUIVALENT INTEREST RATE</p>
                    <p className="answer-panel__value">
                      {formatPercent(convertCalc.result.convertedRatePercent)}
                    </p>
                    <p className="answer-panel__explanation">
                      {formatPercent(convertCalc.result.inputRatePercent, 4)} compounded {fromLabel} is
                      equivalent to {formatPercent(convertCalc.result.convertedRatePercent)} compounded{" "}
                      {toLabel}.
                    </p>
                  </div>
                  <p className="formula-caption">
                    <span>Formula</span> APY = (1 + r/n)^n − 1 · r_target = n_out × [(1 + APY)^(1/n_out) − 1]
                  </p>

                  <div className="calculator-workbench__stats">
                    <div className="mortgage-stat">
                      <span className="mortgage-stat__label">Effective Annual Yield (APY)</span>
                      <strong className="mortgage-stat__value">
                        {formatPercent(convertCalc.result.effectiveAnnualRatePercent)}
                      </strong>
                      <span className="mortgage-stat__sub">True 1-year return with compounding</span>
                    </div>
                    <div className="mortgage-stat">
                      <span className="mortgage-stat__label">Target Periodic Rate</span>
                      <strong className="mortgage-stat__value">
                        {convertCalc.result.periodicRatePercent !== null
                          ? formatPercent(convertCalc.result.periodicRatePercent)
                          : "Continuous"}
                      </strong>
                      <span className="mortgage-stat__sub">
                        {convertCalc.result.periodicRatePercent !== null
                          ? `Rate applied per ${toLabel.toLowerCase()} period`
                          : "Instantaneous continuous compounding"}
                      </span>
                    </div>
                    <div className="mortgage-stat">
                      <span className="mortgage-stat__label">Exact Doubling Time</span>
                      <strong className="mortgage-stat__value">
                        {convertCalc.result.doublingTimeYears !== null
                          ? `${convertCalc.result.doublingTimeYears.toFixed(2)} yr`
                          : "N/A"}
                      </strong>
                      <span className="mortgage-stat__sub">
                        {convertCalc.result.ruleOf72Years !== null
                          ? `Rule of 72 estimate: ${convertCalc.result.ruleOf72Years.toFixed(2)} yr`
                          : "Requires rate > 0%"}
                      </span>
                    </div>
                  </div>
                </>
              ) : (
                <div className="answer-panel" aria-live="polite" aria-atomic="true">
                  <p className="answer-panel__label">CHECK YOUR INPUT</p>
                  <p className="answer-panel__explanation">{convertCalc.error}</p>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </section>
  );
}
