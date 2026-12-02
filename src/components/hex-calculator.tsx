"use client";

import { useMemo, useState } from "react";
import { type BaseKind } from "@/lib/calculators/binary-calculator";
import {
  calculateHex,
  type HexField,
  type HexInput,
  type HexMode,
  type HexOperator,
} from "@/lib/calculators/hex-calculator";

const INITIAL_INPUT: HexInput = {
  mode: "arithmetic",
  operand1: "8AB",
  operator: "add",
  operand2: "B78",
  convertValue: "255",
  fromBase: "decimal",
};

export function HexCalculator() {
  const [form, setForm] = useState<HexInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateHex(form), [form]);

  function updateField<K extends keyof HexInput>(key: K, value: HexInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: HexField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="hex-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">MATH · NUMBER SYSTEMS</p>
          <h2 id="hex-heading">Hexadecimal arithmetic &amp; base converter</h2>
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

      <div className="mode-picker" role="group" aria-label="Hexadecimal tool mode">
        {(
          [
            { id: "arithmetic", label: "Hex Arithmetic" },
            { id: "convert", label: "Base Converter" },
          ] as Array<{ id: HexMode; label: string }>
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mode-picker__button${form.mode === item.id ? " is-active" : ""}`}
            aria-pressed={form.mode === item.id}
            onClick={() => updateField("mode", item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          {form.mode === "arithmetic" ? (
            <div className="input-grid">
              <div className="field">
                <label
                  htmlFor="hex-op1"
                  title="First hexadecimal integer (0–9, A–F, optional 0x or -)."
                >
                  First hex number
                </label>
                <span className="sr-only" id="hex-op1-hint">
                  Enter a hexadecimal integer using 0 to 9 and A to F.
                </span>
                <div className={`number-input${fieldError("operand1") ? " has-error" : ""}`}>
                  <input
                    id="hex-op1"
                    type="text"
                    inputMode="text"
                    maxLength={32}
                    autoComplete="off"
                    value={form.operand1}
                    aria-invalid={fieldError("operand1") ? true : undefined}
                    aria-describedby={`hex-op1-hint${fieldError("operand1") ? " hex-op1-error" : ""}`}
                    onChange={(e) => updateField("operand1", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">hex</span>
                </div>
                {fieldError("operand1") && (
                  <p className="field__error" id="hex-op1-error" role="alert">
                    {fieldError("operand1")}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="hex-operator" title="Arithmetic operation to perform.">
                  Operation
                </label>
                <span className="sr-only" id="hex-operator-hint">
                  Choose addition, subtraction, multiplication, or integer division.
                </span>
                <div className="number-input">
                  <select
                    id="hex-operator"
                    value={form.operator}
                    aria-describedby="hex-operator-hint"
                    onChange={(e) => updateField("operator", e.target.value as HexOperator)}
                    style={{
                      width: "100%",
                      height: "100%",
                      padding: "0 12px",
                      border: 0,
                      background: "transparent",
                      color: "#23332d",
                      fontSize: "14px",
                    }}
                  >
                    <option value="add">Add (+)</option>
                    <option value="subtract">Subtract (−)</option>
                    <option value="multiply">Multiply (×)</option>
                    <option value="divide">Divide (÷)</option>
                  </select>
                </div>
              </div>

              <div className="field">
                <label
                  htmlFor="hex-op2"
                  title="Second hexadecimal integer (0–9, A–F, optional 0x or -)."
                >
                  Second hex number
                </label>
                <span className="sr-only" id="hex-op2-hint">
                  Enter the second hexadecimal integer using 0 to 9 and A to F.
                </span>
                <div className={`number-input${fieldError("operand2") ? " has-error" : ""}`}>
                  <input
                    id="hex-op2"
                    type="text"
                    inputMode="text"
                    maxLength={32}
                    autoComplete="off"
                    value={form.operand2}
                    aria-invalid={fieldError("operand2") ? true : undefined}
                    aria-describedby={`hex-op2-hint${fieldError("operand2") ? " hex-op2-error" : ""}`}
                    onChange={(e) => updateField("operand2", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">hex</span>
                </div>
                {fieldError("operand2") && (
                  <p className="field__error" id="hex-op2-error" role="alert">
                    {fieldError("operand2")}
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="input-grid">
              <div className="field">
                <label htmlFor="hex-from-base" title="Number base of the input value.">
                  Input base
                </label>
                <span className="sr-only" id="hex-from-base-hint">
                  Select whether the input value is decimal, hexadecimal, binary, or octal.
                </span>
                <div className="number-input">
                  <select
                    id="hex-from-base"
                    value={form.fromBase}
                    aria-describedby="hex-from-base-hint"
                    onChange={(e) => updateField("fromBase", e.target.value as BaseKind)}
                    style={{
                      width: "100%",
                      height: "100%",
                      padding: "0 12px",
                      border: 0,
                      background: "transparent",
                      color: "#23332d",
                      fontSize: "14px",
                    }}
                  >
                    <option value="decimal">Decimal (Base 10)</option>
                    <option value="hex">Hexadecimal (Base 16)</option>
                    <option value="binary">Binary (Base 2)</option>
                    <option value="octal">Octal (Base 8)</option>
                  </select>
                </div>
              </div>

              <div className="field">
                <label htmlFor="hex-convert-val" title="Integer value to convert across bases.">
                  Value to convert
                </label>
                <span className="sr-only" id="hex-convert-val-hint">
                  Enter an integer in the selected input base.
                </span>
                <div className={`number-input${fieldError("convertValue") ? " has-error" : ""}`}>
                  <input
                    id="hex-convert-val"
                    type="text"
                    inputMode="text"
                    maxLength={32}
                    autoComplete="off"
                    value={form.convertValue}
                    aria-invalid={fieldError("convertValue") ? true : undefined}
                    aria-describedby={`hex-convert-val-hint${fieldError("convertValue") ? " hex-convert-val-error" : ""}`}
                    onChange={(e) => updateField("convertValue", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">{form.fromBase}</span>
                </div>
                {fieldError("convertValue") && (
                  <p className="field__error" id="hex-convert-val-error" role="alert">
                    {fieldError("convertValue")}
                  </p>
                )}
              </div>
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
                <p className="answer-panel__label">HEXADECIMAL RESULT (BASE 16)</p>
                <p className="answer-panel__value">0x{res.representations.hex}</p>
                <p className="answer-panel__explanation">
                  {res.mode === "arithmetic" && res.operand1Reps && res.operand2Reps
                    ? `${res.operand1Reps.decimal} ${res.operatorSymbol} ${res.operand2Reps.decimal} = ${res.representations.decimal} (decimal)${
                        res.remainderReps ? ` · Remainder: 0x${res.remainderReps.hex} (${res.remainderReps.decimal}₁₀)` : ""
                      }`
                    : `Decimal: ${res.representations.decimal} · Binary: ${res.representations.binary} · Octal: ${res.representations.octal}`}
                </p>
              </div>
              <p className="formula-caption">
                <span>Precision:</span> Exact arbitrary-precision integer arithmetic (BigInt)
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Decimal (Base 10)</span>
                  <strong className="mortgage-stat__value">{res.representations.decimal}</strong>
                  <span className="mortgage-stat__sub">Octal: {res.representations.octal}</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Binary (Base 2)</span>
                  <strong
                    className="mortgage-stat__value"
                    style={res.representations.binary.length > 14 ? { fontSize: "15px", wordBreak: "break-all" } : undefined}
                  >
                    {res.representations.binary}
                  </strong>
                  <span className="mortgage-stat__sub">4 bits per hex digit</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid hexadecimal or integer values."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
