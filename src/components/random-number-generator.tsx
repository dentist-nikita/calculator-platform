"use client";

import { useEffect, useState } from "react";
import {
  formatRandomValue,
  generateRandomNumbers,
  validateRandomNumberInput,
  type RandomEvaluation,
  type RandomField,
  type RandomMode,
  type RandomNumberInput,
  type RandomSortOrder,
} from "@/lib/calculators/random-number-generator";

const INITIAL_INPUT: RandomNumberInput = {
  mode: "integer",
  min: "1",
  max: "100",
  count: "1",
  allowDuplicates: true,
  precision: "2",
  sortOrder: "none",
};

export function RandomNumberGenerator() {
  const [form, setForm] = useState<RandomNumberInput>(INITIAL_INPUT);
  const [evaluation, setEvaluation] = useState<RandomEvaluation | null>(null);

  const validation = validateRandomNumberInput(form);

  useEffect(() => {
    setEvaluation(generateRandomNumbers(INITIAL_INPUT));
  }, []);

  function updateField<K extends keyof RandomNumberInput>(key: K, value: RandomNumberInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleGenerate() {
    setEvaluation(generateRandomNumbers(form));
  }

  function handleModeChange(mode: RandomMode) {
    const next: RandomNumberInput =
      mode === "decimal"
        ? { ...form, mode, min: "0.2", max: "112.5" }
        : { ...form, mode, min: "1", max: "100" };
    setForm(next);
    setEvaluation(generateRandomNumbers(next));
  }

  function handleReset() {
    setForm(INITIAL_INPUT);
    setEvaluation(generateRandomNumbers(INITIAL_INPUT));
  }

  function fieldError(key: RandomField): string | undefined {
    if (!validation.ok && validation.field === key) return validation.error;
    if (evaluation && !evaluation.ok && evaluation.field === key) return evaluation.error;
    return undefined;
  }

  const res = evaluation && evaluation.ok ? evaluation.result : null;
  const activeError = !validation.ok
    ? validation.error
    : evaluation && !evaluation.ok
      ? evaluation.error
      : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="rng-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">MATH · PROBABILITY &amp; SAMPLING</p>
          <h2 id="rng-calculator-heading">Configure your random draw</h2>
        </div>
        <div className="calculator-card__actions">
          <span className="local-badge">
            <span aria-hidden="true">●</span> Calculated on this device
          </span>
          <button type="button" className="reset-btn" onClick={handleReset}>
            Reset defaults
          </button>
        </div>
      </div>

      <div className="mode-picker" role="group" aria-label="Number type">
        {(
          [
            { id: "integer", label: "Integers" },
            { id: "decimal", label: "Decimals" },
          ] as Array<{ id: RandomMode; label: string }>
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mode-picker__button${form.mode === item.id ? " is-active" : ""}`}
            aria-pressed={form.mode === item.id}
            onClick={() => handleModeChange(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label
                htmlFor="rng-min"
                title="Inclusive lower bound for generated numbers (-1,000,000,000 to 1,000,000,000)."
              >
                Lower limit (min)
              </label>
              <span className="sr-only" id="rng-min-hint">
                Inclusive lower bound for generated numbers.
              </span>
              <div className={`number-input${fieldError("min") ? " has-error" : ""}`}>
                <input
                  id="rng-min"
                  type="text"
                  inputMode={form.mode === "integer" ? "numeric" : "decimal"}
                  maxLength={32}
                  autoComplete="off"
                  value={form.min}
                  aria-invalid={fieldError("min") ? true : undefined}
                  aria-describedby={`rng-min-hint${fieldError("min") ? " rng-min-error" : ""}`}
                  onChange={(e) => updateField("min", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">min</span>
              </div>
              {fieldError("min") && (
                <p className="field__error" id="rng-min-error" role="alert">
                  {fieldError("min")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                htmlFor="rng-max"
                title="Inclusive upper bound for generated numbers (must be greater than or equal to lower limit)."
              >
                Upper limit (max)
              </label>
              <span className="sr-only" id="rng-max-hint">
                Inclusive upper bound for generated numbers.
              </span>
              <div className={`number-input${fieldError("max") ? " has-error" : ""}`}>
                <input
                  id="rng-max"
                  type="text"
                  inputMode={form.mode === "integer" ? "numeric" : "decimal"}
                  maxLength={32}
                  autoComplete="off"
                  value={form.max}
                  aria-invalid={fieldError("max") ? true : undefined}
                  aria-describedby={`rng-max-hint${fieldError("max") ? " rng-max-error" : ""}`}
                  onChange={(e) => updateField("max", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">max</span>
              </div>
              {fieldError("max") && (
                <p className="field__error" id="rng-max-error" role="alert">
                  {fieldError("max")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                htmlFor="rng-count"
                title="How many random numbers to generate (1 to 1,000)."
              >
                Quantity to generate
              </label>
              <span className="sr-only" id="rng-count-hint">
                Whole number between 1 and 1,000.
              </span>
              <div className={`number-input${fieldError("count") ? " has-error" : ""}`}>
                <input
                  id="rng-count"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  autoComplete="off"
                  value={form.count}
                  aria-invalid={fieldError("count") ? true : undefined}
                  aria-describedby={`rng-count-hint${fieldError("count") ? " rng-count-error" : ""}`}
                  onChange={(e) => updateField("count", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">qty</span>
              </div>
              {fieldError("count") && (
                <p className="field__error" id="rng-count-error" role="alert">
                  {fieldError("count")}
                </p>
              )}
            </div>

            {form.mode === "decimal" && (
              <div className="field">
                <label
                  htmlFor="rng-precision"
                  title="Number of decimal places to round each generated value (0 to 10)."
                >
                  Decimal places
                </label>
                <span className="sr-only" id="rng-precision-hint">
                  Whole number from 0 to 10.
                </span>
                <div className={`number-input${fieldError("precision") ? " has-error" : ""}`}>
                  <input
                    id="rng-precision"
                    type="text"
                    inputMode="numeric"
                    maxLength={32}
                    autoComplete="off"
                    value={form.precision}
                    aria-invalid={fieldError("precision") ? true : undefined}
                    aria-describedby={`rng-precision-hint${fieldError("precision") ? " rng-precision-error" : ""}`}
                    onChange={(e) => updateField("precision", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">dp</span>
                </div>
                {fieldError("precision") && (
                  <p className="field__error" id="rng-precision-error" role="alert">
                    {fieldError("precision")}
                  </p>
                )}
              </div>
            )}
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center", marginTop: "14px" }}>
            <button
              type="button"
              className="mode-picker__button is-active"
              onClick={handleGenerate}
            >
              Generate numbers
            </button>
            <label
              htmlFor="rng-duplicates"
              style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "14px", cursor: "pointer" }}
              title="Uncheck to draw unique values without replacement."
            >
              <input
                id="rng-duplicates"
                type="checkbox"
                checked={form.allowDuplicates}
                onChange={(e) => updateField("allowDuplicates", e.target.checked)}
              />
              Allow duplicates
            </label>
          </div>

          <details className="mortgage-disclosure">
            <summary>Sorting options</summary>
            <div className="mortgage-disclosure__body">
              <div className="input-grid">
                <div className="field">
                  <label htmlFor="rng-sort" title="Optional sort order for generated output.">
                    Sort order
                  </label>
                  <span className="sr-only" id="rng-sort-hint">
                    Choose whether to keep draw order or sort ascending or descending.
                  </span>
                  <div className="number-input">
                    <select
                      id="rng-sort"
                      value={form.sortOrder}
                      aria-describedby="rng-sort-hint"
                      onChange={(e) => updateField("sortOrder", e.target.value as RandomSortOrder)}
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
                      <option value="none">Draw order (unsorted)</option>
                      <option value="asc">Ascending (low to high)</option>
                      <option value="desc">Descending (high to low)</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </details>
        </div>

        <div className="calculator-workbench__result">
          {activeError ? (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">{activeError}</p>
            </div>
          ) : res ? (
            <>
              <div
                className="answer-panel answer-panel--success"
                aria-live="polite"
                aria-atomic="true"
              >
                <p className="answer-panel__label">
                  {res.count === 1 ? "RANDOM NUMBER" : `GENERATED NUMBERS (${res.count})`}
                </p>
                <p
                  className="answer-panel__value"
                  style={res.count > 4 ? { fontSize: "20px", lineHeight: 1.45, wordBreak: "break-word" } : undefined}
                >
                  {res.formattedValues.join(", ")}
                </p>
                <p className="answer-panel__explanation">
                  Drawn uniformly from [{formatRandomValue(res.min, res.mode, res.precision)},{" "}
                  {formatRandomValue(res.max, res.mode, res.precision)}] using{" "}
                  <code>crypto.getRandomValues</code> ({res.allowDuplicates ? "with replacement" : "unique"}).
                </p>
              </div>
              <p className="formula-caption">
                <span>Method:</span> Cryptographically uniform CSPRNG with rejection sampling (no modulo bias)
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Sample Min / Max</span>
                  <strong className="mortgage-stat__value">
                    {formatRandomValue(res.sampleMin, res.mode, res.precision)} /{" "}
                    {formatRandomValue(res.sampleMax, res.mode, res.precision)}
                  </strong>
                  <span className="mortgage-stat__sub">Range: {res.min} to {res.max}</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Sample Mean</span>
                  <strong className="mortgage-stat__value">
                    {res.sampleMean.toLocaleString("en-US", { maximumFractionDigits: 4 })}
                  </strong>
                  <span className="mortgage-stat__sub">
                    Sum: {res.sampleSum.toLocaleString("en-US", { maximumFractionDigits: 4 })}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">READY</p>
              <p className="answer-panel__explanation">
                Click &ldquo;Generate numbers&rdquo; to draw values on this device.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
