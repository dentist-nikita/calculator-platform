"use client";

import { useMemo, useState } from "react";
import {
  calculateCreditCardPayoff,
  formatCurrency,
  formatMonthsAsYearsMonths,
  type CreditCardInputRow,
  type CreditCardPayoffField,
  type CreditCardPayoffInput,
  type PayoffPaymentMode,
} from "@/lib/calculators/credit-card-payoff-calculator";

const INITIAL_CARDS: CreditCardInputRow[] = [
  { id: "card-1", name: "Card 1", balance: "4600", apr: "18.99", minPayment: "100" },
  { id: "card-2", name: "Card 2", balance: "3900", apr: "19.99", minPayment: "90" },
  { id: "card-3", name: "Card 3", balance: "6000", apr: "15.99", minPayment: "120" },
];

const INITIAL_INPUT: CreditCardPayoffInput = {
  paymentMode: "budget",
  monthlyBudget: "500",
  cards: INITIAL_CARDS,
};

export function CreditCardPayoffCalculator() {
  const [form, setForm] = useState<CreditCardPayoffInput>(INITIAL_INPUT);
  const [activeStrategy, setActiveStrategy] = useState<"avalanche" | "snowball">("avalanche");

  const calculation = useMemo(() => calculateCreditCardPayoff(form), [form]);

  function setPaymentMode(mode: PayoffPaymentMode) {
    setForm((prev) => ({ ...prev, paymentMode: mode }));
  }

  function updateBudget(value: string) {
    setForm((prev) => ({ ...prev, monthlyBudget: value }));
  }

  function updateCard(index: number, key: keyof Omit<CreditCardInputRow, "id">, value: string) {
    setForm((prev) => ({
      ...prev,
      cards: prev.cards.map((card, i) => (i === index ? { ...card, [key]: value } : card)),
    }));
  }

  function addCard() {
    setForm((prev) => {
      if (prev.cards.length >= 5) return prev;
      const nextNum = prev.cards.length + 1;
      return {
        ...prev,
        cards: [
          ...prev.cards,
          {
            id: `card-${Date.now()}-${nextNum}`,
            name: `Card ${nextNum}`,
            balance: "",
            apr: "",
            minPayment: "",
          },
        ],
      };
    });
  }

  function removeCard(index: number) {
    setForm((prev) => {
      if (prev.cards.length <= 1) return prev;
      return {
        ...prev,
        cards: prev.cards.filter((_, i) => i !== index),
      };
    });
  }

  function fieldError(field: CreditCardPayoffField): string | undefined {
    return !calculation.ok && calculation.field === field ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;
  const displayedStrategy = res
    ? activeStrategy === "avalanche"
      ? res.avalanche
      : res.snowball
    : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="cc-payoff-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">DEBT PAYOFF · AVALANCHE VS. SNOWBALL</p>
          <h2 id="cc-payoff-calculator-heading">Enter your credit cards &amp; monthly budget</h2>
        </div>
        <div className="calculator-card__actions">
          <span className="local-badge">
            <span aria-hidden="true">●</span> Calculated on this device
          </span>
          <button
            type="button"
            className="reset-btn"
            onClick={() => {
              setForm(INITIAL_INPUT);
              setActiveStrategy("avalanche");
            }}
          >
            Reset defaults
          </button>
        </div>
      </div>

      <div className="mode-picker" role="group" aria-label="Monthly payment mode">
        <button
          type="button"
          className={`mode-picker__button${form.paymentMode === "budget" ? " is-active" : ""}`}
          aria-pressed={form.paymentMode === "budget"}
          onClick={() => setPaymentMode("budget")}
        >
          Fixed Monthly Budget
        </button>
        <button
          type="button"
          className={`mode-picker__button${form.paymentMode === "minimums" ? " is-active" : ""}`}
          aria-pressed={form.paymentMode === "minimums"}
          onClick={() => setPaymentMode("minimums")}
        >
          Minimum Payments Only
        </button>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          {form.paymentMode === "budget" && (
        <div className="input-grid" style={{ marginTop: "1rem" }}>
          <div className="field">
            <label title="Combined amount you can pay toward all cards each month (must cover minimums and first-month interest)." htmlFor="cc-monthly-budget">Total Monthly Payment Budget ($)</label>
            <span className="sr-only" id="cc-monthly-budget-hint">
              Combined amount you can pay toward all cards each month (must cover minimums and first-month interest).
            </span>
            <div className={`number-input${fieldError("monthlyBudget") ? " has-error" : ""}`}>
              <input
                id="cc-monthly-budget"
                type="text"
                inputMode="decimal"
                maxLength={32}
                value={form.monthlyBudget}
                aria-describedby={`cc-monthly-budget-hint${fieldError("monthlyBudget") ? " cc-monthly-budget-error" : ""}`}
                aria-invalid={fieldError("monthlyBudget") ? true : undefined}
                onChange={(e) => updateBudget(e.target.value)}
              />
              <span className="number-input__suffix" aria-hidden="true">
                $
              </span>
            </div>
            {fieldError("monthlyBudget") && (
              <p className="field__error" id="cc-monthly-budget-error" role="alert">
                {fieldError("monthlyBudget")}
              </p>
            )}
          </div>
        </div>
      )}

      <div style={{ marginTop: "1.25rem", display: "grid", gap: "1rem" }}>
        {form.cards.map((card, index) => {
          const num = index + 1;
          const nameErr = fieldError(`card-${index}-name`);
          const balErr = fieldError(`card-${index}-balance`);
          const aprErr = fieldError(`card-${index}-apr`);
          const minErr = fieldError(`card-${index}-minPayment`);

          return (
            <div key={card.id} className="mortgage-disclosure" style={{ padding: "1rem" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "0.75rem",
                  gap: "0.5rem",
                }}
              >
                <strong>Credit Card {num}</strong>
                {form.cards.length > 1 && (
                  <button
                    type="button"
                    className="reset-btn"
                    onClick={() => removeCard(index)}
                    aria-label={`Remove credit card ${num}`}
                  >
                    Remove
                  </button>
                )}
              </div>

              <div className="input-grid">
                <div className="field">
                  <label title="Optional label to identify this card." htmlFor={`cc-name-${index}`}>Card Name</label>
                  <span className="sr-only" id={`cc-name-${index}-hint`}>
                    Optional label to identify this card.
                  </span>
                  <div className={`number-input${nameErr ? " has-error" : ""}`}>
                    <input
                      id={`cc-name-${index}`}
                      type="text"
                      maxLength={32}
                      value={card.name}
                      aria-describedby={`cc-name-${index}-hint${nameErr ? ` cc-name-${index}-error` : ""}`}
                      aria-invalid={nameErr ? true : undefined}
                      onChange={(e) => updateCard(index, "name", e.target.value)}
                    />
                  </div>
                  {nameErr && (
                    <p className="field__error" id={`cc-name-${index}-error`} role="alert">
                      {nameErr}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Current balance owed." htmlFor={`cc-balance-${index}`}>Balance ($)</label>
                  <span className="sr-only" id={`cc-balance-${index}-hint`}>
                    Current balance owed.
                  </span>
                  <div className={`number-input${balErr ? " has-error" : ""}`}>
                    <input
                      id={`cc-balance-${index}`}
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={card.balance}
                      aria-describedby={`cc-balance-${index}-hint${balErr ? ` cc-balance-${index}-error` : ""}`}
                      aria-invalid={balErr ? true : undefined}
                      onChange={(e) => updateCard(index, "balance", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      $
                    </span>
                  </div>
                  {balErr && (
                    <p className="field__error" id={`cc-balance-${index}-error`} role="alert">
                      {balErr}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Annual percentage rate (0–100%)." htmlFor={`cc-apr-${index}`}>Interest Rate (APR %)</label>
                  <span className="sr-only" id={`cc-apr-${index}-hint`}>
                    Annual percentage rate (0–100%).
                  </span>
                  <div className={`number-input${aprErr ? " has-error" : ""}`}>
                    <input
                      id={`cc-apr-${index}`}
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={card.apr}
                      aria-describedby={`cc-apr-${index}-hint${aprErr ? ` cc-apr-${index}-error` : ""}`}
                      aria-invalid={aprErr ? true : undefined}
                      onChange={(e) => updateCard(index, "apr", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      %
                    </span>
                  </div>
                  {aprErr && (
                    <p className="field__error" id={`cc-apr-${index}-error`} role="alert">
                      {aprErr}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Required monthly minimum payment." htmlFor={`cc-min-${index}`}>Minimum Payment ($)</label>
                  <span className="sr-only" id={`cc-min-${index}-hint`}>
                    Required monthly minimum payment.
                  </span>
                  <div className={`number-input${minErr ? " has-error" : ""}`}>
                    <input
                      id={`cc-min-${index}`}
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={card.minPayment}
                      aria-describedby={`cc-min-${index}-hint${minErr ? ` cc-min-${index}-error` : ""}`}
                      aria-invalid={minErr ? true : undefined}
                      onChange={(e) => updateCard(index, "minPayment", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      $
                    </span>
                  </div>
                  {minErr && (
                    <p className="field__error" id={`cc-min-${index}-error`} role="alert">
                      {minErr}
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {form.cards.length < 5 && (
          <div>
            <button type="button" className="reset-btn" onClick={addCard}>
              + Add another credit card ({form.cards.length}/5)
            </button>
          </div>
        )}
      </div>
        </div>

        <div className="calculator-workbench__result">
          {res && displayedStrategy ? (
            <>
              <div className="answer-panel answer-panel--success" aria-live="polite" aria-atomic="true">
                <p className="answer-panel__label">
                  {res.recommendedStrategy === "avalanche"
                    ? "DEBT AVALANCHE PAYOFF (LOWEST INTEREST)"
                    : res.recommendedStrategy === "snowball"
                      ? "DEBT SNOWBALL PAYOFF"
                      : "DEBT-FREE TIMELINE (AVALANCHE & SNOWBALL TIE)"}
                </p>
                <p className="answer-panel__value">
                  {res.avalanche.payoffMonths} months ({formatMonthsAsYearsMonths(res.avalanche.payoffMonths)})
                </p>
                <p className="answer-panel__explanation">
                  Paying {formatCurrency(res.effectiveMonthlyBudget)}/mo toward{" "}
                  {formatCurrency(res.totalStartingBalance)} total debt incurs{" "}
                  {formatCurrency(res.avalanche.totalInterest)} in interest with Avalanche
                  {res.interestSavedWithAvalanche > 0.01
                    ? ` — saving ${formatCurrency(res.interestSavedWithAvalanche)} compared to Snowball (${formatCurrency(res.snowball.totalInterest)}).`
                    : ` (Snowball total interest: ${formatCurrency(res.snowball.totalInterest)}).`}
                </p>
              </div>

              <p className="formula-caption">
                <span>Method</span> Monthly compounding: r = APR ÷ 12 · Extra cash above minimums targets{" "}
                {activeStrategy === "avalanche" ? "highest APR first" : "lowest balance first"}
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Avalanche Payoff</span>
                  <strong className="mortgage-stat__value">
                    {res.avalanche.payoffMonths} mo ({formatMonthsAsYearsMonths(res.avalanche.payoffMonths)})
                  </strong>
                  <span className="mortgage-stat__sub">
                    Total interest: {formatCurrency(res.avalanche.totalInterest)}
                  </span>
                </div>

                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Snowball Payoff</span>
                  <strong className="mortgage-stat__value">
                    {res.snowball.payoffMonths} mo ({formatMonthsAsYearsMonths(res.snowball.payoffMonths)})
                  </strong>
                  <span className="mortgage-stat__sub">
                    Total interest: {formatCurrency(res.snowball.totalInterest)}
                  </span>
                </div>

                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Starting Debt</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(res.totalStartingBalance)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    Weighted avg APR: {res.weightedAverageApr.toFixed(2)}%
                  </span>
                </div>

                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">First-Month Interest</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(res.firstMonthInterest)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    Min payments sum: {formatCurrency(res.totalMinimumPayments)}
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

      {res && displayedStrategy && (
        <div className="mortgage-results">
          <div className="mortgage-schedule">
            <div className="mortgage-schedule__header">
              <h3>Payoff order &amp; monthly schedule</h3>
              <div className="mode-picker" role="group" aria-label="View strategy breakdown">
                <button
                  type="button"
                  className={`mode-picker__button${activeStrategy === "avalanche" ? " is-active" : ""}`}
                  aria-pressed={activeStrategy === "avalanche"}
                  onClick={() => setActiveStrategy("avalanche")}
                >
                  Avalanche (Highest APR)
                </button>
                <button
                  type="button"
                  className={`mode-picker__button${activeStrategy === "snowball" ? " is-active" : ""}`}
                  aria-pressed={activeStrategy === "snowball"}
                  onClick={() => setActiveStrategy("snowball")}
                >
                  Snowball (Lowest Balance)
                </button>
              </div>
            </div>

            <div className="table-scroll" style={{ marginBottom: "1.25rem" }}>
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">Payoff Order</th>
                    <th scope="col">Card</th>
                    <th scope="col">Starting Balance</th>
                    <th scope="col">APR</th>
                    <th scope="col">Paid Off In</th>
                    <th scope="col">Total Interest</th>
                  </tr>
                </thead>
                <tbody>
                  {displayedStrategy.cardSummaries.map((card, idx) => (
                    <tr key={card.id}>
                      <td>#{idx + 1}</td>
                      <td>{card.name}</td>
                      <td>{formatCurrency(card.startingBalance)}</td>
                      <td>{card.apr.toFixed(2)}%</td>
                      <td>Month {card.payoffMonth}</td>
                      <td>{formatCurrency(card.totalInterestPaid)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">Month</th>
                    <th scope="col">Total Payment</th>
                    <th scope="col">Principal</th>
                    <th scope="col">Interest</th>
                    <th scope="col">Remaining Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {displayedStrategy.schedule.map((row) => (
                    <tr key={row.month}>
                      <td>Month {row.month}</td>
                      <td>{formatCurrency(row.totalPayment)}</td>
                      <td>{formatCurrency(row.totalPrincipal)}</td>
                      <td>{formatCurrency(row.totalInterest)}</td>
                      <td>{formatCurrency(row.remainingBalance)}</td>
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
