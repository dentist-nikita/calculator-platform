"use client";

import { useMemo, useState } from "react";
import {
  calculateGravel,
  GRAVEL_DENSITY_PRESETS,
  type GravelAreaUnit,
  type GravelDensityUnit,
  type GravelDepthUnit,
  type GravelField,
  type GravelInput,
  type GravelLengthUnit,
  type GravelMaterialPreset,
  type GravelPriceUnit,
  type GravelShapeMode,
} from "@/lib/calculators/gravel-calculator";

const INITIAL_INPUT: GravelInput = {
  mode: "rectangle",
  length: "20",
  lengthUnit: "ft",
  width: "10",
  widthUnit: "ft",
  diameter: "12",
  diameterUnit: "ft",
  totalArea: "200",
  totalAreaUnit: "sqft",
  depth: "3",
  depthUnit: "in",
  materialPreset: "gravel",
  density: "100",
  densityUnit: "lb/ft3",
  wastePct: "5",
  bagWeightLbs: "50",
  unitPrice: "",
  priceUnit: "perTon",
};

export function GravelCalculator() {
  const [form, setForm] = useState<GravelInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateGravel(form), [form]);

  function updateField<K extends keyof GravelInput>(key: K, value: GravelInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handlePresetChange(preset: GravelMaterialPreset) {
    setForm((prev) => ({
      ...prev,
      materialPreset: preset,
      density:
        preset === "custom" ? prev.density : String(GRAVEL_DENSITY_PRESETS[preset]),
      densityUnit: preset === "custom" ? prev.densityUnit : "lb/ft3",
    }));
  }

  function fieldError(key: GravelField): string | undefined {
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
    <section className="calculator-card" id="calculator" aria-labelledby="gravel-calc-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HOUSING &amp; BUILDING · AGGREGATE VOLUME &amp; TONNAGE</p>
          <h2 id="gravel-calc-heading">Calculate gravel volume &amp; tons</h2>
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

      <div className="mode-picker" role="group" aria-label="Area shape mode">
        {(
          [
            ["rectangle", "Length × Width"],
            ["circle", "Circular Area"],
            ["area", "Total Area"],
          ] as [GravelShapeMode, string][]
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
            {form.mode === "rectangle" && (
              <>
                <div className="field">
                  <label title="Length of driveway, patio, or path." htmlFor="gr-length">
                    Length
                  </label>
                  <span className="sr-only" id="gr-length-hint">
                    Length of the rectangular area.
                  </span>
                  <div className={`number-input${fieldError("length") ? " has-error" : ""}`}>
                    <input
                      id="gr-length"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.length}
                      aria-describedby={`gr-length-hint${fieldError("length") ? " gr-length-err" : ""}`}
                      aria-invalid={fieldError("length") ? true : undefined}
                      onChange={(e) => updateField("length", e.target.value)}
                    />
                    <select
                      aria-label="Length unit"
                      value={form.lengthUnit}
                      onChange={(e) => updateField("lengthUnit", e.target.value as GravelLengthUnit)}
                    >
                      <option value="ft">ft</option>
                      <option value="yd">yd</option>
                      <option value="in">in</option>
                      <option value="m">m</option>
                      <option value="cm">cm</option>
                    </select>
                  </div>
                  {fieldError("length") && (
                    <p className="field__error" id="gr-length-err" role="alert">
                      {fieldError("length")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Width of driveway, patio, or path." htmlFor="gr-width">
                    Width
                  </label>
                  <span className="sr-only" id="gr-width-hint">
                    Width of the rectangular area.
                  </span>
                  <div className={`number-input${fieldError("width") ? " has-error" : ""}`}>
                    <input
                      id="gr-width"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.width}
                      aria-describedby={`gr-width-hint${fieldError("width") ? " gr-width-err" : ""}`}
                      aria-invalid={fieldError("width") ? true : undefined}
                      onChange={(e) => updateField("width", e.target.value)}
                    />
                    <select
                      aria-label="Width unit"
                      value={form.widthUnit}
                      onChange={(e) => updateField("widthUnit", e.target.value as GravelLengthUnit)}
                    >
                      <option value="ft">ft</option>
                      <option value="yd">yd</option>
                      <option value="in">in</option>
                      <option value="m">m</option>
                      <option value="cm">cm</option>
                    </select>
                  </div>
                  {fieldError("width") && (
                    <p className="field__error" id="gr-width-err" role="alert">
                      {fieldError("width")}
                    </p>
                  )}
                </div>
              </>
            )}

            {form.mode === "circle" && (
              <div className="field">
                <label title="Full diameter across the circular area." htmlFor="gr-diameter">
                  Circle Diameter
                </label>
                <span className="sr-only" id="gr-diameter-hint">
                  Diameter of the circular area.
                </span>
                <div className={`number-input${fieldError("diameter") ? " has-error" : ""}`}>
                  <input
                    id="gr-diameter"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.diameter}
                    aria-describedby={`gr-diameter-hint${fieldError("diameter") ? " gr-diameter-err" : ""}`}
                    aria-invalid={fieldError("diameter") ? true : undefined}
                    onChange={(e) => updateField("diameter", e.target.value)}
                  />
                  <select
                    aria-label="Diameter unit"
                    value={form.diameterUnit}
                    onChange={(e) => updateField("diameterUnit", e.target.value as GravelLengthUnit)}
                  >
                    <option value="ft">ft</option>
                    <option value="yd">yd</option>
                    <option value="in">in</option>
                    <option value="m">m</option>
                    <option value="cm">cm</option>
                  </select>
                </div>
                {fieldError("diameter") && (
                  <p className="field__error" id="gr-diameter-err" role="alert">
                    {fieldError("diameter")}
                  </p>
                )}
              </div>
            )}

            {form.mode === "area" && (
              <div className="field">
                <label title="Total surface area to cover." htmlFor="gr-totalArea">
                  Area to Cover
                </label>
                <span className="sr-only" id="gr-totalArea-hint">
                  Total surface area to cover with gravel.
                </span>
                <div className={`number-input${fieldError("totalArea") ? " has-error" : ""}`}>
                  <input
                    id="gr-totalArea"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.totalArea}
                    aria-describedby={`gr-totalArea-hint${fieldError("totalArea") ? " gr-totalArea-err" : ""}`}
                    aria-invalid={fieldError("totalArea") ? true : undefined}
                    onChange={(e) => updateField("totalArea", e.target.value)}
                  />
                  <select
                    aria-label="Area unit"
                    value={form.totalAreaUnit}
                    onChange={(e) => updateField("totalAreaUnit", e.target.value as GravelAreaUnit)}
                  >
                    <option value="sqft">sq ft</option>
                    <option value="sqm">sq m</option>
                    <option value="sqyd">sq yd</option>
                    <option value="acres">acres</option>
                  </select>
                </div>
                {fieldError("totalArea") && (
                  <p className="field__error" id="gr-totalArea-err" role="alert">
                    {fieldError("totalArea")}
                  </p>
                )}
              </div>
            )}

            <div className="field">
              <label title="Compacted gravel depth (2–3 in walkways, 4–6 in driveways)." htmlFor="gr-depth">
                Depth
              </label>
              <span className="sr-only" id="gr-depth-hint">
                Gravel layer depth in inches, centimeters, feet, or meters.
              </span>
              <div className={`number-input${fieldError("depth") ? " has-error" : ""}`}>
                <input
                  id="gr-depth"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.depth}
                  aria-describedby={`gr-depth-hint${fieldError("depth") ? " gr-depth-err" : ""}`}
                  aria-invalid={fieldError("depth") ? true : undefined}
                  onChange={(e) => updateField("depth", e.target.value)}
                />
                <select
                  aria-label="Depth unit"
                  value={form.depthUnit}
                  onChange={(e) => updateField("depthUnit", e.target.value as GravelDepthUnit)}
                >
                  <option value="in">in</option>
                  <option value="cm">cm</option>
                  <option value="ft">ft</option>
                  <option value="m">m</option>
                </select>
              </div>
              {fieldError("depth") && (
                <p className="field__error" id="gr-depth-err" role="alert">
                  {fieldError("depth")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Aggregate type determines bulk density for tonnage." htmlFor="gr-preset">
                Material Type
              </label>
              <span className="sr-only" id="gr-preset-hint">
                Select gravel, crushed stone, pea gravel, sand, or custom density.
              </span>
              <div className="number-input">
                <select
                  id="gr-preset"
                  value={form.materialPreset}
                  aria-describedby="gr-preset-hint"
                  onChange={(e) => handlePresetChange(e.target.value as GravelMaterialPreset)}
                >
                  <option value="gravel">Gravel (100 lb/ft³)</option>
                  <option value="crushedStone">Crushed Stone (105 lb/ft³)</option>
                  <option value="peaGravel">Pea Gravel (98 lb/ft³)</option>
                  <option value="sand">Dry Sand (100 lb/ft³)</option>
                  <option value="custom">Custom Density</option>
                </select>
              </div>
            </div>
          </div>

          <details className="mortgage-disclosure">
            <summary>Waste allowance, density, bag weight &amp; cost</summary>
            <div className="mortgage-disclosure__body">
              <div className="input-grid">
                {form.materialPreset === "custom" && (
                  <div className="field">
                    <label title="Bulk material density." htmlFor="gr-density">
                      Custom Density
                    </label>
                    <span className="sr-only" id="gr-density-hint">
                      Material bulk density in pounds per cubic foot or kg per cubic meter.
                    </span>
                    <div className={`number-input${fieldError("density") ? " has-error" : ""}`}>
                      <input
                        id="gr-density"
                        type="text"
                        inputMode="decimal"
                        maxLength={32}
                        value={form.density}
                        aria-describedby={`gr-density-hint${fieldError("density") ? " gr-density-err" : ""}`}
                        aria-invalid={fieldError("density") ? true : undefined}
                        onChange={(e) => updateField("density", e.target.value)}
                      />
                      <select
                        aria-label="Density unit"
                        value={form.densityUnit}
                        onChange={(e) =>
                          updateField("densityUnit", e.target.value as GravelDensityUnit)
                        }
                      >
                        <option value="lb/ft3">lb/ft³</option>
                        <option value="kg/m3">kg/m³</option>
                      </select>
                    </div>
                    {fieldError("density") && (
                      <p className="field__error" id="gr-density-err" role="alert">
                        {fieldError("density")}
                      </p>
                    )}
                  </div>
                )}

                <div className="field">
                  <label title="Extra volume for compaction and grading (typically 5%–10%)." htmlFor="gr-wastePct">
                    Waste / Compaction (%)
                  </label>
                  <span className="sr-only" id="gr-wastePct-hint">
                    Extra percentage for compaction and uneven grading.
                  </span>
                  <div className={`number-input${fieldError("wastePct") ? " has-error" : ""}`}>
                    <input
                      id="gr-wastePct"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.wastePct}
                      aria-describedby={`gr-wastePct-hint${fieldError("wastePct") ? " gr-wastePct-err" : ""}`}
                      aria-invalid={fieldError("wastePct") ? true : undefined}
                      onChange={(e) => updateField("wastePct", e.target.value)}
                    />
                    <span className="number-input__suffix">%</span>
                  </div>
                  {fieldError("wastePct") && (
                    <p className="field__error" id="gr-wastePct-err" role="alert">
                      {fieldError("wastePct")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Weight per bag for bagged gravel (typically 50 lb)." htmlFor="gr-bagWeight">
                    Bag Weight (lb)
                  </label>
                  <span className="sr-only" id="gr-bagWeight-hint">
                    Weight per bag in pounds, default 50.
                  </span>
                  <div className={`number-input${fieldError("bagWeightLbs") ? " has-error" : ""}`}>
                    <input
                      id="gr-bagWeight"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.bagWeightLbs}
                      aria-describedby={`gr-bagWeight-hint${fieldError("bagWeightLbs") ? " gr-bagWeight-err" : ""}`}
                      aria-invalid={fieldError("bagWeightLbs") ? true : undefined}
                      onChange={(e) => updateField("bagWeightLbs", e.target.value)}
                    />
                    <span className="number-input__suffix">lb</span>
                  </div>
                  {fieldError("bagWeightLbs") && (
                    <p className="field__error" id="gr-bagWeight-err" role="alert">
                      {fieldError("bagWeightLbs")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Optional price per short ton, cubic yard, or bag." htmlFor="gr-unitPrice">
                    Price (optional)
                  </label>
                  <span className="sr-only" id="gr-unitPrice-hint">
                    Optional price in USD per short ton, cubic yard, or bag.
                  </span>
                  <div className={`number-input${fieldError("unitPrice") ? " has-error" : ""}`}>
                    <input
                      id="gr-unitPrice"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      placeholder="55.00"
                      value={form.unitPrice}
                      aria-describedby={`gr-unitPrice-hint${fieldError("unitPrice") ? " gr-unitPrice-err" : ""}`}
                      aria-invalid={fieldError("unitPrice") ? true : undefined}
                      onChange={(e) => updateField("unitPrice", e.target.value)}
                    />
                    <select
                      aria-label="Price unit"
                      value={form.priceUnit}
                      onChange={(e) => updateField("priceUnit", e.target.value as GravelPriceUnit)}
                    >
                      <option value="perTon">/ ton</option>
                      <option value="perCuYd">/ cu yd</option>
                      <option value="perBag">/ bag</option>
                    </select>
                  </div>
                  {fieldError("unitPrice") && (
                    <p className="field__error" id="gr-unitPrice-err" role="alert">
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
                <p className="answer-panel__label">GRAVEL NEEDED</p>
                <p className="answer-panel__value">
                  {decNf.format(res.volumeCuYd)} <span>cu yd</span>
                </p>
                <p className="answer-panel__explanation">
                  Weight: <strong>{decNf.format(res.weightShortTons)} US tons</strong> (
                  {nf.format(Math.round(res.weightLbs))} lb)
                  {res.estimatedCost !== null ? ` · Est. cost: ${usdNf.format(res.estimatedCost)}` : "."}
                </p>
              </div>

              <p className="formula-caption">
                <span>Formula</span> Volume = Area × Depth × (1 + Waste); Tons = (cu ft × Density) ÷ 2,000
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">US Short Tons</span>
                  <strong className="mortgage-stat__value">
                    {decNf.format(res.weightShortTons)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {decNf.format(res.weightMetricTonnes)} metric tonnes
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">{form.bagWeightLbs || "50"}-lb Bags</span>
                  <strong className="mortgage-stat__value">{nf.format(res.bagsNeeded)}</strong>
                  <span className="mortgage-stat__sub">{decNf.format(res.volumeCuFt)} cu ft total</span>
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
