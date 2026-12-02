"use client";

import { useMemo, useState } from "react";
import {
  calculateDebtPayoff,
  formatCurrency,
  type DebtItemInput,
  type DebtPayoffInput,
  type PayoffStrategy,
} from "@/lib/calculators/debt-payoff-calculator";

const INITIAL_INPUT: DebtPayoffInput = {
  strategy: "avalanche",
  extraMonthlyPayment: "200",
  debts: [
    { id: "1", name: "Auto loan", balance: "25000", minPayment: "519", apr: "4.9" },
    { id: "2", name: "Credit card 1", balance: "6000", minPayment: "150", apr: "18.99" },
    { id: "3", name: "Credit card 2", balance: "3000", minPayment: "60", apr: "16.99" },
  ],
};

const STRATEGY_LABELS: Record<PayoffStrategy, string> = {
  avalanche: "Debt Avalanche (Highest APR First)",
  snowball: "Debt Snowball (Lowest Balance First)",
};

function formatMonths(months: number): string {
  const yrs = Math.floor(months / 12);
  const mos = months % 12;
  if (yrs === 0) return `${mos} mo`;
  if (mos === 0) return `${yrs} yr`;
  return `${yrs} yr ${mos} mo`;
}

export function DebtPayoffCalculator() {
  const [form, setForm] = useState<DebtPayoffInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateDebtPayoff(form), [form]);

  function fieldError(key: string): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  function updateDebt(id: string, key: keyof Omit<DebtItemInput, "id">, value: string) {
    setForm((prev) => ({
      ...prev,
      debts: prev.debts.map((d) => (d.id === id ? { ...d, [key]: value } : d)),
    }));
  }

  function addDebt() {
    if (form.debts.length >= 8) return;
    const nextId = String(
      form.debts.reduce((max, d) => Math.max(max, Number(d.id) || 0), 0) + 1
    );
    setForm((prev) => ({
      ...prev,
      debts: [
        ...prev.debts,
        {
          id: nextId,
          name: `Debt ${prev.debts.length + 1}`,
          balance: "2000",
          minPayment: "60",
          apr: "15",
        },
      ],
    }));
  }

  function removeDebt(id: string) {
    if (form.debts.length <= 1) return;
    setForm((prev) => ({
      ...prev,
      debts: prev.debts.filter((d) => d.id !== id),
    }));
  }

  const res = calculation.ok ? calculation.result : null;
  const activeSummary = res ? res[res.selectedStrategy] : null;
  const otherStrategy: PayoffStrategy =
    form.strategy === "avalanche" ? "snowball" : "avalanche";
  const otherSummary = res ? res[otherStrategy] : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="debt-payoff-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">MULTI-DEBT PLANNER · AVALANCHE VS. SNOWBALL</p>
          <h2 id="debt-payoff-heading">Compare debt payoff strategies</h2>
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

      <div className="mode-picker" role="group" aria-label="Debt payoff strategy">
        {(Object.keys(STRATEGY_LABELS) as PayoffStrategy[]).map((key) => (
          <button
            key={key}
            type="button"
            className={`mode-picker__button${form.strategy === key ? " is-active" : ""}`}
            aria-pressed={form.strategy === key}
            onClick={() => setForm((prev) => ({ ...prev, strategy: key }))}
          >
            {STRATEGY_LABELS[key]}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid" style={{ marginBottom: "14px" }}>
            <div className="field">
              <label
                title="Extra dollar amount added above your combined minimum payments each month."
                htmlFor="dp-extraMonthlyPayment"
              >
                Extra Monthly Payment ($)
              </label>
              <span className="sr-only" id="dp-extraMonthlyPayment-hint">
                Enter extra monthly payment applied toward priority debt in US dollars.
              </span>
              <div
                className={`number-input${fieldError("extraMonthlyPayment") ? " has-error" : ""}`}
              >
                <input
                  id="dp-extraMonthlyPayment"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.extraMonthlyPayment}
                  aria-describedby={`dp-extraMonthlyPayment-hint${fieldError("extraMonthlyPayment") ? " dp-extraMonthlyPayment-error" : ""}`}
                  aria-invalid={fieldError("extraMonthlyPayment") ? true : undefined}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, extraMonthlyPayment: e.target.value }))
                  }
                />
                <span className="number-input__suffix" aria-hidden="true">
                  $
                </span>
              </div>
              {fieldError("extraMonthlyPayment") && (
                <p className="field__error" id="dp-extraMonthlyPayment-error" role="alert">
                  {fieldError("extraMonthlyPayment")}
                </p>
              )}
            </div>
          </div>

          <div style={{ display: "grid", gap: "12px" }}>
            {form.debts.map((debt, idx) => {
              const balErr = fieldError(`debt-${debt.id}-balance`);
              const minErr = fieldError(`debt-${debt.id}-minPayment`);
              const aprErr = fieldError(`debt-${debt.id}-apr`);

              return (
                <fieldset
                  key={debt.id}
                  style={{
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                    padding: "12px",
                    margin: 0,
                  }}
                >
                  <legend
                    style={{
                      fontSize: "13px",
                      fontWeight: 600,
                      padding: "0 6px",
                      color: "var(--ink)",
                    }}
                  >
                    Debt #{idx + 1}
                  </legend>
                  <div className="input-grid">
                    <div className="field">
                      <label title="Label for this debt account." htmlFor={`dp-name-${debt.id}`}>
                        Account Name
                      </label>
                      <span className="sr-only" id={`dp-name-${debt.id}-hint`}>
                        Enter a short name for debt {idx + 1}.
                      </span>
                      <div className="number-input">
                        <input
                          id={`dp-name-${debt.id}`}
                          type="text"
                          maxLength={32}
                          value={debt.name}
                          aria-describedby={`dp-name-${debt.id}-hint`}
                          onChange={(e) => updateDebt(debt.id, "name", e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="field">
                      <label title="Current principal balance owed." htmlFor={`dp-bal-${debt.id}`}>
                        Balance ($)
                      </label>
                      <span className="sr-only" id={`dp-bal-${debt.id}-hint`}>
                        Enter remaining balance in US dollars for debt {idx + 1}.
                      </span>
                      <div className={`number-input${balErr ? " has-error" : ""}`}>
                        <input
                          id={`dp-bal-${debt.id}`}
                          type="text"
                          inputMode="decimal"
                          maxLength={32}
                          value={debt.balance}
                          aria-describedby={`dp-bal-${debt.id}-hint${balErr ? ` dp-bal-${debt.id}-error` : ""}`}
                          aria-invalid={balErr ? true : undefined}
                          onChange={(e) => updateDebt(debt.id, "balance", e.target.value)}
                        />
                        <span className="number-input__suffix" aria-hidden="true">
                          $
                        </span>
                      </div>
                      {balErr && (
                        <p className="field__error" id={`dp-bal-${debt.id}-error`} role="alert">
                          {balErr}
                        </p>
                      )}
                    </div>

                    <div className="field">
                      <label
                        title="Required monthly minimum payment."
                        htmlFor={`dp-min-${debt.id}`}
                      >
                        Min. Payment ($)
                      </label>
                      <span className="sr-only" id={`dp-min-${debt.id}-hint`}>
                        Enter monthly minimum payment in US dollars for debt {idx + 1}.
                      </span>
                      <div className={`number-input${minErr ? " has-error" : ""}`}>
                        <input
                          id={`dp-min-${debt.id}`}
                          type="text"
                          inputMode="decimal"
                          maxLength={32}
                          value={debt.minPayment}
                          aria-describedby={`dp-min-${debt.id}-hint${minErr ? ` dp-min-${debt.id}-error` : ""}`}
                          aria-invalid={minErr ? true : undefined}
                          onChange={(e) => updateDebt(debt.id, "minPayment", e.target.value)}
                        />
                        <span className="number-input__suffix" aria-hidden="true">
                          $
                        </span>
                      </div>
                      {minErr && (
                        <p className="field__error" id={`dp-min-${debt.id}-error`} role="alert">
                          {minErr}
                        </p>
                      )}
                    </div>

                    <div className="field">
                      <label title="Annual Percentage Rate." htmlFor={`dp-apr-${debt.id}`}>
                        APR (%)
                      </label>
                      <span className="sr-only" id={`dp-apr-${debt.id}-hint`}>
                        Enter annual interest rate percentage for debt {idx + 1}.
                      </span>
                      <div className={`number-input${aprErr ? " has-error" : ""}`}>
                        <input
                          id={`dp-apr-${debt.id}`}
                          type="text"
                          inputMode="decimal"
                          maxLength={32}
                          value={debt.apr}
                          aria-describedby={`dp-apr-${debt.id}-hint${aprErr ? ` dp-apr-${debt.id}-error` : ""}`}
                          aria-invalid={aprErr ? true : undefined}
                          onChange={(e) => updateDebt(debt.id, "apr", e.target.value)}
                        />
                        <span className="number-input__suffix" aria-hidden="true">
                          %
                        </span>
                      </div>
                      {aprErr && (
                        <p className="field__error" id={`dp-apr-${debt.id}-error`} role="alert">
                          {aprErr}
                        </p>
                      )}
                    </div>
                  </div>
                  {form.debts.length > 1 && (
                    <div style={{ marginTop: "8px", textAlign: "right" }}>
                      <button
                        type="button"
                        className="reset-btn"
                        onClick={() => removeDebt(debt.id)}
                      >
                        Remove
                      </button>
                    </div>
                  )}
                </fieldset>
              );
            })}
          </div>

          {form.debts.length < 8 && (
            <div style={{ marginTop: "12px" }}>
              <button type="button" className="reset-btn" onClick={addDebt}>
                + Add another debt ({form.debts.length}/8)
              </button>
            </div>
          )}
        </div>

        <div className="calculator-workbench__result">
          {res && activeSummary && otherSummary ? (
            <>
              <div
                className="answer-panel answer-panel--success"
                aria-live="polite"
                aria-atomic="true"
              >
                <p className="answer-panel__label">
                  DEBT-FREE TIMELINE ({res.selectedStrategy.toUpperCase()})
                </p>
                <p className="answer-panel__value">
                  {formatMonths(activeSummary.monthsToPayoff)}
                </p>
                <p className="answer-panel__explanation">
                  {activeSummary.monthsToPayoff} months · Total interest:{" "}
                  {formatCurrency(activeSummary.totalInterest)} on{" "}
                  {formatCurrency(res.totalMonthlyBudget)}/mo budget.
                </p>
              </div>
              <p className="formula-caption">
                <span>Rollover</span> Paid-off minimum payments automatically roll into the next
                priority debt.
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Debt</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(res.totalInitialBalance)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    Min payments: {formatCurrency(res.totalMinPayments)}/mo
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">
                    {otherStrategy === "snowball" ? "Snowball Interest" : "Avalanche Interest"}
                  </span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(otherSummary.totalInterest)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {formatMonths(otherSummary.monthsToPayoff)} ({otherSummary.monthsToPayoff} mo)
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Avalanche Savings</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(Math.max(0, res.interestDifferenceSnowballMinusAvalanche))}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.monthsDifferenceSnowballMinusAvalanche > 0
                      ? `${res.monthsDifferenceSnowballMinusAvalanche} mo faster than snowball`
                      : "Same payoff month"}
                  </span>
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

      {res && activeSummary && (
        <details className="optional-details" style={{ marginTop: "18px" }}>
          <summary>
            View payoff order ({res.selectedStrategy === "avalanche" ? "Avalanche" : "Snowball"})
          </summary>
          <div className="table-scroll" style={{ marginTop: "12px" }}>
            <table className="schedule-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Account</th>
                  <th>Starting Balance</th>
                  <th>APR</th>
                  <th>Payoff Month</th>
                  <th>Total Interest</th>
                </tr>
              </thead>
              <tbody>
                {activeSummary.payoffOrder.map((row, i) => (
                  <tr key={row.id}>
                    <td>{i + 1}</td>
                    <td>{row.name}</td>
                    <td>{formatCurrency(row.initialBalance)}</td>
                    <td>{row.aprPercent.toFixed(2)}%</td>
                    <td>Month {row.payoffMonth}</td>
                    <td>{formatCurrency(row.totalInterest)}</td>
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
