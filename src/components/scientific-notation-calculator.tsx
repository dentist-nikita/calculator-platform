"use client";

import { useMemo, useState } from "react";
import {
  calculateScientificNotation,
  type SciField,
  type SciMode,
  type SciOperator,
} from "@/lib/calculators/scientific-notation-calculator";

const MODES: { id: SciMode; label: string }[] = [
  { id: "convert", label: "Convert number" },
  { id: "arithmetic", label: "Arithmetic (+, −, ×, ÷)" },
];

const OPERATORS: { id: SciOperator; label: string; name: string }[] = [
  { id: "+", label: "+", name: "Add" },
  { id: "-", label: "−", name: "Subtract" },
  { id: "*", label: "×", name: "Multiply" },
  { id: "/", label: "÷", name: "Divide" },
];

const DEFAULTS = {
  value: "1568938",
  xMantissa: "1.23",
  xExponent: "7",
  operator: "*" as SciOperator,
  yMantissa: "3.45",
  yExponent: "2",
};

export function ScientificNotationCalculator() {
  const [mode, setMode] = useState<SciMode>("convert");
  const [value, setValue] = useState(DEFAULTS.value);
  const [xMantissa, setXMantissa] = useState(DEFAULTS.xMantissa);
  const [xExponent, setXExponent] = useState(DEFAULTS.xExponent);
  const [operator, setOperator] = useState<SciOperator>(DEFAULTS.operator);
  const [yMantissa, setYMantissa] = useState(DEFAULTS.yMantissa);
  const [yExponent, setYExponent] = useState(DEFAULTS.yExponent);

  function handleReset() {
    setValue(DEFAULTS.value);
    setXMantissa(DEFAULTS.xMantissa);
    setXExponent(DEFAULTS.xExponent);
    setOperator(DEFAULTS.operator);
    setYMantissa(DEFAULTS.yMantissa);
    setYExponent(DEFAULTS.yExponent);
  }

  const calculation = useMemo(
    () =>
      calculateScientificNotation({
        mode,
        value,
        xMantissa,
        xExponent,
        operator,
        yMantissa,
        yExponent,
      }),
    [mode, value, xMantissa, xExponent, operator, yMantissa, yExponent],
  );

  function fieldError(field: SciField): string | undefined {
    return !calculation.ok && calculation.field === field ? calculation.error : undefined;
  }

  function renderTextInput(
    field: SciField,
    label: string,
    hint: string,
    val: string,
    onChange: (next: string) => void,
    suffix: string,
  ) {
    const id = `sci-${field}`;
    const err = fieldError(field);
    return (
      <div className="field" key={field}>
        <label htmlFor={id} title={hint}>
          {label}
        </label>
        <span className="sr-only" id={`${id}-hint`}>
          {hint}
        </span>
        <div className={`number-input${err ? " has-error" : ""}`}>
          <input
            id={id}
            type="text"
            inputMode="text"
            autoComplete="off"
            maxLength={32}
            value={val}
            aria-invalid={err ? true : undefined}
            aria-describedby={`${id}-hint${err ? ` ${id}-error` : ""}`}
            onChange={(e) => onChange(e.target.value)}
          />
          <span className="number-input__suffix" aria-hidden="true">
            {suffix}
          </span>
        </div>
        {err ? (
          <p className="field__error" id={`${id}-error`} role="alert">
            {err}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="sci-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">BASIC MATH · POWERS OF TEN</p>
          <h2 id="sci-calculator-heading">Scientific, E-notation &amp; engineering converter</h2>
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

      <div className="mode-picker" role="group" aria-label="Choose scientific notation mode">
        {MODES.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mode-picker__button${mode === item.id ? " is-active" : ""}`}
            aria-pressed={mode === item.id}
            onClick={() => setMode(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {mode === "arithmetic" ? (
        <div className="mode-picker" role="group" aria-label="Choose arithmetic operation">
          {OPERATORS.map((op) => (
            <button
              key={op.id}
              type="button"
              className={`mode-picker__button${operator === op.id ? " is-active" : ""}`}
              aria-pressed={operator === op.id}
              onClick={() => setOperator(op.id)}
            >
              {op.name} ({op.label})
            </button>
          ))}
        </div>
      ) : null}

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          {mode === "convert" ? (
            <div className="input-grid">
              {renderTextInput(
                "value",
                "Number or notation",
                "Enter a decimal (1568938), E-notation (-5E-9), or scientific notation (4.2 × 10^4).",
                value,
                setValue,
                "10ⁿ",
              )}
            </div>
          ) : (
            <div className="input-grid">
              {renderTextInput(
                "xMantissa",
                "X mantissa",
                "Leading number for X (e.g. 1.23).",
                xMantissa,
                setXMantissa,
                "X",
              )}
              {renderTextInput(
                "xExponent",
                "X exponent (10^n)",
                "Integer power of 10 for X (-1000 to 1000).",
                xExponent,
                setXExponent,
                "10ⁿ",
              )}
              {renderTextInput(
                "yMantissa",
                "Y mantissa",
                "Leading number for Y (e.g. 3.45).",
                yMantissa,
                setYMantissa,
                "Y",
              )}
              {renderTextInput(
                "yExponent",
                "Y exponent (10^n)",
                "Integer power of 10 for Y (-1000 to 1000).",
                yExponent,
                setYExponent,
                "10ⁿ",
              )}
            </div>
          )}
        </div>

        <div className="calculator-workbench__result">
          {calculation.ok ? (
            <>
              <div
                className="answer-panel answer-panel--success"
                aria-live="polite"
                aria-atomic="true"
              >
                <p className="answer-panel__label">SCIENTIFIC NOTATION</p>
                <p className="answer-panel__value">{calculation.result.scientific}</p>
                <p className="answer-panel__explanation">
                  E-notation: <code>{calculation.result.eNotation}</code>
                </p>
              </div>
              <p className="formula-caption">
                <span>Normalized</span> m × 10^e with 1 ≤ |m| &lt; 10
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Engineering Notation</span>
                  <strong className="mortgage-stat__value">{calculation.result.engineering}</strong>
                  <span className="mortgage-stat__sub">Exponent multiple of 3</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Decimal Form</span>
                  <strong className="mortgage-stat__value">
                    {calculation.result.decimal ?? "— (|exp| > 15)"}
                  </strong>
                  <span className="mortgage-stat__sub">Standard base-10 expansion</span>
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
