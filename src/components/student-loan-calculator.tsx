"use client";

import { useMemo, useState } from "react";
import {
  calculateStudentLoan,
  formatCurrency,
  formatMonthsAsYearsMonths,
  type StudentLoanField,
  type StudentLoanInput,
  type StudentLoanMode,
} from "@/lib/calculators/student-loan-calculator";

const INITIAL_INPUT: StudentLoanInput = {
  mode: "simple",
  simpleBalance: "35000",
  simpleTermYears: "10",
  simpleRate: "5.5",
  repayBalance: "35000",
  repayMonthlyPayment: "400",
  repayRate: "5.5",
  extraMonthly: "50",
  extraYearly: "0",
  extraOneTime: "0",
  projCurrentBalance: "10000",
  projAnnualNewLoan: "8000",
  projYearsToGraduate: "2",
  projGraceMonths: "6",
  projTermYears: "10",
  projRate: "5.5",
  projPayInterestInSchool: false,
};

export function StudentLoanCalculator() {
  const [form, setForm] = useState<StudentLoanInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateStudentLoan(form), [form]);

  function updateField<K extends StudentLoanField>(key: K, value: StudentLoanInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: StudentLoanField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="student-loan-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">STUDENT LOAN · PAYMENT, PAYOFF &amp; GRADUATION PROJECTION</p>
          <h2 id="student-loan-heading">Estimate student loan payments and interest</h2>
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

      <div className="mode-picker" role="group" aria-label="Student loan calculation mode">
        {(
          [
            { id: "simple", label: "Simple Payment" },
            { id: "repayment", label: "Repayment & Extra" },
            { id: "projection", label: "In-School Projection" },
          ] as { id: StudentLoanMode; label: string }[]
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            className={form.mode === m.id ? "is-active" : ""}
            aria-pressed={form.mode === m.id}
            onClick={() => updateField("mode", m.id)}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          {form.mode === "simple" && (
            <div className="input-grid">
              <div className="field">
                <label title="Total student loan principal balance." htmlFor="sl-simpleBalance">
                  Loan Balance ($)
                </label>
                <span className="sr-only" id="sl-simpleBalance-hint">
                  Total student loan principal balance in US dollars.
                </span>
                <div className={`number-input${fieldError("simpleBalance") ? " has-error" : ""}`}>
                  <input
                    id="sl-simpleBalance"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.simpleBalance}
                    aria-describedby={`sl-simpleBalance-hint${fieldError("simpleBalance") ? " sl-simpleBalance-error" : ""}`}
                    aria-invalid={fieldError("simpleBalance") ? true : undefined}
                    onChange={(e) => updateField("simpleBalance", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("simpleBalance") && (
                  <p className="field__error" id="sl-simpleBalance-error" role="alert">
                    {fieldError("simpleBalance")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Repayment term in whole years (1–40)." htmlFor="sl-simpleTermYears">
                  Loan Term (Years)
                </label>
                <span className="sr-only" id="sl-simpleTermYears-hint">
                  Repayment term in whole years.
                </span>
                <div className={`number-input${fieldError("simpleTermYears") ? " has-error" : ""}`}>
                  <input
                    id="sl-simpleTermYears"
                    type="text"
                    inputMode="numeric"
                    maxLength={32}
                    value={form.simpleTermYears}
                    aria-describedby={`sl-simpleTermYears-hint${fieldError("simpleTermYears") ? " sl-simpleTermYears-error" : ""}`}
                    aria-invalid={fieldError("simpleTermYears") ? true : undefined}
                    onChange={(e) => updateField("simpleTermYears", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">yr</span>
                </div>
                {fieldError("simpleTermYears") && (
                  <p className="field__error" id="sl-simpleTermYears-error" role="alert">
                    {fieldError("simpleTermYears")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Fixed annual interest rate (APR %)." htmlFor="sl-simpleRate">
                  Interest Rate (APR %)
                </label>
                <span className="sr-only" id="sl-simpleRate-hint">
                  Annual interest rate percentage.
                </span>
                <div className={`number-input${fieldError("simpleRate") ? " has-error" : ""}`}>
                  <input
                    id="sl-simpleRate"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.simpleRate}
                    aria-describedby={`sl-simpleRate-hint${fieldError("simpleRate") ? " sl-simpleRate-error" : ""}`}
                    aria-invalid={fieldError("simpleRate") ? true : undefined}
                    onChange={(e) => updateField("simpleRate", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("simpleRate") && (
                  <p className="field__error" id="sl-simpleRate-error" role="alert">
                    {fieldError("simpleRate")}
                  </p>
                )}
              </div>
            </div>
          )}

          {form.mode === "repayment" && (
            <>
              <div className="input-grid">
                <div className="field">
                  <label title="Current remaining student loan balance." htmlFor="sl-repayBalance">
                    Loan Balance ($)
                  </label>
                  <span className="sr-only" id="sl-repayBalance-hint">
                    Current remaining student loan balance in US dollars.
                  </span>
                  <div className={`number-input${fieldError("repayBalance") ? " has-error" : ""}`}>
                    <input
                      id="sl-repayBalance"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.repayBalance}
                      aria-describedby={`sl-repayBalance-hint${fieldError("repayBalance") ? " sl-repayBalance-error" : ""}`}
                      aria-invalid={fieldError("repayBalance") ? true : undefined}
                      onChange={(e) => updateField("repayBalance", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">$</span>
                  </div>
                  {fieldError("repayBalance") && (
                    <p className="field__error" id="sl-repayBalance-error" role="alert">
                      {fieldError("repayBalance")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Scheduled monthly payment before extra payments." htmlFor="sl-repayMonthlyPayment">
                    Monthly Payment ($)
                  </label>
                  <span className="sr-only" id="sl-repayMonthlyPayment-hint">
                    Regular monthly payment in US dollars.
                  </span>
                  <div className={`number-input${fieldError("repayMonthlyPayment") ? " has-error" : ""}`}>
                    <input
                      id="sl-repayMonthlyPayment"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.repayMonthlyPayment}
                      aria-describedby={`sl-repayMonthlyPayment-hint${fieldError("repayMonthlyPayment") ? " sl-repayMonthlyPayment-error" : ""}`}
                      aria-invalid={fieldError("repayMonthlyPayment") ? true : undefined}
                      onChange={(e) => updateField("repayMonthlyPayment", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">$/mo</span>
                  </div>
                  {fieldError("repayMonthlyPayment") && (
                    <p className="field__error" id="sl-repayMonthlyPayment-error" role="alert">
                      {fieldError("repayMonthlyPayment")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Annual interest rate (APR %)." htmlFor="sl-repayRate">
                    Interest Rate (APR %)
                  </label>
                  <span className="sr-only" id="sl-repayRate-hint">
                    Annual interest rate percentage.
                  </span>
                  <div className={`number-input${fieldError("repayRate") ? " has-error" : ""}`}>
                    <input
                      id="sl-repayRate"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.repayRate}
                      aria-describedby={`sl-repayRate-hint${fieldError("repayRate") ? " sl-repayRate-error" : ""}`}
                      aria-invalid={fieldError("repayRate") ? true : undefined}
                      onChange={(e) => updateField("repayRate", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">%</span>
                  </div>
                  {fieldError("repayRate") && (
                    <p className="field__error" id="sl-repayRate-error" role="alert">
                      {fieldError("repayRate")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Additional amount paid toward principal every month." htmlFor="sl-extraMonthly">
                    Extra Monthly Payment ($)
                  </label>
                  <span className="sr-only" id="sl-extraMonthly-hint">
                    Optional extra monthly principal payment.
                  </span>
                  <div className={`number-input${fieldError("extraMonthly") ? " has-error" : ""}`}>
                    <input
                      id="sl-extraMonthly"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.extraMonthly}
                      aria-describedby={`sl-extraMonthly-hint${fieldError("extraMonthly") ? " sl-extraMonthly-error" : ""}`}
                      aria-invalid={fieldError("extraMonthly") ? true : undefined}
                      onChange={(e) => updateField("extraMonthly", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">$/mo</span>
                  </div>
                  {fieldError("extraMonthly") && (
                    <p className="field__error" id="sl-extraMonthly-error" role="alert">
                      {fieldError("extraMonthly")}
                    </p>
                  )}
                </div>
              </div>

              <details className="mortgage-disclosure">
                <summary>Annual &amp; one-time extra payments (optional)</summary>
                <div className="input-grid">
                  <div className="field">
                    <label title="Extra lump sum paid once every 12 months." htmlFor="sl-extraYearly">
                      Extra Yearly Payment ($)
                    </label>
                    <span className="sr-only" id="sl-extraYearly-hint">
                      Optional extra annual principal payment.
                    </span>
                    <div className={`number-input${fieldError("extraYearly") ? " has-error" : ""}`}>
                      <input
                        id="sl-extraYearly"
                        type="text"
                        inputMode="decimal"
                        maxLength={32}
                        value={form.extraYearly}
                        aria-describedby={`sl-extraYearly-hint${fieldError("extraYearly") ? " sl-extraYearly-error" : ""}`}
                        aria-invalid={fieldError("extraYearly") ? true : undefined}
                        onChange={(e) => updateField("extraYearly", e.target.value)}
                      />
                      <span className="number-input__suffix" aria-hidden="true">$/yr</span>
                    </div>
                    {fieldError("extraYearly") && (
                      <p className="field__error" id="sl-extraYearly-error" role="alert">
                        {fieldError("extraYearly")}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label title="One-time extra payment applied in month 1." htmlFor="sl-extraOneTime">
                      One-Time Extra Payment ($)
                    </label>
                    <span className="sr-only" id="sl-extraOneTime-hint">
                      Optional one-time principal payment.
                    </span>
                    <div className={`number-input${fieldError("extraOneTime") ? " has-error" : ""}`}>
                      <input
                        id="sl-extraOneTime"
                        type="text"
                        inputMode="decimal"
                        maxLength={32}
                        value={form.extraOneTime}
                        aria-describedby={`sl-extraOneTime-hint${fieldError("extraOneTime") ? " sl-extraOneTime-error" : ""}`}
                        aria-invalid={fieldError("extraOneTime") ? true : undefined}
                        onChange={(e) => updateField("extraOneTime", e.target.value)}
                      />
                      <span className="number-input__suffix" aria-hidden="true">$</span>
                    </div>
                    {fieldError("extraOneTime") && (
                      <p className="field__error" id="sl-extraOneTime-error" role="alert">
                        {fieldError("extraOneTime")}
                      </p>
                    )}
                  </div>
                </div>
              </details>
            </>
          )}

          {form.mode === "projection" && (
            <>
              <div className="input-grid">
                <div className="field">
                  <label title="Existing student loan balance already borrowed." htmlFor="sl-projCurrentBalance">
                    Current Loan Balance ($)
                  </label>
                  <span className="sr-only" id="sl-projCurrentBalance-hint">
                    Existing student loan balance in US dollars.
                  </span>
                  <div className={`number-input${fieldError("projCurrentBalance") ? " has-error" : ""}`}>
                    <input
                      id="sl-projCurrentBalance"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.projCurrentBalance}
                      aria-describedby={`sl-projCurrentBalance-hint${fieldError("projCurrentBalance") ? " sl-projCurrentBalance-error" : ""}`}
                      aria-invalid={fieldError("projCurrentBalance") ? true : undefined}
                      onChange={(e) => updateField("projCurrentBalance", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">$</span>
                  </div>
                  {fieldError("projCurrentBalance") && (
                    <p className="field__error" id="sl-projCurrentBalance-error" role="alert">
                      {fieldError("projCurrentBalance")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Estimated new student loan borrowed each remaining school year." htmlFor="sl-projAnnualNewLoan">
                    Annual New Loan ($)
                  </label>
                  <span className="sr-only" id="sl-projAnnualNewLoan-hint">
                    Estimated new loan amount per remaining school year.
                  </span>
                  <div className={`number-input${fieldError("projAnnualNewLoan") ? " has-error" : ""}`}>
                    <input
                      id="sl-projAnnualNewLoan"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.projAnnualNewLoan}
                      aria-describedby={`sl-projAnnualNewLoan-hint${fieldError("projAnnualNewLoan") ? " sl-projAnnualNewLoan-error" : ""}`}
                      aria-invalid={fieldError("projAnnualNewLoan") ? true : undefined}
                      onChange={(e) => updateField("projAnnualNewLoan", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">$/yr</span>
                  </div>
                  {fieldError("projAnnualNewLoan") && (
                    <p className="field__error" id="sl-projAnnualNewLoan-error" role="alert">
                      {fieldError("projAnnualNewLoan")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Whole years remaining until graduation (0–10)." htmlFor="sl-projYearsToGraduate">
                    Years to Graduation
                  </label>
                  <span className="sr-only" id="sl-projYearsToGraduate-hint">
                    Whole years remaining until graduation.
                  </span>
                  <div className={`number-input${fieldError("projYearsToGraduate") ? " has-error" : ""}`}>
                    <input
                      id="sl-projYearsToGraduate"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.projYearsToGraduate}
                      aria-describedby={`sl-projYearsToGraduate-hint${fieldError("projYearsToGraduate") ? " sl-projYearsToGraduate-error" : ""}`}
                      aria-invalid={fieldError("projYearsToGraduate") ? true : undefined}
                      onChange={(e) => updateField("projYearsToGraduate", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">yr</span>
                  </div>
                  {fieldError("projYearsToGraduate") && (
                    <p className="field__error" id="sl-projYearsToGraduate-error" role="alert">
                      {fieldError("projYearsToGraduate")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Average annual interest rate (APR %)." htmlFor="sl-projRate">
                    Interest Rate (APR %)
                  </label>
                  <span className="sr-only" id="sl-projRate-hint">
                    Annual interest rate percentage.
                  </span>
                  <div className={`number-input${fieldError("projRate") ? " has-error" : ""}`}>
                    <input
                      id="sl-projRate"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.projRate}
                      aria-describedby={`sl-projRate-hint${fieldError("projRate") ? " sl-projRate-error" : ""}`}
                      aria-invalid={fieldError("projRate") ? true : undefined}
                      onChange={(e) => updateField("projRate", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">%</span>
                  </div>
                  {fieldError("projRate") && (
                    <p className="field__error" id="sl-projRate-error" role="alert">
                      {fieldError("projRate")}
                    </p>
                  )}
                </div>
              </div>

              <details className="mortgage-disclosure">
                <summary>Grace period, repayment term &amp; in-school interest (optional)</summary>
                <div className="input-grid">
                  <div className="field">
                    <label title="Months after graduation before repayment begins (typically 6)." htmlFor="sl-projGraceMonths">
                      Grace Period (Months)
                    </label>
                    <span className="sr-only" id="sl-projGraceMonths-hint">
                      Grace period length in months after graduation.
                    </span>
                    <div className={`number-input${fieldError("projGraceMonths") ? " has-error" : ""}`}>
                      <input
                        id="sl-projGraceMonths"
                        type="text"
                        inputMode="numeric"
                        maxLength={32}
                        value={form.projGraceMonths}
                        aria-describedby={`sl-projGraceMonths-hint${fieldError("projGraceMonths") ? " sl-projGraceMonths-error" : ""}`}
                        aria-invalid={fieldError("projGraceMonths") ? true : undefined}
                        onChange={(e) => updateField("projGraceMonths", e.target.value)}
                      />
                      <span className="number-input__suffix" aria-hidden="true">mo</span>
                    </div>
                    {fieldError("projGraceMonths") && (
                      <p className="field__error" id="sl-projGraceMonths-error" role="alert">
                        {fieldError("projGraceMonths")}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label title="Repayment term in years after grace period." htmlFor="sl-projTermYears">
                      Repayment Term (Years)
                    </label>
                    <span className="sr-only" id="sl-projTermYears-hint">
                      Repayment term in whole years.
                    </span>
                    <div className={`number-input${fieldError("projTermYears") ? " has-error" : ""}`}>
                      <input
                        id="sl-projTermYears"
                        type="text"
                        inputMode="numeric"
                        maxLength={32}
                        value={form.projTermYears}
                        aria-describedby={`sl-projTermYears-hint${fieldError("projTermYears") ? " sl-projTermYears-error" : ""}`}
                        aria-invalid={fieldError("projTermYears") ? true : undefined}
                        onChange={(e) => updateField("projTermYears", e.target.value)}
                      />
                      <span className="number-input__suffix" aria-hidden="true">yr</span>
                    </div>
                    {fieldError("projTermYears") && (
                      <p className="field__error" id="sl-projTermYears-error" role="alert">
                        {fieldError("projTermYears")}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label title="Pay accruing interest while in school instead of capitalizing it." htmlFor="sl-projPayInterest">
                      In-School Interest
                    </label>
                    <span className="sr-only" id="sl-projPayInterest-hint">
                      Choose whether interest is paid while in school or capitalized at repayment.
                    </span>
                    <div className="number-input">
                      <select
                        id="sl-projPayInterest"
                        aria-describedby="sl-projPayInterest-hint"
                        value={form.projPayInterestInSchool ? "pay" : "capitalize"}
                        onChange={(e) => updateField("projPayInterestInSchool", e.target.value === "pay")}
                      >
                        <option value="capitalize">Capitalize at repayment</option>
                        <option value="pay">Pay interest while in school</option>
                      </select>
                    </div>
                  </div>
                </div>
              </details>
            </>
          )}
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
                  {res.mode === "repayment" ? "PAYOFF TIME" : "ESTIMATED MONTHLY PAYMENT"}
                </p>
                <p className="answer-panel__value">
                  {res.mode === "repayment"
                    ? formatMonthsAsYearsMonths(res.payoffMonths)
                    : formatCurrency(res.monthlyPayment)}
                </p>
                <p className="formula-caption">
                  {res.mode === "repayment" ? (
                    <>
                      Interest saved:{" "}
                      <strong>{formatCurrency(res.interestSaved ?? 0)}</strong> (
                      {res.monthsSaved ?? 0} mo faster)
                    </>
                  ) : (
                    <>
                      Total interest: <strong>{formatCurrency(res.totalInterest)}</strong> · Total
                      repaid: <strong>{formatCurrency(res.totalPayments)}</strong>
                    </>
                  )}
                </p>
              </>
            ) : (
              <>
                <p className="answer-panel__label">CHECK YOUR INPUT</p>
                <p className="answer-panel__error">
                  {!calculation.ok ? calculation.error : "Enter valid student loan inputs."}
                </p>
              </>
            )}
          </div>

          {res && (
            <div className="mortgage-summary-grid">
              <div className="mortgage-stat">
                <span>{res.mode === "projection" ? "Balance at Repayment" : "Starting Principal"}</span>
                <strong>
                  {formatCurrency(res.balanceAtRepayment ?? res.startingBalance)}
                </strong>
              </div>
              <div className="mortgage-stat">
                <span>Total Interest</span>
                <strong>{formatCurrency(res.totalInterest)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Total Payments</span>
                <strong>{formatCurrency(res.totalPayments)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>{res.mode === "projection" ? "In-School + Grace Int." : "Payoff Horizon"}</span>
                <strong>
                  {res.mode === "projection"
                    ? formatCurrency((res.inSchoolInterest ?? 0) + (res.graceInterest ?? 0))
                    : formatMonthsAsYearsMonths(res.payoffMonths)}
                </strong>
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
                  <th>Annual Payment</th>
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
