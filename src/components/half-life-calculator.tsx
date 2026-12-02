"use client";

import { useMemo, useState } from "react";
import {
  calculateHalfLife,
  formatHalfLifeNumber,
  type HalfLifeField,
  type HalfLifeInput,
  type HalfLifeSolveFor,
} from "@/lib/calculators/half-life-calculator";

const INITIAL_INPUT: HalfLifeInput = {
  solveFor: "nt",
  n0: "100",
  nt: "12.5",
  t: "15",
  tHalf: "5",
};

export function HalfLifeCalculator() {
  const [form, setForm] = useState<HalfLifeInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateHalfLife(form), [form]);

  function updateField<K extends keyof HalfLifeInput>(key: K, value: HalfLifeInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: HalfLifeField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="half-life-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">MATH · EXPONENTIAL DECAY</p>
          <h2 id="half-life-heading">Solve exponential decay N(t) = N₀(½)^(t / t₁/₂)</h2>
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

      <div className="mode-picker" role="group" aria-label="Solve for">
        {(
          [
            { id: "nt", label: "Remaining N(t)" },
            { id: "n0", label: "Initial N₀" },
            { id: "t", label: "Time (t)" },
            { id: "tHalf", label: "Half-life (t₁/₂)" },
          ] as Array<{ id: HalfLifeSolveFor; label: string }>
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mode-picker__button${form.solveFor === item.id ? " is-active" : ""}`}
            aria-pressed={form.solveFor === item.id}
            onClick={() => updateField("solveFor", item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            {form.solveFor !== "n0" && (
              <div className="field">
                <label htmlFor="hl-n0" title="Starting quantity N₀ at time t = 0 (must be > 0).">
                  Initial quantity (N₀)
                </label>
                <span className="sr-only" id="hl-n0-hint">
                  Enter the initial quantity at t = 0. Must be greater than 0.
                </span>
                <div className={`number-input${fieldError("n0") ? " has-error" : ""}`}>
                  <input
                    id="hl-n0"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    autoComplete="off"
                    value={form.n0}
                    aria-invalid={fieldError("n0") ? true : undefined}
                    aria-describedby={`hl-n0-hint${fieldError("n0") ? " hl-n0-error" : ""}`}
                    onChange={(e) => updateField("n0", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">N₀</span>
                </div>
                {fieldError("n0") && (
                  <p className="field__error" id="hl-n0-error" role="alert">
                    {fieldError("n0")}
                  </p>
                )}
              </div>
            )}

            {form.solveFor !== "nt" && (
              <div className="field">
                <label htmlFor="hl-nt" title="Remaining quantity N(t) after elapsed time t (must be > 0).">
                  Remaining quantity N(t)
                </label>
                <span className="sr-only" id="hl-nt-hint">
                  Enter the remaining quantity after elapsed time t. Must be greater than 0.
                </span>
                <div className={`number-input${fieldError("nt") ? " has-error" : ""}`}>
                  <input
                    id="hl-nt"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    autoComplete="off"
                    value={form.nt}
                    aria-invalid={fieldError("nt") ? true : undefined}
                    aria-describedby={`hl-nt-hint${fieldError("nt") ? " hl-nt-error" : ""}`}
                    onChange={(e) => updateField("nt", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">N(t)</span>
                </div>
                {fieldError("nt") && (
                  <p className="field__error" id="hl-nt-error" role="alert">
                    {fieldError("nt")}
                  </p>
                )}
              </div>
            )}

            {form.solveFor !== "t" && (
              <div className="field">
                <label htmlFor="hl-t" title="Elapsed time t in the same time units as half-life.">
                  Time elapsed (t)
                </label>
                <span className="sr-only" id="hl-t-hint">
                  Enter elapsed time using the same time unit as the half-life.
                </span>
                <div className={`number-input${fieldError("t") ? " has-error" : ""}`}>
                  <input
                    id="hl-t"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    autoComplete="off"
                    value={form.t}
                    aria-invalid={fieldError("t") ? true : undefined}
                    aria-describedby={`hl-t-hint${fieldError("t") ? " hl-t-error" : ""}`}
                    onChange={(e) => updateField("t", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">t</span>
                </div>
                {fieldError("t") && (
                  <p className="field__error" id="hl-t-error" role="alert">
                    {fieldError("t")}
                  </p>
                )}
              </div>
            )}

            {form.solveFor !== "tHalf" && (
              <div className="field">
                <label htmlFor="hl-thalf" title="Time required for the quantity to decrease by half (must be > 0).">
                  Half-life (t₁/₂)
                </label>
                <span className="sr-only" id="hl-thalf-hint">
                  Enter the half-life in the same time unit as elapsed time. Must be greater than 0.
                </span>
                <div className={`number-input${fieldError("tHalf") ? " has-error" : ""}`}>
                  <input
                    id="hl-thalf"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    autoComplete="off"
                    value={form.tHalf}
                    aria-invalid={fieldError("tHalf") ? true : undefined}
                    aria-describedby={`hl-thalf-hint${fieldError("tHalf") ? " hl-thalf-error" : ""}`}
                    onChange={(e) => updateField("tHalf", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">t₁/₂</span>
                </div>
                {fieldError("tHalf") && (
                  <p className="field__error" id="hl-thalf-error" role="alert">
                    {fieldError("tHalf")}
                  </p>
                )}
              </div>
            )}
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
                  {res.solveFor === "nt"
                    ? "REMAINING QUANTITY N(t)"
                    : res.solveFor === "n0"
                      ? "INITIAL QUANTITY (N₀)"
                      : res.solveFor === "t"
                        ? "ELAPSED TIME (t)"
                        : "HALF-LIFE (t₁/₂)"}
                </p>
                <p className="answer-panel__value">{formatHalfLifeNumber(res.primaryValue)}</p>
                <p className="answer-panel__explanation">
                  {formatHalfLifeNumber(res.halfLivesElapsed)} half-lives elapsed ·{" "}
                  {formatHalfLifeNumber(res.percentRemaining, 2)}% of initial quantity remaining.
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula:</span> N(t) = N₀ × (½)^(t ÷ t₁/₂) = N₀ × e^(−λt)
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Decay Constant (λ)</span>
                  <strong className="mortgage-stat__value">
                    {formatHalfLifeNumber(res.decayConstant)}
                  </strong>
                  <span className="mortgage-stat__sub">ln(2) ÷ t₁/₂ per unit time</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Mean Lifetime (τ)</span>
                  <strong className="mortgage-stat__value">
                    {formatHalfLifeNumber(res.meanLifetime)}
                  </strong>
                  <span className="mortgage-stat__sub">1 ÷ λ = t₁/₂ ÷ ln(2)</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid positive decay parameters."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
