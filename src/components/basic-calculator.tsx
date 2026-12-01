"use client";

import { useState } from "react";

type Operator = "+" | "−" | "×" | "÷";

const keys = ["7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", "0", ".", "=", "+"];

export function BasicCalculator() {
  const [display, setDisplay] = useState("0");
  const [stored, setStored] = useState<number | null>(null);
  const [operator, setOperator] = useState<Operator | null>(null);
  const [replaceDisplay, setReplaceDisplay] = useState(false);
  const [error, setError] = useState("");

  function clear() {
    setDisplay("0");
    setStored(null);
    setOperator(null);
    setReplaceDisplay(false);
    setError("");
  }

  function calculate(left: number, right: number, op: Operator): number | null {
    if (op === "+") return left + right;
    if (op === "−") return left - right;
    if (op === "×") return left * right;
    return right === 0 ? null : left / right;
  }

  function press(key: string) {
    setError("");
    if (key === "C") return clear();
    if (key === "⌫") {
      if (replaceDisplay) return;
      setDisplay((value) => value.length <= 1 ? "0" : value.slice(0, -1));
      return;
    }
    if (/^\d$/.test(key) || key === ".") {
      if (replaceDisplay) {
        setDisplay(key === "." ? "0." : key);
        setReplaceDisplay(false);
      } else if (key !== "." || !display.includes(".")) {
        setDisplay((value) => value === "0" && key !== "." ? key : value.length < 16 ? value + key : value);
      }
      return;
    }
    if (["+", "−", "×", "÷"].includes(key)) {
      const current = Number(display);
      if (!Number.isFinite(current)) return clear();
      if (operator && stored !== null && !replaceDisplay) {
        const result = calculate(stored, current, operator as Operator);
        if (result === null || !Number.isFinite(result)) {
          setError("Cannot divide by zero.");
          return;
        }
        const normalized = Number(result.toPrecision(12));
        setDisplay(String(normalized));
        setStored(normalized);
      } else {
        setStored(current);
      }
      setOperator(key as Operator);
      setReplaceDisplay(true);
      return;
    }
    if (key === "=" && operator && stored !== null) {
      const result = calculate(stored, Number(display), operator);
      if (result === null || !Number.isFinite(result)) {
        setError("Cannot divide by zero.");
      } else {
        setDisplay(String(Number(result.toPrecision(12))));
        setStored(null);
        setOperator(null);
        setReplaceDisplay(true);
      }
    }
  }

  return (
    <section className="basic-calculator" aria-labelledby="basic-calculator-title">
      <div className="basic-calculator__heading"><p className="eyebrow">QUICK TOOL</p><h2 id="basic-calculator-title">Basic calculator</h2></div>
      <output className="basic-calculator__display" aria-live="polite" aria-label={`Calculator display: ${display}`}>{display}</output>
      {error && <p className="basic-calculator__error" role="alert">{error}</p>}
      <div className="basic-calculator__keys" aria-label="Calculator keys">
        <button className="basic-calculator__utility" type="button" onClick={() => press("C")}>Clear</button>
        <button className="basic-calculator__utility" type="button" onClick={() => press("⌫")} aria-label="Delete last digit">⌫</button>
        {keys.map((key) => <button className={"=" === key ? "basic-calculator__equals" : ["+", "−", "×", "÷"].includes(key) ? "basic-calculator__operator" : ""} key={key} type="button" onClick={() => press(key)} aria-label={key === "=" ? "Equals" : key}>{key}</button>)}
      </div>
      <p className="basic-calculator__note">For quick arithmetic. Use a dedicated tool for detailed calculations.</p>
    </section>
  );
}
