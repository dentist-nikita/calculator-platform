"use client";

import { useMemo, useState } from "react";
import {
  calculateTip,
  formatCurrency,
  type TipField,
  type TipInput,
} from "@/lib/calculators/tip";

const INITIAL_INPUT: TipInput = {
  billAmount: "55",
  tipPercent: "15",
  splitCount: "1",
  excludeTaxFromTip: false,
  taxAmount: "0",
};

const TIP_PRESETS = ["10", "15", "18", "20", "25"];

export function TipCalculator() {
  const [form, setForm] = useState<TipInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateTip(form), [form]);

  function updateField<K extends keyof TipInput>(key: K, value: TipInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: TipField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="tip-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">EVERYDAY UTILITY · SHARED BILLS</p>
          <h2 id="tip-calculator-heading">Enter bill, tip &amp; split</h2>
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
          <div className="input-grid">
        <div className="field">
          <label title="Total bill amount before tip ($0 to $1,000,000)." htmlFor="tip-billAmount">Bill Amount ($)</label>
          <span className="sr-only" id="tip-billAmount-hint">
            Total bill amount before tip ($0 to $1,000,000).
          </span>
          <div className={`number-input${fieldError("billAmount") ? " has-error" : ""}`}>
            <input
              id="tip-billAmount"
              type="text"
              inputMode="decimal"
              maxLength={32}
              value={form.billAmount}
              aria-describedby={`tip-billAmount-hint${fieldError("billAmount") ? " tip-billAmount-error" : ""}`}
              aria-invalid={fieldError("billAmount") ? true : undefined}
              onChange={(e) => updateField("billAmount", e.target.value)}
            />
            <span className="number-input__suffix" aria-hidden="true">
              $
            </span>
          </div>
          {fieldError("billAmount") && (
            <p className="field__error" id="tip-billAmount-error" role="alert">
              {fieldError("billAmount")}
            </p>
          )}
        </div>

        <div className="field">
          <div className="field__label-row">
            <label title="Whole number of people (1 to 100)." htmlFor="tip-tipPercent">Tip Percentage (%)</label>
            <div className="unit-toggle" role="group" aria-label="Tip percentage presets">
              {TIP_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className={`unit-toggle__btn${form.tipPercent.trim() === preset ? " is-active" : ""}`}
                  aria-pressed={form.tipPercent.trim() === preset}
                  onClick={() => updateField("tipPercent", preset)}
                >
                  {preset}%
                </button>
              ))}
            </div>
          </div>
          <span className="sr-only" id="tip-tipPercent-hint">
            Choose a preset or enter 0% to 100%.
          </span>
          <div className={`number-input${fieldError("tipPercent") ? " has-error" : ""}`}>
            <input
              id="tip-tipPercent"
              type="text"
              inputMode="decimal"
              maxLength={32}
              value={form.tipPercent}
              aria-describedby={`tip-tipPercent-hint${fieldError("tipPercent") ? " tip-tipPercent-error" : ""}`}
              aria-invalid={fieldError("tipPercent") ? true : undefined}
              onChange={(e) => updateField("tipPercent", e.target.value)}
            />
            <span className="number-input__suffix" aria-hidden="true">
              %
            </span>
          </div>
          {fieldError("tipPercent") && (
            <p className="field__error" id="tip-tipPercent-error" role="alert">
              {fieldError("tipPercent")}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="tip-splitCount">Split Between (People)</label>
          <span className="sr-only" id="tip-splitCount-hint">
            Whole number of people (1 to 100).
          </span>
          <div className={`number-input${fieldError("splitCount") ? " has-error" : ""}`}>
            <input
              id="tip-splitCount"
              type="text"
              inputMode="numeric"
              maxLength={32}
              value={form.splitCount}
              aria-describedby={`tip-splitCount-hint${fieldError("splitCount") ? " tip-splitCount-error" : ""}`}
              aria-invalid={fieldError("splitCount") ? true : undefined}
              onChange={(e) => updateField("splitCount", e.target.value)}
            />
            <span className="number-input__suffix" aria-hidden="true">
              ppl
            </span>
          </div>
          {fieldError("splitCount") && (
            <p className="field__error" id="tip-splitCount-error" role="alert">
              {fieldError("splitCount")}
            </p>
          )}
        </div>
      </div>

      <details className="mortgage-disclosure">
        <summary>Pre-tax tipping option (exclude sales tax)</summary>
        <div className="mortgage-disclosure__body">
          <label title="Tax already included in the bill amount above." className="checkbox-row">
            <input
              type="checkbox"
              checked={form.excludeTaxFromTip}
              onChange={(e) => updateField("excludeTaxFromTip", e.target.checked)}
            />
            <span>Calculate tip on pre-tax subtotal only (exclude sales tax from tip base)</span>
          </label>
          {form.excludeTaxFromTip && (
            <div className="input-grid">
              <div className="field">
                <label htmlFor="tip-taxAmount">Included Sales Tax ($)</label>
                <span className="sr-only" id="tip-taxAmount-hint">
                  Tax already included in the bill amount above.
                </span>
                <div className={`number-input${fieldError("taxAmount") ? " has-error" : ""}`}>
                  <input
                    id="tip-taxAmount"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.taxAmount}
                    aria-describedby={`tip-taxAmount-hint${fieldError("taxAmount") ? " tip-taxAmount-error" : ""}`}
                    aria-invalid={fieldError("taxAmount") ? true : undefined}
                    onChange={(e) => updateField("taxAmount", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">
                    $
                  </span>
                </div>
                {fieldError("taxAmount") && (
                  <p className="field__error" id="tip-taxAmount-error" role="alert">
                    {fieldError("taxAmount")}
                  </p>
                )}
              </div>
            </div>
          )}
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
                  {res.splitCount > 1 ? `TOTAL PER PERSON (${res.splitCount} PEOPLE)` : "TOTAL BILL WITH TIP"}
                </p>
                <p className="answer-panel__value">
                  {formatCurrency(res.splitCount > 1 ? res.totalPerPerson : res.totalBill)}
                </p>
                <p className="answer-panel__explanation">
                  Tip: {formatCurrency(res.tipAmount)} · Total bill: {formatCurrency(res.totalBill)}
                  {res.excludeTaxFromTip && res.taxAmount > 0
                    ? ` (tip calculated on ${formatCurrency(res.tipBase)} pre-tax; ${res.effectiveTipPercent.toFixed(1)}% of total bill)`
                    : ""}
                  .
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span>{" "}
                {res.excludeTaxFromTip
                  ? "Tip = (Bill − Tax) × (Tip % ÷ 100); Per-Person = (Bill + Tip) ÷ Split"
                  : "Tip = Bill × (Tip % ÷ 100); Per-Person = (Bill + Tip) ÷ Split"}
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Tip Amount</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.tipAmount)}</strong>
                  <span className="mortgage-stat__sub">
                    {res.tipPercent}% of {formatCurrency(res.tipBase)}
                  </span>
                </div>

                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Bill</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.totalBill)}</strong>
                  <span className="mortgage-stat__sub">Bill + tip</span>
                </div>

                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Tip per Person</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.tipPerPerson)}</strong>
                  <span className="mortgage-stat__sub">
                    Split across {res.splitCount} {res.splitCount === 1 ? "person" : "people"}
                  </span>
                </div>

                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total per Person</span>
                  <strong className="mortgage-stat__value">{formatCurrency(res.totalPerPerson)}</strong>
                  <span className="mortgage-stat__sub">Equal share of total bill</span>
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
