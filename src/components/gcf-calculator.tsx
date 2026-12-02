"use client";

import { useMemo, useState } from "react";
import { calculateGcf } from "@/lib/calculators/gcf-calculator";

const DEFAULT_NUMBERS = "24, 36, 60";
const nf = new Intl.NumberFormat("en-US");

export function GcfCalculator() {
  const [numbers, setNumbers] = useState(DEFAULT_NUMBERS);

  function handleReset() {
    setNumbers(DEFAULT_NUMBERS);
  }

  const calculation = useMemo(() => calculateGcf({ numbers }), [numbers]);
  const error = !calculation.ok ? calculation.error : undefined;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="gcf-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">BASIC MATH · EUCLIDEAN ALGORITHM</p>
          <h2 id="gcf-calculator-heading">Greatest Common Factor (GCF / GCD)</h2>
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

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label
                htmlFor="gcf-numbers"
                title="Enter 2 to 16 whole integers separated by commas (e.g., 24, 36, 60)."
              >
                Integers (comma-separated)
              </label>
              <span className="sr-only" id="gcf-numbers-hint">
                Enter at least 2 whole integers separated by commas, up to 32 characters total.
              </span>
              <div className={`number-input${error ? " has-error" : ""}`}>
                <input
                  id="gcf-numbers"
                  type="text"
                  inputMode="text"
                  autoComplete="off"
                  maxLength={32}
                  value={numbers}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={`gcf-numbers-hint${error ? " gcf-numbers-error" : ""}`}
                  onChange={(e) => setNumbers(e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  ℤ
                </span>
              </div>
              {error ? (
                <p className="field__error" id="gcf-numbers-error" role="alert">
                  {error}
                </p>
              ) : null}
            </div>
          </div>
        </div>

        <div className="calculator-workbench__result">
          {calculation.ok ? (
            <>
              <div
                className="answer-panel answer-panel--success"
                aria-live="polite"
                aria-atomic="true"
              >
                <p className="answer-panel__label">GREATEST COMMON FACTOR</p>
                <p className="answer-panel__value">{nf.format(calculation.result.gcf)}</p>
                <p className="answer-panel__explanation">
                  GCF({calculation.result.values.map((v) => nf.format(v)).join(", ")}) ={" "}
                  {nf.format(calculation.result.gcf)}
                  {calculation.result.gcf === BigInt(1) ? " (coprime)" : ""}
                </p>
              </div>
              <p className="formula-caption">
                <span>Algorithm</span> Euclidean division: GCD(a, b) = GCD(b, a mod b)
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Companion LCM</span>
                  <strong className="mortgage-stat__value">
                    {nf.format(calculation.result.lcm)}
                  </strong>
                  <span className="mortgage-stat__sub">Least common multiple</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Integers Parsed</span>
                  <strong className="mortgage-stat__value">{calculation.result.count}</strong>
                  <span className="mortgage-stat__sub">Exact BigInt values</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">{calculation.error}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
