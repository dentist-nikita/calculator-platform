"use client";

import { useMemo, useState } from "react";
import {
  calculateCreditCard,
  formatCurrency,
  type CreditCardField,
  type CreditCardInput,
  type CreditCardMode,
} from "@/lib/calculators/credit-card-calculator";

const INITIAL_INPUT: CreditCardInput = {
  mode: "fixed-payment",
  balance: "8000",
  apr: "18",
  monthlyPayment: "200",
  payoffYears: "2",
  payoffMonths: "0",
};

const MODE_LABELS: Record<CreditCardMode, string> = {
  "fixed-payment": "Fixed Monthly Payment",
  "target-timeframe": "Pay Off Within Timeframe",
};

function formatDuration(months: number): string {
  const yrs = Math.floor(months / 12);
  const mos = months % 12;
  if (yrs === 0) return `${mos} month${mos === 1 ? "" : "s"}`;
  if (mos === 0) return `${yrs} year${yrs === 1 ? "" : "s"}`;
  return `${yrs} yr${yrs === 1 ? "" : "s"} ${mos} mo`;
}

export function CreditCardCalculator() {
  const [form, setForm] = useState<CreditCardInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateCreditCard(form), [form]);

  function updateField<K extends CreditCardField>(key: K, value: CreditCardInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: CreditCardField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="cc-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">CREDIT CARD PAYOFF · AMORTIZATION</p>
          <h2 id="cc-calculator-heading">Plan your credit card payoff</h2>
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

      <div className="mode-picker" role="group" aria-label="Credit card payoff mode">
        {(Object.keys(MODE_LABELS) as CreditCardMode[]).map((modeKey) => (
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
              <label title="Current credit card statement balance." htmlFor="cc-balance">
                Credit Card Balance ($)
              </label>
              <span className="sr-only" id="cc-balance-hint">
                Enter your current credit card balance in US dollars.
              </span>
              <div className={`number-input${fieldError("balance") ? " has-error" : ""}`}>
                <input
                  id="cc-balance"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.balance}
                  aria-describedby={`cc-balance-hint${fieldError("balance") ? " cc-balance-error" : ""}`}
                  aria-invalid={fieldError("balance") ? true : undefined}
                  onChange={(e) => updateField("balance", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  $
                </span>
              </div>
              {fieldError("balance") && (
                <p className="field__error" id="cc-balance-error" role="alert">
                  {fieldError("balance")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Annual Percentage Rate charged on your card." htmlFor="cc-apr">
                Interest Rate (APR %)
              </label>
              <span className="sr-only" id="cc-apr-hint">
                Enter your annual credit card interest rate percentage.
              </span>
              <div className={`number-input${fieldError("apr") ? " has-error" : ""}`}>
                <input
                  id="cc-apr"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.apr}
                  aria-describedby={`cc-apr-hint${fieldError("apr") ? " cc-apr-error" : ""}`}
                  aria-invalid={fieldError("apr") ? true : undefined}
                  onChange={(e) => updateField("apr", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  %
                </span>
              </div>
              {fieldError("apr") && (
                <p className="field__error" id="cc-apr-error" role="alert">
                  {fieldError("apr")}
                </p>
              )}
            </div>

            {form.mode === "fixed-payment" ? (
              <div className="field">
                <label
                  title="Fixed dollar amount you plan to pay every month."
                  htmlFor="cc-monthlyPayment"
                >
                  Monthly Payment ($)
                </label>
                <span className="sr-only" id="cc-monthlyPayment-hint">
                  Enter the fixed monthly payment amount in US dollars.
                </span>
                <div className={`number-input${fieldError("monthlyPayment") ? " has-error" : ""}`}>
                  <input
                    id="cc-monthlyPayment"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.monthlyPayment}
                    aria-describedby={`cc-monthlyPayment-hint${fieldError("monthlyPayment") ? " cc-monthlyPayment-error" : ""}`}
                    aria-invalid={fieldError("monthlyPayment") ? true : undefined}
                    onChange={(e) => updateField("monthlyPayment", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">
                    $
                  </span>
                </div>
                {fieldError("monthlyPayment") && (
                  <p className="field__error" id="cc-monthlyPayment-error" role="alert">
                    {fieldError("monthlyPayment")}
                  </p>
                )}
              </div>
            ) : (
              <>
                <div className="field">
                  <label title="Target payoff years." htmlFor="cc-payoffYears">
                    Pay Off In (Years)
                  </label>
                  <span className="sr-only" id="cc-payoffYears-hint">
                    Enter target payoff duration in whole years.
                  </span>
                  <div className={`number-input${fieldError("payoffYears") ? " has-error" : ""}`}>
                    <input
                      id="cc-payoffYears"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.payoffYears}
                      aria-describedby={`cc-payoffYears-hint${fieldError("payoffYears") ? " cc-payoffYears-error" : ""}`}
                      aria-invalid={fieldError("payoffYears") ? true : undefined}
                      onChange={(e) => updateField("payoffYears", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      yr
                    </span>
                  </div>
                  {fieldError("payoffYears") && (
                    <p className="field__error" id="cc-payoffYears-error" role="alert">
                      {fieldError("payoffYears")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Additional target payoff months." htmlFor="cc-payoffMonths">
                    Additional Months
                  </label>
                  <span className="sr-only" id="cc-payoffMonths-hint">
                    Enter additional target payoff months.
                  </span>
                  <div className={`number-input${fieldError("payoffMonths") ? " has-error" : ""}`}>
                    <input
                      id="cc-payoffMonths"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.payoffMonths}
                      aria-describedby={`cc-payoffMonths-hint${fieldError("payoffMonths") ? " cc-payoffMonths-error" : ""}`}
                      aria-invalid={fieldError("payoffMonths") ? true : undefined}
                      onChange={(e) => updateField("payoffMonths", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      mo
                    </span>
                  </div>
                  {fieldError("payoffMonths") && (
                    <p className="field__error" id="cc-payoffMonths-error" role="alert">
                      {fieldError("payoffMonths")}
                    </p>
                  )}
                </div>
              </>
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
                  {res.mode === "fixed-payment"
                    ? "TIME TO PAY OFF BALANCE"
                    : "REQUIRED MONTHLY PAYMENT"}
                </p>
                <p className="answer-panel__value">
                  {res.mode === "fixed-payment"
                    ? formatDuration(res.payoffMonths)
                    : formatCurrency(res.monthlyPayment)}
                </p>
                <p className="answer-panel__explanation">
                  {res.mode === "fixed-payment"
                    ? `${res.payoffMonths} monthly payments of ${formatCurrency(res.monthlyPayment)} (first month interest: ${formatCurrency(res.firstMonthInterest)}).`
                    : `Pays off ${formatCurrency(res.balance)} in ${formatDuration(res.payoffMonths)} (${res.payoffMonths} payments).`}
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span>{" "}
                {res.mode === "fixed-payment"
                  ? "N = −ln(1 − B·r ÷ P) ÷ ln(1 + r)"
                  : "P = B·r ÷ (1 − (1 + r)^(−N))"}
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Principal</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.balance)}</strong>
                  <span className="mortgage-stat__sub">APR: {res.aprPercent.toFixed(2)}%</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Interest</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(res.totalInterest)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {((res.totalInterest / res.balance) * 100).toFixed(1)}% of balance
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Paid</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(res.totalPayments)}
                  </strong>
                  <span className="mortgage-stat__sub">{res.payoffMonths} months</span>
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

      {res && res.schedule.length > 0 && (
        <details className="optional-details" style={{ marginTop: "18px" }}>
          <summary>View monthly payoff schedule ({res.schedule.length} months)</summary>
          <div className="table-scroll" style={{ marginTop: "12px" }}>
            <table className="schedule-table">
              <thead>
                <tr>
                  <th>Month</th>
                  <th>Payment</th>
                  <th>Principal</th>
                  <th>Interest</th>
                  <th>Remaining Balance</th>
                </tr>
              </thead>
              <tbody>
                {res.schedule.map((row) => (
                  <tr key={row.month}>
                    <td>{row.month}</td>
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
