"use client";

import { useMemo, useState } from "react";
import {
  calculateAutoLease,
  formatCurrency,
  type AutoLeaseField,
  type AutoLeaseInput,
  type AutoLeaseMode,
  type LeaseRateType,
  type ResidualUnit,
} from "@/lib/calculators/auto-lease-calculator";

const INITIAL_INPUT: AutoLeaseInput = {
  mode: "payment",
  autoPrice: "50000",
  targetMonthlyPayment: "600",
  leaseTermMonths: "36",
  rateType: "money-factor",
  rateValue: "0.00208",
  downPayment: "10000",
  tradeInValue: "0",
  salesTaxRate: "7",
  residualValue: "24000",
  residualUnit: "amount",
};

export function AutoLeaseCalculator() {
  const [form, setForm] = useState<AutoLeaseInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateAutoLease(form), [form]);

  function updateField<K extends AutoLeaseField>(key: K, value: AutoLeaseInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: AutoLeaseField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="lease-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">DEPRECIATION + FINANCE CHARGE + TAX</p>
          <h2 id="lease-calculator-heading">Calculate monthly lease payment or target price</h2>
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

      <div className="mode-picker" role="group" aria-label="Auto lease calculation mode" style={{ marginBottom: "1rem" }}>
        <button
          type="button"
          className={`mode-picker__btn${form.mode === "payment" ? " is-active" : ""}`}
          aria-pressed={form.mode === "payment"}
          onClick={() => updateField("mode", "payment" as AutoLeaseMode)}
        >
          Monthly Payment
        </button>
        <button
          type="button"
          className={`mode-picker__btn${form.mode === "price" ? " is-active" : ""}`}
          aria-pressed={form.mode === "price"}
          onClick={() => updateField("mode", "price" as AutoLeaseMode)}
        >
          Max Auto Price
        </button>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            {form.mode === "payment" ? (
              <div className="field">
                <label title="Negotiated vehicle capitalized cost (price)." htmlFor="lease-price">
                  Auto Price ($)
                </label>
                <span className="sr-only" id="lease-price-hint">
                  Negotiated vehicle price in US dollars.
                </span>
                <div className={`number-input${fieldError("autoPrice") ? " has-error" : ""}`}>
                  <input
                    id="lease-price"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.autoPrice}
                    aria-describedby={`lease-price-hint${fieldError("autoPrice") ? " lease-price-error" : ""}`}
                    aria-invalid={fieldError("autoPrice") ? true : undefined}
                    onChange={(e) => updateField("autoPrice", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("autoPrice") && (
                  <p className="field__error" id="lease-price-error" role="alert">
                    {fieldError("autoPrice")}
                  </p>
                )}
              </div>
            ) : (
              <div className="field">
                <label title="Target total monthly lease payment including tax." htmlFor="lease-target">
                  Target Monthly Payment ($)
                </label>
                <span className="sr-only" id="lease-target-hint">
                  Target monthly lease payment including sales tax.
                </span>
                <div className={`number-input${fieldError("targetMonthlyPayment") ? " has-error" : ""}`}>
                  <input
                    id="lease-target"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.targetMonthlyPayment}
                    aria-describedby={`lease-target-hint${fieldError("targetMonthlyPayment") ? " lease-target-error" : ""}`}
                    aria-invalid={fieldError("targetMonthlyPayment") ? true : undefined}
                    onChange={(e) => updateField("targetMonthlyPayment", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("targetMonthlyPayment") && (
                  <p className="field__error" id="lease-target-error" role="alert">
                    {fieldError("targetMonthlyPayment")}
                  </p>
                )}
              </div>
            )}

            <div className="field">
              <label title="Lease duration in months (typically 24, 36, or 48)." htmlFor="lease-term">
                Lease Term (Months)
              </label>
              <span className="sr-only" id="lease-term-hint">
                Lease term in whole months, between 1 and 120.
              </span>
              <div className={`number-input${fieldError("leaseTermMonths") ? " has-error" : ""}`}>
                <input
                  id="lease-term"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.leaseTermMonths}
                  aria-describedby={`lease-term-hint${fieldError("leaseTermMonths") ? " lease-term-error" : ""}`}
                  aria-invalid={fieldError("leaseTermMonths") ? true : undefined}
                  onChange={(e) => updateField("leaseTermMonths", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">mos</span>
              </div>
              {fieldError("leaseTermMonths") && (
                <p className="field__error" id="lease-term-error" role="alert">
                  {fieldError("leaseTermMonths")}
                </p>
              )}
            </div>

            <div className="field">
              <div className="field__label-row">
                <label title="Money factor (e.g. 0.00208) or equivalent APR % (APR = MF × 2400)." htmlFor="lease-rate">
                  {form.rateType === "money-factor" ? "Money Factor" : "Interest Rate (%)"}
                </label>
                <div className="unit-toggle" role="group" aria-label="Lease rate type">
                  <button
                    type="button"
                    className={`unit-toggle__btn${form.rateType === "money-factor" ? " is-active" : ""}`}
                    aria-pressed={form.rateType === "money-factor"}
                    onClick={() => {
                      if (form.rateType !== "money-factor") {
                        const num = Number(form.rateValue);
                        const converted = Number.isFinite(num) ? (num / 2400).toFixed(5) : "0.00208";
                        setForm((prev) => ({
                          ...prev,
                          rateType: "money-factor" as LeaseRateType,
                          rateValue: converted,
                        }));
                      }
                    }}
                  >
                    MF
                  </button>
                  <button
                    type="button"
                    className={`unit-toggle__btn${form.rateType === "apr" ? " is-active" : ""}`}
                    aria-pressed={form.rateType === "apr"}
                    onClick={() => {
                      if (form.rateType !== "apr") {
                        const num = Number(form.rateValue);
                        const converted = Number.isFinite(num) ? (num * 2400).toFixed(2) : "5.00";
                        setForm((prev) => ({
                          ...prev,
                          rateType: "apr" as LeaseRateType,
                          rateValue: converted,
                        }));
                      }
                    }}
                  >
                    APR %
                  </button>
                </div>
              </div>
              <span className="sr-only" id="lease-rate-hint">
                Lease money factor or equivalent annual percentage rate.
              </span>
              <div className={`number-input${fieldError("rateValue") ? " has-error" : ""}`}>
                <input
                  id="lease-rate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.rateValue}
                  aria-describedby={`lease-rate-hint${fieldError("rateValue") ? " lease-rate-error" : ""}`}
                  aria-invalid={fieldError("rateValue") ? true : undefined}
                  onChange={(e) => updateField("rateValue", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  {form.rateType === "apr" ? "%" : "MF"}
                </span>
              </div>
              {fieldError("rateValue") && (
                <p className="field__error" id="lease-rate-error" role="alert">
                  {fieldError("rateValue")}
                </p>
              )}
            </div>

            <div className="field">
              <div className="field__label-row">
                <label title="Vehicle's projected wholesale value at lease end." htmlFor="lease-residual">
                  Residual Value
                </label>
                <div className="unit-toggle" role="group" aria-label="Residual value unit">
                  <button
                    type="button"
                    className={`unit-toggle__btn${form.residualUnit === "amount" ? " is-active" : ""}`}
                    aria-pressed={form.residualUnit === "amount"}
                    onClick={() => updateField("residualUnit", "amount" as ResidualUnit)}
                  >
                    $
                  </button>
                  <button
                    type="button"
                    className={`unit-toggle__btn${form.residualUnit === "percent" ? " is-active" : ""}`}
                    aria-pressed={form.residualUnit === "percent"}
                    onClick={() => updateField("residualUnit", "percent" as ResidualUnit)}
                  >
                    %
                  </button>
                </div>
              </div>
              <span className="sr-only" id="lease-residual-hint">
                Residual value at lease end in dollars or percentage of auto price.
              </span>
              <div className={`number-input${fieldError("residualValue") ? " has-error" : ""}`}>
                <input
                  id="lease-residual"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.residualValue}
                  aria-describedby={`lease-residual-hint${fieldError("residualValue") ? " lease-residual-error" : ""}`}
                  aria-invalid={fieldError("residualValue") ? true : undefined}
                  onChange={(e) => updateField("residualValue", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  {form.residualUnit === "percent" ? "%" : "$"}
                </span>
              </div>
              {fieldError("residualValue") && (
                <p className="field__error" id="lease-residual-error" role="alert">
                  {fieldError("residualValue")}
                </p>
              )}
            </div>
          </div>

          <details className="advanced-options">
            <summary>Down payment, trade-in &amp; sales tax</summary>
            <div className="input-grid" style={{ marginTop: "0.75rem" }}>
              <div className="field">
                <label title="Upfront cash capitalized cost reduction." htmlFor="lease-down">
                  Down Payment ($)
                </label>
                <span className="sr-only" id="lease-down-hint">
                  Cash down payment in dollars.
                </span>
                <div className={`number-input${fieldError("downPayment") ? " has-error" : ""}`}>
                  <input
                    id="lease-down"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.downPayment}
                    aria-describedby={`lease-down-hint${fieldError("downPayment") ? " lease-down-error" : ""}`}
                    aria-invalid={fieldError("downPayment") ? true : undefined}
                    onChange={(e) => updateField("downPayment", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("downPayment") && (
                  <p className="field__error" id="lease-down-error" role="alert">
                    {fieldError("downPayment")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Trade-in vehicle value applied as cap cost reduction." htmlFor="lease-trade">
                  Trade-in Value ($)
                </label>
                <span className="sr-only" id="lease-trade-hint">
                  Trade-in allowance in dollars.
                </span>
                <div className={`number-input${fieldError("tradeInValue") ? " has-error" : ""}`}>
                  <input
                    id="lease-trade"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.tradeInValue}
                    aria-describedby={`lease-trade-hint${fieldError("tradeInValue") ? " lease-trade-error" : ""}`}
                    aria-invalid={fieldError("tradeInValue") ? true : undefined}
                    onChange={(e) => updateField("tradeInValue", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("tradeInValue") && (
                  <p className="field__error" id="lease-trade-error" role="alert">
                    {fieldError("tradeInValue")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Sales tax rate applied to monthly lease payments." htmlFor="lease-tax">
                  Sales Tax (%)
                </label>
                <span className="sr-only" id="lease-tax-hint">
                  Monthly lease sales tax rate percentage.
                </span>
                <div className={`number-input${fieldError("salesTaxRate") ? " has-error" : ""}`}>
                  <input
                    id="lease-tax"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.salesTaxRate}
                    aria-describedby={`lease-tax-hint${fieldError("salesTaxRate") ? " lease-tax-error" : ""}`}
                    aria-invalid={fieldError("salesTaxRate") ? true : undefined}
                    onChange={(e) => updateField("salesTaxRate", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("salesTaxRate") && (
                  <p className="field__error" id="lease-tax-error" role="alert">
                    {fieldError("salesTaxRate")}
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
                <p className="answer-panel__label">
                  {form.mode === "payment" ? "TOTAL MONTHLY LEASE PAYMENT" : "ESTIMATED MAX AUTO PRICE"}
                </p>
                <p className="answer-panel__value">
                  {form.mode === "payment"
                    ? `${formatCurrency(res.totalMonthlyPayment)}/mo`
                    : formatCurrency(res.autoPrice)}
                </p>
                <p className="answer-panel__explanation">
                  Depreciation {formatCurrency(res.monthlyDepreciation)} + Finance{" "}
                  {formatCurrency(res.monthlyFinanceCharge)} + Tax{" "}
                  {formatCurrency(res.monthlySalesTax)} ={" "}
                  {formatCurrency(res.totalMonthlyPayment)}/mo.
                </p>
              </div>

              <div className="mortgage-summary-grid">
                <div className="mortgage-stat">
                  <span>Adjusted Cap Cost</span>
                  <strong>{formatCurrency(res.adjustedCapCost)}</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Residual ({res.residualPercent.toFixed(1)}%)</span>
                  <strong>{formatCurrency(res.residualValue)}</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Total Lease Payments</span>
                  <strong>{formatCurrency(res.totalLeasePayments)}</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Total Lease Cost</span>
                  <strong>{formatCurrency(res.totalLeaseCost)}</strong>
                </div>
              </div>

              <p className="formula-caption">
                Money Factor {res.moneyFactor.toFixed(5)} ≈ {res.equivalentApr.toFixed(2)}% APR ·
                Total Finance Charge {formatCurrency(res.totalFinanceCharge)}.
              </p>
              <p className="mortgage-disclosure">
                Excludes dealer acquisition, disposition, registration, and excess-mileage fees.
              </p>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid auto lease inputs."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
