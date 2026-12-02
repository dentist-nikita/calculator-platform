"use client";

import { useMemo, useState } from "react";
import {
  calculateDownPayment,
  formatCurrency,
  formatCurrencyCents,
  type ClosingCostUnit,
  type DownPaymentField,
  type DownPaymentInput,
  type DownPaymentMode,
} from "@/lib/calculators/down-payment-calculator";

const INITIAL_INPUT: DownPaymentInput = {
  mode: "from-cash",
  upfrontCash: "100000",
  homePrice: "500000",
  downPaymentPercent: "20",
  includeClosingCosts: true,
  closingCosts: "3",
  closingCostUnit: "percent",
  interestRate: "7.125",
  loanTermYears: "30",
};

export function DownPaymentCalculator() {
  const [form, setForm] = useState<DownPaymentInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateDownPayment(form), [form]);

  function updateField<K extends DownPaymentField>(key: K, value: DownPaymentInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: DownPaymentField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  const primaryLabel =
    form.mode === "from-cash"
      ? "AFFORDABLE HOME PRICE"
      : form.mode === "from-price"
      ? "UPFRONT CASH NEEDED"
      : "DOWN PAYMENT PERCENTAGE";

  const primaryValue = res
    ? form.mode === "from-cash"
      ? formatCurrency(res.homePrice)
      : form.mode === "from-price"
      ? formatCurrency(res.upfrontCashNeeded)
      : `${res.downPaymentPercent.toFixed(1)}%`
    : "—";

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="dp-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">DOWN PAYMENT · CLOSING COSTS · MONTHLY P&amp;I</p>
          <h2 id="dp-calculator-heading">Choose what you want to solve for</h2>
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

      <div className="mode-picker" role="group" aria-label="Down payment calculation mode" style={{ marginBottom: "1rem" }}>
        <button
          type="button"
          className={`mode-picker__btn${form.mode === "from-cash" ? " is-active" : ""}`}
          aria-pressed={form.mode === "from-cash"}
          onClick={() => updateField("mode", "from-cash" as DownPaymentMode)}
        >
          Use Upfront Cash
        </button>
        <button
          type="button"
          className={`mode-picker__btn${form.mode === "from-price" ? " is-active" : ""}`}
          aria-pressed={form.mode === "from-price"}
          onClick={() => updateField("mode", "from-price" as DownPaymentMode)}
        >
          Use Home Price
        </button>
        <button
          type="button"
          className={`mode-picker__btn${form.mode === "from-both" ? " is-active" : ""}`}
          aria-pressed={form.mode === "from-both"}
          onClick={() => updateField("mode", "from-both" as DownPaymentMode)}
        >
          Find Down Payment %
        </button>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            {(form.mode === "from-cash" || form.mode === "from-both") && (
              <div className="field">
                <label title="Total cash available for down payment and closing costs." htmlFor="dp-cash">
                  Upfront Cash Available ($)
                </label>
                <span className="sr-only" id="dp-cash-hint">
                  Total cash available for down payment and closing costs in dollars.
                </span>
                <div className={`number-input${fieldError("upfrontCash") ? " has-error" : ""}`}>
                  <input
                    id="dp-cash"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.upfrontCash}
                    aria-describedby={`dp-cash-hint${fieldError("upfrontCash") ? " dp-cash-error" : ""}`}
                    aria-invalid={fieldError("upfrontCash") ? true : undefined}
                    onChange={(e) => updateField("upfrontCash", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("upfrontCash") && (
                  <p className="field__error" id="dp-cash-error" role="alert">
                    {fieldError("upfrontCash")}
                  </p>
                )}
              </div>
            )}

            {(form.mode === "from-price" || form.mode === "from-both") && (
              <div className="field">
                <label title="Target home purchase price." htmlFor="dp-price">
                  Home Price ($)
                </label>
                <span className="sr-only" id="dp-price-hint">
                  Target home purchase price in US dollars.
                </span>
                <div className={`number-input${fieldError("homePrice") ? " has-error" : ""}`}>
                  <input
                    id="dp-price"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.homePrice}
                    aria-describedby={`dp-price-hint${fieldError("homePrice") ? " dp-price-error" : ""}`}
                    aria-invalid={fieldError("homePrice") ? true : undefined}
                    onChange={(e) => updateField("homePrice", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("homePrice") && (
                  <p className="field__error" id="dp-price-error" role="alert">
                    {fieldError("homePrice")}
                  </p>
                )}
              </div>
            )}

            {(form.mode === "from-cash" || form.mode === "from-price") && (
              <div className="field">
                <label title="Target down payment percentage (20% avoids conventional PMI)." htmlFor="dp-pct">
                  Down Payment (%)
                </label>
                <span className="sr-only" id="dp-pct-hint">
                  Down payment percentage of home purchase price.
                </span>
                <div className={`number-input${fieldError("downPaymentPercent") ? " has-error" : ""}`}>
                  <input
                    id="dp-pct"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.downPaymentPercent}
                    aria-describedby={`dp-pct-hint${fieldError("downPaymentPercent") ? " dp-pct-error" : ""}`}
                    aria-invalid={fieldError("downPaymentPercent") ? true : undefined}
                    onChange={(e) => updateField("downPaymentPercent", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("downPaymentPercent") && (
                  <p className="field__error" id="dp-pct-error" role="alert">
                    {fieldError("downPaymentPercent")}
                  </p>
                )}
              </div>
            )}

            <div className="field field--full">
              <label className="checkbox-label" htmlFor="dp-include-closing">
                <input
                  id="dp-include-closing"
                  type="checkbox"
                  checked={form.includeClosingCosts}
                  onChange={(e) => updateField("includeClosingCosts", e.target.checked)}
                />
                <span>Include estimated closing costs (typically 2%–5%)</span>
              </label>
            </div>

            {form.includeClosingCosts && (
              <div className="field">
                <div className="field__label-row">
                  <label title="Estimated buyer closing costs (% of home price or flat $)." htmlFor="dp-closing">
                    Closing Costs
                  </label>
                  <div className="unit-toggle" role="group" aria-label="Closing cost unit">
                    <button
                      type="button"
                      className={`unit-toggle__btn${form.closingCostUnit === "percent" ? " is-active" : ""}`}
                      aria-pressed={form.closingCostUnit === "percent"}
                      onClick={() => updateField("closingCostUnit", "percent" as ClosingCostUnit)}
                    >
                      %
                    </button>
                    <button
                      type="button"
                      className={`unit-toggle__btn${form.closingCostUnit === "amount" ? " is-active" : ""}`}
                      aria-pressed={form.closingCostUnit === "amount"}
                      onClick={() => updateField("closingCostUnit", "amount" as ClosingCostUnit)}
                    >
                      $
                    </button>
                  </div>
                </div>
                <span className="sr-only" id="dp-closing-hint">
                  Estimated closing costs as a percentage of home price or flat dollar amount.
                </span>
                <div className={`number-input${fieldError("closingCosts") ? " has-error" : ""}`}>
                  <input
                    id="dp-closing"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.closingCosts}
                    aria-describedby={`dp-closing-hint${fieldError("closingCosts") ? " dp-closing-error" : ""}`}
                    aria-invalid={fieldError("closingCosts") ? true : undefined}
                    onChange={(e) => updateField("closingCosts", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">
                    {form.closingCostUnit === "percent" ? "%" : "$"}
                  </span>
                </div>
                {fieldError("closingCosts") && (
                  <p className="field__error" id="dp-closing-error" role="alert">
                    {fieldError("closingCosts")}
                  </p>
                )}
              </div>
            )}
          </div>

          <details className="advanced-options">
            <summary>Optional mortgage rate &amp; term for monthly P&amp;I estimate</summary>
            <div className="input-grid" style={{ marginTop: "0.75rem" }}>
              <div className="field">
                <label title="Estimated mortgage annual interest rate." htmlFor="dp-rate">
                  Interest Rate (%)
                </label>
                <span className="sr-only" id="dp-rate-hint">
                  Annual mortgage interest rate percentage.
                </span>
                <div className={`number-input${fieldError("interestRate") ? " has-error" : ""}`}>
                  <input
                    id="dp-rate"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.interestRate}
                    aria-describedby={`dp-rate-hint${fieldError("interestRate") ? " dp-rate-error" : ""}`}
                    aria-invalid={fieldError("interestRate") ? true : undefined}
                    onChange={(e) => updateField("interestRate", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("interestRate") && (
                  <p className="field__error" id="dp-rate-error" role="alert">
                    {fieldError("interestRate")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Mortgage loan term in years (e.g., 30 or 15)." htmlFor="dp-term">
                  Loan Term (Years)
                </label>
                <span className="sr-only" id="dp-term-hint">
                  Mortgage repayment term in whole years.
                </span>
                <div className={`number-input${fieldError("loanTermYears") ? " has-error" : ""}`}>
                  <input
                    id="dp-term"
                    type="text"
                    inputMode="numeric"
                    maxLength={32}
                    value={form.loanTermYears}
                    aria-describedby={`dp-term-hint${fieldError("loanTermYears") ? " dp-term-error" : ""}`}
                    aria-invalid={fieldError("loanTermYears") ? true : undefined}
                    onChange={(e) => updateField("loanTermYears", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">yrs</span>
                </div>
                {fieldError("loanTermYears") && (
                  <p className="field__error" id="dp-term-error" role="alert">
                    {fieldError("loanTermYears")}
                  </p>
                )}
              </div>
            </div>
          </details>
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div className="answer-panel answer-panel--success" aria-live="polite" aria-atomic="true">
                <p className="answer-panel__label">{primaryLabel}</p>
                <p className="answer-panel__value">{primaryValue}</p>
                <p className="answer-panel__explanation">
                  Down payment {formatCurrency(res.downPaymentAmount)} (
                  {res.downPaymentPercent.toFixed(1)}%) + Closing costs{" "}
                  {formatCurrency(res.closingCostAmount)}.
                </p>
              </div>

              <div className="mortgage-summary-grid">
                <div className="mortgage-stat">
                  <span>Home Price</span>
                  <strong>{formatCurrency(res.homePrice)}</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Loan Amount ({res.ltvPercent.toFixed(1)}% LTV)</span>
                  <strong>{formatCurrency(res.loanAmount)}</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Total Upfront Cash</span>
                  <strong>{formatCurrency(res.upfrontCashNeeded)}</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Est. Monthly P&amp;I</span>
                  <strong>{formatCurrencyCents(res.monthlyPI)}/mo</strong>
                </div>
              </div>

              <p className="formula-caption">
                {res.pmiLikelyRequired
                  ? "Down payment is under 20% — conventional loans typically require Private Mortgage Insurance (PMI)."
                  : "Down payment is 20% or higher — avoids conventional Private Mortgage Insurance (PMI)."}
              </p>
              <p className="mortgage-disclosure">
                Monthly P&amp;I excludes property taxes, homeowners insurance, HOA dues, and PMI.
              </p>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid down payment inputs."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
