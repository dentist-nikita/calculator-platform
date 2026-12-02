"use client";

import { useMemo, useState } from "react";
import {
  calculateInterestRate,
  formatCurrency,
  formatRate,
  type InterestRateField,
  type InterestRateInput,
} from "@/lib/calculators/interest-rate-calculator";

const INITIAL_FORM: InterestRateInput = {
  loanAmount: "32000",
  termYears: "3",
  termMonths: "0",
  monthlyPayment: "960",
};

export function InterestRateCalculator() {
  const [form, setForm] = useState<InterestRateInput>(INITIAL_FORM);
  const calc = useMemo(() => calculateInterestRate(form), [form]);

  function updateField(key: InterestRateField, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: InterestRateField): string | undefined {
    return !calc.ok && calc.field === key ? calc.error : undefined;
  }

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="interest-rate-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">LOAN RATE SOLVER · IMPLIED APR</p>
          <h2 id="interest-rate-heading">Find interest rate from monthly payment</h2>
        </div>
        <div className="calculator-card__actions">
          <span className="local-badge">
            <span aria-hidden="true">●</span> Calculated on this device
          </span>
          <button type="button" className="reset-btn" onClick={() => setForm(INITIAL_FORM)}>
            Reset defaults
          </button>
        </div>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label title="Total principal borrowed ($1 to $100,000,000)." htmlFor="ir-loanAmount">
                Loan Amount ($)
              </label>
              <span className="sr-only" id="ir-loanAmount-hint">
                Total principal borrowed ($1 to $100,000,000).
              </span>
              <div className={`number-input${fieldError("loanAmount") ? " has-error" : ""}`}>
                <input
                  id="ir-loanAmount"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.loanAmount}
                  aria-describedby={`ir-loanAmount-hint${fieldError("loanAmount") ? " ir-loanAmount-error" : ""}`}
                  aria-invalid={fieldError("loanAmount") ? true : undefined}
                  onChange={(e) => updateField("loanAmount", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("loanAmount") && (
                <p className="field__error" id="ir-loanAmount-error" role="alert">
                  {fieldError("loanAmount")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Fixed monthly payment amount ($)." htmlFor="ir-monthlyPayment">
                Monthly Payment ($/mo)
              </label>
              <span className="sr-only" id="ir-monthlyPayment-hint">
                Fixed monthly payment amount ($).
              </span>
              <div className={`number-input${fieldError("monthlyPayment") ? " has-error" : ""}`}>
                <input
                  id="ir-monthlyPayment"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.monthlyPayment}
                  aria-describedby={`ir-monthlyPayment-hint${fieldError("monthlyPayment") ? " ir-monthlyPayment-error" : ""}`}
                  aria-invalid={fieldError("monthlyPayment") ? true : undefined}
                  onChange={(e) => updateField("monthlyPayment", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$/mo</span>
              </div>
              {fieldError("monthlyPayment") && (
                <p className="field__error" id="ir-monthlyPayment-error" role="alert">
                  {fieldError("monthlyPayment")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Loan term in whole years (0 to 100)." htmlFor="ir-termYears">
                Loan Term (Years)
              </label>
              <span className="sr-only" id="ir-termYears-hint">
                Loan term in whole years (0 to 100).
              </span>
              <div className={`number-input${fieldError("termYears") ? " has-error" : ""}`}>
                <input
                  id="ir-termYears"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.termYears}
                  aria-describedby={`ir-termYears-hint${fieldError("termYears") ? " ir-termYears-error" : ""}`}
                  aria-invalid={fieldError("termYears") ? true : undefined}
                  onChange={(e) => updateField("termYears", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yr</span>
              </div>
              {fieldError("termYears") && (
                <p className="field__error" id="ir-termYears-error" role="alert">
                  {fieldError("termYears")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Additional months added to the loan term (0 to 1,199)." htmlFor="ir-termMonths">
                Additional Months
              </label>
              <span className="sr-only" id="ir-termMonths-hint">
                Additional months added to the loan term (0 to 1,199).
              </span>
              <div className={`number-input${fieldError("termMonths") ? " has-error" : ""}`}>
                <input
                  id="ir-termMonths"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.termMonths}
                  aria-describedby={`ir-termMonths-hint${fieldError("termMonths") ? " ir-termMonths-error" : ""}`}
                  aria-invalid={fieldError("termMonths") ? true : undefined}
                  onChange={(e) => updateField("termMonths", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">mo</span>
              </div>
              {fieldError("termMonths") && (
                <p className="field__error" id="ir-termMonths-error" role="alert">
                  {fieldError("termMonths")}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="calculator-workbench__result">
          {calc.ok ? (
            <>
              <div className="answer-panel answer-panel--success" aria-live="polite" aria-atomic="true">
                <p className="answer-panel__label">IMPLIED INTEREST RATE (APR)</p>
                <p className="answer-panel__value">{formatRate(calc.result.aprPercent, 3)}</p>
                <p className="answer-panel__explanation">
                  Effective annual rate (APY): {formatRate(calc.result.apyPercent, 3)} · Total
                  interest paid over {calc.result.totalMonths} months:{" "}
                  {formatCurrency(calc.result.totalInterest)}.
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span> P = M × [1 − (1 + r)^−N] ÷ r, APR = 12 × r
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total of {calc.result.totalMonths} Payments</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(calc.result.totalPayments)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {calc.result.totalMonths} × {formatCurrency(calc.result.monthlyPayment)}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Interest Paid</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(calc.result.totalInterest)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {((calc.result.totalInterest / calc.result.loanAmount) * 100).toFixed(1)}% of
                    loan principal
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">{calc.error}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
