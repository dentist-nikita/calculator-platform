"use client";

import { useMemo, useState } from "react";
import { calculateLcm } from "@/lib/calculators/lcm-calculator";

const DEFAULT_NUMBERS = "12, 18, 24";
const nf = new Intl.NumberFormat("en-US");

export function LcmCalculator() {
  const [numbers, setNumbers] = useState(DEFAULT_NUMBERS);

  function handleReset() {
    setNumbers(DEFAULT_NUMBERS);
  }

  const calculation = useMemo(() => calculateLcm({ numbers }), [numbers]);
  const error = !calculation.ok ? calculation.error : undefined;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="lcm-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">BASIC MATH · EXACT BIGINT ARITHMETIC</p>
          <h2 id="lcm-calculator-heading">Least Common Multiple (LCM)</h2>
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
                htmlFor="lcm-numbers"
                title="Enter 2 to 16 whole integers separated by commas (e.g., 12, 18, 24)."
              >
                Integers (comma-separated)
              </label>
              <span className="sr-only" id="lcm-numbers-hint">
                Enter at least 2 whole integers separated by commas, up to 32 characters total.
              </span>
              <div className={`number-input${error ? " has-error" : ""}`}>
                <input
                  id="lcm-numbers"
                  type="text"
                  inputMode="text"
                  autoComplete="off"
                  maxLength={32}
                  value={numbers}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={`lcm-numbers-hint${error ? " lcm-numbers-error" : ""}`}
                  onChange={(e) => setNumbers(e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  ℤ
                </span>
              </div>
              {error ? (
                <p className="field__error" id="lcm-numbers-error" role="alert">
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
                <p className="answer-panel__label">LEAST COMMON MULTIPLE</p>
                <p className="answer-panel__value">{nf.format(calculation.result.lcm)}</p>
                <p className="answer-panel__explanation">
                  LCM({calculation.result.values.map((v) => nf.format(v)).join(", ")}) ={" "}
                  {nf.format(calculation.result.lcm)}
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span> LCM(a, b) = (|a| ÷ GCD(|a|, |b|)) × |b| via Euclidean GCD
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Companion GCF</span>
                  <strong className="mortgage-stat__value">
                    {nf.format(calculation.result.gcf)}
                  </strong>
                  <span className="mortgage-stat__sub">Greatest common factor</span>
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
