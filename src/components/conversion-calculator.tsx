"use client";

import { useMemo, useState } from "react";
import {
  CONVERSION_UNITS,
  calculateConversion,
  type ConversionCategory,
  type ConversionInput,
} from "@/lib/calculators/conversion-calculator";

const CATEGORY_OPTIONS: { id: ConversionCategory; label: string }[] = [
  { id: "length", label: "Length" },
  { id: "weight", label: "Weight / Mass" },
  { id: "temperature", label: "Temperature" },
  { id: "area", label: "Area" },
  { id: "volume", label: "Volume" },
];

const DEFAULT_UNITS: Record<ConversionCategory, { from: string; to: string; value: string }> = {
  length: { from: "mi", to: "km", value: "10" },
  weight: { from: "lb", to: "kg", value: "100" },
  temperature: { from: "F", to: "C", value: "72" },
  area: { from: "acre", to: "ft2", value: "1" },
  volume: { from: "gal_us", to: "L", value: "5" },
};

const INITIAL_INPUT: ConversionInput = {
  category: "length",
  fromUnit: "mi",
  toUnit: "km",
  value: "10",
};

function fmt(n: number): string {
  if (n === 0) return "0";
  const abs = Math.abs(n);
  if (abs >= 1e9 || (abs > 0 && abs < 1e-5)) {
    return n.toExponential(6);
  }
  return n.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 6,
  });
}

export function ConversionCalculator() {
  const [form, setForm] = useState<ConversionInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateConversion(form), [form]);
  const units = CONVERSION_UNITS[form.category];

  const valueErr = !calculation.ok && calculation.field === "value" ? calculation.error : undefined;

  function switchCategory(cat: ConversionCategory) {
    const def = DEFAULT_UNITS[cat];
    setForm({
      category: cat,
      fromUnit: def.from,
      toUnit: def.to,
      value: def.value,
    });
  }

  return (
    <section className="calculator-card" aria-label="Unit conversion calculator">
      <div className="calculator-card__topline">
        <span className="local-badge">Calculated on this device</span>
        <button type="button" className="reset-btn" onClick={() => setForm(INITIAL_INPUT)}>
          Reset defaults
        </button>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="mode-picker" role="group" aria-label="Measurement category">
            {CATEGORY_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={form.category === opt.id ? "is-active" : undefined}
                aria-pressed={form.category === opt.id}
                onClick={() => switchCategory(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="input-grid">
            <div className="field">
              <label htmlFor="conv-value" title="Numeric value to convert">
                Value
              </label>
              <span className="sr-only" id="conv-value-hint">
                Enter the numeric measurement to convert
              </span>
              <div className={`number-input${valueErr ? " has-error" : ""}`}>
                <input
                  id="conv-value"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.value}
                  aria-invalid={valueErr ? true : undefined}
                  aria-describedby={`conv-value-hint${valueErr ? " conv-value-error" : ""}`}
                  onChange={(e) => setForm((prev) => ({ ...prev, value: e.target.value }))}
                />
              </div>
              {valueErr && (
                <p className="field__error" id="conv-value-error" role="alert">
                  {valueErr}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="conv-from" title="Source measurement unit">
                From Unit
              </label>
              <span className="sr-only" id="conv-from-hint">
                Select the unit you are converting from
              </span>
              <div className="number-input">
                <select
                  id="conv-from"
                  value={form.fromUnit}
                  aria-describedby="conv-from-hint"
                  onChange={(e) => setForm((prev) => ({ ...prev, fromUnit: e.target.value }))}
                  style={{ width: "100%", height: "100%", border: 0, background: "transparent", fontSize: "15px" }}
                >
                  {units.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.label} ({u.symbol})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="field">
              <label htmlFor="conv-to" title="Target measurement unit">
                To Unit
              </label>
              <span className="sr-only" id="conv-to-hint">
                Select the unit you are converting to
              </span>
              <div className="number-input">
                <select
                  id="conv-to"
                  value={form.toUnit}
                  aria-describedby="conv-to-hint"
                  onChange={(e) => setForm((prev) => ({ ...prev, toUnit: e.target.value }))}
                  style={{ width: "100%", height: "100%", border: 0, background: "transparent", fontSize: "15px" }}
                >
                  {units.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.label} ({u.symbol})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="field" style={{ alignSelf: "end" }}>
              <button
                type="button"
                className="reset-btn"
                onClick={() =>
                  setForm((prev) => ({
                    ...prev,
                    fromUnit: prev.toUnit,
                    toUnit: prev.fromUnit,
                  }))
                }
              >
                Swap units
              </button>
            </div>
          </div>
        </div>

        <div className="calculator-workbench__result">
          <div
            className={`answer-panel${calculation.ok ? " answer-panel--success" : ""}`}
            aria-live="polite"
          >
            {calculation.ok ? (
              <>
                <span className="answer-panel__eyebrow">CONVERTED VALUE</span>
                <div className="answer-panel__value">
                  {fmt(calculation.result.convertedValue)} {calculation.result.toUnit.symbol}
                </div>
                <p className="formula-caption">
                  {fmt(calculation.result.inputValue)} {calculation.result.fromUnit.symbol} ={" "}
                  {fmt(calculation.result.convertedValue)} {calculation.result.toUnit.symbol}
                </p>
                <p className="formula-caption">{calculation.result.formulaNote}</p>
              </>
            ) : (
              <>
                <span className="answer-panel__eyebrow">CHECK YOUR INPUT</span>
                <p className="answer-panel__error">{calculation.error}</p>
              </>
            )}
          </div>
          <p className="mortgage-disclosure">
            Conversions use exact NIST SP 811 / BIPM constants (1 in = 2.54 cm, 1 lb = 0.45359237 kg).
          </p>
        </div>
      </div>

      {calculation.ok && (
        <details style={{ marginTop: "16px" }}>
          <summary style={{ cursor: "pointer", fontWeight: 600, fontSize: "14px" }}>
            View all {form.category} unit equivalents
          </summary>
          <div className="table-scroll" style={{ marginTop: "10px" }}>
            <table className="schedule-table">
              <thead>
                <tr>
                  <th>Unit</th>
                  <th>Symbol</th>
                  <th>Equivalent Value</th>
                </tr>
              </thead>
              <tbody>
                {calculation.result.allUnits.map((row) => (
                  <tr key={row.id}>
                    <td>{row.label}</td>
                    <td>{row.symbol}</td>
                    <td>{fmt(row.value)}</td>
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
