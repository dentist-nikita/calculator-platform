"use client";

import { useMemo, useState } from "react";
import {
  calculateBinary,
  type BaseKind,
  type BinaryField,
  type BinaryInput,
  type BinaryMode,
  type BinaryOperator,
} from "@/lib/calculators/binary-calculator";

const INITIAL_INPUT: BinaryInput = {
  mode: "arithmetic",
  operand1: "10101010",
  operator: "add",
  operand2: "11001100",
  convertValue: "170",
  fromBase: "decimal",
};

export function BinaryCalculator() {
  const [form, setForm] = useState<BinaryInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateBinary(form), [form]);

  function updateField<K extends keyof BinaryInput>(key: K, value: BinaryInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: BinaryField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="binary-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">MATH · NUMBER SYSTEMS</p>
          <h2 id="binary-heading">Binary arithmetic &amp; base converter</h2>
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

      <div className="mode-picker" role="group" aria-label="Binary tool mode">
        {(
          [
            { id: "arithmetic", label: "Binary Arithmetic" },
            { id: "convert", label: "Base Converter" },
          ] as Array<{ id: BinaryMode; label: string }>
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
                  htmlFor="bin-op1"
                  title="First binary integer (digits 0 and 1, optional leading minus sign)."
                >
                  First binary number
                </label>
                <span className="sr-only" id="bin-op1-hint">
                  Enter a binary integer using digits 0 and 1.
                </span>
                <div className={`number-input${fieldError("operand1") ? " has-error" : ""}`}>
                  <input
                    id="bin-op1"
                    type="text"
                    inputMode="text"
                    maxLength={32}
                    autoComplete="off"
                    value={form.operand1}
                    aria-invalid={fieldError("operand1") ? true : undefined}
                    aria-describedby={`bin-op1-hint${fieldError("operand1") ? " bin-op1-error" : ""}`}
                    onChange={(e) => updateField("operand1", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">base 2</span>
                </div>
                {fieldError("operand1") && (
                  <p className="field__error" id="bin-op1-error" role="alert">
                    {fieldError("operand1")}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="bin-operator" title="Arithmetic operation to perform.">
                  Operation
                </label>
                <span className="sr-only" id="bin-operator-hint">
                  Choose addition, subtraction, multiplication, or integer division.
                </span>
                <div className="number-input">
                  <select
                    id="bin-operator"
                    value={form.operator}
                    aria-describedby="bin-operator-hint"
                    onChange={(e) => updateField("operator", e.target.value as BinaryOperator)}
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
                  htmlFor="bin-op2"
                  title="Second binary integer (digits 0 and 1, optional leading minus sign)."
                >
                  Second binary number
                </label>
                <span className="sr-only" id="bin-op2-hint">
                  Enter the second binary integer using digits 0 and 1.
                </span>
                <div className={`number-input${fieldError("operand2") ? " has-error" : ""}`}>
                  <input
                    id="bin-op2"
                    type="text"
                    inputMode="text"
                    maxLength={32}
                    autoComplete="off"
                    value={form.operand2}
                    aria-invalid={fieldError("operand2") ? true : undefined}
                    aria-describedby={`bin-op2-hint${fieldError("operand2") ? " bin-op2-error" : ""}`}
                    onChange={(e) => updateField("operand2", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">base 2</span>
                </div>
                {fieldError("operand2") && (
                  <p className="field__error" id="bin-op2-error" role="alert">
                    {fieldError("operand2")}
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="input-grid">
              <div className="field">
                <label htmlFor="bin-from-base" title="Number base of the input value.">
                  Input base
                </label>
                <span className="sr-only" id="bin-from-base-hint">
                  Select whether the input value is binary, decimal, octal, or hexadecimal.
                </span>
                <div className="number-input">
                  <select
                    id="bin-from-base"
                    value={form.fromBase}
                    aria-describedby="bin-from-base-hint"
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
                    <option value="binary">Binary (Base 2)</option>
                    <option value="hex">Hexadecimal (Base 16)</option>
                    <option value="octal">Octal (Base 8)</option>
                  </select>
                </div>
              </div>

              <div className="field">
                <label htmlFor="bin-convert-val" title="Integer value to convert across bases.">
                  Value to convert
                </label>
                <span className="sr-only" id="bin-convert-val-hint">
                  Enter an integer in the selected input base.
                </span>
                <div className={`number-input${fieldError("convertValue") ? " has-error" : ""}`}>
                  <input
                    id="bin-convert-val"
                    type="text"
                    inputMode="text"
                    maxLength={32}
                    autoComplete="off"
                    value={form.convertValue}
                    aria-invalid={fieldError("convertValue") ? true : undefined}
                    aria-describedby={`bin-convert-val-hint${fieldError("convertValue") ? " bin-convert-val-error" : ""}`}
                    onChange={(e) => updateField("convertValue", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">{form.fromBase}</span>
                </div>
                {fieldError("convertValue") && (
                  <p className="field__error" id="bin-convert-val-error" role="alert">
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
                <p className="answer-panel__label">BINARY RESULT (BASE 2)</p>
                <p
                  className="answer-panel__value"
                  style={res.representations.binary.length > 16 ? { fontSize: "22px", wordBreak: "break-all" } : undefined}
                >
                  {res.representations.binary}
                </p>
                <p className="answer-panel__explanation">
                  {res.mode === "arithmetic" && res.operand1Reps && res.operand2Reps
                    ? `${res.operand1Reps.decimal} ${res.operatorSymbol} ${res.operand2Reps.decimal} = ${res.representations.decimal} (decimal)${
                        res.remainderReps ? ` · Remainder: ${res.remainderReps.binary}₂ (${res.remainderReps.decimal}₁₀)` : ""
                      }`
                    : `Decimal: ${res.representations.decimal} · Hex: ${res.representations.hex} · Octal: ${res.representations.octal}`}
                </p>
              </div>
              <p className="formula-caption">
                <span>Precision:</span> Exact arbitrary-precision integer arithmetic (BigInt)
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Decimal (Base 10)</span>
                  <strong className="mortgage-stat__value">{res.representations.decimal}</strong>
                  <span className="mortgage-stat__sub">Signed base-10 integer</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Hexadecimal (Base 16)</span>
                  <strong className="mortgage-stat__value">0x{res.representations.hex}</strong>
                  <span className="mortgage-stat__sub">Octal: {res.representations.octal}</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid binary or integer values."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
