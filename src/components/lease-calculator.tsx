"use client";

import { useMemo, useState } from "react";
import {
  calculateLease,
  formatCurrency,
  type LeaseField,
  type LeaseInput,
  type LeaseMode,
} from "@/lib/calculators/lease-calculator";

const INITIAL_INPUT: LeaseInput = {
  mode: "payment",
  assetValue: "20000",
  residualValue: "8000",
  leaseTermYears: "3",
  leaseTermMonths: "0",
  interestRate: "6",
  monthlyPayment: "405.06",
};

export function LeaseCalculator() {
  const [form, setForm] = useState<LeaseInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateLease(form), [form]);

  function updateField<K extends LeaseField>(key: K, value: LeaseInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: LeaseField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="lease-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">ASSET &amp; EQUIPMENT LEASING · PAYMENT OR IMPLIED APR</p>
          <h2 id="lease-heading">Calculate lease payment or implied interest rate</h2>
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

      <div className="mode-picker" role="group" aria-label="Lease calculation mode">
        {(
          [
            { id: "payment", label: "Find Monthly Payment" },
            { id: "rate", label: "Find Implied Rate (APR)" },
          ] as { id: LeaseMode; label: string }[]
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            className={form.mode === m.id ? "is-active" : ""}
            aria-pressed={form.mode === m.id}
            onClick={() => updateField("mode", m.id)}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label title="Capitalized value or purchase price of the leased asset." htmlFor="lease-assetValue">
                Asset Value ($)
              </label>
              <span className="sr-only" id="lease-assetValue-hint">
                Asset value in US dollars.
              </span>
              <div className={`number-input${fieldError("assetValue") ? " has-error" : ""}`}>
                <input
                  id="lease-assetValue"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.assetValue}
                  aria-describedby={`lease-assetValue-hint${fieldError("assetValue") ? " lease-assetValue-error" : ""}`}
                  aria-invalid={fieldError("assetValue") ? true : undefined}
                  onChange={(e) => updateField("assetValue", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("assetValue") && (
                <p className="field__error" id="lease-assetValue-error" role="alert">
                  {fieldError("assetValue")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Expected value of the asset at the end of the lease term." htmlFor="lease-residualValue">
                Residual Value ($)
              </label>
              <span className="sr-only" id="lease-residualValue-hint">
                End-of-lease residual value in US dollars.
              </span>
              <div className={`number-input${fieldError("residualValue") ? " has-error" : ""}`}>
                <input
                  id="lease-residualValue"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.residualValue}
                  aria-describedby={`lease-residualValue-hint${fieldError("residualValue") ? " lease-residualValue-error" : ""}`}
                  aria-invalid={fieldError("residualValue") ? true : undefined}
                  onChange={(e) => updateField("residualValue", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("residualValue") && (
                <p className="field__error" id="lease-residualValue-error" role="alert">
                  {fieldError("residualValue")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Lease term in whole years (0–30)." htmlFor="lease-leaseTermYears">
                Lease Term (Years)
              </label>
              <span className="sr-only" id="lease-leaseTermYears-hint">
                Lease term whole years.
              </span>
              <div className={`number-input${fieldError("leaseTermYears") ? " has-error" : ""}`}>
                <input
                  id="lease-leaseTermYears"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.leaseTermYears}
                  aria-describedby={`lease-leaseTermYears-hint${fieldError("leaseTermYears") ? " lease-leaseTermYears-error" : ""}`}
                  aria-invalid={fieldError("leaseTermYears") ? true : undefined}
                  onChange={(e) => updateField("leaseTermYears", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yr</span>
              </div>
              {fieldError("leaseTermYears") && (
                <p className="field__error" id="lease-leaseTermYears-error" role="alert">
                  {fieldError("leaseTermYears")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Additional lease term months (0–11)." htmlFor="lease-leaseTermMonths">
                Additional Months
              </label>
              <span className="sr-only" id="lease-leaseTermMonths-hint">
                Additional lease months from 0 to 11.
              </span>
              <div className={`number-input${fieldError("leaseTermMonths") ? " has-error" : ""}`}>
                <input
                  id="lease-leaseTermMonths"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.leaseTermMonths}
                  aria-describedby={`lease-leaseTermMonths-hint${fieldError("leaseTermMonths") ? " lease-leaseTermMonths-error" : ""}`}
                  aria-invalid={fieldError("leaseTermMonths") ? true : undefined}
                  onChange={(e) => updateField("leaseTermMonths", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">mo</span>
              </div>
              {fieldError("leaseTermMonths") && (
                <p className="field__error" id="lease-leaseTermMonths-error" role="alert">
                  {fieldError("leaseTermMonths")}
                </p>
              )}
            </div>

            {form.mode === "payment" ? (
              <div className="field">
                <label title="Annual lease interest rate (APR %)." htmlFor="lease-interestRate">
                  Interest Rate (APR %)
                </label>
                <span className="sr-only" id="lease-interestRate-hint">
                  Annual interest rate percentage.
                </span>
                <div className={`number-input${fieldError("interestRate") ? " has-error" : ""}`}>
                  <input
                    id="lease-interestRate"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.interestRate}
                    aria-describedby={`lease-interestRate-hint${fieldError("interestRate") ? " lease-interestRate-error" : ""}`}
                    aria-invalid={fieldError("interestRate") ? true : undefined}
                    onChange={(e) => updateField("interestRate", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("interestRate") && (
                  <p className="field__error" id="lease-interestRate-error" role="alert">
                    {fieldError("interestRate")}
                  </p>
                )}
              </div>
            ) : (
              <div className="field">
                <label title="Quoted monthly lease payment ($)." htmlFor="lease-monthlyPayment">
                  Monthly Payment ($)
                </label>
                <span className="sr-only" id="lease-monthlyPayment-hint">
                  Monthly lease payment in US dollars.
                </span>
                <div className={`number-input${fieldError("monthlyPayment") ? " has-error" : ""}`}>
                  <input
                    id="lease-monthlyPayment"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.monthlyPayment}
                    aria-describedby={`lease-monthlyPayment-hint${fieldError("monthlyPayment") ? " lease-monthlyPayment-error" : ""}`}
                    aria-invalid={fieldError("monthlyPayment") ? true : undefined}
                    onChange={(e) => updateField("monthlyPayment", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$/mo</span>
                </div>
                {fieldError("monthlyPayment") && (
                  <p className="field__error" id="lease-monthlyPayment-error" role="alert">
                    {fieldError("monthlyPayment")}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="calculator-workbench__result">
          <div
            className={`answer-panel${res ? " answer-panel--success" : ""}`}
            aria-live="polite"
            aria-atomic="true"
          >
            {res ? (
              <>
                <p className="answer-panel__label">
                  {res.mode === "payment" ? "MONTHLY LEASE PAYMENT" : "IMPLIED INTEREST RATE (APR)"}
                </p>
                <p className="answer-panel__value">
                  {res.mode === "payment"
                    ? formatCurrency(res.monthlyPayment)
                    : `${res.interestRateApr.toFixed(2)}%`}
                </p>
                <p className="formula-caption">
                  Money factor: <strong>{res.moneyFactor.toFixed(5)}</strong> · Total lease term:{" "}
                  <strong>{res.leaseTermMonths} mo</strong>
                </p>
              </>
            ) : (
              <>
                <p className="answer-panel__label">CHECK YOUR INPUT</p>
                <p className="answer-panel__error">
                  {!calculation.ok ? calculation.error : "Enter valid lease inputs."}
                </p>
              </>
            )}
          </div>

          {res && (
            <div className="mortgage-summary-grid">
              <div className="mortgage-stat">
                <span>Total Depreciation</span>
                <strong>{formatCurrency(res.totalDepreciation)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Total Interest Charge</span>
                <strong>{formatCurrency(res.totalInterestCharge)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Total Lease Payments</span>
                <strong>{formatCurrency(res.totalLeasePayments)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>{res.mode === "payment" ? "APR / Money Factor" : "Monthly Payment"}</span>
                <strong>
                  {res.mode === "payment"
                    ? `${res.interestRateApr.toFixed(2)}%`
                    : formatCurrency(res.monthlyPayment)}
                </strong>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
