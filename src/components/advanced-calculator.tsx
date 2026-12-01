"use client";

import { useState } from "react";
import { AngleMode, evaluateScientificExpression } from "@/lib/scientific-expression";

const keys = [
  { label: "sin", value: "sin(", kind: "function" }, { label: "cos", value: "cos(", kind: "function" }, { label: "tan", value: "tan(", kind: "function" }, { label: "√", value: "sqrt(", kind: "function" }, { label: "xʸ", value: "^", kind: "operator" },
  { label: "ln", value: "ln(", kind: "function" }, { label: "log", value: "log(", kind: "function" }, { label: "(", value: "(", kind: "utility" }, { label: ")", value: ")", kind: "utility" }, { label: "÷", value: "/", kind: "operator" },
  { label: "7", value: "7", kind: "number" }, { label: "8", value: "8", kind: "number" }, { label: "9", value: "9", kind: "number" }, { label: "π", value: "pi", kind: "constant" }, { label: "×", value: "*", kind: "operator" },
  { label: "4", value: "4", kind: "number" }, { label: "5", value: "5", kind: "number" }, { label: "6", value: "6", kind: "number" }, { label: "e", value: "e", kind: "constant" }, { label: "−", value: "-", kind: "operator" },
  { label: "1", value: "1", kind: "number" }, { label: "2", value: "2", kind: "number" }, { label: "3", value: "3", kind: "number" }, { label: ".", value: ".", kind: "number" }, { label: "+", value: "+", kind: "operator" },
  { label: "0", value: "0", kind: "number" }, { label: "abs", value: "abs(", kind: "function" }, { label: "%", value: "%", kind: "operator" }, { label: "⌫", value: "backspace", kind: "utility" },
] as const;

function formatResult(value: number): string {
  if (Object.is(value, -0)) return "0";
  return String(Number(value.toPrecision(12)));
}

export function AdvancedCalculator() {
  const [expression, setExpression] = useState("sin(30)");
  const [angleMode, setAngleMode] = useState<AngleMode>("deg");
  const [result, setResult] = useState<string | null>("0.5");
  const [error, setError] = useState("");

  function enter(value: string) {
    setExpression((current) => value === "backspace" ? current.slice(0, -1) : `${current}${value}`);
    setResult(null);
    setError("");
  }

  function calculate() {
    try {
      setResult(formatResult(evaluateScientificExpression(expression, angleMode)));
      setError("");
    } catch (cause) {
      setResult(null);
      setError(cause instanceof Error ? cause.message : "Check the expression.");
    }
  }

  return (
    <section className="advanced-calculator" aria-labelledby="advanced-calculator-title">
      <div className="advanced-calculator__topline">
        <div><p className="eyebrow">ON THIS DEVICE</p><h2 id="advanced-calculator-title">Scientific calculator</h2></div>
        <div className="angle-picker" role="group" aria-label="Angle unit">
          <button type="button" aria-pressed={angleMode === "deg"} onClick={() => setAngleMode("deg")}>DEG</button>
          <button type="button" aria-pressed={angleMode === "rad"} onClick={() => setAngleMode("rad")}>RAD</button>
        </div>
      </div>
      <form onSubmit={(event) => { event.preventDefault(); calculate(); }}>
        <label className="visually-hidden" htmlFor="advanced-expression">Expression</label>
        <input id="advanced-expression" className="advanced-calculator__expression" type="text" inputMode="text" autoComplete="off" maxLength={160} value={expression} onChange={(event) => { setExpression(event.target.value); setResult(null); setError(""); }} placeholder="Example: sin(30) + sqrt(16)" />
        <div className="advanced-calculator__answer" aria-live="polite">
          {error ? <p className="advanced-calculator__error" role="alert">{error}</p> : result !== null ? <><span>RESULT</span><output>{result}</output></> : <span className="advanced-calculator__hint">Enter an expression and select calculate</span>}
        </div>
        <div className="advanced-calculator__keys" aria-label="Scientific calculator keys">
          {keys.map((key) => <button className={`advanced-calculator__key advanced-calculator__key--${key.kind}`} key={`${key.label}-${key.value}`} type="button" onClick={() => enter(key.value)} aria-label={key.label === "⌫" ? "Delete last character" : `Insert ${key.label}`}>{key.label}</button>)}
          <button className="advanced-calculator__clear" type="button" onClick={() => { setExpression(""); setResult(null); setError(""); }}>Clear</button>
          <button className="advanced-calculator__equals" type="submit">Calculate</button>
        </div>
      </form>
      <p className="advanced-calculator__note">Supports arithmetic, parentheses, powers, roots, logarithms, and trig functions. Maximum 160 characters and 64 tokens. Expressions are evaluated locally without code execution.</p>
    </section>
  );
}
