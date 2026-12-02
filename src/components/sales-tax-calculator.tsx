"use client";

import { useMemo, useState } from "react";
import {
  formatCurrency,
  formatPercent,
} from "@/lib/calculators/compound-interest-calculator";
import {
  calculateSalesTax,
  type SalesTaxField,
  type SalesTaxInput,
  type SalesTaxMode,
} from "@/lib/calculators/sales-tax-calculator";

const INITIAL_INPUT: SalesTaxInput = {
  mode: "after-tax",
  beforeTaxPrice: "100",
  taxRate: "6.5",
  afterTaxPrice: "106.50",
};

const MODE_LABELS: { value: SalesTaxMode; label: string }[] = [
  { value: "after-tax", label: "After-Tax Price" },
  { value: "before-tax", label: "Before-Tax Price" },
  { value: "tax-rate", label: "Tax Rate" },
];

export function SalesTaxCalculator() {
  const [form, setForm] = useState<SalesTaxInput>(INITIAL_INPUT);

  const calc = useMemo(() => calculateSalesTax(form), [form]);

  function updateField<K extends SalesTaxField>(key: K, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: SalesTaxField): string | undefined {
    return !calc.ok && calc.field === key ? calc.error : undefined;
  }

  function handleReset() {
    setForm(INITIAL_INPUT);
  }

  const primaryLabel =
    form.mode === "after-tax"
      ? "AFTER-TAX PRICE"
      : form.mode === "before-tax"
        ? "BEFORE-TAX PRICE"
        : "SALES TAX RATE";

  const primaryValue = calc.ok
    ? form.mode === "after-tax"
      ? formatCurrency(calc.result.afterTaxPrice)
      : form.mode === "before-tax"
        ? formatCurrency(calc.result.beforeTaxPrice)
        : formatPercent(calc.result.taxRatePercent, 4)
    : "—";

  const formulaText =
    form.mode === "after-tax"
      ? "After-Tax = Before-Tax × (1 + Rate ÷ 100)"
      : form.mode === "before-tax"
        ? "Before-Tax = After-Tax ÷ (1 + Rate ÷ 100)"
        : "Tax Rate = ((After-Tax − Before-Tax) ÷ Before-Tax) × 100";

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="sales-tax-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">TAX TOOL · FORWARD &amp; REVERSE</p>
          <h2 id="sales-tax-heading">Sales tax calculation</h2>
        </div>
        <div className="calculator-card__actions">
          <span className="local-badge">
            <span aria-hidden="true">●</span> Calculated on this device
          </span>
          <button type="button" className="reset-btn" onClick={handleReset}>
            Reset defaults
          </button>
        </div>
      </div>

      <div className="mode-picker" role="group" aria-label="Solve for">
        {MODE_LABELS.map((item) => (
          <button
            key={item.value}
            type="button"
            className={`mode-picker__button${form.mode === item.value ? " is-active" : ""}`}
            aria-pressed={form.mode === item.value}
            onClick={() => setForm((prev) => ({ ...prev, mode: item.value }))}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            {form.mode !== "before-tax" && (
              <div className="field">
                <label
                  title="Pre-tax item or subtotal price ($0 to $100,000,000)."
                  htmlFor="st-beforeTaxPrice"
                >
                  Before-Tax Price ($)
                </label>
                <span className="sr-only" id="st-beforeTaxPrice-hint">
                  Pre-tax item or subtotal price ($0 to $100,000,000).
                </span>
                <div
                  className={`number-input${fieldError("beforeTaxPrice") ? " has-error" : ""}`}
                >
                  <input
                    id="st-beforeTaxPrice"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.beforeTaxPrice}
                    aria-describedby={`st-beforeTaxPrice-hint${
                      fieldError("beforeTaxPrice") ? " st-beforeTaxPrice-error" : ""
                    }`}
                    aria-invalid={fieldError("beforeTaxPrice") ? true : undefined}
                    onChange={(e) => updateField("beforeTaxPrice", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">
                    $
                  </span>
                </div>
                {fieldError("beforeTaxPrice") && (
                  <p className="field__error" id="st-beforeTaxPrice-error" role="alert">
                    {fieldError("beforeTaxPrice")}
                  </p>
                )}
              </div>
            )}

            {form.mode !== "tax-rate" && (
              <div className="field">
                <label
                  title="Combined state and local sales tax rate (0% to 100%)."
                  htmlFor="st-taxRate"
                >
                  Sales Tax Rate (%)
                </label>
                <span className="sr-only" id="st-taxRate-hint">
                  Combined state and local sales tax rate (0% to 100%).
                </span>
                <div className={`number-input${fieldError("taxRate") ? " has-error" : ""}`}>
                  <input
                    id="st-taxRate"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.taxRate}
                    aria-describedby={`st-taxRate-hint${
                      fieldError("taxRate") ? " st-taxRate-error" : ""
                    }`}
                    aria-invalid={fieldError("taxRate") ? true : undefined}
                    onChange={(e) => updateField("taxRate", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">
                    %
                  </span>
                </div>
                {fieldError("taxRate") && (
                  <p className="field__error" id="st-taxRate-error" role="alert">
                    {fieldError("taxRate")}
                  </p>
                )}
              </div>
            )}

            {form.mode !== "after-tax" && (
              <div className="field">
                <label
                  title="Total price paid including sales tax ($0 to $100,000,000)."
                  htmlFor="st-afterTaxPrice"
                >
                  After-Tax Price ($)
                </label>
                <span className="sr-only" id="st-afterTaxPrice-hint">
                  Total price paid including sales tax ($0 to $100,000,000).
                </span>
                <div
                  className={`number-input${fieldError("afterTaxPrice") ? " has-error" : ""}`}
                >
                  <input
                    id="st-afterTaxPrice"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.afterTaxPrice}
                    aria-describedby={`st-afterTaxPrice-hint${
                      fieldError("afterTaxPrice") ? " st-afterTaxPrice-error" : ""
                    }`}
                    aria-invalid={fieldError("afterTaxPrice") ? true : undefined}
                    onChange={(e) => updateField("afterTaxPrice", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">
                    $
                  </span>
                </div>
                {fieldError("afterTaxPrice") && (
                  <p className="field__error" id="st-afterTaxPrice-error" role="alert">
                    {fieldError("afterTaxPrice")}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="calculator-workbench__result">
          {calc.ok ? (
            <>
              <div
                className="answer-panel answer-panel--success"
                aria-live="polite"
                aria-atomic="true"
              >
                <p className="answer-panel__label">{primaryLabel}</p>
                <p className="answer-panel__value">{primaryValue}</p>
                <p className="answer-panel__explanation">
                  Sales tax amount: {formatCurrency(calc.result.taxAmount)} (
                  {calc.result.taxShareOfTotalPercent.toFixed(2)}% of total price).
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span> {formulaText}
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Before-Tax Price</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(calc.result.beforeTaxPrice)}
                  </strong>
                  <span className="mortgage-stat__sub">Net subtotal</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Sales Tax Amount</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(calc.result.taxAmount)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    At {formatPercent(calc.result.taxRatePercent, 4)} rate
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">After-Tax Price</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(calc.result.afterTaxPrice)}
                  </strong>
                  <span className="mortgage-stat__sub">Gross total</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">{calc.error}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
