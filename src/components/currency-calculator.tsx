"use client";

import { useMemo, useState } from "react";
import {
  calculateCurrency,
  CURRENCIES,
  formatCurrencyValue,
  formatExchangeRate,
  type CurrencyCode,
  type CurrencyField,
  type CurrencyInput,
  type CurrencyMode,
} from "@/lib/calculators/currency-calculator";

const INITIAL_INPUT: CurrencyInput = {
  mode: "reference",
  amount: "100",
  fromCurrency: "USD",
  toCurrency: "EUR",
  customRate: "0.921",
};

export function CurrencyCalculator() {
  const [form, setForm] = useState<CurrencyInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateCurrency(form), [form]);

  function updateField<K extends CurrencyField>(key: K, value: CurrencyInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function swapCurrencies() {
    setForm((prev) => ({
      ...prev,
      fromCurrency: prev.toCurrency,
      toCurrency: prev.fromCurrency,
    }));
  }

  function fieldError(key: CurrencyField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="currency-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">CURRENCY CONVERTER · REFERENCE &amp; CUSTOM RATES</p>
          <h2 id="currency-calculator-heading">Convert between world currencies</h2>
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

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label title="Use documented reference rates or enter your own custom exchange rate." htmlFor="currency-mode">
                Rate Mode
              </label>
              <span className="sr-only" id="currency-mode-hint">
                Switch between documented reference rates and custom exchange rate.
              </span>
              <div className="mode-picker" role="group" aria-label="Rate Mode">
                {(
                  [
                    { id: "reference", label: "Reference Rates" },
                    { id: "custom", label: "Custom Rate" },
                  ] as { id: CurrencyMode; label: string }[]
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={`mode-picker__btn${form.mode === m.id ? " is-active" : ""}`}
                    aria-pressed={form.mode === m.id}
                    onClick={() => updateField("mode", m.id)}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="field">
              <label title="Amount in the source currency to convert." htmlFor="currency-amount">
                Amount ({form.fromCurrency})
              </label>
              <span className="sr-only" id="currency-amount-hint">
                Non-negative amount to convert.
              </span>
              <div className={`number-input${fieldError("amount") ? " has-error" : ""}`}>
                <input
                  id="currency-amount"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.amount}
                  aria-describedby={`currency-amount-hint${fieldError("amount") ? " currency-amount-error" : ""}`}
                  aria-invalid={fieldError("amount") ? true : undefined}
                  onChange={(e) => updateField("amount", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  {form.fromCurrency}
                </span>
              </div>
              {fieldError("amount") && (
                <p className="field__error" id="currency-amount-error" role="alert">
                  {fieldError("amount")}
                </p>
              )}
            </div>

            <div className="field">
              <div className="field__label-row">
                <label title="Source currency." htmlFor="currency-from">
                  From Currency
                </label>
                <button type="button" className="reset-btn" onClick={swapCurrencies}>
                  Swap ⇄
                </button>
              </div>
              <span className="sr-only" id="currency-from-hint">
                Select source currency.
              </span>
              <div className="number-input">
                <select
                  id="currency-from"
                  value={form.fromCurrency}
                  aria-describedby="currency-from-hint"
                  onChange={(e) => updateField("fromCurrency", e.target.value as CurrencyCode)}
                  style={{ width: "100%", background: "transparent", border: 0, font: "inherit", color: "inherit" }}
                >
                  {CURRENCIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code} — {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="field">
              <label title="Target currency." htmlFor="currency-to">
                To Currency
              </label>
              <span className="sr-only" id="currency-to-hint">
                Select target currency.
              </span>
              <div className="number-input">
                <select
                  id="currency-to"
                  value={form.toCurrency}
                  aria-describedby="currency-to-hint"
                  onChange={(e) => updateField("toCurrency", e.target.value as CurrencyCode)}
                  style={{ width: "100%", background: "transparent", border: 0, font: "inherit", color: "inherit" }}
                >
                  {CURRENCIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code} — {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {form.mode === "custom" && (
              <div className="field">
                <label title={`Custom exchange rate: how many ${form.toCurrency} equal 1 ${form.fromCurrency}.`} htmlFor="currency-customRate">
                  Custom Rate (1 {form.fromCurrency} = ? {form.toCurrency})
                </label>
                <span className="sr-only" id="currency-customRate-hint">
                  Enter a positive exchange rate from source to target currency.
                </span>
                <div className={`number-input${fieldError("customRate") ? " has-error" : ""}`}>
                  <input
                    id="currency-customRate"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.customRate}
                    aria-describedby={`currency-customRate-hint${fieldError("customRate") ? " currency-customRate-error" : ""}`}
                    aria-invalid={fieldError("customRate") ? true : undefined}
                    onChange={(e) => updateField("customRate", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">
                    {form.toCurrency}
                  </span>
                </div>
                {fieldError("customRate") && (
                  <p className="field__error" id="currency-customRate-error" role="alert">
                    {fieldError("customRate")}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div className="answer-panel answer-panel--success" aria-live="polite" aria-atomic="true">
                <p className="answer-panel__label">
                  CONVERTED AMOUNT ({res.fromCurrency} → {res.toCurrency})
                </p>
                <p className="answer-panel__value">
                  {formatCurrencyValue(res.convertedAmount, res.toCurrency)}
                </p>
                <p className="answer-panel__explanation">
                  {formatCurrencyValue(res.amount, res.fromCurrency)} ={" "}
                  {formatCurrencyValue(res.convertedAmount, res.toCurrency)}
                </p>
              </div>

              <div className="mortgage-summary-grid">
                <div className="mortgage-stat">
                  <span>1 {res.fromCurrency} equals</span>
                  <strong>
                    {formatExchangeRate(res.effectiveRate)} {res.toCurrency}
                  </strong>
                </div>
                <div className="mortgage-stat">
                  <span>1 {res.toCurrency} equals</span>
                  <strong>
                    {formatExchangeRate(res.inverseRate)} {res.fromCurrency}
                  </strong>
                </div>
              </div>

              <p className="formula-caption">
                Source: {res.rateSource}.
              </p>
              <p className="mortgage-disclosure">
                Indicative mid-market reference rates for planning only—not live bank, card, or
                brokerage execution quotes. Use Custom Rate mode to apply your bank&apos;s exact rate.
              </p>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid currency inputs."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="schedule-section">
          <h3>Reference Cross-Rates from {res.fromCurrency} ({res.rateDate})</h3>
          <div className="table-scroll">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th scope="col">Currency</th>
                  <th scope="col">1 {res.fromCurrency} =</th>
                  <th scope="col">Converted ({formatCurrencyValue(res.amount, res.fromCurrency)})</th>
                </tr>
              </thead>
              <tbody>
                {res.crossRates.map((row) => (
                  <tr key={row.code}>
                    <td>
                      {row.code} — {row.name}
                    </td>
                    <td>
                      {formatExchangeRate(row.unitRate)} {row.code}
                    </td>
                    <td>{formatCurrencyValue(row.convertedAmount, row.code)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
