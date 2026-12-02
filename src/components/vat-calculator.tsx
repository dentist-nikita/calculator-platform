"use client";

import { useMemo, useState } from "react";
import {
  calculateVat,
  formatCurrency,
  type VatField,
  type VatInput,
  type VatMode,
} from "@/lib/calculators/vat-calculator";

const INITIAL_INPUT: VatInput = {
  mode: "add",
  vatRate: "20",
  amount: "100",
};

export function VatCalculator() {
  const [form, setForm] = useState<VatInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateVat(form), [form]);

  function updateField<K extends VatField>(key: K, value: VatInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: VatField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="vat-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">VALUE-ADDED TAX · ADD OR REMOVE VAT</p>
          <h2 id="vat-heading">Calculate net price, VAT amount, and gross total</h2>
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

      <div className="mode-picker" role="group" aria-label="VAT calculation mode">
        {(
          [
            { id: "add", label: "Add VAT (Net → Gross)" },
            { id: "remove", label: "Remove VAT (Gross → Net)" },
          ] as { id: VatMode; label: string }[]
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
              <label
                title={
                  form.mode === "add"
                    ? "Price before value-added tax is applied."
                    : "Total price including value-added tax."
                }
                htmlFor="vat-amount"
              >
                {form.mode === "add" ? "Net Price ($)" : "Gross Price ($)"}
              </label>
              <span className="sr-only" id="vat-amount-hint">
                {form.mode === "add" ? "Net price before VAT." : "Gross price including VAT."}
              </span>
              <div className={`number-input${fieldError("amount") ? " has-error" : ""}`}>
                <input
                  id="vat-amount"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.amount}
                  aria-describedby={`vat-amount-hint${fieldError("amount") ? " vat-amount-error" : ""}`}
                  aria-invalid={fieldError("amount") ? true : undefined}
                  onChange={(e) => updateField("amount", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("amount") && (
                <p className="field__error" id="vat-amount-error" role="alert">
                  {fieldError("amount")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="VAT rate percentage (0%–100%)." htmlFor="vat-rate">
                VAT Rate (%)
              </label>
              <span className="sr-only" id="vat-rate-hint">
                Value-added tax rate percentage.
              </span>
              <div className={`number-input${fieldError("vatRate") ? " has-error" : ""}`}>
                <input
                  id="vat-rate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.vatRate}
                  aria-describedby={`vat-rate-hint${fieldError("vatRate") ? " vat-rate-error" : ""}`}
                  aria-invalid={fieldError("vatRate") ? true : undefined}
                  onChange={(e) => updateField("vatRate", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">%</span>
              </div>
              {fieldError("vatRate") && (
                <p className="field__error" id="vat-rate-error" role="alert">
                  {fieldError("vatRate")}
                </p>
              )}
            </div>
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
                  {res.mode === "add" ? "GROSS PRICE (INCL. VAT)" : "NET PRICE (EXCL. VAT)"}
                </p>
                <p className="answer-panel__value">
                  {formatCurrency(res.mode === "add" ? res.grossPrice : res.netPrice)}
                </p>
                <p className="formula-caption">
                  VAT amount: <strong>{formatCurrency(res.vatAmount)}</strong> ({res.taxShareOfGross.toFixed(2)}% of gross)
                </p>
              </>
            ) : (
              <>
                <p className="answer-panel__label">CHECK YOUR INPUT</p>
                <p className="answer-panel__error">
                  {!calculation.ok ? calculation.error : "Enter valid VAT inputs."}
                </p>
              </>
            )}
          </div>

          {res && (
            <div className="mortgage-summary-grid">
              <div className="mortgage-stat">
                <span>Net Price</span>
                <strong>{formatCurrency(res.netPrice)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>VAT Amount ({res.vatRate}%)</span>
                <strong>{formatCurrency(res.vatAmount)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Gross Price</span>
                <strong>{formatCurrency(res.grossPrice)}</strong>
              </div>
              <div className="mortgage-stat">
                <span>Tax Share of Gross</span>
                <strong>{res.taxShareOfGross.toFixed(2)}%</strong>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
