"use client";

import { useMemo, useState } from "react";
import {
  calculatePersonalLoan,
  formatCurrency,
  type OriginationFeeHandling,
  type OriginationFeeType,
  type PersonalLoanField,
  type PersonalLoanInput,
} from "@/lib/calculators/personal-loan-calculator";

const INITIAL_INPUT: PersonalLoanInput = {
  loanAmount: "15000",
  interestRate: "9.5",
  loanTermYears: "3",
  loanTermMonths: "0",
  includeFeesAndInsurance: false,
  originationFee: "3",
  originationFeeType: "percent",
  originationFeeHandling: "deduct",
  monthlyInsurance: "0",
};

export function PersonalLoanCalculator() {
  const [form, setForm] = useState<PersonalLoanInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculatePersonalLoan(form), [form]);

  function updateField<K extends PersonalLoanField>(key: K, value: PersonalLoanInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: PersonalLoanField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="personal-loan-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">PERSONAL LOAN · MONTHLY PAYMENT &amp; TRUE APR</p>
          <h2 id="personal-loan-heading">Estimate personal loan payments and fees</h2>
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
              <label title="Total personal loan amount requested." htmlFor="pl-loanAmount">
                Loan Amount ($)
              </label>
              <span className="sr-only" id="pl-loanAmount-hint">
                Personal loan amount in US dollars.
              </span>
              <div className={`number-input${fieldError("loanAmount") ? " has-error" : ""}`}>
                <input
                  id="pl-loanAmount"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.loanAmount}
                  aria-describedby={`pl-loanAmount-hint${fieldError("loanAmount") ? " pl-loanAmount-error" : ""}`}
                  aria-invalid={fieldError("loanAmount") ? true : undefined}
                  onChange={(e) => updateField("loanAmount", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("loanAmount") && (
                <p className="field__error" id="pl-loanAmount-error" role="alert">
                  {fieldError("loanAmount")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Annual interest rate before origination fees." htmlFor="pl-interestRate">
                Interest Rate (%)
              </label>
              <span className="sr-only" id="pl-interestRate-hint">
                Annual interest rate percentage.
              </span>
              <div className={`number-input${fieldError("interestRate") ? " has-error" : ""}`}>
                <input
                  id="pl-interestRate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.interestRate}
                  aria-describedby={`pl-interestRate-hint${fieldError("interestRate") ? " pl-interestRate-error" : ""}`}
                  aria-invalid={fieldError("interestRate") ? true : undefined}
                  onChange={(e) => updateField("interestRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("interestRate") && (
                <p className="field__error" id="pl-interestRate-error" role="alert">
                  {fieldError("interestRate")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Repayment term in whole years (0–30)." htmlFor="pl-loanTermYears">
                Loan Term (Years)
              </label>
              <span className="sr-only" id="pl-loanTermYears-hint">
                Loan term in whole years.
              </span>
              <div className={`number-input${fieldError("loanTermYears") ? " has-error" : ""}`}>
                <input
                  id="pl-loanTermYears"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.loanTermYears}
                  aria-describedby={`pl-loanTermYears-hint${fieldError("loanTermYears") ? " pl-loanTermYears-error" : ""}`}
                  aria-invalid={fieldError("loanTermYears") ? true : undefined}
                  onChange={(e) => updateField("loanTermYears", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yr</span>
              </div>
              {fieldError("loanTermYears") && (
                <p className="field__error" id="pl-loanTermYears-error" role="alert">
                  {fieldError("loanTermYears")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Additional months beyond whole years (0–11)." htmlFor="pl-loanTermMonths">
                Additional Months
              </label>
              <span className="sr-only" id="pl-loanTermMonths-hint">
                Additional loan term months from 0 to 11.
              </span>
              <div className={`number-input${fieldError("loanTermMonths") ? " has-error" : ""}`}>
                <input
                  id="pl-loanTermMonths"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.loanTermMonths}
                  aria-describedby={`pl-loanTermMonths-hint${fieldError("loanTermMonths") ? " pl-loanTermMonths-error" : ""}`}
                  aria-invalid={fieldError("loanTermMonths") ? true : undefined}
                  onChange={(e) => updateField("loanTermMonths", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">mo</span>
              </div>
              {fieldError("loanTermMonths") && (
                <p className="field__error" id="pl-loanTermMonths-error" role="alert">
                  {fieldError("loanTermMonths")}
                </p>
              )}
            </div>
          </div>

          <details className="mortgage-disclosure">
            <summary>Origination fee &amp; credit insurance (optional)</summary>
            <div className="input-grid">
              <div className="field">
                <label title="Enable origination fee and monthly insurance modeling." htmlFor="pl-includeFees">
                  Include Fees &amp; Insurance
                </label>
                <span className="sr-only" id="pl-includeFees-hint">
                  Toggle whether to include origination fee and monthly insurance.
                </span>
                <div className="number-input">
                  <select
                    id="pl-includeFees"
                    aria-describedby="pl-includeFees-hint"
                    value={form.includeFeesAndInsurance ? "yes" : "no"}
                    onChange={(e) => updateField("includeFeesAndInsurance", e.target.value === "yes")}
                  >
                    <option value="no">No (Rate only)</option>
                    <option value="yes">Yes (Include fees &amp; insurance)</option>
                  </select>
                </div>
              </div>

              {form.includeFeesAndInsurance && (
                <>
                  <div className="field">
                    <label title="Origination fee amount (% of loan or flat $)." htmlFor="pl-originationFee">
                      Origination Fee
                    </label>
                    <span className="sr-only" id="pl-originationFee-hint">
                      Origination fee value.
                    </span>
                    <div className={`number-input${fieldError("originationFee") ? " has-error" : ""}`}>
                      <input
                        id="pl-originationFee"
                        type="text"
                        inputMode="decimal"
                        maxLength={32}
                        value={form.originationFee}
                        aria-describedby={`pl-originationFee-hint${fieldError("originationFee") ? " pl-originationFee-error" : ""}`}
                        aria-invalid={fieldError("originationFee") ? true : undefined}
                        onChange={(e) => updateField("originationFee", e.target.value)}
                      />
                      <span className="number-input__suffix" aria-hidden="true">
                        {form.originationFeeType === "percent" ? "%" : "$"}
                      </span>
                    </div>
                    {fieldError("originationFee") && (
                      <p className="field__error" id="pl-originationFee-error" role="alert">
                        {fieldError("originationFee")}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label title="Choose percentage or flat dollar origination fee." htmlFor="pl-originationFeeType">
                      Fee Unit
                    </label>
                    <span className="sr-only" id="pl-originationFeeType-hint">
                      Choose percent or dollar origination fee.
                    </span>
                    <div className="number-input">
                      <select
                        id="pl-originationFeeType"
                        aria-describedby="pl-originationFeeType-hint"
                        value={form.originationFeeType}
                        onChange={(e) =>
                          updateField("originationFeeType", e.target.value as OriginationFeeType)
                        }
                      >
                        <option value="percent">Percent (%)</option>
                        <option value="dollar">Flat Dollar ($)</option>
                      </select>
                    </div>
                  </div>

                  <div className="field">
                    <label title="Deduct fee from loan proceeds or add it to principal." htmlFor="pl-originationFeeHandling">
                      Fee Handling
                    </label>
                    <span className="sr-only" id="pl-originationFeeHandling-hint">
                      Choose whether origination fee is deducted from proceeds or added to loan.
                    </span>
                    <div className="number-input">
                      <select
                        id="pl-originationFeeHandling"
                        aria-describedby="pl-originationFeeHandling-hint"
                        value={form.originationFeeHandling}
                        onChange={(e) =>
                          updateField("originationFeeHandling", e.target.value as OriginationFeeHandling)
                        }
                      >
                        <option value="deduct">Deduct from proceeds</option>
                        <option value="add">Add to loan balance</option>
                      </select>
                    </div>
                  </div>

                  <div className="field">
                    <label title="Optional monthly credit protection insurance ($)." htmlFor="pl-monthlyInsurance">
                      Monthly Insurance ($)
                    </label>
                    <span className="sr-only" id="pl-monthlyInsurance-hint">
                      Optional monthly insurance amount in US dollars.
                    </span>
                    <div className={`number-input${fieldError("monthlyInsurance") ? " has-error" : ""}`}>
                      <input
                        id="pl-monthlyInsurance"
                        type="text"
                        inputMode="decimal"
                        maxLength={32}
                        value={form.monthlyInsurance}
                        aria-describedby={`pl-monthlyInsurance-hint${fieldError("monthlyInsurance") ? " pl-monthlyInsurance-error" : ""}`}
                        aria-invalid={fieldError("monthlyInsurance") ? true : undefined}
                        onChange={(e) => updateField("monthlyInsurance", e.target.value)}
                      />
                      <span className="number-input__suffix" aria-hidden="true">$/mo</span>
                    </div>
                    {fieldError("monthlyInsurance") && (
                      <p className="field__error" id="pl-monthlyInsurance-error" role="alert">
                        {fieldError("monthlyInsurance")}
                      </p>
                    )}
                  </div>
                </>
              )}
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
                <p className="answer-panel__label">MONTHLY PAYMENT</p>
                <p className="answer-panel__value">{formatCurrency(res.totalMonthlyPayment)}</p>
                <p className="formula-caption">
                  Effective APR:{" "}
                  <strong>
                    {res.effectiveApr !== null ? `${res.effectiveApr.toFixed(2)}%` : "N/A"}
                  </strong>{" "}
                  · Net proceeds: <strong>{formatCurrency(res.netProceeds)}</strong>
                </p>
              </>
            ) : (
              <>
                <p className="answer-panel__label">CHECK YOUR INPUT</p>
                <p className="answer-panel__error">
                  {!calculation.ok ? calculation.error : "Enter valid personal loan inputs."}
                </p>
              </>
            )}
          </div>

          {res && (
            <div className="mortgage-summary-grid">
              <div className="mortgage-stat">
                <span>Financed Principal</span>
                <strong>{formatCurrency(res.financedPrincipal)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Origination Fee</span>
                <strong>{formatCurrency(res.originationFeeAmount)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Total Interest</span>
                <strong>{formatCurrency(res.totalInterest)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Total Cost (Int. + Fees)</span>
                <strong>{formatCurrency(res.totalCost)}</strong>
              </div>
            </div>
          )}
        </div>
      </div>

      {res && res.annualSchedule.length > 0 && (
        <details className="mortgage-disclosure">
          <summary>Annual amortization schedule ({res.annualSchedule.length} years)</summary>
          <div className="table-scroll">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th>Year</th>
                  <th>Payment</th>
                  <th>Principal</th>
                  <th>Interest</th>
                  <th>Ending Balance</th>
                </tr>
              </thead>
              <tbody>
                {res.annualSchedule.map((row) => (
                  <tr key={row.year}>
                    <td>{row.year}</td>
                    <td>{formatCurrency(row.payment)}</td>
                    <td>{formatCurrency(row.principal)}</td>
                    <td>{formatCurrency(row.interest)}</td>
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
