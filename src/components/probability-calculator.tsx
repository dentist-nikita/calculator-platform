"use client";

import { useMemo, useState } from "react";
import {
  calculateProbability,
  formatProb,
  type ProbabilityField,
  type ProbabilityInput,
  type ProbabilityMode,
} from "@/lib/calculators/probability-calculator";
import { formatPercent } from "@/lib/calculators/stats-helpers";

const INITIAL_INPUT: ProbabilityInput = {
  mode: "twoEvents",
  pA: "0.5",
  pB: "0.4",
  mean: "0",
  stdDev: "1",
  lowerBound: "-1",
  upperBound: "1",
};

export function ProbabilityCalculator() {
  const [form, setForm] = useState<ProbabilityInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateProbability(form), [form]);

  function updateField<K extends keyof ProbabilityInput>(key: K, value: ProbabilityInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: ProbabilityField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="probability-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">MATH · STATISTICS</p>
          <h2 id="probability-heading">Independent events &amp; normal range</h2>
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

      <div className="mode-picker" role="group" aria-label="Probability model">
        {(
          [
            { id: "twoEvents", label: "Two Independent Events" },
            { id: "normal", label: "Normal Distribution Range" },
          ] as Array<{ id: ProbabilityMode; label: string }>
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
          {form.mode === "twoEvents" ? (
            <div className="input-grid">
              <div className="field">
                <label
                  title="Probability of event A occurring, from 0 to 1."
                  htmlFor="prob-a"
                >
                  Probability of A, P(A)
                </label>
                <span className="sr-only" id="prob-a-hint">
                  Enter a decimal probability between 0 and 1 for event A.
                </span>
                <div className="number-input">
                  <input
                    id="prob-a"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.pA}
                    aria-invalid={fieldError("pA") ? true : undefined}
                    aria-describedby={`prob-a-hint${fieldError("pA") ? " prob-a-error" : ""}`}
                    onChange={(e) => updateField("pA", e.target.value)}
                  />
                </div>
                {fieldError("pA") && (
                  <p className="field__error" id="prob-a-error" role="alert">
                    {fieldError("pA")}
                  </p>
                )}
              </div>

              <div className="field">
                <label
                  title="Probability of independent event B occurring, from 0 to 1."
                  htmlFor="prob-b"
                >
                  Probability of B, P(B)
                </label>
                <span className="sr-only" id="prob-b-hint">
                  Enter a decimal probability between 0 and 1 for independent event B.
                </span>
                <div className="number-input">
                  <input
                    id="prob-b"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.pB}
                    aria-invalid={fieldError("pB") ? true : undefined}
                    aria-describedby={`prob-b-hint${fieldError("pB") ? " prob-b-error" : ""}`}
                    onChange={(e) => updateField("pB", e.target.value)}
                  />
                </div>
                {fieldError("pB") && (
                  <p className="field__error" id="prob-b-error" role="alert">
                    {fieldError("pB")}
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="input-grid">
              <div className="field">
                <label title="Population mean μ of the normal distribution." htmlFor="prob-mean">
                  Mean (μ)
                </label>
                <span className="sr-only" id="prob-mean-hint">
                  Enter the normal distribution mean.
                </span>
                <div className="number-input">
                  <input
                    id="prob-mean"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.mean}
                    aria-invalid={fieldError("mean") ? true : undefined}
                    aria-describedby={`prob-mean-hint${fieldError("mean") ? " prob-mean-error" : ""}`}
                    onChange={(e) => updateField("mean", e.target.value)}
                  />
                </div>
                {fieldError("mean") && (
                  <p className="field__error" id="prob-mean-error" role="alert">
                    {fieldError("mean")}
                  </p>
                )}
              </div>

              <div className="field">
                <label
                  title="Positive standard deviation σ of the normal distribution."
                  htmlFor="prob-sd"
                >
                  Standard deviation (σ)
                </label>
                <span className="sr-only" id="prob-sd-hint">
                  Enter a positive standard deviation greater than 0.
                </span>
                <div className="number-input">
                  <input
                    id="prob-sd"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.stdDev}
                    aria-invalid={fieldError("stdDev") ? true : undefined}
                    aria-describedby={`prob-sd-hint${fieldError("stdDev") ? " prob-sd-error" : ""}`}
                    onChange={(e) => updateField("stdDev", e.target.value)}
                  />
                </div>
                {fieldError("stdDev") && (
                  <p className="field__error" id="prob-sd-error" role="alert">
                    {fieldError("stdDev")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Lower bound a for P(a ≤ X ≤ b)." htmlFor="prob-low">
                  Lower bound (a)
                </label>
                <span className="sr-only" id="prob-low-hint">
                  Enter the lower bound of the normal interval.
                </span>
                <div className="number-input">
                  <input
                    id="prob-low"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.lowerBound}
                    aria-invalid={fieldError("lowerBound") ? true : undefined}
                    aria-describedby={`prob-low-hint${fieldError("lowerBound") ? " prob-low-error" : ""}`}
                    onChange={(e) => updateField("lowerBound", e.target.value)}
                  />
                </div>
                {fieldError("lowerBound") && (
                  <p className="field__error" id="prob-low-error" role="alert">
                    {fieldError("lowerBound")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Upper bound b for P(a ≤ X ≤ b)." htmlFor="prob-high">
                  Upper bound (b)
                </label>
                <span className="sr-only" id="prob-high-hint">
                  Enter the upper bound of the normal interval (must be ≥ a).
                </span>
                <div className="number-input">
                  <input
                    id="prob-high"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.upperBound}
                    aria-invalid={fieldError("upperBound") ? true : undefined}
                    aria-describedby={`prob-high-hint${fieldError("upperBound") ? " prob-high-error" : ""}`}
                    onChange={(e) => updateField("upperBound", e.target.value)}
                  />
                </div>
                {fieldError("upperBound") && (
                  <p className="field__error" id="prob-high-error" role="alert">
                    {fieldError("upperBound")}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            res.mode === "twoEvents" ? (
              <>
                <div
                  className="answer-panel answer-panel--success"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  <p className="answer-panel__label">BOTH OCCUR · P(A ∩ B)</p>
                  <p className="answer-panel__value">{formatProb(res.pBoth)}</p>
                  <p className="answer-panel__explanation">
                    {formatPercent(res.pBoth)} chance both occur · {formatPercent(res.pEither)}{" "}
                    chance either A or B occurs.
                  </p>
                </div>
                <p className="formula-caption">
                  <span>Formula:</span> P(A ∩ B) = P(A) × P(B) · P(A ∪ B) = P(A) + P(B) − P(A ∩ B)
                </p>
                <div className="calculator-workbench__stats">
                  <div className="mortgage-stat">
                    <span className="mortgage-stat__label">Either A or B: P(A ∪ B)</span>
                    <strong className="mortgage-stat__value">{formatProb(res.pEither)}</strong>
                    <span className="mortgage-stat__sub">{formatPercent(res.pEither)}</span>
                  </div>
                  <div className="mortgage-stat">
                    <span className="mortgage-stat__label">Neither A nor B</span>
                    <strong className="mortgage-stat__value">{formatProb(res.pNeither)}</strong>
                    <span className="mortgage-stat__sub">{formatPercent(res.pNeither)}</span>
                  </div>
                  <div className="mortgage-stat">
                    <span className="mortgage-stat__label">A occurs, not B</span>
                    <strong className="mortgage-stat__value">{formatProb(res.pANotB)}</strong>
                    <span className="mortgage-stat__sub">{formatPercent(res.pANotB)}</span>
                  </div>
                  <div className="mortgage-stat">
                    <span className="mortgage-stat__label">Exactly one (XOR)</span>
                    <strong className="mortgage-stat__value">{formatProb(res.pXor)}</strong>
                    <span className="mortgage-stat__sub">{formatPercent(res.pXor)}</span>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div
                  className="answer-panel answer-panel--success"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  <p className="answer-panel__label">
                    P({formatProb(res.lowerBound)} ≤ X ≤ {formatProb(res.upperBound)})
                  </p>
                  <p className="answer-panel__value">{formatProb(res.pBetween)}</p>
                  <p className="answer-panel__explanation">
                    {formatPercent(res.pBetween)} of values fall between {formatProb(res.lowerBound)}{" "}
                    and {formatProb(res.upperBound)} (z = {formatProb(res.zLower)} to{" "}
                    {formatProb(res.zUpper)}).
                  </p>
                </div>
                <p className="formula-caption">
                  <span>Formula:</span> P(a ≤ X ≤ b) = Φ((b − μ) ÷ σ) − Φ((a − μ) ÷ σ)
                </p>
                <div className="calculator-workbench__stats">
                  <div className="mortgage-stat">
                    <span className="mortgage-stat__label">Left tail P(X &lt; a)</span>
                    <strong className="mortgage-stat__value">{formatProb(res.pBelowLower)}</strong>
                    <span className="mortgage-stat__sub">z₁ = {formatProb(res.zLower)}</span>
                  </div>
                  <div className="mortgage-stat">
                    <span className="mortgage-stat__label">Right tail P(X &gt; b)</span>
                    <strong className="mortgage-stat__value">{formatProb(res.pAboveUpper)}</strong>
                    <span className="mortgage-stat__sub">z₂ = {formatProb(res.zUpper)}</span>
                  </div>
                  <div className="mortgage-stat">
                    <span className="mortgage-stat__label">Outside range</span>
                    <strong className="mortgage-stat__value">{formatProb(res.pOutside)}</strong>
                    <span className="mortgage-stat__sub">{formatPercent(res.pOutside)}</span>
                  </div>
                </div>
              </>
            )
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid probability inputs."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
