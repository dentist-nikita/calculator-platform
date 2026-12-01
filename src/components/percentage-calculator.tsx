"use client";

import { useMemo, useState } from "react";
import { calculatePercentage, type PercentageMode } from "@/lib/calculators/percentage";

const modes: { id: PercentageMode; label: string }[] = [
  { id: "part-of-whole", label: "Find a percentage" },
  { id: "percent-change", label: "Percent change" },
  { id: "percent-difference", label: "Percent difference" },
];

const fieldCopy: Record<PercentageMode, [{ label: string; hint: string }, { label: string; hint: string }]> = {
  "part-of-whole": [
    { label: "Part", hint: "The amount you want to compare." },
    { label: "Whole", hint: "The total amount; it must not be zero." },
  ],
  "percent-change": [
    { label: "Old value", hint: "The starting value; it must be greater than zero." },
    { label: "New value", hint: "The value after the change." },
  ],
  "percent-difference": [
    { label: "Value 1", hint: "The first value to compare." },
    { label: "Value 2", hint: "The second value to compare." },
  ],
};

export function PercentageCalculator() {
  const [mode, setMode] = useState<PercentageMode>("part-of-whole");
  const [first, setFirst] = useState("25");
  const [second, setSecond] = useState("200");
  const result = useMemo(() => calculatePercentage({ mode, first, second }), [mode, first, second]);
  const labels = fieldCopy[mode];

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">PERCENTAGE TOOL</p>
          <h2 id="calculator-heading">Enter your values</h2>
        </div>
        <span className="local-badge"><span aria-hidden="true">●</span> Calculated on this device</span>
      </div>

      <div className="mode-picker" role="group" aria-label="Choose a percentage calculation">
        {modes.map((item) => (
          <button
            className={`mode-picker__button${mode === item.id ? " is-active" : ""}`}
            key={item.id}
            type="button"
            aria-pressed={mode === item.id}
            onClick={() => setMode(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="input-grid">
        {([first, second] as const).map((value, index) => {
          const field = index === 0 ? "first" : "second";
          const setter = index === 0 ? setFirst : setSecond;
          const error = !result.ok && result.field === field ? result.error : undefined;
          const id = `percentage-${field}`;
          return (
            <div className="field" key={field}>
              <label htmlFor={id}>{labels[index].label}</label>
              <span className="field__hint" id={`${id}-hint`}>{labels[index].hint}</span>
              <div className={`number-input${error ? " has-error" : ""}`}>
                <input
                  id={id}
                  aria-describedby={`${id}-hint${error ? ` ${id}-error` : ""}`}
                  aria-invalid={error ? true : undefined}
                  inputMode="decimal"
                  maxLength={32}
                  type="text"
                  autoComplete="off"
                  value={value}
                  onChange={(event) => setter(event.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">123</span>
              </div>
              {error ? <p className="field__error" id={`${id}-error`}>{error}</p> : null}
            </div>
          );
        })}
      </div>

      <div className={`answer-panel${result.ok ? " answer-panel--success" : ""}`} aria-live="polite" aria-atomic="true">
        {result.ok ? (
          <>
            <p className="answer-panel__label">RESULT</p>
            <p className="answer-panel__value">{result.result.formatted}<span>%</span></p>
            <p className="answer-panel__explanation">{result.result.explanation}</p>
          </>
        ) : (
          <>
            <p className="answer-panel__label">CHECK YOUR INPUT</p>
            <p className="answer-panel__explanation">{result.error}</p>
          </>
        )}
      </div>

      {result.ok ? <p className="formula-caption"><span>Formula</span> {result.result.formula}</p> : null}
    </section>
  );
}
