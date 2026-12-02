"use client";

import { useMemo, useState } from "react";
import {
  calculateRoofing,
  type RoofingAreaUnit,
  type RoofingField,
  type RoofingInput,
  type RoofingLengthUnit,
  type RoofingMode,
  type RoofingPriceUnit,
} from "@/lib/calculators/roofing-calculator";

const INITIAL_INPUT: RoofingInput = {
  mode: "area",
  houseArea: "2000",
  houseAreaUnit: "sqft",
  pitchMethod: "ratio",
  pitchRise: "6",
  pitchAngle: "26.6",
  eaves: "1",
  eavesUnit: "ft",
  roofArea: "2236",
  roofAreaUnit: "sqft",
  bundlesPerSquare: "3",
  wastePct: "10",
  unitPrice: "",
  priceUnit: "perSquare",
};

export function RoofingCalculator() {
  const [form, setForm] = useState<RoofingInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateRoofing(form), [form]);

  function updateField<K extends keyof RoofingInput>(key: K, value: RoofingInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: RoofingField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;
  const nf = new Intl.NumberFormat("en-US");
  const decNf = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const usdNf = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="roofing-calc-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HOUSING &amp; BUILDING · ROOF AREA &amp; SHINGLES</p>
          <h2 id="roofing-calc-heading">Calculate roof area &amp; materials</h2>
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

      <div className="mode-picker" role="group" aria-label="Roofing calculation mode">
        {(
          [
            ["area", "From House Footprint & Pitch"],
            ["material", "From Known Roof Area"],
          ] as [RoofingMode, string][]
        ).map(([modeKey, label]) => (
          <button
            key={modeKey}
            type="button"
            className={`mode-picker__button${form.mode === modeKey ? " is-active" : ""}`}
            aria-pressed={form.mode === modeKey}
            onClick={() => updateField("mode", modeKey)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            {form.mode === "area" ? (
              <>
                <div className="field">
                  <label title="Ground-level footprint area of the house." htmlFor="rf-houseArea">
                    House Base Area
                  </label>
                  <span className="sr-only" id="rf-houseArea-hint">
                    Ground footprint area of the building.
                  </span>
                  <div className={`number-input${fieldError("houseArea") ? " has-error" : ""}`}>
                    <input
                      id="rf-houseArea"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.houseArea}
                      aria-describedby={`rf-houseArea-hint${fieldError("houseArea") ? " rf-houseArea-err" : ""}`}
                      aria-invalid={fieldError("houseArea") ? true : undefined}
                      onChange={(e) => updateField("houseArea", e.target.value)}
                    />
                    <select
                      aria-label="House area unit"
                      value={form.houseAreaUnit}
                      onChange={(e) => updateField("houseAreaUnit", e.target.value as RoofingAreaUnit)}
                    >
                      <option value="sqft">sq ft</option>
                      <option value="sqm">sq m</option>
                      <option value="sqyd">sq yd</option>
                    </select>
                  </div>
                  {fieldError("houseArea") && (
                    <p className="field__error" id="rf-houseArea-err" role="alert">
                      {fieldError("houseArea")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Specify roof slope as X/12 rise-over-run or degrees." htmlFor="rf-pitchMethod">
                    Pitch Input Method
                  </label>
                  <span className="sr-only" id="rf-pitchMethod-hint">
                    Choose between X/12 pitch ratio or angle in degrees.
                  </span>
                  <div className="number-input">
                    <select
                      id="rf-pitchMethod"
                      value={form.pitchMethod}
                      aria-describedby="rf-pitchMethod-hint"
                      onChange={(e) =>
                        updateField("pitchMethod", e.target.value as "ratio" | "angle")
                      }
                    >
                      <option value="ratio">Pitch Ratio (X/12)</option>
                      <option value="angle">Angle (Degrees)</option>
                    </select>
                  </div>
                </div>

                {form.pitchMethod === "ratio" ? (
                  <div className="field">
                    <label title="Vertical rise in inches per 12 inches of horizontal run." htmlFor="rf-pitchRise">
                      Roof Pitch (Rise / 12)
                    </label>
                    <span className="sr-only" id="rf-pitchRise-hint">
                      Rise in inches per 12 inches of run, such as 6 for 6/12.
                    </span>
                    <div className={`number-input${fieldError("pitchRise") ? " has-error" : ""}`}>
                      <input
                        id="rf-pitchRise"
                        type="text"
                        inputMode="decimal"
                        maxLength={32}
                        value={form.pitchRise}
                        aria-describedby={`rf-pitchRise-hint${fieldError("pitchRise") ? " rf-pitchRise-err" : ""}`}
                        aria-invalid={fieldError("pitchRise") ? true : undefined}
                        onChange={(e) => updateField("pitchRise", e.target.value)}
                      />
                      <span className="number-input__suffix">/ 12</span>
                    </div>
                    {fieldError("pitchRise") && (
                      <p className="field__error" id="rf-pitchRise-err" role="alert">
                        {fieldError("pitchRise")}
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="field">
                    <label title="Roof slope angle in degrees (0°–80°)." htmlFor="rf-pitchAngle">
                      Roof Slope Angle
                    </label>
                    <span className="sr-only" id="rf-pitchAngle-hint">
                      Roof slope angle in degrees from 0 to 80.
                    </span>
                    <div className={`number-input${fieldError("pitchAngle") ? " has-error" : ""}`}>
                      <input
                        id="rf-pitchAngle"
                        type="text"
                        inputMode="decimal"
                        maxLength={32}
                        value={form.pitchAngle}
                        aria-describedby={`rf-pitchAngle-hint${fieldError("pitchAngle") ? " rf-pitchAngle-err" : ""}`}
                        aria-invalid={fieldError("pitchAngle") ? true : undefined}
                        onChange={(e) => updateField("pitchAngle", e.target.value)}
                      />
                      <span className="number-input__suffix">deg</span>
                    </div>
                    {fieldError("pitchAngle") && (
                      <p className="field__error" id="rf-pitchAngle-err" role="alert">
                        {fieldError("pitchAngle")}
                      </p>
                    )}
                  </div>
                )}

                <div className="field">
                  <label title="Roof overhang beyond exterior walls." htmlFor="rf-eaves">
                    Eaves Overhang
                  </label>
                  <span className="sr-only" id="rf-eaves-hint">
                    Horizontal eaves overhang length in feet, inches, or meters.
                  </span>
                  <div className={`number-input${fieldError("eaves") ? " has-error" : ""}`}>
                    <input
                      id="rf-eaves"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.eaves}
                      aria-describedby={`rf-eaves-hint${fieldError("eaves") ? " rf-eaves-err" : ""}`}
                      aria-invalid={fieldError("eaves") ? true : undefined}
                      onChange={(e) => updateField("eaves", e.target.value)}
                    />
                    <select
                      aria-label="Eaves unit"
                      value={form.eavesUnit}
                      onChange={(e) => updateField("eavesUnit", e.target.value as RoofingLengthUnit)}
                    >
                      <option value="ft">ft</option>
                      <option value="in">in</option>
                      <option value="m">m</option>
                    </select>
                  </div>
                  {fieldError("eaves") && (
                    <p className="field__error" id="rf-eaves-err" role="alert">
                      {fieldError("eaves")}
                    </p>
                  )}
                </div>
              </>
            ) : (
              <div className="field">
                <label title="Measured sloped surface area of the roof." htmlFor="rf-roofArea">
                  Measured Roof Area
                </label>
                <span className="sr-only" id="rf-roofArea-hint">
                  Known sloped roof area in square feet, square meters, or square yards.
                </span>
                <div className={`number-input${fieldError("roofArea") ? " has-error" : ""}`}>
                  <input
                    id="rf-roofArea"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.roofArea}
                    aria-describedby={`rf-roofArea-hint${fieldError("roofArea") ? " rf-roofArea-err" : ""}`}
                    aria-invalid={fieldError("roofArea") ? true : undefined}
                    onChange={(e) => updateField("roofArea", e.target.value)}
                  />
                  <select
                    aria-label="Roof area unit"
                    value={form.roofAreaUnit}
                    onChange={(e) => updateField("roofAreaUnit", e.target.value as RoofingAreaUnit)}
                  >
                    <option value="sqft">sq ft</option>
                    <option value="sqm">sq m</option>
                    <option value="sqyd">sq yd</option>
                  </select>
                </div>
                {fieldError("roofArea") && (
                  <p className="field__error" id="rf-roofArea-err" role="alert">
                    {fieldError("roofArea")}
                  </p>
                )}
              </div>
            )}

            <div className="field">
              <label title="Extra material for cuts, valleys, hips, and starter courses (typically 10%–15%)." htmlFor="rf-wastePct">
                Waste Allowance (%)
              </label>
              <span className="sr-only" id="rf-wastePct-hint">
                Waste percentage, typically 10 to 15 percent.
              </span>
              <div className={`number-input${fieldError("wastePct") ? " has-error" : ""}`}>
                <input
                  id="rf-wastePct"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.wastePct}
                  aria-describedby={`rf-wastePct-hint${fieldError("wastePct") ? " rf-wastePct-err" : ""}`}
                  aria-invalid={fieldError("wastePct") ? true : undefined}
                  onChange={(e) => updateField("wastePct", e.target.value)}
                />
                <span className="number-input__suffix">%</span>
              </div>
              {fieldError("wastePct") && (
                <p className="field__error" id="rf-wastePct-err" role="alert">
                  {fieldError("wastePct")}
                </p>
              )}
            </div>
          </div>

          <details className="mortgage-disclosure">
            <summary>Optional shingle bundles &amp; cost estimate</summary>
            <div className="mortgage-disclosure__body">
              <div className="input-grid">
                <div className="field">
                  <label title="Standard architectural shingles use 3 bundles per 100 sq ft square." htmlFor="rf-bundles">
                    Bundles per Square
                  </label>
                  <span className="sr-only" id="rf-bundles-hint">
                    Number of shingle bundles per 100 sq ft roofing square, default 3.
                  </span>
                  <div className={`number-input${fieldError("bundlesPerSquare") ? " has-error" : ""}`}>
                    <input
                      id="rf-bundles"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.bundlesPerSquare}
                      aria-describedby={`rf-bundles-hint${fieldError("bundlesPerSquare") ? " rf-bundles-err" : ""}`}
                      aria-invalid={fieldError("bundlesPerSquare") ? true : undefined}
                      onChange={(e) => updateField("bundlesPerSquare", e.target.value)}
                    />
                  </div>
                  {fieldError("bundlesPerSquare") && (
                    <p className="field__error" id="rf-bundles-err" role="alert">
                      {fieldError("bundlesPerSquare")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Optional material or installed cost." htmlFor="rf-unitPrice">
                    Price (optional)
                  </label>
                  <span className="sr-only" id="rf-unitPrice-hint">
                    Optional price in USD per square, square foot, or square meter.
                  </span>
                  <div className={`number-input${fieldError("unitPrice") ? " has-error" : ""}`}>
                    <input
                      id="rf-unitPrice"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      placeholder="150"
                      value={form.unitPrice}
                      aria-describedby={`rf-unitPrice-hint${fieldError("unitPrice") ? " rf-unitPrice-err" : ""}`}
                      aria-invalid={fieldError("unitPrice") ? true : undefined}
                      onChange={(e) => updateField("unitPrice", e.target.value)}
                    />
                    <select
                      aria-label="Price unit"
                      value={form.priceUnit}
                      onChange={(e) => updateField("priceUnit", e.target.value as RoofingPriceUnit)}
                    >
                      <option value="perSquare">/ square</option>
                      <option value="perSqFt">/ sq ft</option>
                      <option value="perSqM">/ sq m</option>
                    </select>
                  </div>
                  {fieldError("unitPrice") && (
                    <p className="field__error" id="rf-unitPrice-err" role="alert">
                      {fieldError("unitPrice")}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </details>
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div
                className="answer-panel answer-panel--success"
                aria-live="polite"
                aria-atomic="true"
              >
                <p className="answer-panel__label">ROOF AREA (WITH WASTE)</p>
                <p className="answer-panel__value">
                  {nf.format(Math.round(res.roofAreaWithWasteSqFt))} <span>sq ft</span>
                </p>
                <p className="answer-panel__explanation">
                  Net roof area: {nf.format(Math.round(res.roofAreaSqFt))} sq ft (
                  {decNf.format(res.roofAreaSqM)} sq m)
                  {res.estimatedCost !== null
                    ? ` · Estimated cost: ${usdNf.format(res.estimatedCost)}`
                    : "."}
                </p>
              </div>

              <p className="formula-caption">
                <span>Formula</span>{" "}
                {res.mode === "area"
                  ? `Pitch factor = √(1 + (rise/12)²) = ${res.pitchFactor.toFixed(4)} (${res.pitchAngleDeg.toFixed(1)}°).`
                  : "1 roofing square = 100 sq ft; bundles rounded up."}
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Roofing Squares</span>
                  <strong className="mortgage-stat__value">{decNf.format(res.roofingSquares)}</strong>
                  <span className="mortgage-stat__sub">100 sq ft per square</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Shingle Bundles</span>
                  <strong className="mortgage-stat__value">{nf.format(res.shingleBundles)}</strong>
                  <span className="mortgage-stat__sub">Rounded up to whole bundles</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : ""}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
