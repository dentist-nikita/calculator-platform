"use client";

import { useMemo, useState } from "react";
import {
  calculateMarriageTax,
  formatCurrency,
  type DeductionMode,
  type MarriageField,
  type MarriageTaxInput,
  type PreMarriageStatus,
  type SpouseTaxInput,
  type TaxYear,
} from "@/lib/calculators/marriage-calculator";

const INITIAL_INPUT: MarriageTaxInput = {
  taxYear: "2026",
  stateTaxRate: "5",
  spouse1: {
    salaryIncome: "85000",
    interestDividends: "0",
    qualifiedDividends: "0",
    preTaxSavings: "6000",
    filingStatus: "single",
    deductionMode: "standard",
    itemizedDeduction: "0",
    dependents: "0",
  },
  spouse2: {
    salaryIncome: "65000",
    interestDividends: "0",
    qualifiedDividends: "0",
    preTaxSavings: "4000",
    filingStatus: "single",
    deductionMode: "standard",
    itemizedDeduction: "0",
    dependents: "0",
  },
};

export function MarriageCalculator() {
  const [form, setForm] = useState<MarriageTaxInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateMarriageTax(form), [form]);

  function updateSpouse<K extends keyof SpouseTaxInput>(
    spouseKey: "spouse1" | "spouse2",
    field: K,
    value: SpouseTaxInput[K]
  ) {
    setForm((prev) => ({
      ...prev,
      [spouseKey]: { ...prev[spouseKey], [field]: value },
    }));
  }

  function fieldError(key: MarriageField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="marriage-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">MARRIAGE BONUS OR PENALTY · IRS 2025 &amp; 2026</p>
          <h2 id="marriage-heading">Compare Married Filing Jointly vs. filing separately</h2>
        </div>
        <div className="calculator-card__actions">
          <span className="local-badge"><span aria-hidden="true">●</span> Calculated on this device</span>
          <button type="button" className="reset-btn" onClick={() => setForm(INITIAL_INPUT)}>
            Reset defaults
          </button>
        </div>
      </div>

      <div className="mode-picker" role="group" aria-label="Tax year">
        {(["2025", "2026"] as TaxYear[]).map((yr) => (
          <button
            key={yr}
            type="button"
            className={`mode-picker__button${form.taxYear === yr ? " is-active" : ""}`}
            aria-pressed={form.taxYear === yr}
            onClick={() => setForm((prev) => ({ ...prev, taxYear: yr }))}
          >
            Tax Year {yr}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label title="Flat effective state and local income tax rate (0% to 20%)." htmlFor="mr-stateTaxRate">
                State &amp; Local Tax Rate (%)
              </label>
              <span className="sr-only" id="mr-stateTaxRate-hint">
                Flat effective state and local income tax rate (0% to 20%).
              </span>
              <div className={`number-input${fieldError("stateTaxRate") ? " has-error" : ""}`}>
                <input
                  id="mr-stateTaxRate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.stateTaxRate}
                  aria-describedby={`mr-stateTaxRate-hint${fieldError("stateTaxRate") ? " mr-stateTaxRate-error" : ""}`}
                  aria-invalid={fieldError("stateTaxRate") ? true : undefined}
                  onChange={(e) => setForm((prev) => ({ ...prev, stateTaxRate: e.target.value }))}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("stateTaxRate") && (
                <p className="field__error" id="mr-stateTaxRate-error" role="alert">
                  {fieldError("stateTaxRate")}
                </p>
              )}
            </div>
          </div>

          {(["spouse1", "spouse2"] as const).map((spouseKey, idx) => {
            const label = idx === 0 ? "Spouse 1" : "Spouse 2";
            const data = form[spouseKey];
            const salField: MarriageField = `${spouseKey}.salaryIncome`;
            const preField: MarriageField = `${spouseKey}.preTaxSavings`;
            const statusField: MarriageField = `${spouseKey}.filingStatus`;
            const dedModeField: MarriageField = `${spouseKey}.deductionMode`;
            const itemField: MarriageField = `${spouseKey}.itemizedDeduction`;
            const invField: MarriageField = `${spouseKey}.interestDividends`;
            const qdField: MarriageField = `${spouseKey}.qualifiedDividends`;
            const depField: MarriageField = `${spouseKey}.dependents`;

            return (
              <div key={spouseKey} style={{ marginTop: "16px" }}>
                <p className="eyebrow" style={{ marginBottom: "8px" }}>{label.toUpperCase()}</p>
                <div className="input-grid">
                  <div className="field">
                    <label title={`${label} annual salary and business income ($0 to $10,000,000).`} htmlFor={`mr-${spouseKey}-salary`}>
                      {label} Salary ($)
                    </label>
                    <span className="sr-only" id={`mr-${spouseKey}-salary-hint`}>
                      {label} annual salary and business income.
                    </span>
                    <div className={`number-input${fieldError(salField) ? " has-error" : ""}`}>
                      <input
                        id={`mr-${spouseKey}-salary`}
                        type="text"
                        inputMode="decimal"
                        maxLength={32}
                        value={data.salaryIncome}
                        aria-describedby={`mr-${spouseKey}-salary-hint${fieldError(salField) ? ` mr-${spouseKey}-salary-error` : ""}`}
                        aria-invalid={fieldError(salField) ? true : undefined}
                        onChange={(e) => updateSpouse(spouseKey, "salaryIncome", e.target.value)}
                      />
                      <span className="number-input__suffix" aria-hidden="true">$</span>
                    </div>
                    {fieldError(salField) && (
                      <p className="field__error" id={`mr-${spouseKey}-salary-error`} role="alert">
                        {fieldError(salField)}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label title={`${label} pre-tax 401(k)/IRA/HSA contributions ($0 to $100,000).`} htmlFor={`mr-${spouseKey}-pretax`}>
                      Pre-Tax Savings ($)
                    </label>
                    <span className="sr-only" id={`mr-${spouseKey}-pretax-hint`}>
                      {label} pre-tax 401(k) or IRA contributions.
                    </span>
                    <div className={`number-input${fieldError(preField) ? " has-error" : ""}`}>
                      <input
                        id={`mr-${spouseKey}-pretax`}
                        type="text"
                        inputMode="decimal"
                        maxLength={32}
                        value={data.preTaxSavings}
                        aria-describedby={`mr-${spouseKey}-pretax-hint${fieldError(preField) ? ` mr-${spouseKey}-pretax-error` : ""}`}
                        aria-invalid={fieldError(preField) ? true : undefined}
                        onChange={(e) => updateSpouse(spouseKey, "preTaxSavings", e.target.value)}
                      />
                      <span className="number-input__suffix" aria-hidden="true">$</span>
                    </div>
                    {fieldError(preField) && (
                      <p className="field__error" id={`mr-${spouseKey}-pretax-error`} role="alert">
                        {fieldError(preField)}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label title={`${label} pre-marriage filing status.`} htmlFor={`mr-${spouseKey}-status`}>
                      Unmarried Filing Status
                    </label>
                    <span className="sr-only" id={`mr-${spouseKey}-status-hint`}>
                      {label} pre-marriage filing status.
                    </span>
                    <div className="number-input">
                      <select
                        id={`mr-${spouseKey}-status`}
                        value={data.filingStatus}
                        aria-describedby={`mr-${spouseKey}-status-hint`}
                        onChange={(e) => updateSpouse(spouseKey, "filingStatus", e.target.value as PreMarriageStatus)}
                      >
                        <option value="single">Single</option>
                        <option value="hoh">Head of Household</option>
                      </select>
                    </div>
                    {fieldError(statusField) && (
                      <p className="field__error" role="alert">{fieldError(statusField)}</p>
                    )}
                  </div>

                  <div className="field">
                    <label title={`${label} qualifying dependents for Child Tax Credit (0 to 15).`} htmlFor={`mr-${spouseKey}-dependents`}>
                      Dependents
                    </label>
                    <span className="sr-only" id={`mr-${spouseKey}-dependents-hint`}>
                      {label} qualifying dependents for Child Tax Credit (0 to 15).
                    </span>
                    <div className={`number-input${fieldError(depField) ? " has-error" : ""}`}>
                      <input
                        id={`mr-${spouseKey}-dependents`}
                        type="text"
                        inputMode="numeric"
                        maxLength={32}
                        value={data.dependents}
                        aria-describedby={`mr-${spouseKey}-dependents-hint${fieldError(depField) ? ` mr-${spouseKey}-dependents-error` : ""}`}
                        aria-invalid={fieldError(depField) ? true : undefined}
                        onChange={(e) => updateSpouse(spouseKey, "dependents", e.target.value)}
                      />
                    </div>
                    {fieldError(depField) && (
                      <p className="field__error" id={`mr-${spouseKey}-dependents-error`} role="alert">
                        {fieldError(depField)}
                      </p>
                    )}
                  </div>
                </div>

                <details className="mortgage-disclosure" style={{ marginTop: "10px" }}>
                  <summary>{label} Investment Income &amp; Deductions</summary>
                  <div className="mortgage-disclosure__body">
                    <div className="input-grid">
                      <div className="field">
                        <label title="Ordinary interest and non-qualified dividends." htmlFor={`mr-${spouseKey}-inv`}>
                          Ordinary Interest &amp; Div ($)
                        </label>
                        <span className="sr-only" id={`mr-${spouseKey}-inv-hint`}>
                          Ordinary interest and non-qualified dividends.
                        </span>
                        <div className={`number-input${fieldError(invField) ? " has-error" : ""}`}>
                          <input
                            id={`mr-${spouseKey}-inv`}
                            type="text"
                            inputMode="decimal"
                            maxLength={32}
                            value={data.interestDividends}
                            aria-describedby={`mr-${spouseKey}-inv-hint${fieldError(invField) ? ` mr-${spouseKey}-inv-error` : ""}`}
                            aria-invalid={fieldError(invField) ? true : undefined}
                            onChange={(e) => updateSpouse(spouseKey, "interestDividends", e.target.value)}
                          />
                          <span className="number-input__suffix" aria-hidden="true">$</span>
                        </div>
                        {fieldError(invField) && (
                          <p className="field__error" id={`mr-${spouseKey}-inv-error`} role="alert">
                            {fieldError(invField)}
                          </p>
                        )}
                      </div>

                      <div className="field">
                        <label title="Qualified dividends and long-term capital gains." htmlFor={`mr-${spouseKey}-qd`}>
                          Qualified Div &amp; LTCG ($)
                        </label>
                        <span className="sr-only" id={`mr-${spouseKey}-qd-hint`}>
                          Qualified dividends and long-term capital gains.
                        </span>
                        <div className={`number-input${fieldError(qdField) ? " has-error" : ""}`}>
                          <input
                            id={`mr-${spouseKey}-qd`}
                            type="text"
                            inputMode="decimal"
                            maxLength={32}
                            value={data.qualifiedDividends}
                            aria-describedby={`mr-${spouseKey}-qd-hint${fieldError(qdField) ? ` mr-${spouseKey}-qd-error` : ""}`}
                            aria-invalid={fieldError(qdField) ? true : undefined}
                            onChange={(e) => updateSpouse(spouseKey, "qualifiedDividends", e.target.value)}
                          />
                          <span className="number-input__suffix" aria-hidden="true">$</span>
                        </div>
                        {fieldError(qdField) && (
                          <p className="field__error" id={`mr-${spouseKey}-qd-error`} role="alert">
                            {fieldError(qdField)}
                          </p>
                        )}
                      </div>

                      <div className="field">
                        <label title="Choose standard or itemized deduction." htmlFor={`mr-${spouseKey}-dedMode`}>
                          Deduction Type
                        </label>
                        <span className="sr-only" id={`mr-${spouseKey}-dedMode-hint`}>
                          Choose standard or itemized deduction.
                        </span>
                        <div className="number-input">
                          <select
                            id={`mr-${spouseKey}-dedMode`}
                            value={data.deductionMode}
                            aria-describedby={`mr-${spouseKey}-dedMode-hint`}
                            onChange={(e) => updateSpouse(spouseKey, "deductionMode", e.target.value as DeductionMode)}
                          >
                            <option value="standard">Standard Deduction</option>
                            <option value="itemized">Itemized Deductions</option>
                          </select>
                        </div>
                        {fieldError(dedModeField) && (
                          <p className="field__error" role="alert">{fieldError(dedModeField)}</p>
                        )}
                      </div>

                      {data.deductionMode === "itemized" && (
                        <div className="field">
                          <label title="Total itemized deductions ($0 to $2,000,000)." htmlFor={`mr-${spouseKey}-itemized`}>
                            Itemized Amount ($)
                          </label>
                          <span className="sr-only" id={`mr-${spouseKey}-itemized-hint`}>
                            Total itemized deductions.
                          </span>
                          <div className={`number-input${fieldError(itemField) ? " has-error" : ""}`}>
                            <input
                              id={`mr-${spouseKey}-itemized`}
                              type="text"
                              inputMode="decimal"
                              maxLength={32}
                              value={data.itemizedDeduction}
                              aria-describedby={`mr-${spouseKey}-itemized-hint${fieldError(itemField) ? ` mr-${spouseKey}-itemized-error` : ""}`}
                              aria-invalid={fieldError(itemField) ? true : undefined}
                              onChange={(e) => updateSpouse(spouseKey, "itemizedDeduction", e.target.value)}
                            />
                            <span className="number-input__suffix" aria-hidden="true">$</span>
                          </div>
                          {fieldError(itemField) && (
                            <p className="field__error" id={`mr-${spouseKey}-itemized-error`} role="alert">
                              {fieldError(itemField)}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </details>
              </div>
            );
          })}
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div className="answer-panel answer-panel--success" aria-live="polite" aria-atomic="true">
                <p className="answer-panel__label">
                  {res.outcome === "bonus"
                    ? "ESTIMATED MARRIAGE BONUS (SAVINGS)"
                    : res.outcome === "penalty"
                      ? "ESTIMATED MARRIAGE PENALTY (EXTRA TAX)"
                      : "TAX NEUTRAL"}
                </p>
                <p className="answer-panel__value">
                  {res.outcome === "neutral"
                    ? "$0"
                    : `${res.outcome === "bonus" ? "−" : "+"}${formatCurrency(Math.abs(res.taxDifference))}`}
                </p>
                <p className="answer-panel__explanation">
                  Married Filing Jointly total tax is {formatCurrency(res.marriedJoint.totalTax)} vs.{" "}
                  {formatCurrency(res.combinedSeparate.totalTax)} filing separately ({res.taxYear} brackets).
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span> ΔTax = Tax(MFJ) − [Tax(Spouse 1) + Tax(Spouse 2)]
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Married Filing Jointly</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.marriedJoint.totalTax)}</strong>
                  <span className="mortgage-stat__sub">
                    Effective rate: {res.marriedJoint.effectiveRate.toFixed(1)}% · Federal:{" "}
                    {formatCurrency(res.marriedJoint.federalTax)}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Combined Separate</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.combinedSeparate.totalTax)}</strong>
                  <span className="mortgage-stat__sub">
                    Effective rate: {res.combinedSeparate.effectiveRate.toFixed(1)}% · Federal:{" "}
                    {formatCurrency(res.combinedSeparate.federalTax)}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Combined Gross Income</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.combinedSeparate.grossIncome)}</strong>
                  <span className="mortgage-stat__sub">
                    MFJ deduction: {formatCurrency(res.marriedJoint.deductionUsed)}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid income and deduction details."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <details className="mortgage-disclosure" style={{ marginTop: "18px" }}>
          <summary>Side-by-Side Tax Breakdown ({res.taxYear})</summary>
          <div className="mortgage-disclosure__body">
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th>Line Item</th>
                    <th>Spouse 1</th>
                    <th>Spouse 2</th>
                    <th>Combined Separate</th>
                    <th>Married Joint</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Gross Income</td>
                    <td>{formatCurrency(res.spouse1.grossIncome)}</td>
                    <td>{formatCurrency(res.spouse2.grossIncome)}</td>
                    <td>{formatCurrency(res.combinedSeparate.grossIncome)}</td>
                    <td>{formatCurrency(res.marriedJoint.grossIncome)}</td>
                  </tr>
                  <tr>
                    <td>Adjusted Gross Income (AGI)</td>
                    <td>{formatCurrency(res.spouse1.agi)}</td>
                    <td>{formatCurrency(res.spouse2.agi)}</td>
                    <td>{formatCurrency(res.combinedSeparate.agi)}</td>
                    <td>{formatCurrency(res.marriedJoint.agi)}</td>
                  </tr>
                  <tr>
                    <td>Deduction Used</td>
                    <td>{formatCurrency(res.spouse1.deductionUsed)}</td>
                    <td>{formatCurrency(res.spouse2.deductionUsed)}</td>
                    <td>{formatCurrency(res.combinedSeparate.deductionUsed)}</td>
                    <td>{formatCurrency(res.marriedJoint.deductionUsed)}</td>
                  </tr>
                  <tr>
                    <td>Taxable Income</td>
                    <td>{formatCurrency(res.spouse1.taxableIncome)}</td>
                    <td>{formatCurrency(res.spouse2.taxableIncome)}</td>
                    <td>{formatCurrency(res.combinedSeparate.taxableIncome)}</td>
                    <td>{formatCurrency(res.marriedJoint.taxableIncome)}</td>
                  </tr>
                  <tr>
                    <td>Federal Income Tax</td>
                    <td>{formatCurrency(res.spouse1.federalTax)}</td>
                    <td>{formatCurrency(res.spouse2.federalTax)}</td>
                    <td>{formatCurrency(res.combinedSeparate.federalTax)}</td>
                    <td>{formatCurrency(res.marriedJoint.federalTax)}</td>
                  </tr>
                  <tr>
                    <td>State &amp; Local Tax</td>
                    <td>{formatCurrency(res.spouse1.stateTax)}</td>
                    <td>{formatCurrency(res.spouse2.stateTax)}</td>
                    <td>{formatCurrency(res.combinedSeparate.stateTax)}</td>
                    <td>{formatCurrency(res.marriedJoint.stateTax)}</td>
                  </tr>
                  <tr>
                    <td><strong>Total Tax</strong></td>
                    <td><strong>{formatCurrency(res.spouse1.totalTax)}</strong></td>
                    <td><strong>{formatCurrency(res.spouse2.totalTax)}</strong></td>
                    <td><strong>{formatCurrency(res.combinedSeparate.totalTax)}</strong></td>
                    <td><strong>{formatCurrency(res.marriedJoint.totalTax)}</strong></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </details>
      )}
    </section>
  );
}
