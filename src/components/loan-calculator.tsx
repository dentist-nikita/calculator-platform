"use client";

import { useMemo, useState } from "react";
import {
  calculateLoan,
  COMPOUNDING_LABELS,
  formatCurrency,
  PAYBACK_LABELS,
  type CompoundingFrequency,
  type LoanCalculatorInput,
  type LoanField,
  type LoanMode,
  type PaybackFrequency,
} from "@/lib/calculators/loan-calculator";

const INITIAL_INPUT: LoanCalculatorInput = {
  mode: "amortized",
  loanAmount: "100000",
  dueAmount: "100000",
  termYears: "10",
  termMonths: "0",
  interestRate: "6",
  compounding: "monthly",
  payback: "monthly",
};

const MODE_LABELS: Record<LoanMode, string> = {
  amortized: "Amortized Loan",
  deferred: "Deferred Lump Sum",
  bond: "Bond (Due at Maturity)",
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

export function LoanCalculator() {
  const [form, setForm] = useState<LoanCalculatorInput>(INITIAL_INPUT);
  const [scheduleView, setScheduleView] = useState<"annual" | "periodic">("annual");

  const calculation = useMemo(() => calculateLoan(form), [form]);

  function updateField<K extends LoanField>(key: K, value: LoanCalculatorInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleModeChange(nextMode: LoanMode) {
    setForm((prev) => ({
      ...prev,
      mode: nextMode,
      compounding: nextMode === "amortized" ? "monthly" : "annually",
    }));
  }

  function fieldError(key: LoanField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="loan-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">LOAN TOOL · COMPOUNDING &amp; PAYBACK</p>
          <h2 id="loan-calculator-heading">Choose loan structure &amp; terms</h2>
        </div>
        <div className="calculator-card__actions">
          <span className="local-badge"><span aria-hidden="true">●</span> Calculated on this device</span>
          <button
            type="button"
            className="reset-btn"
            onClick={() => setForm(INITIAL_INPUT)}
          >
            Reset defaults
          </button>
        </div>
      </div>

      <div className="mode-picker" role="group" aria-label="Loan calculation mode">
        {(Object.keys(MODE_LABELS) as LoanMode[]).map((modeKey) => (
          <button
            key={modeKey}
            type="button"
            className={`mode-picker__button${form.mode === modeKey ? " is-active" : ""}`}
            aria-pressed={form.mode === modeKey}
            onClick={() => handleModeChange(modeKey)}
          >
            {MODE_LABELS[modeKey]}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
        {form.mode === "bond" ? (
          <div className="field">
            <label title="Lump sum payable at maturity." htmlFor="loan-dueAmount">Predetermined Amount Due ($)</label>
            <span className="sr-only" id="loan-dueAmount-hint">Lump sum payable at maturity.</span>
            <div className={`number-input${fieldError("dueAmount") ? " has-error" : ""}`}>
              <input
                id="loan-dueAmount"
                type="text"
                inputMode="decimal"
                maxLength={32}
                value={form.dueAmount}
                aria-describedby={`loan-dueAmount-hint${fieldError("dueAmount") ? " loan-dueAmount-error" : ""}`}
                aria-invalid={fieldError("dueAmount") ? true : undefined}
                onChange={(e) => updateField("dueAmount", e.target.value)}
              />
              <span className="number-input__suffix" aria-hidden="true">$</span>
            </div>
            {fieldError("dueAmount") && (
              <p className="field__error" id="loan-dueAmount-error" role="alert">{fieldError("dueAmount")}</p>
            )}
          </div>
        ) : (
          <div className="field">
            <label title="Principal borrowed at origination." htmlFor="loan-loanAmount">Loan Amount ($)</label>
            <span className="sr-only" id="loan-loanAmount-hint">Principal borrowed at origination.</span>
            <div className={`number-input${fieldError("loanAmount") ? " has-error" : ""}`}>
              <input
                id="loan-loanAmount"
                type="text"
                inputMode="decimal"
                maxLength={32}
                value={form.loanAmount}
                aria-describedby={`loan-loanAmount-hint${fieldError("loanAmount") ? " loan-loanAmount-error" : ""}`}
                aria-invalid={fieldError("loanAmount") ? true : undefined}
                onChange={(e) => updateField("loanAmount", e.target.value)}
              />
              <span className="number-input__suffix" aria-hidden="true">$</span>
            </div>
            {fieldError("loanAmount") && (
              <p className="field__error" id="loan-loanAmount-error" role="alert">{fieldError("loanAmount")}</p>
            )}
          </div>
        )}

        <div className="field">
          <label title="Annual nominal rate (0% to 100%)." htmlFor="loan-interestRate">Interest Rate (% APR)</label>
          <span className="sr-only" id="loan-interestRate-hint">Annual nominal rate (0% to 100%).</span>
          <div className={`number-input${fieldError("interestRate") ? " has-error" : ""}`}>
            <input
              id="loan-interestRate"
              type="text"
              inputMode="decimal"
              maxLength={32}
              value={form.interestRate}
              aria-describedby={`loan-interestRate-hint${fieldError("interestRate") ? " loan-interestRate-error" : ""}`}
              aria-invalid={fieldError("interestRate") ? true : undefined}
              onChange={(e) => updateField("interestRate", e.target.value)}
            />
            <span className="number-input__suffix" aria-hidden="true">%</span>
          </div>
          {fieldError("interestRate") && (
            <p className="field__error" id="loan-interestRate-error" role="alert">{fieldError("interestRate")}</p>
          )}
        </div>

        <div className="field">
          <label title="Whole years (0 to 100)." htmlFor="loan-termYears">Loan Term (Years)</label>
          <span className="sr-only" id="loan-termYears-hint">Whole years (0 to 100).</span>
          <div className={`number-input${fieldError("termYears") ? " has-error" : ""}`}>
            <input
              id="loan-termYears"
              type="text"
              inputMode="numeric"
              maxLength={32}
              value={form.termYears}
              aria-describedby={`loan-termYears-hint${fieldError("termYears") ? " loan-termYears-error" : ""}`}
              aria-invalid={fieldError("termYears") ? true : undefined}
              onChange={(e) => updateField("termYears", e.target.value)}
            />
            <span className="number-input__suffix" aria-hidden="true">yr</span>
          </div>
          {fieldError("termYears") && (
            <p className="field__error" id="loan-termYears-error" role="alert">{fieldError("termYears")}</p>
          )}
        </div>

        <div className="field">
          <label title="Extra months beyond whole years." htmlFor="loan-termMonths">Additional Months</label>
          <span className="sr-only" id="loan-termMonths-hint">Extra months beyond whole years.</span>
          <div className={`number-input${fieldError("termMonths") ? " has-error" : ""}`}>
            <input
              id="loan-termMonths"
              type="text"
              inputMode="numeric"
              maxLength={32}
              value={form.termMonths}
              aria-describedby={`loan-termMonths-hint${fieldError("termMonths") ? " loan-termMonths-error" : ""}`}
              aria-invalid={fieldError("termMonths") ? true : undefined}
              onChange={(e) => updateField("termMonths", e.target.value)}
            />
            <span className="number-input__suffix" aria-hidden="true">mo</span>
          </div>
          {fieldError("termMonths") && (
            <p className="field__error" id="loan-termMonths-error" role="alert">{fieldError("termMonths")}</p>
          )}
        </div>

        <div className="field">
          <label title="How often interest compounds per year." htmlFor="loan-compounding">Compounding Frequency</label>
          <span className="sr-only" id="loan-compounding-hint">How often interest compounds per year.</span>
          <div className="number-input">
            <select
              id="loan-compounding"
              style={SELECT_STYLE}
              value={form.compounding}
              aria-describedby="loan-compounding-hint"
              onChange={(e) => updateField("compounding", e.target.value as CompoundingFrequency)}
            >
              {(Object.keys(COMPOUNDING_LABELS) as CompoundingFrequency[]).map((key) => (
                <option key={key} value={key}>
                  {COMPOUNDING_LABELS[key]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {form.mode === "amortized" && (
          <div className="field">
            <label title="How often you make scheduled payments." htmlFor="loan-payback">Pay Back Frequency</label>
            <span className="sr-only" id="loan-payback-hint">How often you make scheduled payments.</span>
            <div className="number-input">
              <select
                id="loan-payback"
                style={SELECT_STYLE}
                value={form.payback}
                aria-describedby="loan-payback-hint"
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
        )}
      </div>
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              {res.mode === "amortized" && (
                <>
                  <div className="answer-panel answer-panel--success" aria-live="polite" aria-atomic="true">
                    <p className="answer-panel__label">PAYMENT ({PAYBACK_LABELS[form.payback].toUpperCase()})</p>
                    <p className="answer-panel__value">{formatCurrency(res.periodicPayment)}</p>
                    <p className="answer-panel__explanation">
                      {res.totalPaymentsCount} payments over {form.termYears} yr {form.termMonths} mo at{" "}
                      {(res.effectiveAnnualRate * 100).toFixed(3)}% effective annual rate.
                    </p>
                  </div>
                  <p className="formula-caption">
                    <span>Formula</span> P = L × [i(1 + i)^N] ÷ [(1 + i)^N − 1]
                  </p>

                  <div className="calculator-workbench__stats">
                    <div className="mortgage-stat">
                      <span className="mortgage-stat__label">Loan Principal</span>
                      <strong className="mortgage-stat__value">{formatCurrency(res.loanAmount)}</strong>
                      <span className="mortgage-stat__sub">Original borrowed amount</span>
                    </div>
                    <div className="mortgage-stat">
                      <span className="mortgage-stat__label">Total Interest</span>
                      <strong className="mortgage-stat__value">{formatCurrency(res.totalInterest)}</strong>
                      <span className="mortgage-stat__sub">
                        {((res.totalInterest / res.totalPayments) * 100).toFixed(1)}% of total paid
                      </span>
                    </div>
                    <div className="mortgage-stat">
                      <span className="mortgage-stat__label">Total of {res.totalPaymentsCount} Payments</span>
                      <strong className="mortgage-stat__value">{formatCurrency(res.totalPayments)}</strong>
                      <span className="mortgage-stat__sub">Principal + interest combined</span>
                    </div>
                    <div className="mortgage-stat">
                      <span className="mortgage-stat__label">Effective Annual Rate</span>
                      <strong className="mortgage-stat__value">{(res.effectiveAnnualRate * 100).toFixed(3)}%</strong>
                      <span className="mortgage-stat__sub">{COMPOUNDING_LABELS[form.compounding]}</span>
                    </div>
                  </div>
                </>
              )}

              {res.mode === "deferred" && (
                <>
                  <div className="answer-panel answer-panel--success" aria-live="polite" aria-atomic="true">
                    <p className="answer-panel__label">AMOUNT DUE AT MATURITY</p>
                    <p className="answer-panel__value">{formatCurrency(res.amountDueAtMaturity)}</p>
                    <p className="answer-panel__explanation">
                      Lump sum due after {form.termYears} yr {form.termMonths} mo with {COMPOUNDING_LABELS[form.compounding].toLowerCase()} compounding.
                    </p>
                  </div>
                  <p className="formula-caption">
                    <span>Formula</span> A = L × (1 + r ÷ c)^(c × T)
                  </p>

                  <div className="calculator-workbench__stats">
                    <div className="mortgage-stat">
                      <span className="mortgage-stat__label">Initial Principal</span>
                      <strong className="mortgage-stat__value">{formatCurrency(res.loanAmount)}</strong>
                      <span className="mortgage-stat__sub">Borrowed at start</span>
                    </div>
                    <div className="mortgage-stat">
                      <span className="mortgage-stat__label">Total Interest Accrued</span>
                      <strong className="mortgage-stat__value">{formatCurrency(res.totalInterest)}</strong>
                      <span className="mortgage-stat__sub">Compounded over {res.totalTermMonths} months</span>
                    </div>
                    <div className="mortgage-stat">
                      <span className="mortgage-stat__label">Effective Annual Rate</span>
                      <strong className="mortgage-stat__value">{(res.effectiveAnnualRate * 100).toFixed(3)}%</strong>
                      <span className="mortgage-stat__sub">{COMPOUNDING_LABELS[form.compounding]}</span>
                    </div>
                  </div>
                </>
              )}

              {res.mode === "bond" && (
                <>
                  <div className="answer-panel answer-panel--success" aria-live="polite" aria-atomic="true">
                    <p className="answer-panel__label">INITIAL LOAN / BOND PRESENT VALUE</p>
                    <p className="answer-panel__value">{formatCurrency(res.presentValue)}</p>
                    <p className="answer-panel__explanation">
                      Amount received today for a {formatCurrency(res.dueAmount)} maturity obligation in {form.termYears} yr {form.termMonths} mo.
                    </p>
                  </div>
                  <p className="formula-caption">
                    <span>Formula</span> PV = FV ÷ (1 + r ÷ c)^(c × T)
                  </p>

                  <div className="calculator-workbench__stats">
                    <div className="mortgage-stat">
                      <span className="mortgage-stat__label">Predetermined Amount Due</span>
                      <strong className="mortgage-stat__value">{formatCurrency(res.dueAmount)}</strong>
                      <span className="mortgage-stat__sub">Payable at maturity</span>
                    </div>
                    <div className="mortgage-stat">
                      <span className="mortgage-stat__label">Total Interest (Discount)</span>
                      <strong className="mortgage-stat__value">{formatCurrency(res.totalInterest)}</strong>
                      <span className="mortgage-stat__sub">Difference between due and PV</span>
                    </div>
                    <div className="mortgage-stat">
                      <span className="mortgage-stat__label">Effective Annual Rate</span>
                      <strong className="mortgage-stat__value">{(res.effectiveAnnualRate * 100).toFixed(3)}%</strong>
                      <span className="mortgage-stat__sub">{COMPOUNDING_LABELS[form.compounding]}</span>
                    </div>
                  </div>
                </>
              )}
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">{!calculation.ok ? calculation.error : ""}</p>
            </div>
          )}
        </div>
      </div>

      {res && res.mode === "amortized" && (
        <div className="mortgage-results">
          <div className="mortgage-schedule">
                <div className="mortgage-schedule__header">
                  <h3>Repayment schedule</h3>
                  <div className="mode-picker" role="group" aria-label="Schedule granularity">
                    <button
                      type="button"
                      className={`mode-picker__button${scheduleView === "annual" ? " is-active" : ""}`}
                      aria-pressed={scheduleView === "annual"}
                      onClick={() => setScheduleView("annual")}
                    >
                      Annual
                    </button>
                    <button
                      type="button"
                      className={`mode-picker__button${scheduleView === "periodic" ? " is-active" : ""}`}
                      aria-pressed={scheduleView === "periodic"}
                      onClick={() => setScheduleView("periodic")}
                    >
                      Per Payment
                    </button>
                  </div>
                </div>

                <div className="table-scroll">
                  <table className="schedule-table">
                    <thead>
                      <tr>
                        <th scope="col">{scheduleView === "annual" ? "Year" : "Period"}</th>
                        <th scope="col">Payment</th>
                        <th scope="col">Principal</th>
                        <th scope="col">Interest</th>
                        <th scope="col">Ending Balance</th>
                      </tr>
                    </thead>
                    <tbody>
                      {scheduleView === "annual"
                        ? res.annualSchedule.map((row) => (
                            <tr key={row.year}>
                              <td>Year {row.year}</td>
                              <td>{formatCurrency(row.payment)}</td>
                              <td>{formatCurrency(row.principal)}</td>
                              <td>{formatCurrency(row.interest)}</td>
                              <td>{formatCurrency(row.endingBalance)}</td>
                            </tr>
                          ))
                        : res.periodicSchedule.map((row) => (
                            <tr key={row.period}>
                              <td>#{row.period}</td>
                              <td>{formatCurrency(row.payment)}</td>
                              <td>{formatCurrency(row.principal)}</td>
                              <td>{formatCurrency(row.interest)}</td>
                              <td>{formatCurrency(row.endingBalance)}</td>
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
