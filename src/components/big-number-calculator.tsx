"use client";

import { useMemo, useState } from "react";
import {
  calculateBigNumber,
  type BigNumberField,
  type BigNumberOperator,
} from "@/lib/calculators/big-number-calculator";

const OPERATORS: { id: BigNumberOperator; label: string }[] = [
  { id: "+", label: "Add (+)" },
  { id: "-", label: "Subtract (−)" },
  { id: "*", label: "Multiply (×)" },
  { id: "/", label: "Divide (÷)" },
  { id: "mod", label: "Modulo (mod)" },
  { id: "pow", label: "Power (A^B)" },
];

const DEFAULT_A = "12345678901234567890";
const DEFAULT_B = "98765432109876543210";
const DEFAULT_OP: BigNumberOperator = "*";

export function BigNumberCalculator() {
  const [operandA, setOperandA] = useState(DEFAULT_A);
  const [operator, setOperator] = useState<BigNumberOperator>(DEFAULT_OP);
  const [operandB, setOperandB] = useState(DEFAULT_B);

  function handleReset() {
    setOperandA(DEFAULT_A);
    setOperator(DEFAULT_OP);
    setOperandB(DEFAULT_B);
  }

  const calculation = useMemo(
    () => calculateBigNumber({ operandA, operator, operandB }),
    [operandA, operator, operandB],
  );

  function fieldError(field: BigNumberField): string | undefined {
    return !calculation.ok && calculation.field === field ? calculation.error : undefined;
  }

  const errorA = fieldError("operandA");
  const errorB = fieldError("operandB");

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="big-number-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">BASIC MATH · ARBITRARY-PRECISION BIGINT</p>
          <h2 id="big-number-heading">Exact large-integer arithmetic</h2>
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

      <div className="mode-picker" role="group" aria-label="Choose big-integer operation">
        {OPERATORS.map((op) => (
          <button
            key={op.id}
            type="button"
            className={`mode-picker__button${operator === op.id ? " is-active" : ""}`}
            aria-pressed={operator === op.id}
            onClick={() => setOperator(op.id)}
          >
            {op.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label
                htmlFor="big-operandA"
                title="Enter a whole integer up to 32 characters (no decimals)."
              >
                First integer (A)
              </label>
              <span className="sr-only" id="big-operandA-hint">
                Enter a whole integer up to 32 characters without decimals.
              </span>
              <div className={`number-input${errorA ? " has-error" : ""}`}>
                <input
                  id="big-operandA"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  maxLength={32}
                  value={operandA}
                  aria-invalid={errorA ? true : undefined}
                  aria-describedby={`big-operandA-hint${errorA ? " big-operandA-error" : ""}`}
                  onChange={(e) => setOperandA(e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  A
                </span>
              </div>
              {errorA ? (
                <p className="field__error" id="big-operandA-error" role="alert">
                  {errorA}
                </p>
              ) : null}
            </div>

            <div className="field">
              <label
                htmlFor="big-operandB"
                title={
                  operator === "pow"
                    ? "Exponent B must be an integer between 0 and 1,000."
                    : "Enter a whole integer up to 32 characters (non-zero for ÷ or mod)."
                }
              >
                {operator === "pow" ? "Exponent (B, 0–1,000)" : "Second integer (B)"}
              </label>
              <span className="sr-only" id="big-operandB-hint">
                {operator === "pow"
                  ? "Enter a non-negative integer exponent between 0 and 1,000."
                  : "Enter a whole integer up to 32 characters; must be non-zero for division or modulo."}
              </span>
              <div className={`number-input${errorB ? " has-error" : ""}`}>
                <input
                  id="big-operandB"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  maxLength={32}
                  value={operandB}
                  aria-invalid={errorB ? true : undefined}
                  aria-describedby={`big-operandB-hint${errorB ? " big-operandB-error" : ""}`}
                  onChange={(e) => setOperandB(e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  B
                </span>
              </div>
              {errorB ? (
                <p className="field__error" id="big-operandB-error" role="alert">
                  {errorB}
                </p>
              ) : null}
            </div>
          </div>
        </div>

        <div className="calculator-workbench__result">
          {calculation.ok ? (
            <>
              <div
                className="answer-panel answer-panel--success"
                aria-live="polite"
                aria-atomic="true"
              >
                <p className="answer-panel__label">
                  EXACT RESULT ({calculation.result.digitCount}{" "}
                  {calculation.result.digitCount === 1 ? "DIGIT" : "DIGITS"})
                </p>
                <p
                  className="answer-panel__value"
                  style={{ wordBreak: "break-all", fontSize: calculation.result.digitCount > 24 ? "1.35rem" : undefined }}
                >
                  {calculation.result.formatted}
                </p>
                <p className="answer-panel__explanation" style={{ wordBreak: "break-all" }}>
                  Unformatted: <code>{calculation.result.rawString}</code>
                </p>
              </div>
              <p className="formula-caption">
                <span>Engine</span> Arbitrary-precision BigInt integer arithmetic (zero rounding)
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Digit Count</span>
                  <strong className="mortgage-stat__value">{calculation.result.digitCount}</strong>
                  <span className="mortgage-stat__sub">Exact base-10 digits</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">
                    {calculation.result.remainder !== null ? "Remainder (A mod B)" : "Sign"}
                  </span>
                  <strong className="mortgage-stat__value" style={{ wordBreak: "break-all" }}>
                    {calculation.result.remainder !== null
                      ? calculation.result.remainder.toString()
                      : calculation.result.value < BigInt(0)
                        ? "Negative"
                        : calculation.result.value === BigInt(0)
                          ? "Zero"
                          : "Positive"}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {calculation.result.quotient !== null && operator === "mod"
                      ? `Quotient: ${calculation.result.quotient.toString()}`
                      : "Exact integer sign"}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">{calculation.error}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
