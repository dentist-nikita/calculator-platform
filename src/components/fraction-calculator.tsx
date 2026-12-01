"use client";

import { useMemo, useState } from "react";
import {
  calculateFraction,
  type FractionField,
  type FractionMode,
  type FractionOperator,
} from "@/lib/calculators/fraction-calculator";

const modes: { id: FractionMode; label: string }[] = [
  { id: "fraction", label: "Fraction arithmetic" },
  { id: "mixed", label: "Mixed numbers" },
  { id: "simplify", label: "Simplify fraction" },
];

const operators: { id: FractionOperator; label: string; name: string }[] = [
  { id: "+", label: "+", name: "Add" },
  { id: "-", label: "−", name: "Subtract" },
  { id: "*", label: "×", name: "Multiply" },
  { id: "/", label: "÷", name: "Divide" },
];

type FractionDefaults = {
  whole1: string;
  numerator1: string;
  denominator1: string;
  operator: FractionOperator;
  whole2: string;
  numerator2: string;
  denominator2: string;
};

const MODE_DEFAULTS: Record<FractionMode, FractionDefaults> = {
  fraction: {
    whole1: "",
    numerator1: "2",
    denominator1: "7",
    operator: "+",
    whole2: "",
    numerator2: "3",
    denominator2: "8",
  },
  mixed: {
    whole1: "-2",
    numerator1: "3",
    denominator1: "4",
    operator: "+",
    whole2: "3",
    numerator2: "5",
    denominator2: "7",
  },
  simplify: {
    whole1: "2",
    numerator1: "21",
    denominator1: "98",
    operator: "+",
    whole2: "",
    numerator2: "1",
    denominator2: "2",
  },
};

export function FractionCalculator() {
  const [mode, setMode] = useState<FractionMode>("fraction");
  const [whole1, setWhole1] = useState(MODE_DEFAULTS.fraction.whole1);
  const [numerator1, setNumerator1] = useState(MODE_DEFAULTS.fraction.numerator1);
  const [denominator1, setDenominator1] = useState(MODE_DEFAULTS.fraction.denominator1);
  const [operator, setOperator] = useState<FractionOperator>(MODE_DEFAULTS.fraction.operator);
  const [whole2, setWhole2] = useState(MODE_DEFAULTS.fraction.whole2);
  const [numerator2, setNumerator2] = useState(MODE_DEFAULTS.fraction.numerator2);
  const [denominator2, setDenominator2] = useState(MODE_DEFAULTS.fraction.denominator2);

  function switchMode(nextMode: FractionMode) {
    const defaults = MODE_DEFAULTS[nextMode];
    setMode(nextMode);
    setWhole1(defaults.whole1);
    setNumerator1(defaults.numerator1);
    setDenominator1(defaults.denominator1);
    setOperator(defaults.operator);
    setWhole2(defaults.whole2);
    setNumerator2(defaults.numerator2);
    setDenominator2(defaults.denominator2);
  }

  const result = useMemo(
    () =>
      calculateFraction({
        mode,
        whole1,
        numerator1,
        denominator1,
        operator,
        whole2,
        numerator2,
        denominator2,
      }),
    [mode, whole1, numerator1, denominator1, operator, whole2, numerator2, denominator2],
  );

  function fieldError(field: FractionField): string | undefined {
    return !result.ok && result.field === field ? result.error : undefined;
  }

  function renderIntegerInput(
    field: FractionField,
    label: string,
    hint: string,
    value: string,
    onChange: (next: string) => void,
  ) {
    const id = `fraction-${field}`;
    const error = fieldError(field);
    return (
      <div className="field" key={field}>
        <label htmlFor={id}>{label}</label>
        <span className="field__hint" id={`${id}-hint`}>
          {hint}
        </span>
        <div className={`number-input${error ? " has-error" : ""}`}>
          <input
            id={id}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            maxLength={32}
            value={value}
            aria-invalid={error ? true : undefined}
            aria-describedby={`${id}-hint${error ? ` ${id}-error` : ""}`}
            onChange={(event) => onChange(event.target.value)}
          />
          <span className="number-input__suffix" aria-hidden="true">
            ℤ
          </span>
        </div>
        {error ? (
          <p className="field__error" id={`${id}-error`}>
            {error}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">FRACTION TOOL</p>
          <h2 id="calculator-heading">Enter your fractions</h2>
        </div>
        <div className="calculator-card__actions">
          <button type="button" className="reset-btn" onClick={() => switchMode(mode)}>
            Reset
          </button>
          <span className="local-badge">
            <span aria-hidden="true">●</span> Calculated on this device
          </span>
        </div>
      </div>

      <div className="mode-picker" role="group" aria-label="Choose a fraction calculation mode">
        {modes.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mode-picker__button${mode === item.id ? " is-active" : ""}`}
            aria-pressed={mode === item.id}
            onClick={() => switchMode(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {mode !== "simplify" ? (
        <div className="mode-picker" role="group" aria-label="Choose arithmetic operation">
          {operators.map((op) => (
            <button
              key={op.id}
              type="button"
              className={`mode-picker__button${operator === op.id ? " is-active" : ""}`}
              aria-pressed={operator === op.id}
              aria-label={op.name}
              onClick={() => setOperator(op.id)}
            >
              {op.name} ({op.label})
            </button>
          ))}
        </div>
      ) : null}

      <div className="input-grid">
        {mode !== "fraction"
          ? renderIntegerInput(
              "whole1",
              mode === "simplify" ? "Whole number (optional)" : "First whole number (optional)",
              "Leave blank for 0. Put any minus sign here (e.g., -2).",
              whole1,
              setWhole1,
            )
          : null}
        {renderIntegerInput(
          "numerator1",
          mode === "simplify" ? "Numerator" : "First numerator",
          "Top integer of the fraction.",
          numerator1,
          setNumerator1,
        )}
        {renderIntegerInput(
          "denominator1",
          mode === "simplify" ? "Denominator" : "First denominator",
          "Bottom integer; must not be zero.",
          denominator1,
          setDenominator1,
        )}
      </div>

      {mode !== "simplify" ? (
        <div className="input-grid" style={{ marginTop: "14px" }}>
          {mode === "mixed"
            ? renderIntegerInput(
                "whole2",
                "Second whole number (optional)",
                "Leave blank for 0. Put any minus sign here.",
                whole2,
                setWhole2,
              )
            : null}
          {renderIntegerInput(
            "numerator2",
            "Second numerator",
            "Top integer of the second fraction.",
            numerator2,
            setNumerator2,
          )}
          {renderIntegerInput(
            "denominator2",
            "Second denominator",
            "Bottom integer; must not be zero.",
            denominator2,
            setDenominator2,
          )}
        </div>
      ) : null}

      <div
        className={`answer-panel${result.ok ? " answer-panel--success" : ""}`}
        aria-live="polite"
        aria-atomic="true"
      >
        {result.ok ? (
          <>
            <p className="answer-panel__label">SIMPLIFIED FRACTION</p>
            <p className="answer-panel__value">{result.result.simplified.text}</p>
            <p className="answer-panel__explanation">{result.result.explanation}</p>
          </>
        ) : (
          <>
            <p className="answer-panel__label">CHECK YOUR INPUT</p>
            <p className="answer-panel__explanation">{result.error}</p>
          </>
        )}
      </div>

      {result.ok ? (
        <>
          <div className="mortgage-summary-grid" style={{ marginTop: "14px" }}>
            <div className="mortgage-stat">
              <span>Mixed number</span>
              <strong>{result.result.mixed.text}</strong>
            </div>
            <div className="mortgage-stat">
              <span>Decimal equivalent</span>
              <strong>{result.result.decimal}</strong>
            </div>
            <div className="mortgage-stat">
              <span>Before reduction</span>
              <strong>{result.result.unsimplified.text}</strong>
            </div>
            <div className="mortgage-stat">
              <span>Greatest common divisor (GCD)</span>
              <strong>{result.result.gcd}</strong>
            </div>
          </div>
          <p className="formula-caption">
            <span>Steps</span> {result.result.formula}
          </p>
        </>
      ) : null}
    </section>
  );
}
