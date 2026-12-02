"use client";

import { useMemo, useState } from "react";
import { formatPercent, formatStatNumber } from "@/lib/calculators/stats-helpers";
import {
  calculateZScore,
  type ZScoreField,
  type ZScoreInput,
  type ZScoreMode,
} from "@/lib/calculators/z-score-calculator";

const INITIAL_INPUT: ZScoreInput = {
  mode: "rawToZ",
  rawScore: "5",
  mean: "3",
  stdDev: "2",
  z1: "-1",
  z2: "1.96",
};

export function ZScoreCalculator() {
  const [form, setForm] = useState<ZScoreInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateZScore(form), [form]);

  function updateField<K extends keyof ZScoreInput>(key: K, value: ZScoreInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: ZScoreField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="zscore-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">MATH · STATISTICS</p>
          <h2 id="zscore-heading">Standard normal score &amp; p-values</h2>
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

      <div className="mode-picker" role="group" aria-label="Z-score mode">
        {(
          [
            { id: "rawToZ", label: "Raw Score to Z-Score" },
            { id: "twoZ", label: "Between Two Z-Scores" },
          ] as Array<{ id: ZScoreMode; label: string }>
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
          {form.mode === "rawToZ" ? (
            <div className="input-grid">
              <div className="field">
                <label title="Observed value or raw score x." htmlFor="zs-raw">
                  Raw score (x)
                </label>
                <span className="sr-only" id="zs-raw-hint">
                  Enter the observed raw score x.
                </span>
                <div className="number-input">
                  <input
                    id="zs-raw"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.rawScore}
                    aria-invalid={fieldError("rawScore") ? true : undefined}
                    aria-describedby={`zs-raw-hint${fieldError("rawScore") ? " zs-raw-error" : ""}`}
                    onChange={(e) => updateField("rawScore", e.target.value)}
                  />
                </div>
                {fieldError("rawScore") && (
                  <p className="field__error" id="zs-raw-error" role="alert">
                    {fieldError("rawScore")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Population mean μ." htmlFor="zs-mean">
                  Population mean (μ)
                </label>
                <span className="sr-only" id="zs-mean-hint">
                  Enter the population mean μ.
                </span>
                <div className="number-input">
                  <input
                    id="zs-mean"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.mean}
                    aria-invalid={fieldError("mean") ? true : undefined}
                    aria-describedby={`zs-mean-hint${fieldError("mean") ? " zs-mean-error" : ""}`}
                    onChange={(e) => updateField("mean", e.target.value)}
                  />
                </div>
                {fieldError("mean") && (
                  <p className="field__error" id="zs-mean-error" role="alert">
                    {fieldError("mean")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Positive population standard deviation σ." htmlFor="zs-sd">
                  Standard deviation (σ)
                </label>
                <span className="sr-only" id="zs-sd-hint">
                  Enter a positive standard deviation greater than 0.
                </span>
                <div className="number-input">
                  <input
                    id="zs-sd"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.stdDev}
                    aria-invalid={fieldError("stdDev") ? true : undefined}
                    aria-describedby={`zs-sd-hint${fieldError("stdDev") ? " zs-sd-error" : ""}`}
                    onChange={(e) => updateField("stdDev", e.target.value)}
                  />
                </div>
                {fieldError("stdDev") && (
                  <p className="field__error" id="zs-sd-error" role="alert">
                    {fieldError("stdDev")}
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="input-grid">
              <div className="field">
                <label title="First z-score bound Z₁." htmlFor="zs-z1">
                  Left z-score (Z₁)
                </label>
                <span className="sr-only" id="zs-z1-hint">
                  Enter the first z-score between -100 and 100.
                </span>
                <div className="number-input">
                  <input
                    id="zs-z1"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.z1}
                    aria-invalid={fieldError("z1") ? true : undefined}
                    aria-describedby={`zs-z1-hint${fieldError("z1") ? " zs-z1-error" : ""}`}
                    onChange={(e) => updateField("z1", e.target.value)}
                  />
                </div>
                {fieldError("z1") && (
                  <p className="field__error" id="zs-z1-error" role="alert">
                    {fieldError("z1")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Second z-score bound Z₂." htmlFor="zs-z2">
                  Right z-score (Z₂)
                </label>
                <span className="sr-only" id="zs-z2-hint">
                  Enter the second z-score between -100 and 100.
                </span>
                <div className="number-input">
                  <input
                    id="zs-z2"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.z2}
                    aria-invalid={fieldError("z2") ? true : undefined}
                    aria-describedby={`zs-z2-hint${fieldError("z2") ? " zs-z2-error" : ""}`}
                    onChange={(e) => updateField("z2", e.target.value)}
                  />
                </div>
                {fieldError("z2") && (
                  <p className="field__error" id="zs-z2-error" role="alert">
                    {fieldError("z2")}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            res.mode === "rawToZ" ? (
              <>
                <div
                  className="answer-panel answer-panel--success"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  <p className="answer-panel__label">Z-SCORE (z)</p>
                  <p className="answer-panel__value">{formatStatNumber(res.zScore, 6)}</p>
                  <p className="answer-panel__explanation">
                    Left-tail P(Z ≤ z) = {formatStatNumber(res.pLeft, 6)} ({formatPercent(res.pLeft)}
                    ) · Two-tailed p = {formatStatNumber(res.pTwoTailed, 6)}
                  </p>
                </div>
                <p className="formula-caption">
                  <span>Formula:</span> z = (x − μ) ÷ σ
                </p>
                <div className="calculator-workbench__stats">
                  <div className="mortgage-stat">
                    <span className="mortgage-stat__label">Left tail P(Z ≤ z)</span>
                    <strong className="mortgage-stat__value">
                      {formatStatNumber(res.pLeft, 6)}
                    </strong>
                    <span className="mortgage-stat__sub">{formatPercent(res.pLeft)}</span>
                  </div>
                  <div className="mortgage-stat">
                    <span className="mortgage-stat__label">Right tail P(Z ≥ z)</span>
                    <strong className="mortgage-stat__value">
                      {formatStatNumber(res.pRight, 6)}
                    </strong>
                    <span className="mortgage-stat__sub">{formatPercent(res.pRight)}</span>
                  </div>
                  <div className="mortgage-stat">
                    <span className="mortgage-stat__label">Two-tailed p-value</span>
                    <strong className="mortgage-stat__value">
                      {formatStatNumber(res.pTwoTailed, 6)}
                    </strong>
                    <span className="mortgage-stat__sub">{formatPercent(res.pTwoTailed)}</span>
                  </div>
                  <div className="mortgage-stat">
                    <span className="mortgage-stat__label">Within ±|z|</span>
                    <strong className="mortgage-stat__value">
                      {formatStatNumber(res.pWithinSymmetric, 6)}
                    </strong>
                    <span className="mortgage-stat__sub">
                      {formatPercent(res.pWithinSymmetric)}
                    </span>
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
                    P({formatStatNumber(res.z1, 4)} ≤ Z ≤ {formatStatNumber(res.z2, 4)})
                  </p>
                  <p className="answer-panel__value">{formatStatNumber(res.pBetween, 6)}</p>
                  <p className="answer-panel__explanation">
                    {formatPercent(res.pBetween)} of the standard normal curve lies between Z₁ and
                    Z₂.
                  </p>
                </div>
                <p className="formula-caption">
                  <span>Formula:</span> P(Z₁ ≤ Z ≤ Z₂) = Φ(Z₂) − Φ(Z₁)
                </p>
                <div className="calculator-workbench__stats">
                  <div className="mortgage-stat">
                    <span className="mortgage-stat__label">Φ(Z₁)</span>
                    <strong className="mortgage-stat__value">
                      {formatStatNumber(res.pBelowZ1, 6)}
                    </strong>
                    <span className="mortgage-stat__sub">Z₁ = {formatStatNumber(res.z1, 4)}</span>
                  </div>
                  <div className="mortgage-stat">
                    <span className="mortgage-stat__label">Φ(Z₂)</span>
                    <strong className="mortgage-stat__value">
                      {formatStatNumber(res.pBelowZ2, 6)}
                    </strong>
                    <span className="mortgage-stat__sub">Z₂ = {formatStatNumber(res.z2, 4)}</span>
                  </div>
                  <div className="mortgage-stat">
                    <span className="mortgage-stat__label">Outside [Z₁, Z₂]</span>
                    <strong className="mortgage-stat__value">
                      {formatStatNumber(res.pOutside, 6)}
                    </strong>
                    <span className="mortgage-stat__sub">{formatPercent(res.pOutside)}</span>
                  </div>
                </div>
              </>
            )
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid z-score inputs."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
