"use client";

import { useMemo, useState } from "react";
import {
  calculateRoot,
  type RootField,
  type RootMode,
} from "@/lib/calculators/root-calculator";

const modes: { id: RootMode; label: string }[] = [
  { id: "square", label: "Square root (√x)" },
  { id: "cube", label: "Cube root (∛x)" },
  { id: "nth", label: "General nth root (ⁿ√x)" },
];

const MODE_DEFAULTS: Record<RootMode, { radicand: string; index: string }> = {
  square: { radicand: "144", index: "2" },
  cube: { radicand: "27", index: "3" },
  nth: { radicand: "81", index: "4" },
};

const nf = new Intl.NumberFormat("en-US", { maximumFractionDigits: 10 });

function formatRootValue(value: number): string {
  if (Object.is(value, -0) || value === 0) return "0";
  if (Math.abs(value) >= 1e12 || (Math.abs(value) > 0 && Math.abs(value) < 1e-8)) {
    return value.toExponential(8).replace(/\.?0+e/, "e");
  }
  return nf.format(value);
}

export function RootCalculator() {
  const [mode, setMode] = useState<RootMode>("square");
  const [radicand, setRadicand] = useState(MODE_DEFAULTS.square.radicand);
  const [index, setIndex] = useState(MODE_DEFAULTS.square.index);

  function switchMode(nextMode: RootMode) {
    const defaults = MODE_DEFAULTS[nextMode];
    setMode(nextMode);
    setRadicand(defaults.radicand);
    setIndex(defaults.index);
  }

  function handleReset() {
    switchMode(mode);
  }

  const calculation = useMemo(
    () => calculateRoot({ mode, radicand, index }),
    [mode, radicand, index],
  );

  function fieldError(field: RootField): string | undefined {
    return !calculation.ok && calculation.field === field ? calculation.error : undefined;
  }

  const radicandError = fieldError("radicand");
  const indexError = fieldError("index");

  const symbolPrefix =
    mode === "square" ? "√" : mode === "cube" ? "∛" : `${index.trim() || "n"}√`;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="root-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">BASIC MATH · PRINCIPAL REAL ROOTS</p>
          <h2 id="root-calculator-heading">Calculate square, cube &amp; nth roots</h2>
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

      <div className="mode-picker" role="group" aria-label="Choose root type">
        {modes.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mode-picker__button${mode === item.id ? " is-active" : ""}`}
            aria-pressed={mode === item.id}
            onClick={() => switchMode(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            {mode === "nth" ? (
              <div className="field">
                <label
                  htmlFor="root-index"
                  title="Whole integer root degree n between 1 and 1,000."
                >
                  Root index (n)
                </label>
                <span className="sr-only" id="root-index-hint">
                  Enter a whole integer between 1 and 1,000.
                </span>
                <div className={`number-input${indexError ? " has-error" : ""}`}>
                  <input
                    id="root-index"
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    maxLength={32}
                    value={index}
                    aria-invalid={indexError ? true : undefined}
                    aria-describedby={`root-index-hint${indexError ? " root-index-error" : ""}`}
                    onChange={(e) => setIndex(e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">
                    n
                  </span>
                </div>
                {indexError ? (
                  <p className="field__error" id="root-index-error" role="alert">
                    {indexError}
                  </p>
                ) : null}
              </div>
            ) : null}

            <div className="field">
              <label
                htmlFor="root-radicand"
                title="Number inside the radical sign (negative values allowed for odd roots)."
              >
                Radicand (x)
              </label>
              <span className="sr-only" id="root-radicand-hint">
                Enter a finite real number between -1e15 and 1e15. Negative numbers are valid for odd roots only.
              </span>
              <div className={`number-input${radicandError ? " has-error" : ""}`}>
                <input
                  id="root-radicand"
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  maxLength={32}
                  value={radicand}
                  aria-invalid={radicandError ? true : undefined}
                  aria-describedby={`root-radicand-hint${radicandError ? " root-radicand-error" : ""}`}
                  onChange={(e) => setRadicand(e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  {symbolPrefix}
                </span>
              </div>
              {radicandError ? (
                <p className="field__error" id="root-radicand-error" role="alert">
                  {radicandError}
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
                <p className="answer-panel__label">
                  {calculation.result.index === 2
                    ? "PRINCIPAL SQUARE ROOT"
                    : calculation.result.index === 3
                      ? "REAL CUBE ROOT"
                      : `PRINCIPAL ${calculation.result.index}TH ROOT`}
                </p>
                <p className="answer-panel__value">
                  {calculation.result.isExact ? "" : "≈ "}
                  {formatRootValue(calculation.result.root)}
                </p>
                <p className="answer-panel__explanation">
                  {calculation.result.index === 2
                    ? `√(${formatRootValue(calculation.result.radicand)})`
                    : calculation.result.index === 3
                      ? `∛(${formatRootValue(calculation.result.radicand)})`
                      : `${calculation.result.index}√(${formatRootValue(calculation.result.radicand)})`}{" "}
                  {calculation.result.isExact ? "= " : "≈ "}
                  {formatRootValue(calculation.result.root)}
                  {calculation.result.isExact ? " (exact integer root)." : " (rounded up to 10 decimal places)."}
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span>{" "}
                {calculation.result.radicand < 0
                  ? `−(|x|^(1/${calculation.result.index}))`
                  : `x^(1/${calculation.result.index})`}
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Equivalent Power</span>
                  <strong className="mortgage-stat__value">
                    x^(1/{calculation.result.index})
                  </strong>
                  <span className="mortgage-stat__sub">
                    Exponent ≈ {nf.format(calculation.result.reciprocalExponent)}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Inverse Check</span>
                  <strong className="mortgage-stat__value">
                    {formatRootValue(calculation.result.radicand)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    ({formatRootValue(calculation.result.root)})^{calculation.result.index}
                  </span>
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
