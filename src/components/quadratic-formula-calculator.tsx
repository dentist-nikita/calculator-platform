"use client";

import { useMemo, useState } from "react";
import {
  calculateQuadratic,
  formatQuadraticNumber,
  type QuadraticField,
  type QuadraticInput,
} from "@/lib/calculators/quadratic-formula-calculator";

const INITIAL_INPUT: QuadraticInput = {
  a: "1",
  b: "-5",
  c: "6",
};

export function QuadraticFormulaCalculator() {
  const [form, setForm] = useState<QuadraticInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateQuadratic(form), [form]);

  function updateField<K extends keyof QuadraticInput>(key: K, value: QuadraticInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: QuadraticField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  function renderRootsHeadline() {
    if (!res) return "";
    if (res.nature === "two-real" && res.realRoot1 !== null && res.realRoot2 !== null) {
      return `x₁ = ${formatQuadraticNumber(res.realRoot1)}, x₂ = ${formatQuadraticNumber(res.realRoot2)}`;
    }
    if (res.nature === "one-repeated-real" && res.realRoot1 !== null) {
      return `x = ${formatQuadraticNumber(res.realRoot1)}`;
    }
    if (res.complexRealPart !== null && res.complexImagPart !== null) {
      const realStr = formatQuadraticNumber(res.complexRealPart);
      const imagStr = formatQuadraticNumber(res.complexImagPart);
      return `${realStr} ± ${imagStr}i`;
    }
    return "";
  }

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="quadratic-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">MATH · ALGEBRA</p>
          <h2 id="quadratic-heading">Solve ax² + bx + c = 0</h2>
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

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label htmlFor="quad-a" title="Quadratic coefficient a (must not be 0).">
                Coefficient a (x²)
              </label>
              <span className="sr-only" id="quad-a-hint">
                Enter coefficient a for the x squared term. Must not be zero.
              </span>
              <div className={`number-input${fieldError("a") ? " has-error" : ""}`}>
                <input
                  id="quad-a"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  autoComplete="off"
                  value={form.a}
                  aria-invalid={fieldError("a") ? true : undefined}
                  aria-describedby={`quad-a-hint${fieldError("a") ? " quad-a-error" : ""}`}
                  onChange={(e) => updateField("a", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">a</span>
              </div>
              {fieldError("a") && (
                <p className="field__error" id="quad-a-error" role="alert">
                  {fieldError("a")}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="quad-b" title="Linear coefficient b for the x term.">
                Coefficient b (x)
              </label>
              <span className="sr-only" id="quad-b-hint">
                Enter coefficient b for the linear x term.
              </span>
              <div className={`number-input${fieldError("b") ? " has-error" : ""}`}>
                <input
                  id="quad-b"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  autoComplete="off"
                  value={form.b}
                  aria-invalid={fieldError("b") ? true : undefined}
                  aria-describedby={`quad-b-hint${fieldError("b") ? " quad-b-error" : ""}`}
                  onChange={(e) => updateField("b", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">b</span>
              </div>
              {fieldError("b") && (
                <p className="field__error" id="quad-b-error" role="alert">
                  {fieldError("b")}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="quad-c" title="Constant term c.">
                Constant c
              </label>
              <span className="sr-only" id="quad-c-hint">
                Enter the constant term c.
              </span>
              <div className={`number-input${fieldError("c") ? " has-error" : ""}`}>
                <input
                  id="quad-c"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  autoComplete="off"
                  value={form.c}
                  aria-invalid={fieldError("c") ? true : undefined}
                  aria-describedby={`quad-c-hint${fieldError("c") ? " quad-c-error" : ""}`}
                  onChange={(e) => updateField("c", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">c</span>
              </div>
              {fieldError("c") && (
                <p className="field__error" id="quad-c-error" role="alert">
                  {fieldError("c")}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div
                className="answer-panel answer-panel--success"
                aria-live="polite"
                aria-atomic="true"
              >
                <p className="answer-panel__label">
                  {res.nature === "two-real"
                    ? "TWO REAL ROOTS"
                    : res.nature === "one-repeated-real"
                      ? "ONE REPEATED REAL ROOT"
                      : "TWO COMPLEX CONJUGATE ROOTS"}
                </p>
                <p className="answer-panel__value" style={{ fontSize: "24px" }}>
                  {renderRootsHeadline()}
                </p>
                <p className="answer-panel__explanation">
                  Discriminant Δ = b² − 4ac = {formatQuadraticNumber(res.discriminant)}.{" "}
                  {res.discriminant > 0
                    ? "Because Δ > 0, the parabola crosses the x-axis twice."
                    : res.discriminant === 0
                      ? "Because Δ = 0, the vertex touches the x-axis at one point."
                      : "Because Δ < 0, the parabola does not intersect the real x-axis."}
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula:</span> x = (−b ± √(b² − 4ac)) ÷ (2a)
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Vertex (h, k)</span>
                  <strong className="mortgage-stat__value">
                    ({formatQuadraticNumber(res.vertexX)}, {formatQuadraticNumber(res.vertexY)})
                  </strong>
                  <span className="mortgage-stat__sub">
                    Axis of symmetry: x = {formatQuadraticNumber(res.vertexX)}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Vieta&apos;s Sum &amp; Product</span>
                  <strong className="mortgage-stat__value">
                    Sum: {formatQuadraticNumber(res.rootSum)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    Product: {formatQuadraticNumber(res.rootProduct)}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid coefficients a, b, and c."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
