"use client";

import { useMemo, useState } from "react";
import {
  calculateAmortization,
  formatCurrency,
  type AmortizationField,
  type AmortizationInput,
} from "@/lib/calculators/amortization-calculator";

const INITIAL_INPUT: AmortizationInput = {
  loanAmount: "200000",
  loanTermYears: "15",
  loanTermMonths: "0",
  interestRate: "6",
  extraMonthly: "0",
  extraYearly: "0",
  extraOneTime: "0",
};

export function AmortizationCalculator() {
  const [form, setForm] = useState<AmortizationInput>(INITIAL_INPUT);
  const [scheduleView, setScheduleView] = useState<"annual" | "monthly">("annual");

  const calculation = useMemo(() => calculateAmortization(form), [form]);

  function updateField<K extends AmortizationField>(key: K, value: AmortizationInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: AmortizationField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="amortization-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">AMORTIZATION TOOL · PRINCIPAL &amp; INTEREST</p>
          <h2 id="amortization-calculator-heading">Enter loan amount, term &amp; rate</h2>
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

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
        <div className="field">
          <label title="Total principal borrowed." htmlFor="amort-loanAmount">Loan Amount ($)</label>
          <span className="sr-only" id="amort-loanAmount-hint">Total principal borrowed.</span>
          <div className={`number-input${fieldError("loanAmount") ? " has-error" : ""}`}>
            <input
              id="amort-loanAmount"
              type="text"
              inputMode="decimal"
              maxLength={32}
              value={form.loanAmount}
              aria-describedby={`amort-loanAmount-hint${fieldError("loanAmount") ? " amort-loanAmount-error" : ""}`}
              aria-invalid={fieldError("loanAmount") ? true : undefined}
              onChange={(e) => updateField("loanAmount", e.target.value)}
            />
            <span className="number-input__suffix" aria-hidden="true">$</span>
          </div>
          {fieldError("loanAmount") && (
            <p className="field__error" id="amort-loanAmount-error" role="alert">{fieldError("loanAmount")}</p>
          )}
        </div>

        <div className="field">
          <label title="Annual percentage rate (0% to 100%)." htmlFor="amort-interestRate">Interest Rate (% APR)</label>
          <span className="sr-only" id="amort-interestRate-hint">Annual percentage rate (0% to 100%).</span>
          <div className={`number-input${fieldError("interestRate") ? " has-error" : ""}`}>
            <input
              id="amort-interestRate"
              type="text"
              inputMode="decimal"
              maxLength={32}
              value={form.interestRate}
              aria-describedby={`amort-interestRate-hint${fieldError("interestRate") ? " amort-interestRate-error" : ""}`}
              aria-invalid={fieldError("interestRate") ? true : undefined}
              onChange={(e) => updateField("interestRate", e.target.value)}
            />
            <span className="number-input__suffix" aria-hidden="true">%</span>
          </div>
          {fieldError("interestRate") && (
            <p className="field__error" id="amort-interestRate-error" role="alert">{fieldError("interestRate")}</p>
          )}
        </div>

        <div className="field">
          <label title="Whole years (0 to 50)." htmlFor="amort-loanTermYears">Loan Term (Years)</label>
          <span className="sr-only" id="amort-loanTermYears-hint">Whole years (0 to 50).</span>
          <div className={`number-input${fieldError("loanTermYears") ? " has-error" : ""}`}>
            <input
              id="amort-loanTermYears"
              type="text"
              inputMode="numeric"
              maxLength={32}
              value={form.loanTermYears}
              aria-describedby={`amort-loanTermYears-hint${fieldError("loanTermYears") ? " amort-loanTermYears-error" : ""}`}
              aria-invalid={fieldError("loanTermYears") ? true : undefined}
              onChange={(e) => updateField("loanTermYears", e.target.value)}
            />
            <span className="number-input__suffix" aria-hidden="true">yr</span>
          </div>
          {fieldError("loanTermYears") && (
            <p className="field__error" id="amort-loanTermYears-error" role="alert">{fieldError("loanTermYears")}</p>
          )}
        </div>

        <div className="field">
          <label title="Extra months beyond whole years." htmlFor="amort-loanTermMonths">Additional Months</label>
          <span className="sr-only" id="amort-loanTermMonths-hint">Extra months beyond whole years.</span>
          <div className={`number-input${fieldError("loanTermMonths") ? " has-error" : ""}`}>
            <input
              id="amort-loanTermMonths"
              type="text"
              inputMode="numeric"
              maxLength={32}
              value={form.loanTermMonths}
              aria-describedby={`amort-loanTermMonths-hint${fieldError("loanTermMonths") ? " amort-loanTermMonths-error" : ""}`}
              aria-invalid={fieldError("loanTermMonths") ? true : undefined}
              onChange={(e) => updateField("loanTermMonths", e.target.value)}
            />
            <span className="number-input__suffix" aria-hidden="true">mo</span>
          </div>
          {fieldError("loanTermMonths") && (
            <p className="field__error" id="amort-loanTermMonths-error" role="alert">{fieldError("loanTermMonths")}</p>
          )}
        </div>
      </div>

      <details className="mortgage-disclosure">
        <summary>Optional: make extra principal payments</summary>
        <div className="mortgage-disclosure__body">
          <div className="input-grid">
            <div className="field">
              <label title="Added to every monthly payment." htmlFor="amort-extraMonthly">Extra Monthly ($)</label>
              <span className="sr-only" id="amort-extraMonthly-hint">Added to every monthly payment.</span>
              <div className={`number-input${fieldError("extraMonthly") ? " has-error" : ""}`}>
                <input
                  id="amort-extraMonthly"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.extraMonthly}
                  aria-describedby={`amort-extraMonthly-hint${fieldError("extraMonthly") ? " amort-extraMonthly-error" : ""}`}
                  aria-invalid={fieldError("extraMonthly") ? true : undefined}
                  onChange={(e) => updateField("extraMonthly", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("extraMonthly") && (
                <p className="field__error" id="amort-extraMonthly-error" role="alert">{fieldError("extraMonthly")}</p>
              )}
            </div>

            <div className="field">
              <label title="Applied every 12th month." htmlFor="amort-extraYearly">Extra Yearly ($)</label>
              <span className="sr-only" id="amort-extraYearly-hint">Applied every 12th month.</span>
              <div className={`number-input${fieldError("extraYearly") ? " has-error" : ""}`}>
                <input
                  id="amort-extraYearly"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.extraYearly}
                  aria-describedby={`amort-extraYearly-hint${fieldError("extraYearly") ? " amort-extraYearly-error" : ""}`}
                  aria-invalid={fieldError("extraYearly") ? true : undefined}
                  onChange={(e) => updateField("extraYearly", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("extraYearly") && (
                <p className="field__error" id="amort-extraYearly-error" role="alert">{fieldError("extraYearly")}</p>
              )}
            </div>

            <div className="field">
              <label title="Single lump-sum principal payment." htmlFor="amort-extraOneTime">One-Time Extra ($ in Month 1)</label>
              <span className="sr-only" id="amort-extraOneTime-hint">Single lump-sum principal payment.</span>
              <div className={`number-input${fieldError("extraOneTime") ? " has-error" : ""}`}>
                <input
                  id="amort-extraOneTime"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.extraOneTime}
                  aria-describedby={`amort-extraOneTime-hint${fieldError("extraOneTime") ? " amort-extraOneTime-error" : ""}`}
                  aria-invalid={fieldError("extraOneTime") ? true : undefined}
                  onChange={(e) => updateField("extraOneTime", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("extraOneTime") && (
                <p className="field__error" id="amort-extraOneTime-error" role="alert">{fieldError("extraOneTime")}</p>
              )}
            </div>
          </div>
        </div>
      </details>
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div className="answer-panel answer-panel--success" aria-live="polite" aria-atomic="true">
                <p className="answer-panel__label">MONTHLY PAYMENT</p>
                <p className="answer-panel__value">{formatCurrency(res.monthlyPayment)}</p>
                <p className="answer-panel__explanation">
                  For a {formatCurrency(res.loanAmount)} loan over {form.loanTermYears} yr {form.loanTermMonths} mo at {form.interestRate}% APR.
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span> M = L × [r(1 + r)^n] ÷ [(1 + r)^n − 1]
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Interest</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.totalInterest)}</strong>
                  <span className="mortgage-stat__sub">
                    {res.interestSaved > 0.01
                      ? `Saves ${formatCurrency(res.interestSaved)} vs. baseline`
                      : "Interest paid over loan life"}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total of {res.payoffMonths} Payments</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.totalPaid)}</strong>
                  <span className="mortgage-stat__sub">Principal + interest combined</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Payoff Timeline</span>
                  <strong className="mortgage-stat__value">
                    {Math.floor(res.payoffMonths / 12)} yr {res.payoffMonths % 12} mo
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.monthsSaved > 0
                      ? `${res.monthsSaved} months faster`
                      : `${res.payoffMonths} monthly payments`}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Principal Share</span>
                  <strong className="mortgage-stat__value">
                    {((res.loanAmount / res.totalPaid) * 100).toFixed(1)}%
                  </strong>
                  <span className="mortgage-stat__sub">
                    Interest share: {((res.totalInterest / res.totalPaid) * 100).toFixed(1)}%
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">{!calculation.ok ? calculation.error : ""}</p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="mortgage-results">
          <div className="mortgage-schedule">
            <div className="mortgage-schedule__header">
              <h3>Amortization schedule</h3>
              <div className="mode-picker" role="group" aria-label="Amortization schedule granularity">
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
                  className={`mode-picker__button${scheduleView === "monthly" ? " is-active" : ""}`}
                  aria-pressed={scheduleView === "monthly"}
                  onClick={() => setScheduleView("monthly")}
                >
                  Monthly
                </button>
              </div>
            </div>

            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">{scheduleView === "annual" ? "Year" : "Month"}</th>
                    <th scope="col">Principal</th>
                    <th scope="col">Interest</th>
                    <th scope="col">Extra Principal</th>
                    <th scope="col">Ending Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {scheduleView === "annual"
                    ? res.annualSchedule.map((row) => (
                        <tr key={row.year}>
                          <td>Year {row.year}</td>
                          <td>{formatCurrency(row.principal)}</td>
                          <td>{formatCurrency(row.interest)}</td>
                          <td>{formatCurrency(row.extraPrincipal)}</td>
                          <td>{formatCurrency(row.endingBalance)}</td>
                        </tr>
                      ))
                    : res.monthlySchedule.map((row) => (
                        <tr key={row.month}>
                          <td>Mo {row.month} (Yr {row.year})</td>
                          <td>{formatCurrency(row.principal)}</td>
                          <td>{formatCurrency(row.interest)}</td>
                          <td>{formatCurrency(row.extraPrincipal)}</td>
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
