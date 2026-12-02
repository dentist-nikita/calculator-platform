"use client";

import { useMemo, useState } from "react";
import {
  calculateBusinessLoan,
  formatCurrency,
  type BusinessLoanField,
  type BusinessLoanInput,
  type CompoundingFrequency,
  type PaybackFrequency,
} from "@/lib/calculators/business-loan-calculator";

const INITIAL_INPUT: BusinessLoanInput = {
  loanAmount: "100000",
  interestRate: "8.5",
  compounding: "monthly",
  loanTermYears: "5",
  loanTermMonths: "0",
  paybackFrequency: "monthly",
  originationFeePct: "2",
  documentationFee: "500",
  otherFees: "0",
};

const PAYBACK_LABELS: Record<PaybackFrequency, string> = {
  annually: "Annual Payment",
  semiannually: "Semiannual Payment",
  quarterly: "Quarterly Payment",
  monthly: "Monthly Payment",
  biweekly: "Biweekly Payment",
  weekly: "Weekly Payment",
};

export function BusinessLoanCalculator() {
  const [form, setForm] = useState<BusinessLoanInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateBusinessLoan(form), [form]);

  function updateField<K extends BusinessLoanField>(key: K, value: BusinessLoanInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: BusinessLoanField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="business-loan-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">COMMERCIAL FINANCING · EFFECTIVE APR &amp; FEES</p>
          <h2 id="business-loan-heading">Calculate business loan payments and true APR</h2>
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
              <label title="Total principal amount borrowed." htmlFor="bl-loanAmount">
                Loan Amount ($)
              </label>
              <span className="sr-only" id="bl-loanAmount-hint">
                Total business loan amount in US dollars.
              </span>
              <div className={`number-input${fieldError("loanAmount") ? " has-error" : ""}`}>
                <input
                  id="bl-loanAmount"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.loanAmount}
                  aria-describedby={`bl-loanAmount-hint${fieldError("loanAmount") ? " bl-loanAmount-error" : ""}`}
                  aria-invalid={fieldError("loanAmount") ? true : undefined}
                  onChange={(e) => updateField("loanAmount", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("loanAmount") && (
                <p className="field__error" id="bl-loanAmount-error" role="alert">
                  {fieldError("loanAmount")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Stated annual interest rate before fees." htmlFor="bl-interestRate">
                Interest Rate (%)
              </label>
              <span className="sr-only" id="bl-interestRate-hint">
                Annual nominal interest rate percentage.
              </span>
              <div className={`number-input${fieldError("interestRate") ? " has-error" : ""}`}>
                <input
                  id="bl-interestRate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.interestRate}
                  aria-describedby={`bl-interestRate-hint${fieldError("interestRate") ? " bl-interestRate-error" : ""}`}
                  aria-invalid={fieldError("interestRate") ? true : undefined}
                  onChange={(e) => updateField("interestRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("interestRate") && (
                <p className="field__error" id="bl-interestRate-error" role="alert">
                  {fieldError("interestRate")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Whole years of the loan term (0–40)." htmlFor="bl-loanTermYears">
                Loan Term (Years)
              </label>
              <span className="sr-only" id="bl-loanTermYears-hint">
                Loan term years.
              </span>
              <div className={`number-input${fieldError("loanTermYears") ? " has-error" : ""}`}>
                <input
                  id="bl-loanTermYears"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.loanTermYears}
                  aria-describedby={`bl-loanTermYears-hint${fieldError("loanTermYears") ? " bl-loanTermYears-error" : ""}`}
                  aria-invalid={fieldError("loanTermYears") ? true : undefined}
                  onChange={(e) => updateField("loanTermYears", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yr</span>
              </div>
              {fieldError("loanTermYears") && (
                <p className="field__error" id="bl-loanTermYears-error" role="alert">
                  {fieldError("loanTermYears")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Additional months beyond whole years (0–11)." htmlFor="bl-loanTermMonths">
                Additional Months
              </label>
              <span className="sr-only" id="bl-loanTermMonths-hint">
                Additional loan term months from 0 to 11.
              </span>
              <div className={`number-input${fieldError("loanTermMonths") ? " has-error" : ""}`}>
                <input
                  id="bl-loanTermMonths"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.loanTermMonths}
                  aria-describedby={`bl-loanTermMonths-hint${fieldError("loanTermMonths") ? " bl-loanTermMonths-error" : ""}`}
                  aria-invalid={fieldError("loanTermMonths") ? true : undefined}
                  onChange={(e) => updateField("loanTermMonths", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">mo</span>
              </div>
              {fieldError("loanTermMonths") && (
                <p className="field__error" id="bl-loanTermMonths-error" role="alert">
                  {fieldError("loanTermMonths")}
                </p>
              )}
            </div>
          </div>

          <details className="mortgage-disclosure">
            <summary>Compounding, payback frequency &amp; lender fees (optional)</summary>
            <div className="input-grid">
              <div className="field">
                <label title="How often interest compounds." htmlFor="bl-compounding">
                  Compounding
                </label>
                <span className="sr-only" id="bl-compounding-hint">
                  Interest compounding frequency.
                </span>
                <div className="number-input">
                  <select
                    id="bl-compounding"
                    aria-describedby="bl-compounding-hint"
                    value={form.compounding}
                    onChange={(e) => updateField("compounding", e.target.value as CompoundingFrequency)}
                  >
                    <option value="monthly">Monthly</option>
                    <option value="daily">Daily</option>
                    <option value="quarterly">Quarterly</option>
                    <option value="semiannually">Semiannually</option>
                    <option value="annually">Annually</option>
                  </select>
                </div>
              </div>

              <div className="field">
                <label title="How often payments are scheduled." htmlFor="bl-paybackFrequency">
                  Payback Frequency
                </label>
                <span className="sr-only" id="bl-paybackFrequency-hint">
                  Loan payment schedule frequency.
                </span>
                <div className="number-input">
                  <select
                    id="bl-paybackFrequency"
                    aria-describedby="bl-paybackFrequency-hint"
                    value={form.paybackFrequency}
                    onChange={(e) => updateField("paybackFrequency", e.target.value as PaybackFrequency)}
                  >
                    <option value="monthly">Monthly (12/yr)</option>
                    <option value="biweekly">Biweekly (26/yr)</option>
                    <option value="weekly">Weekly (52/yr)</option>
                    <option value="quarterly">Quarterly (4/yr)</option>
                    <option value="semiannually">Semiannually (2/yr)</option>
                    <option value="annually">Annually (1/yr)</option>
                  </select>
                </div>
              </div>

              <div className="field">
                <label title="Upfront lender origination fee as a percentage of loan amount." htmlFor="bl-originationFeePct">
                  Origination Fee (%)
                </label>
                <span className="sr-only" id="bl-originationFeePct-hint">
                  Origination fee percentage of loan amount.
                </span>
                <div className={`number-input${fieldError("originationFeePct") ? " has-error" : ""}`}>
                  <input
                    id="bl-originationFeePct"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.originationFeePct}
                    aria-describedby={`bl-originationFeePct-hint${fieldError("originationFeePct") ? " bl-originationFeePct-error" : ""}`}
                    aria-invalid={fieldError("originationFeePct") ? true : undefined}
                    onChange={(e) => updateField("originationFeePct", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("originationFeePct") && (
                  <p className="field__error" id="bl-originationFeePct-error" role="alert">
                    {fieldError("originationFeePct")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Flat underwriting or documentation fee ($)." htmlFor="bl-documentationFee">
                  Documentation Fee ($)
                </label>
                <span className="sr-only" id="bl-documentationFee-hint">
                  Flat documentation fee in US dollars.
                </span>
                <div className={`number-input${fieldError("documentationFee") ? " has-error" : ""}`}>
                  <input
                    id="bl-documentationFee"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.documentationFee}
                    aria-describedby={`bl-documentationFee-hint${fieldError("documentationFee") ? " bl-documentationFee-error" : ""}`}
                    aria-invalid={fieldError("documentationFee") ? true : undefined}
                    onChange={(e) => updateField("documentationFee", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("documentationFee") && (
                  <p className="field__error" id="bl-documentationFee-error" role="alert">
                    {fieldError("documentationFee")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Any other closing or packaging fees ($)." htmlFor="bl-otherFees">
                  Other Fees ($)
                </label>
                <span className="sr-only" id="bl-otherFees-hint">
                  Other upfront loan fees in US dollars.
                </span>
                <div className={`number-input${fieldError("otherFees") ? " has-error" : ""}`}>
                  <input
                    id="bl-otherFees"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.otherFees}
                    aria-describedby={`bl-otherFees-hint${fieldError("otherFees") ? " bl-otherFees-error" : ""}`}
                    aria-invalid={fieldError("otherFees") ? true : undefined}
                    onChange={(e) => updateField("otherFees", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("otherFees") && (
                  <p className="field__error" id="bl-otherFees-error" role="alert">
                    {fieldError("otherFees")}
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
                <p className="answer-panel__label">{PAYBACK_LABELS[form.paybackFrequency].toUpperCase()}</p>
                <p className="answer-panel__value">{formatCurrency(res.periodicPayment)}</p>
                <p className="formula-caption">
                  Effective APR (incl. fees):{" "}
                  <strong>
                    {res.effectiveAprWithFees !== null ? `${res.effectiveAprWithFees.toFixed(2)}%` : "N/A"}
                  </strong>{" "}
                  · Net proceeds: <strong>{formatCurrency(res.netProceeds)}</strong>
                </p>
              </>
            ) : (
              <>
                <p className="answer-panel__label">CHECK YOUR INPUT</p>
                <p className="answer-panel__error">
                  {!calculation.ok ? calculation.error : "Enter valid business loan inputs."}
                </p>
              </>
            )}
          </div>

          {res && (
            <div className="mortgage-summary-grid">
              <div className="mortgage-stat">
                <span>Total Interest</span>
                <strong>{formatCurrency(res.totalInterest)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Total Upfront Fees</span>
                <strong>{formatCurrency(res.totalFees)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Total Cost (Int. + Fees)</span>
                <strong>{formatCurrency(res.totalCost)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Total Payments ({res.totalPaymentsCount})</span>
                <strong>{formatCurrency(res.totalLoanPayments)}</strong>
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
