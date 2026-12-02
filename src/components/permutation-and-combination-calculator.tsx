"use client";

import { useMemo, useState } from "react";
import {
  calculatePermutationAndCombination,
  type PermCombField,
  type PermCombInput,
  type PermCombMode,
} from "@/lib/calculators/permutation-and-combination-calculator";

const INITIAL_INPUT: PermCombInput = {
  mode: "withoutRepetition",
  n: "6",
  r: "2",
};

export function PermutationAndCombinationCalculator() {
  const [form, setForm] = useState<PermCombInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculatePermutationAndCombination(form), [form]);

  function updateField<K extends keyof PermCombInput>(key: K, value: PermCombInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: PermCombField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="perm-comb-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">MATH · STATISTICS</p>
          <h2 id="perm-comb-heading">Set size (n) &amp; subset size (r)</h2>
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

      <div className="mode-picker" role="group" aria-label="Repetition rule">
        {(
          [
            { id: "withoutRepetition", label: "Without Repetition" },
            { id: "withRepetition", label: "With Repetition" },
          ] as Array<{ id: PermCombMode; label: string }>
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
          <div className="input-grid">
            <div className="field">
              <label
                title="Total number of distinct items in the set (whole number 0 to 1,000)."
                htmlFor="pc-n"
              >
                Total items in set (n)
              </label>
              <span className="sr-only" id="pc-n-hint">
                Enter a whole number between 0 and 1,000 for total items n.
              </span>
              <div className="number-input">
                <input
                  id="pc-n"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.n}
                  aria-invalid={fieldError("n") ? true : undefined}
                  aria-describedby={`pc-n-hint${fieldError("n") ? " pc-n-error" : ""}`}
                  onChange={(e) => updateField("n", e.target.value)}
                />
              </div>
              {fieldError("n") && (
                <p className="field__error" id="pc-n-error" role="alert">
                  {fieldError("n")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                title="Number of items chosen in each subset or arrangement (whole number 0 to 1,000)."
                htmlFor="pc-r"
              >
                Items chosen (r)
              </label>
              <span className="sr-only" id="pc-r-hint">
                Enter a whole number for subset size r.
              </span>
              <div className="number-input">
                <input
                  id="pc-r"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.r}
                  aria-invalid={fieldError("r") ? true : undefined}
                  aria-describedby={`pc-r-hint${fieldError("r") ? " pc-r-error" : ""}`}
                  onChange={(e) => updateField("r", e.target.value)}
                />
              </div>
              {fieldError("r") && (
                <p className="field__error" id="pc-r-error" role="alert">
                  {fieldError("r")}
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
                  {res.mode === "withoutRepetition"
                    ? `PERMUTATIONS P(${res.n}, ${res.r}) · COMBINATIONS C(${res.n}, ${res.r})`
                    : `WITH REPETITION · n = ${res.n}, r = ${res.r}`}
                </p>
                <p className="answer-panel__value">{res.permutationsDisplay}</p>
                <p className="answer-panel__explanation">
                  Permutations (order matters): {res.permutationsDisplay} · Combinations (order
                  doesn&apos;t matter): {res.combinationsDisplay}
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula:</span>
                {res.mode === "withoutRepetition"
                  ? "P(n,r) = n! ÷ (n−r)! · C(n,r) = n! ÷ [r!(n−r)!]"
                  : "P_rep = nʳ · C_rep = (n+r−1)! ÷ [r!(n−1)!]"}
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Permutations (order matters)</span>
                  <strong className="mortgage-stat__value">{res.permutationsDisplay}</strong>
                  <span className="mortgage-stat__sub">
                    {res.permutationsDigits} digit{res.permutationsDigits === 1 ? "" : "s"}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Combinations (order ignored)</span>
                  <strong className="mortgage-stat__value">{res.combinationsDisplay}</strong>
                  <span className="mortgage-stat__sub">
                    {res.combinationsDigits} digit{res.combinationsDigits === 1 ? "" : "s"}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid non-negative integers n and r."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (res.permutationsDigits > 21 || res.combinationsDigits > 21) && (
        <div className="mortgage-results">
          <div className="mortgage-schedule">
            <div className="mortgage-schedule__header">
              <h3>Exact BigInt integer values</h3>
            </div>
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">Type</th>
                    <th scope="col">Exact integer</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Permutations</td>
                    <td style={{ wordBreak: "break-all" }}>{res.permutationsExact}</td>
                  </tr>
                  <tr>
                    <td>Combinations</td>
                    <td style={{ wordBreak: "break-all" }}>{res.combinationsExact}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
