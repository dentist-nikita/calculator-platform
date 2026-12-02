"use client";

import { useMemo, useState } from "react";
import {
  calculateRounding,
  type RoundingField,
  type RoundingMode,
  type RoundingPlace,
} from "@/lib/calculators/rounding-calculator";

const PLACE_OPTIONS: { id: RoundingPlace; label: string }[] = [
  { id: "millionths", label: "Millionths (0.000001)" },
  { id: "hundred-thousandths", label: "Hundred-thousandths (0.00001)" },
  { id: "ten-thousandths", label: "Ten-thousandths (0.0001)" },
  { id: "thousandths", label: "Thousandths (0.001)" },
  { id: "hundredths", label: "Hundredths (0.01)" },
  { id: "tenths", label: "Tenths (0.1)" },
  { id: "ones", label: "Ones (1)" },
  { id: "tens", label: "Tens (10)" },
  { id: "hundreds", label: "Hundreds (100)" },
  { id: "thousands", label: "Thousands (1,000)" },
  { id: "ten-thousands", label: "Ten-thousands (10,000)" },
  { id: "hundred-thousands", label: "Hundred-thousands (100,000)" },
  { id: "millions", label: "Millions (1,000,000)" },
];

const MODE_OPTIONS: { id: RoundingMode; label: string }[] = [
  { id: "half-up", label: "Half up (ties → +∞)" },
  { id: "half-even", label: "Half to even (Banker's)" },
  { id: "half-away", label: "Half away from zero" },
  { id: "half-down", label: "Half down (ties → −∞)" },
  { id: "ceil", label: "Ceiling (always toward +∞)" },
  { id: "floor", label: "Floor (always toward −∞)" },
];

const DEFAULT_NUMBER = "3.145";
const DEFAULT_PLACE: RoundingPlace = "hundredths";
const DEFAULT_MODE: RoundingMode = "half-up";

export function RoundingCalculator() {
  const [number, setNumber] = useState(DEFAULT_NUMBER);
  const [place, setPlace] = useState<RoundingPlace>(DEFAULT_PLACE);
  const [mode, setMode] = useState<RoundingMode>(DEFAULT_MODE);

  function handleReset() {
    setNumber(DEFAULT_NUMBER);
    setPlace(DEFAULT_PLACE);
    setMode(DEFAULT_MODE);
  }

  const calculation = useMemo(
    () => calculateRounding({ number, place, mode }),
    [number, place, mode],
  );

  function fieldError(field: RoundingField): string | undefined {
    return !calculation.ok && calculation.field === field ? calculation.error : undefined;
  }

  const numberError = fieldError("number");

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="rounding-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">BASIC MATH · EXACT BASE-10 ROUNDING</p>
          <h2 id="rounding-calculator-heading">Round to place value</h2>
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
                htmlFor="rounding-number"
                title="Enter any decimal or whole number up to 32 characters."
              >
                Number
              </label>
              <span className="sr-only" id="rounding-number-hint">
                Enter a decimal or whole number up to 32 characters.
              </span>
              <div className={`number-input${numberError ? " has-error" : ""}`}>
                <input
                  id="rounding-number"
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  maxLength={32}
                  value={number}
                  aria-invalid={numberError ? true : undefined}
                  aria-describedby={`rounding-number-hint${numberError ? " rounding-number-error" : ""}`}
                  onChange={(e) => setNumber(e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  #
                </span>
              </div>
              {numberError ? (
                <p className="field__error" id="rounding-number-error" role="alert">
                  {numberError}
                </p>
              ) : null}
            </div>

            <div className="field">
              <label
                htmlFor="rounding-place"
                title="Select the decimal or whole-number place value to round to."
              >
                Place value
              </label>
              <span className="sr-only" id="rounding-place-hint">
                Choose the target decimal or whole-number place value.
              </span>
              <div className="number-input">
                <select
                  id="rounding-place"
                  value={place}
                  aria-describedby="rounding-place-hint"
                  onChange={(e) => setPlace(e.target.value as RoundingPlace)}
                >
                  {PLACE_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="field">
              <label
                htmlFor="rounding-mode"
                title="Choose how exact halfway ties (.5) or directions are resolved."
              >
                Rounding mode
              </label>
              <span className="sr-only" id="rounding-mode-hint">
                Choose the tie-breaking rule such as half up or half to even.
              </span>
              <div className="number-input">
                <select
                  id="rounding-mode"
                  value={mode}
                  aria-describedby="rounding-mode-hint"
                  onChange={(e) => setMode(e.target.value as RoundingMode)}
                >
                  {MODE_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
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
                <p className="answer-panel__label">ROUNDED VALUE</p>
                <p className="answer-panel__value">{calculation.result.formatted}</p>
                <p className="answer-panel__explanation">
                  {calculation.result.inputNormalized} rounded to{" "}
                  <strong>{calculation.result.place}</strong> ({calculation.result.mode}) ={" "}
                  {calculation.result.formatted}
                </p>
              </div>
              <p className="formula-caption">
                <span>Precision</span> Exact base-10 digit rounding at 10^
                {calculation.result.placeExponent} (zero floating-point drift)
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Unformatted Output</span>
                  <strong className="mortgage-stat__value">{calculation.result.rounded}</strong>
                  <span className="mortgage-stat__sub">Exact decimal string</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Status</span>
                  <strong className="mortgage-stat__value">
                    {calculation.result.changed ? "Rounded" : "Unchanged"}
                  </strong>
                  <span className="mortgage-stat__sub">
                    Unit 10^{calculation.result.placeExponent}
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
