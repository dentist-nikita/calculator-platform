"use client";

import { useState } from "react";
import {
  AngleMode,
  calculateScientific,
  formatScientificValue,
  updateMemory,
} from "@/lib/calculators/scientific-calculator";

type KeyItem = {
  label: string;
  value: string;
  kind: "function" | "operator" | "number" | "constant" | "utility";
  ariaLabel?: string;
};

const KEYS: KeyItem[] = [
  { label: "sin", value: "sin(", kind: "function" },
  { label: "cos", value: "cos(", kind: "function" },
  { label: "tan", value: "tan(", kind: "function" },
  { label: "√", value: "sqrt(", kind: "function", ariaLabel: "Insert square root" },
  { label: "xʸ", value: "^", kind: "operator", ariaLabel: "Insert power operator" },

  { label: "sin⁻¹", value: "asin(", kind: "function", ariaLabel: "Insert inverse sine" },
  { label: "cos⁻¹", value: "acos(", kind: "function", ariaLabel: "Insert inverse cosine" },
  { label: "tan⁻¹", value: "atan(", kind: "function", ariaLabel: "Insert inverse tangent" },
  { label: "³√", value: "cbrt(", kind: "function", ariaLabel: "Insert cube root" },
  { label: "x²", value: "^2", kind: "operator", ariaLabel: "Square" },

  { label: "ln", value: "ln(", kind: "function" },
  { label: "log", value: "log(", kind: "function" },
  { label: "eˣ", value: "exp(", kind: "function", ariaLabel: "Insert e to the x" },
  { label: "(", value: "(", kind: "utility", ariaLabel: "Insert left parenthesis" },
  { label: ")", value: ")", kind: "utility", ariaLabel: "Insert right parenthesis" },

  { label: "7", value: "7", kind: "number" },
  { label: "8", value: "8", kind: "number" },
  { label: "9", value: "9", kind: "number" },
  { label: "π", value: "pi", kind: "constant", ariaLabel: "Insert pi" },
  { label: "÷", value: "/", kind: "operator", ariaLabel: "Divide" },

  { label: "4", value: "4", kind: "number" },
  { label: "5", value: "5", kind: "number" },
  { label: "6", value: "6", kind: "number" },
  { label: "e", value: "e", kind: "constant", ariaLabel: "Insert Euler's number e" },
  { label: "×", value: "*", kind: "operator", ariaLabel: "Multiply" },

  { label: "1", value: "1", kind: "number" },
  { label: "2", value: "2", kind: "number" },
  { label: "3", value: "3", kind: "number" },
  { label: "n!", value: "fact(", kind: "function", ariaLabel: "Insert factorial" },
  { label: "−", value: "-", kind: "operator", ariaLabel: "Subtract" },

  { label: "0", value: "0", kind: "number" },
  { label: ".", value: ".", kind: "number", ariaLabel: "Decimal point" },
  { label: "Ans", value: "ans", kind: "constant", ariaLabel: "Insert previous answer" },
  { label: "%", value: "%", kind: "operator", ariaLabel: "Modulo" },
  { label: "+", value: "+", kind: "operator", ariaLabel: "Add" },

  { label: "abs", value: "abs(", kind: "function", ariaLabel: "Insert absolute value" },
  { label: "1/x", value: "1/(", kind: "operator", ariaLabel: "Insert reciprocal" },
  { label: "10ˣ", value: "10^", kind: "operator", ariaLabel: "Insert 10 to the power" },
  { label: "x³", value: "^3", kind: "operator", ariaLabel: "Cube" },
  { label: "⌫", value: "backspace", kind: "utility", ariaLabel: "Delete last character" },
];

const DEFAULT_EXPRESSION = "sin(30) + sqrt(16)";

export function ScientificCalculator() {
  const [expression, setExpression] = useState(DEFAULT_EXPRESSION);
  const [angleMode, setAngleMode] = useState<AngleMode>("deg");
  const [ans, setAns] = useState<number>(4.5);
  const [memory, setMemory] = useState<number>(0);
  const [resultText, setResultText] = useState<string | null>("4.5");
  const [lastValue, setLastValue] = useState<number | null>(4.5);
  const [error, setError] = useState<string>("");

  function evaluateCurrent(expr: string, mode: AngleMode, currentAns: number) {
    const calc = calculateScientific({ expression: expr, angleMode: mode, ans: currentAns });
    if (calc.ok) {
      setResultText(calc.result.formatted);
      setLastValue(calc.result.value);
      setAns(calc.result.value);
      setError("");
    } else {
      setResultText(null);
      setError(calc.error);
    }
  }

  function handleKeyPress(value: string) {
    setExpression((prev) => (value === "backspace" ? prev.slice(0, -1) : `${prev}${value}`));
    setResultText(null);
    setError("");
  }

  function handleAngleChange(nextMode: AngleMode) {
    setAngleMode(nextMode);
    if (expression.trim()) {
      evaluateCurrent(expression, nextMode, ans);
    }
  }

  function handleReset() {
    setExpression(DEFAULT_EXPRESSION);
    setAngleMode("deg");
    setAns(4.5);
    setMemory(0);
    setResultText("4.5");
    setLastValue(4.5);
    setError("");
  }

  function handleMemory(op: "mc" | "mr" | "m+" | "m-") {
    if (op === "mc") {
      setMemory(0);
      return;
    }
    if (op === "mr") {
      const memToken = String(Number(memory.toPrecision(12)));
      setExpression((prev) => `${prev}${memToken}`);
      setResultText(null);
      setError("");
      return;
    }
    const operand = lastValue ?? 0;
    const updated = updateMemory(memory, operand, op === "m+" ? "add" : "subtract");
    if (updated.ok) {
      setMemory(updated.memory);
      setError("");
    } else {
      setError(updated.error);
    }
  }

  const inputId = "scientific-expression";
  const hintId = "scientific-expression-hint";
  const errorId = "scientific-expression-error";

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">SCIENTIFIC TOOL</p>
          <h2 id="calculator-heading">Expression &amp; keypad</h2>
        </div>
        <div className="calculator-card__actions">
          <button type="button" className="reset-btn" onClick={handleReset}>
            Reset
          </button>
          <span className="local-badge">
            <span aria-hidden="true">●</span> Calculated on this device
          </span>
        </div>
      </div>

      <div className="calculator-card__actions" style={{ justifyContent: "space-between", marginBottom: "14px" }}>
        <div className="mode-picker" role="group" aria-label="Angle unit" style={{ marginBottom: 0 }}>
          <button
            type="button"
            className={`mode-picker__button${angleMode === "deg" ? " is-active" : ""}`}
            aria-pressed={angleMode === "deg"}
            onClick={() => handleAngleChange("deg")}
          >
            DEG (Degrees)
          </button>
          <button
            type="button"
            className={`mode-picker__button${angleMode === "rad" ? " is-active" : ""}`}
            aria-pressed={angleMode === "rad"}
            onClick={() => handleAngleChange("rad")}
          >
            RAD (Radians)
          </button>
        </div>

        <div className="calculator-card__actions" role="group" aria-label="Memory controls">
          <button type="button" className="reset-btn" onClick={() => handleMemory("mc")} aria-label="Memory Clear">
            MC
          </button>
          <button type="button" className="reset-btn" onClick={() => handleMemory("mr")} aria-label="Memory Recall">
            MR
          </button>
          <button type="button" className="reset-btn" onClick={() => handleMemory("m+")} aria-label="Memory Add">
            M+
          </button>
          <button type="button" className="reset-btn" onClick={() => handleMemory("m-")} aria-label="Memory Subtract">
            M−
          </button>
        </div>
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          evaluateCurrent(expression, angleMode, ans);
        }}
      >
        <div className="field" style={{ marginBottom: "12px" }}>
          <label title="Type or tap keys. Supports +, −, *, /, %, ^, pi, e, ans, trig, log, ln, sqrt, cbrt, and fact()." htmlFor={inputId}>Expression</label>
          <span className="sr-only" id={hintId}>
            Type or tap keys. Supports +, −, *, /, %, ^, pi, e, ans, trig, log, ln, sqrt, cbrt, and fact().
          </span>
          <input
            id={inputId}
            className="advanced-calculator__expression"
            type="text"
            inputMode="text"
            autoComplete="off"
            maxLength={160}
            value={expression}
            aria-invalid={error ? true : undefined}
            aria-describedby={`${hintId}${error ? ` ${errorId}` : ""}`}
            onChange={(event) => {
              setExpression(event.target.value);
              setResultText(null);
              setError("");
            }}
            placeholder="Example: sin(30) + sqrt(16)"
          />
          {error ? (
            <p className="field__error" id={errorId}>
              {error}
            </p>
          ) : null}
        </div>

        <div
          className={`answer-panel${resultText !== null && !error ? " answer-panel--success" : ""}`}
          aria-live="polite"
          aria-atomic="true"
          style={{ marginBottom: "14px" }}
        >
          {error ? (
            <>
              <p className="answer-panel__label">CHECK YOUR EXPRESSION</p>
              <p className="answer-panel__explanation">{error}</p>
            </>
          ) : resultText !== null ? (
            <>
              <p className="answer-panel__label">RESULT ({angleMode.toUpperCase()})</p>
              <p className="answer-panel__value">{resultText}</p>
              <p className="answer-panel__explanation">
                Ans = {formatScientificValue(ans)}
                {memory !== 0 ? ` · Memory = ${formatScientificValue(memory)}` : ""}
              </p>
            </>
          ) : (
            <>
              <p className="answer-panel__label">READY TO CALCULATE</p>
              <p className="answer-panel__explanation">
                Press Calculate or Enter to evaluate. Ans = {formatScientificValue(ans)}
                {memory !== 0 ? ` · Memory = ${formatScientificValue(memory)}` : ""}
              </p>
            </>
          )}
        </div>

        <div className="advanced-calculator__keys" role="group" aria-label="Scientific calculator keypad">
          {KEYS.map((key) => (
            <button
              key={`${key.label}-${key.value}`}
              type="button"
              className={`advanced-calculator__key advanced-calculator__key--${key.kind}`}
              aria-label={key.ariaLabel ?? `Insert ${key.label}`}
              onClick={() => handleKeyPress(key.value)}
            >
              {key.label}
            </button>
          ))}
          <button
            type="button"
            className="advanced-calculator__clear"
            onClick={() => {
              setExpression("");
              setResultText(null);
              setError("");
            }}
          >
            Clear
          </button>
          <button type="submit" className="advanced-calculator__equals">
            Calculate (=)
          </button>
        </div>
      </form>

      <p className="formula-caption">
        <span>Parser</span> Allowlisted recursive-descent evaluator (max 160 chars, 64 tokens, 20 nested groups; no eval).
      </p>
    </section>
  );
}
