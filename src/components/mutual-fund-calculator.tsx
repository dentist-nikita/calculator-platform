"use client";

import { useMemo, useState } from "react";
import {
  calculateMutualFund,
  formatCurrency,
  type MutualFundField,
  type MutualFundInput,
} from "@/lib/calculators/mutual-fund-calculator";

const INITIAL_INPUT: MutualFundInput = {
  initialInvestment: "20000",
  annualContribution: "0",
  monthlyContribution: "1000",
  annualReturnRate: "5",
  years: "5",
  months: "0",
  frontEndLoad: "2",
  deferredSalesCharge: "0",
  expenseRatio: "0.5",
};

export function MutualFundCalculator() {
  const [form, setForm] = useState<MutualFundInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateMutualFund(form), [form]);

  function updateField<K extends MutualFundField>(key: K, value: MutualFundInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: MutualFundField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="mf-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">MUTUAL FUND · LOADS &amp; EXPENSE RATIO IMPACT</p>
          <h2 id="mf-heading">Compare mutual fund growth before and after fees</h2>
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
              <label title="Starting lump-sum amount invested into the mutual fund." htmlFor="mf-initialInvestment">
                Initial Investment ($)
              </label>
              <span className="sr-only" id="mf-initialInvestment-hint">
                Initial investment amount in US dollars.
              </span>
              <div className={`number-input${fieldError("initialInvestment") ? " has-error" : ""}`}>
                <input
                  id="mf-initialInvestment"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.initialInvestment}
                  aria-describedby={`mf-initialInvestment-hint${fieldError("initialInvestment") ? " mf-initialInvestment-error" : ""}`}
                  aria-invalid={fieldError("initialInvestment") ? true : undefined}
                  onChange={(e) => updateField("initialInvestment", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("initialInvestment") && (
                <p className="field__error" id="mf-initialInvestment-error" role="alert">
                  {fieldError("initialInvestment")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Fixed monthly contribution added to the fund." htmlFor="mf-monthlyContribution">
                Monthly Contribution ($)
              </label>
              <span className="sr-only" id="mf-monthlyContribution-hint">
                Monthly contribution amount in US dollars.
              </span>
              <div className={`number-input${fieldError("monthlyContribution") ? " has-error" : ""}`}>
                <input
                  id="mf-monthlyContribution"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.monthlyContribution}
                  aria-describedby={`mf-monthlyContribution-hint${fieldError("monthlyContribution") ? " mf-monthlyContribution-error" : ""}`}
                  aria-invalid={fieldError("monthlyContribution") ? true : undefined}
                  onChange={(e) => updateField("monthlyContribution", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("monthlyContribution") && (
                <p className="field__error" id="mf-monthlyContribution-error" role="alert">
                  {fieldError("monthlyContribution")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Additional annual contribution made once per year." htmlFor="mf-annualContribution">
                Annual Contribution ($)
              </label>
              <span className="sr-only" id="mf-annualContribution-hint">
                Annual contribution amount in US dollars.
              </span>
              <div className={`number-input${fieldError("annualContribution") ? " has-error" : ""}`}>
                <input
                  id="mf-annualContribution"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.annualContribution}
                  aria-describedby={`mf-annualContribution-hint${fieldError("annualContribution") ? " mf-annualContribution-error" : ""}`}
                  aria-invalid={fieldError("annualContribution") ? true : undefined}
                  onChange={(e) => updateField("annualContribution", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("annualContribution") && (
                <p className="field__error" id="mf-annualContribution-error" role="alert">
                  {fieldError("annualContribution")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Expected gross annual rate of return before fund expenses." htmlFor="mf-annualReturnRate">
                Expected Annual Return (%)
              </label>
              <span className="sr-only" id="mf-annualReturnRate-hint">
                Expected gross annual rate of return percentage.
              </span>
              <div className={`number-input${fieldError("annualReturnRate") ? " has-error" : ""}`}>
                <input
                  id="mf-annualReturnRate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.annualReturnRate}
                  aria-describedby={`mf-annualReturnRate-hint${fieldError("annualReturnRate") ? " mf-annualReturnRate-error" : ""}`}
                  aria-invalid={fieldError("annualReturnRate") ? true : undefined}
                  onChange={(e) => updateField("annualReturnRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("annualReturnRate") && (
                <p className="field__error" id="mf-annualReturnRate-error" role="alert">
                  {fieldError("annualReturnRate")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Whole years in your holding period." htmlFor="mf-years">
                Holding Length (Years)
              </label>
              <span className="sr-only" id="mf-years-hint">
                Holding length in whole years.
              </span>
              <div className={`number-input${fieldError("years") ? " has-error" : ""}`}>
                <input
                  id="mf-years"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.years}
                  aria-describedby={`mf-years-hint${fieldError("years") ? " mf-years-error" : ""}`}
                  aria-invalid={fieldError("years") ? true : undefined}
                  onChange={(e) => updateField("years", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yr</span>
              </div>
              {fieldError("years") && (
                <p className="field__error" id="mf-years-error" role="alert">
                  {fieldError("years")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Additional months beyond whole years (0 to 11)." htmlFor="mf-months">
                Holding Length (Months)
              </label>
              <span className="sr-only" id="mf-months-hint">
                Additional holding length in months from 0 to 11.
              </span>
              <div className={`number-input${fieldError("months") ? " has-error" : ""}`}>
                <input
                  id="mf-months"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.months}
                  aria-describedby={`mf-months-hint${fieldError("months") ? " mf-months-error" : ""}`}
                  aria-invalid={fieldError("months") ? true : undefined}
                  onChange={(e) => updateField("months", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">mo</span>
              </div>
              {fieldError("months") && (
                <p className="field__error" id="mf-months-error" role="alert">
                  {fieldError("months")}
                </p>
              )}
            </div>
          </div>

          <details className="mortgage-disclosure">
            <summary>Sales charges &amp; annual expense ratio (optional)</summary>
            <div className="input-grid">
              <div className="field">
                <label title="Upfront sales load deducted from each purchase (Class A shares)." htmlFor="mf-frontEndLoad">
                  Front-End Sales Charge (%)
                </label>
                <span className="sr-only" id="mf-frontEndLoad-hint">
                  Front-end sales charge percentage.
                </span>
                <div className={`number-input${fieldError("frontEndLoad") ? " has-error" : ""}`}>
                  <input
                    id="mf-frontEndLoad"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.frontEndLoad}
                    aria-describedby={`mf-frontEndLoad-hint${fieldError("frontEndLoad") ? " mf-frontEndLoad-error" : ""}`}
                    aria-invalid={fieldError("frontEndLoad") ? true : undefined}
                    onChange={(e) => updateField("frontEndLoad", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("frontEndLoad") && (
                  <p className="field__error" id="mf-frontEndLoad-error" role="alert">
                    {fieldError("frontEndLoad")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Back-end contingent deferred sales charge (CDSC) on redemption." htmlFor="mf-deferredSalesCharge">
                  Deferred Sales Charge (%)
                </label>
                <span className="sr-only" id="mf-deferredSalesCharge-hint">
                  Deferred back-end sales charge percentage.
                </span>
                <div className={`number-input${fieldError("deferredSalesCharge") ? " has-error" : ""}`}>
                  <input
                    id="mf-deferredSalesCharge"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.deferredSalesCharge}
                    aria-describedby={`mf-deferredSalesCharge-hint${fieldError("deferredSalesCharge") ? " mf-deferredSalesCharge-error" : ""}`}
                    aria-invalid={fieldError("deferredSalesCharge") ? true : undefined}
                    onChange={(e) => updateField("deferredSalesCharge", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("deferredSalesCharge") && (
                  <p className="field__error" id="mf-deferredSalesCharge-error" role="alert">
                    {fieldError("deferredSalesCharge")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Annual operating expense ratio (management + 12b-1 + admin fees)." htmlFor="mf-expenseRatio">
                  Operating Expense Ratio (%)
                </label>
                <span className="sr-only" id="mf-expenseRatio-hint">
                  Annual operating expense ratio percentage.
                </span>
                <div className={`number-input${fieldError("expenseRatio") ? " has-error" : ""}`}>
                  <input
                    id="mf-expenseRatio"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.expenseRatio}
                    aria-describedby={`mf-expenseRatio-hint${fieldError("expenseRatio") ? " mf-expenseRatio-error" : ""}`}
                    aria-invalid={fieldError("expenseRatio") ? true : undefined}
                    onChange={(e) => updateField("expenseRatio", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("expenseRatio") && (
                  <p className="field__error" id="mf-expenseRatio-error" role="alert">
                    {fieldError("expenseRatio")}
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
                <p className="answer-panel__label">NET ENDING BALANCE (AFTER FEES)</p>
                <p className="answer-panel__value">{formatCurrency(res.netEndingBalance)}</p>
                <p className="formula-caption">
                  Without fees: <strong>{formatCurrency(res.grossEndingBalance)}</strong> · Total fee drag:{" "}
                  <strong>{formatCurrency(res.totalFeeDrag)}</strong>
                </p>
              </>
            ) : (
              <>
                <p className="answer-panel__label">CHECK YOUR INPUT</p>
                <p className="answer-panel__error">
                  {!calculation.ok ? calculation.error : "Enter valid mutual fund inputs."}
                </p>
              </>
            )}
          </div>

          {res && (
            <div className="mortgage-summary-grid">
              <div className="mortgage-stat">
                <span>Total Contributions</span>
                <strong>{formatCurrency(res.totalContributions)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Net Investment Gain</span>
                <strong>{formatCurrency(res.netGain)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Front-End + Deferred Loads</span>
                <strong>{formatCurrency(res.totalFrontEndLoad + res.deferredSalesFee)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Expense Ratio Drag</span>
                <strong>{formatCurrency(res.estimatedExpenseRatioCost)}</strong>
              </div>
            </div>
          )}
        </div>
      </div>

      {res && res.schedule.length > 0 && (
        <details className="mortgage-disclosure">
          <summary>Annual growth &amp; fee drag schedule ({res.schedule.length} periods)</summary>
          <div className="table-scroll">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th scope="col">Period</th>
                  <th scope="col">Contributions</th>
                  <th scope="col">Gross Balance (No Fees)</th>
                  <th scope="col">Net Balance (After Fees)</th>
                  <th scope="col">Cumulative Fee Drag</th>
                </tr>
              </thead>
              <tbody>
                {res.schedule.map((row) => (
                  <tr key={row.periodLabel}>
                    <td>{row.periodLabel}</td>
                    <td>{formatCurrency(row.contributions)}</td>
                    <td>{formatCurrency(row.grossEndingBalance)}</td>
                    <td>{formatCurrency(row.netEndingBalance)}</td>
                    <td>{formatCurrency(row.cumulativeFeeDrag)}</td>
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
