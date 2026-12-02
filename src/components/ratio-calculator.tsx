"use client";

import { useMemo, useState } from "react";
import {
  calculateRatio,
  formatRatioNumber,
  type ProportionTarget,
  type RatioField,
  type RatioInput,
  type RatioMode,
  type ScaleDirection,
} from "@/lib/calculators/ratio-calculator";

const INITIAL_INPUT: RatioInput = {
  mode: "proportion",
  solveFor: "d",
  a: "3",
  b: "4",
  c: "600",
  d: "800",
  scaleA: "250",
  scaleB: "280",
  scaleDirection: "shrink",
  scaleFactor: "2.5",
};

export function RatioCalculator() {
  const [form, setForm] = useState<RatioInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateRatio(form), [form]);

  function updateField<K extends keyof RatioInput>(key: K, value: RatioInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: RatioField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="ratio-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">MATH · PROPORTIONS &amp; SCALING</p>
          <h2 id="ratio-heading">Solve proportions &amp; scale ratios</h2>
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

      <div className="mode-picker" role="group" aria-label="Ratio mode">
        {(
          [
            { id: "proportion", label: "Solve A : B = C : D" },
            { id: "simplify-scale", label: "Simplify & Scale A : B" },
          ] as Array<{ id: RatioMode; label: string }>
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
          {form.mode === "proportion" ? (
            <>
              <div className="input-grid">
                <div className="field" style={{ gridColumn: "1 / -1" }}>
                  <label htmlFor="ratio-solve-for" title="Select which variable in A : B = C : D to solve for.">
                    Solve for term
                  </label>
                  <span className="sr-only" id="ratio-solve-for-hint">
                    Choose whether to solve for A, B, C, or D in the proportion A to B equals C to D.
                  </span>
                  <div className="number-input">
                    <select
                      id="ratio-solve-for"
                      value={form.solveFor}
                      aria-describedby="ratio-solve-for-hint"
                      onChange={(e) => updateField("solveFor", e.target.value as ProportionTarget)}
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
                      <option value="d">Solve for D (A : B = C : ?)</option>
                      <option value="c">Solve for C (A : B = ? : D)</option>
                      <option value="b">Solve for B (A : ? = C : D)</option>
                      <option value="a">Solve for A (? : B = C : D)</option>
                    </select>
                  </div>
                </div>

                {(["a", "b", "c", "d"] as ProportionTarget[])
                  .filter((term) => term !== form.solveFor)
                  .map((term) => {
                    const err = fieldError(term);
                    const id = `ratio-${term}`;
                    return (
                      <div className="field" key={term}>
                        <label
                          htmlFor={id}
                          title={`Value for term ${term.toUpperCase()} in A : B = C : D.`}
                        >
                          Term {term.toUpperCase()}
                        </label>
                        <span className="sr-only" id={`${id}-hint`}>
                          Enter a finite number for term {term.toUpperCase()}.
                        </span>
                        <div className={`number-input${err ? " has-error" : ""}`}>
                          <input
                            id={id}
                            type="text"
                            inputMode="decimal"
                            maxLength={32}
                            autoComplete="off"
                            value={form[term]}
                            aria-invalid={err ? true : undefined}
                            aria-describedby={`${id}-hint${err ? ` ${id}-error` : ""}`}
                            onChange={(e) => updateField(term, e.target.value)}
                          />
                          <span className="number-input__suffix" aria-hidden="true">
                            {term.toUpperCase()}
                          </span>
                        </div>
                        {err && (
                          <p className="field__error" id={`${id}-error`} role="alert">
                            {err}
                          </p>
                        )}
                      </div>
                    );
                  })}
              </div>
            </>
          ) : (
            <div className="input-grid">
              <div className="field">
                <label htmlFor="ratio-scale-a" title="First part A of the ratio A : B (> 0).">
                  First term (A)
                </label>
                <span className="sr-only" id="ratio-scale-a-hint">
                  Enter a positive number greater than 0 for A.
                </span>
                <div className={`number-input${fieldError("scaleA") ? " has-error" : ""}`}>
                  <input
                    id="ratio-scale-a"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    autoComplete="off"
                    value={form.scaleA}
                    aria-invalid={fieldError("scaleA") ? true : undefined}
                    aria-describedby={`ratio-scale-a-hint${fieldError("scaleA") ? " ratio-scale-a-error" : ""}`}
                    onChange={(e) => updateField("scaleA", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">A</span>
                </div>
                {fieldError("scaleA") && (
                  <p className="field__error" id="ratio-scale-a-error" role="alert">
                    {fieldError("scaleA")}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="ratio-scale-b" title="Second part B of the ratio A : B (> 0).">
                  Second term (B)
                </label>
                <span className="sr-only" id="ratio-scale-b-hint">
                  Enter a positive number greater than 0 for B.
                </span>
                <div className={`number-input${fieldError("scaleB") ? " has-error" : ""}`}>
                  <input
                    id="ratio-scale-b"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    autoComplete="off"
                    value={form.scaleB}
                    aria-invalid={fieldError("scaleB") ? true : undefined}
                    aria-describedby={`ratio-scale-b-hint${fieldError("scaleB") ? " ratio-scale-b-error" : ""}`}
                    onChange={(e) => updateField("scaleB", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">B</span>
                </div>
                {fieldError("scaleB") && (
                  <p className="field__error" id="ratio-scale-b-error" role="alert">
                    {fieldError("scaleB")}
                  </p>
                )}
              </div>

              <div className="field">
                <label htmlFor="ratio-direction" title="Multiply (enlarge) or divide (shrink) both terms by the factor.">
                  Scaling direction
                </label>
                <span className="sr-only" id="ratio-direction-hint">
                  Choose whether to enlarge or shrink the ratio.
                </span>
                <div className="number-input">
                  <select
                    id="ratio-direction"
                    value={form.scaleDirection}
                    aria-describedby="ratio-direction-hint"
                    onChange={(e) => updateField("scaleDirection", e.target.value as ScaleDirection)}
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
                    <option value="enlarge">Enlarge (× factor)</option>
                    <option value="shrink">Shrink (÷ factor)</option>
                  </select>
                </div>
              </div>

              <div className="field">
                <label htmlFor="ratio-factor" title="Positive scaling factor (> 0).">
                  Scale factor
                </label>
                <span className="sr-only" id="ratio-factor-hint">
                  Enter a positive scale factor greater than 0.
                </span>
                <div className={`number-input${fieldError("scaleFactor") ? " has-error" : ""}`}>
                  <input
                    id="ratio-factor"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    autoComplete="off"
                    value={form.scaleFactor}
                    aria-invalid={fieldError("scaleFactor") ? true : undefined}
                    aria-describedby={`ratio-factor-hint${fieldError("scaleFactor") ? " ratio-factor-error" : ""}`}
                    onChange={(e) => updateField("scaleFactor", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">×</span>
                </div>
                {fieldError("scaleFactor") && (
                  <p className="field__error" id="ratio-factor-error" role="alert">
                    {fieldError("scaleFactor")}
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
                <p className="answer-panel__label">{res.primaryLabel}</p>
                <p className="answer-panel__value">{res.primaryValueText}</p>
                <p className="answer-panel__explanation">
                  {res.mode === "proportion" && res.c !== undefined && res.d !== undefined
                    ? `${formatRatioNumber(res.a)} : ${formatRatioNumber(res.b)} = ${formatRatioNumber(res.c)} : ${formatRatioNumber(res.d)}`
                    : `Original ${formatRatioNumber(res.a)} : ${formatRatioNumber(res.b)}${
                        res.simplifiedA !== null && res.simplifiedB !== null
                          ? ` simplifies to ${formatRatioNumber(res.simplifiedA)} : ${formatRatioNumber(res.simplifiedB)}`
                          : ""
                      }.`}
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula:</span> A ÷ B = C ÷ D ⇔ A × D = B × C
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Simplified / Unit Ratio</span>
                  <strong className="mortgage-stat__value">
                    {res.simplifiedA !== null && res.simplifiedB !== null
                      ? `${formatRatioNumber(res.simplifiedA)} : ${formatRatioNumber(res.simplifiedB)}`
                      : res.unitRatioOneToX !== null
                        ? `1 : ${formatRatioNumber(res.unitRatioOneToX, 4)}`
                        : "—"}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.unitRatioOneToX !== null
                      ? `1 : ${formatRatioNumber(res.unitRatioOneToX, 4)}`
                      : "A = 0"}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">
                    {res.mode === "simplify-scale" ? "Part Percentages" : "Decimal Quotient (A ÷ B)"}
                  </span>
                  <strong className="mortgage-stat__value">
                    {res.mode === "simplify-scale" && res.percentA != null && res.percentB != null
                      ? `${formatRatioNumber(res.percentA, 2)}% / ${formatRatioNumber(res.percentB, 2)}%`
                      : res.decimalRatio !== null
                        ? formatRatioNumber(res.decimalRatio, 6)
                        : "Undefined"}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.decimalRatio !== null ? `A/B = ${formatRatioNumber(res.decimalRatio, 4)}` : ""}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid ratio values."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
