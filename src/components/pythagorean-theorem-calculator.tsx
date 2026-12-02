"use client";

import { useMemo, useState } from "react";
import {
  calculatePythagorean,
  type PythagoreanField,
  type PythagoreanInput,
  type PythagoreanSolveFor,
} from "@/lib/calculators/pythagorean-theorem-calculator";

const INITIAL_INPUT: PythagoreanInput = {
  solveFor: "c",
  a: "3",
  b: "4",
  c: "5",
};

const SOLVE_OPTIONS: { id: PythagoreanSolveFor; label: string }[] = [
  { id: "c", label: "Hypotenuse (c)" },
  { id: "a", label: "Leg (a)" },
  { id: "b", label: "Leg (b)" },
];

function fmt(n: number, decimals = 4): string {
  return n.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  });
}

export function PythagoreanTheoremCalculator() {
  const [form, setForm] = useState<PythagoreanInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculatePythagorean(form), [form]);

  function fieldError(field: PythagoreanField): string | undefined {
    return !calculation.ok && calculation.field === field ? calculation.error : undefined;
  }

  function renderSideField(
    field: PythagoreanField,
    label: string,
    tooltip: string,
  ) {
    if (form.solveFor === field) return null;
    const err = fieldError(field);
    return (
      <div className="field" key={field}>
        <label htmlFor={`pyth-${field}`} title={tooltip}>
          {label}
        </label>
        <span className="sr-only" id={`pyth-${field}-hint`}>
          {tooltip}
        </span>
        <div className={`number-input${err ? " has-error" : ""}`}>
          <input
            id={`pyth-${field}`}
            type="text"
            inputMode="decimal"
            maxLength={32}
            value={form[field]}
            aria-invalid={err ? true : undefined}
            aria-describedby={`pyth-${field}-hint${err ? ` pyth-${field}-error` : ""}`}
            onChange={(e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))}
          />
          <span className="unit">units</span>
        </div>
        {err && (
          <p className="field__error" id={`pyth-${field}-error`} role="alert">
            {err}
          </p>
        )}
      </div>
    );
  }

  return (
    <section className="calculator-card" aria-label="Pythagorean theorem calculator">
      <div className="calculator-card__topline">
        <span className="local-badge">Calculated on this device</span>
        <button
          type="button"
          className="reset-btn"
          onClick={() => setForm(INITIAL_INPUT)}
        >
          Reset defaults
        </button>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="mode-picker" role="group" aria-label="Side to solve for">
            {SOLVE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={form.solveFor === opt.id ? "is-active" : undefined}
                aria-pressed={form.solveFor === opt.id}
                onClick={() => setForm((prev) => ({ ...prev, solveFor: opt.id }))}
              >
                Solve {opt.label}
              </button>
            ))}
          </div>

          <div className="input-grid">
            {renderSideField("a", "Leg a", "Length of right triangle leg a (> 0)")}
            {renderSideField("b", "Leg b", "Length of right triangle leg b (> 0)")}
            {renderSideField(
              "c",
              "Hypotenuse c",
              "Length of right triangle hypotenuse c (must be greater than the known leg)",
            )}
          </div>
        </div>

        <div className="calculator-workbench__result">
          <div
            className={`answer-panel${calculation.ok ? " answer-panel--success" : ""}`}
            aria-live="polite"
          >
            {calculation.ok ? (
              <>
                <span className="answer-panel__eyebrow">
                  SOLVED {calculation.result.solveFor.toUpperCase()}
                </span>
                <div className="answer-panel__value">
                  {calculation.result.solveFor} ={" "}
                  {fmt(
                    calculation.result.solveFor === "a"
                      ? calculation.result.a
                      : calculation.result.solveFor === "b"
                        ? calculation.result.b
                        : calculation.result.c,
                  )}
                </div>
                <p className="formula-caption">{calculation.result.equationSteps}</p>

                <div className="mortgage-summary-grid">
                  <div className="mortgage-stat">
                    <span>Leg a / Leg b</span>
                    <strong>
                      {fmt(calculation.result.a)} / {fmt(calculation.result.b)}
                    </strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>Hypotenuse (c)</span>
                    <strong>{fmt(calculation.result.c)}</strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>Area / Perimeter</span>
                    <strong>
                      {fmt(calculation.result.area)} / {fmt(calculation.result.perimeter)}
                    </strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>Angles (α / β)</span>
                    <strong>
                      {fmt(calculation.result.angleAlphaDeg, 2)}° /{" "}
                      {fmt(calculation.result.angleBetaDeg, 2)}°
                    </strong>
                  </div>
                </div>
              </>
            ) : (
              <>
                <span className="answer-panel__eyebrow">CHECK YOUR INPUT</span>
                <p className="answer-panel__error">{calculation.error}</p>
              </>
            )}
          </div>
          <p className="mortgage-disclosure">
            Assumes a Euclidean right triangle with 90° angle opposite hypotenuse c.
          </p>
        </div>
      </div>
    </section>
  );
}
