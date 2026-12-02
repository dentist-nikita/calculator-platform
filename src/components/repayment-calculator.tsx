"use client";

import { useMemo, useState } from "react";
import {
  calculateRepayment,
  COMPOUNDING_LABELS,
  formatCurrency,
  PAYBACK_LABELS,
  PAYBACK_SHORT_LABELS,
  type CompoundingFrequency,
  type PaybackFrequency,
  type RepaymentField,
  type RepaymentInput,
  type RepaymentMode,
} from "@/lib/calculators/repayment-calculator";

const INITIAL_INPUT: RepaymentInput = {
  mode: "fixed-time",
  loanAmount: "10000",
  interestRate: "10",
  compounding: "monthly",
  payback: "monthly",
  termYears: "5",
  termMonths: "0",
  periodicPayment: "200",
};

const MODE_LABELS: Record<RepaymentMode, string> = {
  "fixed-time": "Repay Within a Fixed Time",
  "fixed-installment": "Repay With a Fixed Installment",
};

const SELECT_STYLE = {
  width: "100%",
  height: "100%",
  border: 0,
  background: "transparent",
  padding: "0 12px",
  fontSize: "15px",
  color: "#23332d",
} as const;

function formatYearsAndMonths(totalYears: number): string {
  const totalMonths = Math.round(totalYears * 12);
  const yrs = Math.floor(totalMonths / 12);
  const mos = totalMonths % 12;
  if (yrs === 0) return `${mos} month${mos === 1 ? "" : "s"}`;
  if (mos === 0) return `${yrs} year${yrs === 1 ? "" : "s"}`;
  return `${yrs} yr${yrs === 1 ? "" : "s"} ${mos} mo`;
}

export function RepaymentCalculator() {
  const [form, setForm] = useState<RepaymentInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateRepayment(form), [form]);

  function updateField<K extends RepaymentField>(key: K, value: RepaymentInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: RepaymentField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="repayment-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">LOAN REPAYMENT · PAYMENT OR PAYOFF TIME</p>
          <h2 id="repayment-heading">Calculate periodic loan repayment</h2>
        </div>
        <div className="calculator-card__actions">
          <span className="local-badge">
            <span aria-hidden="true">●</span> Calculated on this device
          </span>
          <button
            type="button"
            className="reset-btn"
            onClick={() => setForm(INITIAL_INPUT)}
          >
            Reset defaults
          </button>
        </div>
      </div>

      <div className="mode-picker" role="group" aria-label="Repayment calculation mode">
        {(Object.keys(MODE_LABELS) as RepaymentMode[]).map((modeKey) => (
          <button
            key={modeKey}
            type="button"
            className={`mode-picker__button${form.mode === modeKey ? " is-active" : ""}`}
            aria-pressed={form.mode === modeKey}
            onClick={() => updateField("mode", modeKey)}
          >
            {MODE_LABELS[modeKey]}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label title="Current principal loan balance." htmlFor="rep-loanAmount">
                Loan Balance ($)
              </label>
              <span className="sr-only" id="rep-loanAmount-hint">
                Enter the principal loan balance in US dollars.
              </span>
              <div className={`number-input${fieldError("loanAmount") ? " has-error" : ""}`}>
                <input
                  id="rep-loanAmount"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.loanAmount}
                  aria-describedby={`rep-loanAmount-hint${fieldError("loanAmount") ? " rep-loanAmount-error" : ""}`}
                  aria-invalid={fieldError("loanAmount") ? true : undefined}
                  onChange={(e) => updateField("loanAmount", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  $
                </span>
              </div>
              {fieldError("loanAmount") && (
                <p className="field__error" id="rep-loanAmount-error" role="alert">
                  {fieldError("loanAmount")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Annual nominal interest rate." htmlFor="rep-interestRate">
                Interest Rate (%)
              </label>
              <span className="sr-only" id="rep-interestRate-hint">
                Enter the annual nominal interest rate percentage.
              </span>
              <div className={`number-input${fieldError("interestRate") ? " has-error" : ""}`}>
                <input
                  id="rep-interestRate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.interestRate}
                  aria-describedby={`rep-interestRate-hint${fieldError("interestRate") ? " rep-interestRate-error" : ""}`}
                  aria-invalid={fieldError("interestRate") ? true : undefined}
                  onChange={(e) => updateField("interestRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  %
                </span>
              </div>
              {fieldError("interestRate") && (
                <p className="field__error" id="rep-interestRate-error" role="alert">
                  {fieldError("interestRate")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="How often interest compounds." htmlFor="rep-compounding">
                Compounding
              </label>
              <span className="sr-only" id="rep-compounding-hint">
                Select how often interest compounds.
              </span>
              <div className="number-input">
                <select
                  id="rep-compounding"
                  style={SELECT_STYLE}
                  value={form.compounding}
                  aria-describedby="rep-compounding-hint"
                  onChange={(e) =>
                    updateField("compounding", e.target.value as CompoundingFrequency)
                  }
                >
                  {(Object.keys(COMPOUNDING_LABELS) as CompoundingFrequency[]).map((key) => (
                    <option key={key} value={key}>
                      {COMPOUNDING_LABELS[key]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="field">
              <label title="How often you make payments." htmlFor="rep-payback">
                Pay Back Frequency
              </label>
              <span className="sr-only" id="rep-payback-hint">
                Select how often payments are made.
              </span>
              <div className="number-input">
                <select
                  id="rep-payback"
                  style={SELECT_STYLE}
                  value={form.payback}
                  aria-describedby="rep-payback-hint"
                  onChange={(e) => updateField("payback", e.target.value as PaybackFrequency)}
                >
                  {(Object.keys(PAYBACK_LABELS) as PaybackFrequency[]).map((key) => (
                    <option key={key} value={key}>
                      {PAYBACK_LABELS[key]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {form.mode === "fixed-time" ? (
              <>
                <div className="field">
                  <label title="Repayment term in years." htmlFor="rep-termYears">
                    Loan Term (Years)
                  </label>
                  <span className="sr-only" id="rep-termYears-hint">
                    Enter repayment duration in whole years.
                  </span>
                  <div className={`number-input${fieldError("termYears") ? " has-error" : ""}`}>
                    <input
                      id="rep-termYears"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.termYears}
                      aria-describedby={`rep-termYears-hint${fieldError("termYears") ? " rep-termYears-error" : ""}`}
                      aria-invalid={fieldError("termYears") ? true : undefined}
                      onChange={(e) => updateField("termYears", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      yr
                    </span>
                  </div>
                  {fieldError("termYears") && (
                    <p className="field__error" id="rep-termYears-error" role="alert">
                      {fieldError("termYears")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Additional months beyond whole years." htmlFor="rep-termMonths">
                    Additional Months
                  </label>
                  <span className="sr-only" id="rep-termMonths-hint">
                    Enter additional repayment months.
                  </span>
                  <div className={`number-input${fieldError("termMonths") ? " has-error" : ""}`}>
                    <input
                      id="rep-termMonths"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.termMonths}
                      aria-describedby={`rep-termMonths-hint${fieldError("termMonths") ? " rep-termMonths-error" : ""}`}
                      aria-invalid={fieldError("termMonths") ? true : undefined}
                      onChange={(e) => updateField("termMonths", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      mo
                    </span>
                  </div>
                  {fieldError("termMonths") && (
                    <p className="field__error" id="rep-termMonths-error" role="alert">
                      {fieldError("termMonths")}
                    </p>
                  )}
                </div>
              </>
            ) : (
              <div className="field">
                <label
                  title="Fixed dollar amount paid each payback period."
                  htmlFor="rep-periodicPayment"
                >
                  Fixed Installment ($)
                </label>
                <span className="sr-only" id="rep-periodicPayment-hint">
                  Enter your fixed payment per period in US dollars.
                </span>
                <div
                  className={`number-input${fieldError("periodicPayment") ? " has-error" : ""}`}
                >
                  <input
                    id="rep-periodicPayment"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.periodicPayment}
                    aria-describedby={`rep-periodicPayment-hint${fieldError("periodicPayment") ? " rep-periodicPayment-error" : ""}`}
                    aria-invalid={fieldError("periodicPayment") ? true : undefined}
                    onChange={(e) => updateField("periodicPayment", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">
                    $
                  </span>
                </div>
                {fieldError("periodicPayment") && (
                  <p className="field__error" id="rep-periodicPayment-error" role="alert">
                    {fieldError("periodicPayment")}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div
                className="answer-panel answer-panel--success"
                aria-live="polite"
                aria-atomic="true"
              >
                <p className="answer-panel__label">
                  {res.mode === "fixed-time"
                    ? `PAYMENT EVERY ${PAYBACK_SHORT_LABELS[res.payback].toUpperCase()}`
                    : "ESTIMATED PAYOFF DURATION"}
                </p>
                <p className="answer-panel__value">
                  {res.mode === "fixed-time"
                    ? formatCurrency(res.periodicPayment)
                    : formatYearsAndMonths(res.totalYears)}
                </p>
                <p className="answer-panel__explanation">
                  {res.mode === "fixed-time"
                    ? `${res.totalPaymentsCount} payments over ${formatYearsAndMonths(res.totalYears)} at ${res.effectiveAnnualRatePercent.toFixed(2)}% effective annual rate.`
                    : `${res.totalPaymentsCount} payments of ${formatCurrency(res.periodicPayment)} (${PAYBACK_LABELS[res.payback].toLowerCase()}).`}
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span>{" "}
                {res.mode === "fixed-time"
                  ? "P = L·i ÷ (1 − (1 + i)^(−N))"
                  : "i = (1 + EAR)^(1/m) − 1"}
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Loan Principal</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(res.loanAmount)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    Effective APR: {res.effectiveAnnualRatePercent.toFixed(2)}%
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Interest</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(res.totalInterest)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    First period interest: {formatCurrency(res.firstPeriodInterest)}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total of Payments</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(res.totalPayments)}
                  </strong>
                  <span className="mortgage-stat__sub">{res.totalPaymentsCount} periods</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : ""}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
