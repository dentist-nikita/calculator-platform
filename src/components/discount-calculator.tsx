"use client";

import { useMemo, useState } from "react";
import {
  calculateDiscount,
  formatCurrency,
  formatPercent,
  type DiscountField,
  type DiscountInput,
  type DiscountType,
} from "@/lib/calculators/discount-calculator";

const INITIAL_INPUT: DiscountInput = {
  discountType: "percent",
  priceBefore: "59.99",
  discountValue: "15",
  taxRate: "0",
};

const PERCENT_PRESETS = ["10", "15", "20", "25", "50"];

export function DiscountCalculator() {
  const [form, setForm] = useState<DiscountInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateDiscount(form), [form]);

  function updateField<K extends keyof DiscountInput>(key: K, value: DiscountInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleTypeChange(nextType: DiscountType) {
    setForm((prev) => ({
      ...prev,
      discountType: nextType,
    }));
  }

  function fieldError(key: DiscountField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="discount-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">FINANCE · RETAIL &amp; PRICING</p>
          <h2 id="discount-calculator-heading">Calculate sale price &amp; savings</h2>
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

      <div className="mode-picker" role="group" aria-label="Discount type">
        <button
          type="button"
          className={`mode-picker__button${form.discountType === "percent" ? " is-active" : ""}`}
          aria-pressed={form.discountType === "percent"}
          onClick={() => handleTypeChange("percent")}
        >
          Percent Off (%)
        </button>
        <button
          type="button"
          className={`mode-picker__button${form.discountType === "fixed" ? " is-active" : ""}`}
          aria-pressed={form.discountType === "fixed"}
          onClick={() => handleTypeChange("fixed")}
        >
          Fixed Amount Off ($)
        </button>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label
                htmlFor="discount-priceBefore"
                title="Original list price before discount ($0 to $100,000,000)."
              >
                Original Price ($)
              </label>
              <span className="sr-only" id="discount-priceBefore-hint">
                Original list price before discount ($0 to $100,000,000).
              </span>
              <div className={`number-input${fieldError("priceBefore") ? " has-error" : ""}`}>
                <input
                  id="discount-priceBefore"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.priceBefore}
                  aria-describedby={`discount-priceBefore-hint${fieldError("priceBefore") ? " discount-priceBefore-error" : ""}`}
                  aria-invalid={fieldError("priceBefore") ? true : undefined}
                  onChange={(e) => updateField("priceBefore", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  $
                </span>
              </div>
              {fieldError("priceBefore") && (
                <p className="field__error" id="discount-priceBefore-error" role="alert">
                  {fieldError("priceBefore")}
                </p>
              )}
            </div>

            <div className="field">
              <div className="field__label-row">
                <label
                  htmlFor="discount-value"
                  title={
                    form.discountType === "percent"
                      ? "Discount percentage from 0% to 100%."
                      : "Fixed dollar discount up to the original price."
                  }
                >
                  {form.discountType === "percent" ? "Discount (%)" : "Discount Amount ($)"}
                </label>
                {form.discountType === "percent" && (
                  <div className="unit-toggle" role="group" aria-label="Discount percentage presets">
                    {PERCENT_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        className={`unit-toggle__btn${form.discountValue.trim() === preset ? " is-active" : ""}`}
                        aria-pressed={form.discountValue.trim() === preset}
                        onClick={() => updateField("discountValue", preset)}
                      >
                        {preset}%
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <span className="sr-only" id="discount-value-hint">
                {form.discountType === "percent"
                  ? "Enter a discount percentage between 0% and 100%."
                  : "Enter a fixed dollar amount off, up to the original price."}
              </span>
              <div className={`number-input${fieldError("discountValue") ? " has-error" : ""}`}>
                <input
                  id="discount-value"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.discountValue}
                  aria-describedby={`discount-value-hint${fieldError("discountValue") ? " discount-value-error" : ""}`}
                  aria-invalid={fieldError("discountValue") ? true : undefined}
                  onChange={(e) => updateField("discountValue", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  {form.discountType === "percent" ? "%" : "$"}
                </span>
              </div>
              {fieldError("discountValue") && (
                <p className="field__error" id="discount-value-error" role="alert">
                  {fieldError("discountValue")}
                </p>
              )}
            </div>
          </div>

          <details className="mortgage-disclosure">
            <summary>Optional sales tax (applied after discount)</summary>
            <div className="mortgage-disclosure__body">
              <div className="input-grid">
                <div className="field">
                  <label
                    htmlFor="discount-taxRate"
                    title="Optional sales tax percentage applied to the discounted price (0% to 50%)."
                  >
                    Sales Tax Rate (%)
                  </label>
                  <span className="sr-only" id="discount-taxRate-hint">
                    Optional sales tax percentage applied to the discounted price (0% to 50%).
                  </span>
                  <div className={`number-input${fieldError("taxRate") ? " has-error" : ""}`}>
                    <input
                      id="discount-taxRate"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.taxRate}
                      aria-describedby={`discount-taxRate-hint${fieldError("taxRate") ? " discount-taxRate-error" : ""}`}
                      aria-invalid={fieldError("taxRate") ? true : undefined}
                      onChange={(e) => updateField("taxRate", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      %
                    </span>
                  </div>
                  {fieldError("taxRate") && (
                    <p className="field__error" id="discount-taxRate-error" role="alert">
                      {fieldError("taxRate")}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </details>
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
                  {res.taxRate > 0 ? "FINAL TOTAL (WITH TAX)" : "PRICE AFTER DISCOUNT"}
                </p>
                <p className="answer-panel__value">
                  {formatCurrency(res.taxRate > 0 ? res.finalTotalWithTax : res.priceAfter)}
                </p>
                <p className="answer-panel__explanation">
                  You save {formatCurrency(res.savedAmount)} (
                  {formatPercent(res.effectiveDiscountPercent)} off{" "}
                  {formatCurrency(res.priceBefore)})
                  {res.taxRate > 0
                    ? ` · Discounted price: ${formatCurrency(res.priceAfter)} + ${formatCurrency(res.taxAmount)} tax`
                    : ""}
                  .
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span>{" "}
                {res.discountType === "percent"
                  ? "Sale Price = Original × (1 − Discount % ÷ 100)"
                  : "Sale Price = Original − Fixed Discount"}
                {res.taxRate > 0 ? " ; Total = Sale Price × (1 + Tax % ÷ 100)" : ""}
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">You Save</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.savedAmount)}</strong>
                  <span className="mortgage-stat__sub">
                    {formatPercent(res.effectiveDiscountPercent)} off
                  </span>
                </div>

                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Sale Price</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.priceAfter)}</strong>
                  <span className="mortgage-stat__sub">Before sales tax</span>
                </div>

                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Original Price</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(res.priceBefore)}
                  </strong>
                  <span className="mortgage-stat__sub">List price</span>
                </div>

                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Sales Tax</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.taxAmount)}</strong>
                  <span className="mortgage-stat__sub">
                    {res.taxRate > 0 ? `${res.taxRate}% of sale price` : "Optional (0%)"}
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
    </section>
  );
}
