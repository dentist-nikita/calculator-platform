"use client";

import { useMemo, useState } from "react";
import {
  calculateCd,
  formatCurrency,
  type CdCompounding,
  type CdField,
  type CdInput,
} from "@/lib/calculators/cd-calculator";

const INITIAL_INPUT: CdInput = {
  initialDeposit: "10000",
  interestRate: "5",
  compounding: "annually",
  years: "3",
  months: "0",
  marginalTaxRate: "0",
};

export function CdCalculator() {
  const [form, setForm] = useState<CdInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateCd(form), [form]);

  function updateField<K extends CdField>(key: K, value: CdInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: CdField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="cd-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">CERTIFICATE OF DEPOSIT · APY &amp; AFTER-TAX YIELD</p>
          <h2 id="cd-heading">Project CD maturity balance and interest earned</h2>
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
              <label title="Starting deposit placed into the Certificate of Deposit." htmlFor="cd-initialDeposit">
                Initial Deposit ($)
              </label>
              <span className="sr-only" id="cd-initialDeposit-hint">
                Initial deposit amount in US dollars.
              </span>
              <div className={`number-input${fieldError("initialDeposit") ? " has-error" : ""}`}>
                <input
                  id="cd-initialDeposit"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.initialDeposit}
                  aria-describedby={`cd-initialDeposit-hint${fieldError("initialDeposit") ? " cd-initialDeposit-error" : ""}`}
                  aria-invalid={fieldError("initialDeposit") ? true : undefined}
                  onChange={(e) => updateField("initialDeposit", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("initialDeposit") && (
                <p className="field__error" id="cd-initialDeposit-error" role="alert">
                  {fieldError("initialDeposit")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Quoted annual interest rate (APY when compounded annually, APR otherwise)." htmlFor="cd-interestRate">
                Interest Rate (%)
              </label>
              <span className="sr-only" id="cd-interestRate-hint">
                Annual interest rate percentage.
              </span>
              <div className={`number-input${fieldError("interestRate") ? " has-error" : ""}`}>
                <input
                  id="cd-interestRate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.interestRate}
                  aria-describedby={`cd-interestRate-hint${fieldError("interestRate") ? " cd-interestRate-error" : ""}`}
                  aria-invalid={fieldError("interestRate") ? true : undefined}
                  onChange={(e) => updateField("interestRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("interestRate") && (
                <p className="field__error" id="cd-interestRate-error" role="alert">
                  {fieldError("interestRate")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="How often earned interest compounds and is credited to the CD." htmlFor="cd-compounding">
                Compounding
              </label>
              <span className="sr-only" id="cd-compounding-hint">
                Compounding frequency for the certificate of deposit.
              </span>
              <div className="number-input">
                <select
                  id="cd-compounding"
                  aria-describedby="cd-compounding-hint"
                  value={form.compounding}
                  onChange={(e) => updateField("compounding", e.target.value as CdCompounding)}
                >
                  <option value="annually">Annually (APY)</option>
                  <option value="semiannually">Semiannually (2/yr)</option>
                  <option value="quarterly">Quarterly (4/yr)</option>
                  <option value="monthly">Monthly (APR)</option>
                  <option value="daily">Daily (365/yr)</option>
                  <option value="continuously">Continuously</option>
                </select>
              </div>
            </div>

            <div className="field">
              <label title="Whole years in the CD term (0 to 50)." htmlFor="cd-years">
                Term (Years)
              </label>
              <span className="sr-only" id="cd-years-hint">
                Deposit length in whole years.
              </span>
              <div className={`number-input${fieldError("years") ? " has-error" : ""}`}>
                <input
                  id="cd-years"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.years}
                  aria-describedby={`cd-years-hint${fieldError("years") ? " cd-years-error" : ""}`}
                  aria-invalid={fieldError("years") ? true : undefined}
                  onChange={(e) => updateField("years", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yr</span>
              </div>
              {fieldError("years") && (
                <p className="field__error" id="cd-years-error" role="alert">
                  {fieldError("years")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Additional months beyond whole years (0 to 11)." htmlFor="cd-months">
                Term (Months)
              </label>
              <span className="sr-only" id="cd-months-hint">
                Additional deposit length in months from 0 to 11.
              </span>
              <div className={`number-input${fieldError("months") ? " has-error" : ""}`}>
                <input
                  id="cd-months"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.months}
                  aria-describedby={`cd-months-hint${fieldError("months") ? " cd-months-error" : ""}`}
                  aria-invalid={fieldError("months") ? true : undefined}
                  onChange={(e) => updateField("months", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">mo</span>
              </div>
              {fieldError("months") && (
                <p className="field__error" id="cd-months-error" role="alert">
                  {fieldError("months")}
                </p>
              )}
            </div>
          </div>

          <details className="mortgage-disclosure">
            <summary>Tax rate (optional)</summary>
            <div className="input-grid">
              <div className="field">
                <label title="Combined federal and state marginal income tax rate on CD interest." htmlFor="cd-marginalTaxRate">
                  Marginal Tax Rate (%)
                </label>
                <span className="sr-only" id="cd-marginalTaxRate-hint">
                  Marginal income tax rate percentage applied to CD interest.
                </span>
                <div className={`number-input${fieldError("marginalTaxRate") ? " has-error" : ""}`}>
                  <input
                    id="cd-marginalTaxRate"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.marginalTaxRate}
                    aria-describedby={`cd-marginalTaxRate-hint${fieldError("marginalTaxRate") ? " cd-marginalTaxRate-error" : ""}`}
                    aria-invalid={fieldError("marginalTaxRate") ? true : undefined}
                    onChange={(e) => updateField("marginalTaxRate", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("marginalTaxRate") && (
                  <p className="field__error" id="cd-marginalTaxRate-error" role="alert">
                    {fieldError("marginalTaxRate")}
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
                <p className="answer-panel__label">
                  {res.marginalTaxRate > 0 ? "AFTER-TAX ENDING BALANCE" : "ENDING BALANCE AT MATURITY"}
                </p>
                <p className="answer-panel__value">
                  {formatCurrency(
                    res.marginalTaxRate > 0 ? res.afterTaxEndingBalance : res.endingBalancePreTax
                  )}
                </p>
                <p className="formula-caption">
                  Effective APY: <strong>{res.apy.toFixed(2)}%</strong> · Total interest:{" "}
                  <strong>
                    {formatCurrency(
                      res.marginalTaxRate > 0 ? res.afterTaxInterest : res.totalInterestPreTax
                    )}
                  </strong>
                </p>
              </>
            ) : (
              <>
                <p className="answer-panel__label">CHECK YOUR INPUT</p>
                <p className="answer-panel__error">
                  {!calculation.ok ? calculation.error : "Enter valid CD inputs."}
                </p>
              </>
            )}
          </div>

          {res && (
            <div className="mortgage-summary-grid">
              <div className="mortgage-stat">
                <span>Initial Deposit</span>
                <strong>{formatCurrency(res.initialDeposit)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Pre-Tax Interest</span>
                <strong>{formatCurrency(res.totalInterestPreTax)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Est. Tax on Interest</span>
                <strong>{formatCurrency(res.estimatedTax)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Pre-Tax Ending Balance</span>
                <strong>{formatCurrency(res.endingBalancePreTax)}</strong>
              </div>
            </div>
          )}
        </div>
      </div>

      {res && res.schedule.length > 0 && (
        <details className="mortgage-disclosure">
          <summary>Accumulation schedule ({res.schedule.length} periods)</summary>
          <div className="table-scroll">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th scope="col">Period</th>
                  <th scope="col">Starting Balance</th>
                  <th scope="col">Interest Earned</th>
                  {res.marginalTaxRate > 0 && <th scope="col">Est. Tax</th>}
                  <th scope="col">Ending Balance (Pre-Tax)</th>
                </tr>
              </thead>
              <tbody>
                {res.schedule.map((row) => (
                  <tr key={row.periodLabel}>
                    <td>{row.periodLabel}</td>
                    <td>{formatCurrency(row.startingBalance)}</td>
                    <td>{formatCurrency(row.interestEarned)}</td>
                    {res.marginalTaxRate > 0 && <td>{formatCurrency(row.taxPaid)}</td>}
                    <td>{formatCurrency(row.endingBalance)}</td>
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
