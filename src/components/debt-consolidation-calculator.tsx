"use client";

import { useMemo, useState } from "react";
import {
  calculateDebtConsolidation,
  formatCurrency,
  type ConsolidationDebtInput,
  type DebtConsolidationInput,
} from "@/lib/calculators/debt-consolidation-calculator";

const INITIAL_INPUT: DebtConsolidationInput = {
  debts: [
    { id: "1", name: "Credit card 1", balance: "10000", minPayment: "260", apr: "17.99" },
    { id: "2", name: "Credit card 2", balance: "7500", minPayment: "190", apr: "19.99" },
    { id: "3", name: "High interest debt", balance: "6500", minPayment: "180", apr: "18.99" },
  ],
  loanApr: "10.5",
  loanTermMonths: "36",
  originationFeePercent: "3",
};

export function DebtConsolidationCalculator() {
  const [form, setForm] = useState<DebtConsolidationInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateDebtConsolidation(form), [form]);

  function fieldError(key: string): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  function updateDebt(
    id: string,
    key: keyof Omit<ConsolidationDebtInput, "id">,
    value: string
  ) {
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
          balance: "3000",
          minPayment: "90",
          apr: "18",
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

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="debt-consolidation-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">CONSOLIDATION ANALYSIS · EXISTING DEBTS VS. NEW LOAN</p>
          <h2 id="debt-consolidation-heading">Compare debt consolidation savings</h2>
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

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid" style={{ marginBottom: "14px" }}>
            <div className="field">
              <label
                title="Annual interest rate offered on the new consolidation loan."
                htmlFor="dc-loanApr"
              >
                New Loan APR (%)
              </label>
              <span className="sr-only" id="dc-loanApr-hint">
                Enter the consolidation loan annual interest rate percentage.
              </span>
              <div className={`number-input${fieldError("loanApr") ? " has-error" : ""}`}>
                <input
                  id="dc-loanApr"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.loanApr}
                  aria-describedby={`dc-loanApr-hint${fieldError("loanApr") ? " dc-loanApr-error" : ""}`}
                  aria-invalid={fieldError("loanApr") ? true : undefined}
                  onChange={(e) => setForm((prev) => ({ ...prev, loanApr: e.target.value }))}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  %
                </span>
              </div>
              {fieldError("loanApr") && (
                <p className="field__error" id="dc-loanApr-error" role="alert">
                  {fieldError("loanApr")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                title="Repayment length of the consolidation loan in months."
                htmlFor="dc-loanTermMonths"
              >
                Loan Term (Months)
              </label>
              <span className="sr-only" id="dc-loanTermMonths-hint">
                Enter the consolidation loan term in whole months.
              </span>
              <div className={`number-input${fieldError("loanTermMonths") ? " has-error" : ""}`}>
                <input
                  id="dc-loanTermMonths"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.loanTermMonths}
                  aria-describedby={`dc-loanTermMonths-hint${fieldError("loanTermMonths") ? " dc-loanTermMonths-error" : ""}`}
                  aria-invalid={fieldError("loanTermMonths") ? true : undefined}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, loanTermMonths: e.target.value }))
                  }
                />
                <span className="number-input__suffix" aria-hidden="true">
                  mo
                </span>
              </div>
              {fieldError("loanTermMonths") && (
                <p className="field__error" id="dc-loanTermMonths-error" role="alert">
                  {fieldError("loanTermMonths")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                title="Upfront lender origination fee as a percentage of the loan amount."
                htmlFor="dc-originationFeePercent"
              >
                Origination Fee (%)
              </label>
              <span className="sr-only" id="dc-originationFeePercent-hint">
                Enter the lender origination fee percentage.
              </span>
              <div
                className={`number-input${fieldError("originationFeePercent") ? " has-error" : ""}`}
              >
                <input
                  id="dc-originationFeePercent"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.originationFeePercent}
                  aria-describedby={`dc-originationFeePercent-hint${fieldError("originationFeePercent") ? " dc-originationFeePercent-error" : ""}`}
                  aria-invalid={fieldError("originationFeePercent") ? true : undefined}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, originationFeePercent: e.target.value }))
                  }
                />
                <span className="number-input__suffix" aria-hidden="true">
                  %
                </span>
              </div>
              {fieldError("originationFeePercent") && (
                <p className="field__error" id="dc-originationFeePercent-error" role="alert">
                  {fieldError("originationFeePercent")}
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
                    Existing Debt #{idx + 1}
                  </legend>
                  <div className="input-grid">
                    <div className="field">
                      <label title="Account name." htmlFor={`dc-name-${debt.id}`}>
                        Account Name
                      </label>
                      <span className="sr-only" id={`dc-name-${debt.id}-hint`}>
                        Enter name for existing debt {idx + 1}.
                      </span>
                      <div className="number-input">
                        <input
                          id={`dc-name-${debt.id}`}
                          type="text"
                          maxLength={32}
                          value={debt.name}
                          aria-describedby={`dc-name-${debt.id}-hint`}
                          onChange={(e) => updateDebt(debt.id, "name", e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="field">
                      <label title="Current balance." htmlFor={`dc-bal-${debt.id}`}>
                        Balance ($)
                      </label>
                      <span className="sr-only" id={`dc-bal-${debt.id}-hint`}>
                        Enter balance in US dollars for existing debt {idx + 1}.
                      </span>
                      <div className={`number-input${balErr ? " has-error" : ""}`}>
                        <input
                          id={`dc-bal-${debt.id}`}
                          type="text"
                          inputMode="decimal"
                          maxLength={32}
                          value={debt.balance}
                          aria-describedby={`dc-bal-${debt.id}-hint${balErr ? ` dc-bal-${debt.id}-error` : ""}`}
                          aria-invalid={balErr ? true : undefined}
                          onChange={(e) => updateDebt(debt.id, "balance", e.target.value)}
                        />
                        <span className="number-input__suffix" aria-hidden="true">
                          $
                        </span>
                      </div>
                      {balErr && (
                        <p className="field__error" id={`dc-bal-${debt.id}-error`} role="alert">
                          {balErr}
                        </p>
                      )}
                    </div>

                    <div className="field">
                      <label title="Current monthly payment." htmlFor={`dc-min-${debt.id}`}>
                        Monthly Payment ($)
                      </label>
                      <span className="sr-only" id={`dc-min-${debt.id}-hint`}>
                        Enter monthly payment in US dollars for existing debt {idx + 1}.
                      </span>
                      <div className={`number-input${minErr ? " has-error" : ""}`}>
                        <input
                          id={`dc-min-${debt.id}`}
                          type="text"
                          inputMode="decimal"
                          maxLength={32}
                          value={debt.minPayment}
                          aria-describedby={`dc-min-${debt.id}-hint${minErr ? ` dc-min-${debt.id}-error` : ""}`}
                          aria-invalid={minErr ? true : undefined}
                          onChange={(e) => updateDebt(debt.id, "minPayment", e.target.value)}
                        />
                        <span className="number-input__suffix" aria-hidden="true">
                          $
                        </span>
                      </div>
                      {minErr && (
                        <p className="field__error" id={`dc-min-${debt.id}-error`} role="alert">
                          {minErr}
                        </p>
                      )}
                    </div>

                    <div className="field">
                      <label title="Current APR." htmlFor={`dc-apr-${debt.id}`}>
                        APR (%)
                      </label>
                      <span className="sr-only" id={`dc-apr-${debt.id}-hint`}>
                        Enter APR percentage for existing debt {idx + 1}.
                      </span>
                      <div className={`number-input${aprErr ? " has-error" : ""}`}>
                        <input
                          id={`dc-apr-${debt.id}`}
                          type="text"
                          inputMode="decimal"
                          maxLength={32}
                          value={debt.apr}
                          aria-describedby={`dc-apr-${debt.id}-hint${aprErr ? ` dc-apr-${debt.id}-error` : ""}`}
                          aria-invalid={aprErr ? true : undefined}
                          onChange={(e) => updateDebt(debt.id, "apr", e.target.value)}
                        />
                        <span className="number-input__suffix" aria-hidden="true">
                          %
                        </span>
                      </div>
                      {aprErr && (
                        <p className="field__error" id={`dc-apr-${debt.id}-error`} role="alert">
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
          {res ? (
            <>
              <div
                className="answer-panel answer-panel--success"
                aria-live="polite"
                aria-atomic="true"
              >
                <p className="answer-panel__label">
                  {res.isRecommendedByCost
                    ? "NET TOTAL SAVINGS AFTER FEE"
                    : "NET TOTAL COST DIFFERENCE"}
                </p>
                <p className="answer-panel__value">
                  {res.totalInterestAndFeeSavings >= 0
                    ? formatCurrency(res.totalInterestAndFeeSavings)
                    : `−${formatCurrency(Math.abs(res.totalInterestAndFeeSavings))}`}
                </p>
                <p className="answer-panel__explanation">
                  {res.isRecommendedByCost
                    ? `Consolidating saves ${formatCurrency(res.totalInterestAndFeeSavings)} overall (including ${formatCurrency(res.originationFeeAmount)} fee) with a ${formatCurrency(res.consolidatedMonthlyPayment)}/mo payment.`
                    : `Keeping your current payments costs ${formatCurrency(Math.abs(res.totalInterestAndFeeSavings))} less than this consolidation loan after fees.`}
                </p>
              </div>
              <p className="formula-caption">
                <span>Real APR</span> {res.realAprPercent.toFixed(2)}% effective APR including{" "}
                {res.originationFeePercent.toFixed(2)}% origination fee
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Existing Debts</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(res.existingTotalMonthlyPayment)}/mo
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.existingWeightedAprPercent.toFixed(2)}% avg APR · {res.existingPayoffMonths} mo
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Consolidated Loan</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(res.consolidatedMonthlyPayment)}/mo
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.loanAprPercent.toFixed(2)}% note APR · {res.loanTermMonths} mo
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Origination Fee</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(res.originationFeeAmount)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    Total cost: {formatCurrency(res.consolidatedTotalCost)}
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
    </section>
  );
}
