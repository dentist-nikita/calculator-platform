"use client";

import { useMemo, useState } from "react";
import {
  calculateConcrete,
  CONCRETE_UNIT_LABELS,
  type ConcreteField,
  type ConcreteInput,
  type ConcreteLengthUnit,
  type ConcreteMode,
} from "@/lib/calculators/concrete-calculator";

const INITIAL_INPUT: ConcreteInput = {
  mode: "slab",
  slabLength: "10",
  slabLengthUnit: "feet",
  slabWidth: "10",
  slabWidthUnit: "feet",
  slabThickness: "4",
  slabThicknessUnit: "inches",
  slabQuantity: "1",
  columnDiameter: "12",
  columnDiameterUnit: "inches",
  columnDepth: "4",
  columnDepthUnit: "feet",
  columnQuantity: "4",
  curbDepth: "6",
  curbDepthUnit: "inches",
  gutterWidth: "12",
  gutterWidthUnit: "inches",
  curbHeight: "6",
  curbHeightUnit: "inches",
  flagThickness: "6",
  flagThicknessUnit: "inches",
  curbLength: "20",
  curbLengthUnit: "feet",
  curbQuantity: "1",
  stairRun: "11",
  stairRunUnit: "inches",
  stairRise: "7",
  stairRiseUnit: "inches",
  stairWidth: "36",
  stairWidthUnit: "inches",
  stairPlatformDepth: "0",
  stairPlatformDepthUnit: "inches",
  stairSteps: "5",
  stairQuantity: "1",
  wastePct: "10",
};

const UNIT_OPTIONS: ConcreteLengthUnit[] = ["feet", "inches", "yards", "meters", "centimeters"];

function formatNumber(val: number, decimals = 2): string {
  return val.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function ConcreteCalculator() {
  const [form, setForm] = useState<ConcreteInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateConcrete(form), [form]);

  function updateField<K extends keyof ConcreteInput>(key: K, value: ConcreteInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: ConcreteField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  function renderDimensionField(
    id: string,
    label: string,
    tooltip: string,
    valueKey: ConcreteField & keyof ConcreteInput,
    unitKey: keyof ConcreteInput,
  ) {
    const err = fieldError(valueKey);
    const unitValue = form[unitKey] as ConcreteLengthUnit;
    return (
      <div className="field">
        <label title={tooltip} htmlFor={id}>
          {label}
        </label>
        <span className="sr-only" id={`${id}-hint`}>
          {tooltip}
        </span>
        <div className={`number-input${err ? " has-error" : ""}`}>
          <input
            id={id}
            type="text"
            inputMode="decimal"
            maxLength={32}
            value={form[valueKey] as string}
            aria-invalid={err ? true : undefined}
            aria-describedby={`${id}-hint${err ? ` ${id}-error` : ""}`}
            onChange={(e) => updateField(valueKey, e.target.value as ConcreteInput[typeof valueKey])}
          />
          <select
            aria-label={`${label} unit`}
            value={unitValue}
            onChange={(e) =>
              updateField(unitKey, e.target.value as ConcreteInput[typeof unitKey])
            }
            style={{
              height: "100%",
              border: 0,
              borderLeft: "1px solid #dce4de",
              background: "transparent",
              padding: "0 8px",
              fontSize: "13px",
              color: "#536159",
              cursor: "pointer",
            }}
          >
            {UNIT_OPTIONS.map((u) => (
              <option key={u} value={u}>
                {CONCRETE_UNIT_LABELS[u]}
              </option>
            ))}
          </select>
        </div>
        {err && (
          <p className="field__error" id={`${id}-error`} role="alert">
            {err}
          </p>
        )}
      </div>
    );
  }

  function renderIntegerField(
    id: string,
    label: string,
    tooltip: string,
    valueKey: ConcreteField & keyof ConcreteInput,
    suffix: string,
  ) {
    const err = fieldError(valueKey);
    return (
      <div className="field">
        <label title={tooltip} htmlFor={id}>
          {label}
        </label>
        <span className="sr-only" id={`${id}-hint`}>
          {tooltip}
        </span>
        <div className={`number-input${err ? " has-error" : ""}`}>
          <input
            id={id}
            type="text"
            inputMode="numeric"
            maxLength={32}
            value={form[valueKey] as string}
            aria-invalid={err ? true : undefined}
            aria-describedby={`${id}-hint${err ? ` ${id}-error` : ""}`}
            onChange={(e) => updateField(valueKey, e.target.value as ConcreteInput[typeof valueKey])}
          />
          <span className="number-input__suffix" aria-hidden="true">
            {suffix}
          </span>
        </div>
        {err && (
          <p className="field__error" id={`${id}-error`} role="alert">
            {err}
          </p>
        )}
      </div>
    );
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="concrete-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HOUSING &amp; BUILDING · CONCRETE VOLUME</p>
          <h2 id="concrete-calculator-heading">Select project shape &amp; dimensions</h2>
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

      <div className="mode-picker" role="group" aria-label="Concrete project shape">
        {(
          [
            { id: "slab", label: "Slabs / Walls" },
            { id: "column", label: "Columns / Holes" },
            { id: "curb", label: "Curb & Gutter" },
            { id: "stairs", label: "Stairs" },
          ] as Array<{ id: ConcreteMode; label: string }>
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
          {form.mode === "slab" && (
            <div className="input-grid">
              {renderDimensionField(
                "conc-slab-length",
                "Length (l)",
                "Slab, footing, or wall length (0–100,000).",
                "slabLength",
                "slabLengthUnit",
              )}
              {renderDimensionField(
                "conc-slab-width",
                "Width (w)",
                "Slab, footing, or wall width (0–100,000).",
                "slabWidth",
                "slabWidthUnit",
              )}
              {renderDimensionField(
                "conc-slab-thick",
                "Thickness / Height (h)",
                "Pour depth or wall height (0–10,000).",
                "slabThickness",
                "slabThicknessUnit",
              )}
              {renderIntegerField(
                "conc-slab-qty",
                "Quantity",
                "Number of identical slabs or walls (1–1,000).",
                "slabQuantity",
                "units",
              )}
            </div>
          )}

          {form.mode === "column" && (
            <div className="input-grid">
              {renderDimensionField(
                "conc-col-diam",
                "Diameter (d)",
                "Outer diameter of hole, column, or round footing (0–10,000).",
                "columnDiameter",
                "columnDiameterUnit",
              )}
              {renderDimensionField(
                "conc-col-depth",
                "Depth / Height (h)",
                "Depth of hole or height of column (0–10,000).",
                "columnDepth",
                "columnDepthUnit",
              )}
              {renderIntegerField(
                "conc-col-qty",
                "Quantity",
                "Number of identical columns or footings (1–1,000).",
                "columnQuantity",
                "units",
              )}
            </div>
          )}

          {form.mode === "curb" && (
            <div className="input-grid">
              {renderDimensionField(
                "conc-curb-depth",
                "Curb Depth",
                "Front-to-back thickness of the vertical curb (0–10,000).",
                "curbDepth",
                "curbDepthUnit",
              )}
              {renderDimensionField(
                "conc-gutter-width",
                "Gutter Width",
                "Horizontal width of the gutter apron (0–10,000).",
                "gutterWidth",
                "gutterWidthUnit",
              )}
              {renderDimensionField(
                "conc-curb-height",
                "Curb Height",
                "Height of curb above the gutter top (0–10,000).",
                "curbHeight",
                "curbHeightUnit",
              )}
              {renderDimensionField(
                "conc-flag-thick",
                "Flag Thickness",
                "Thickness of the gutter slab base (0–10,000).",
                "flagThickness",
                "flagThicknessUnit",
              )}
              {renderDimensionField(
                "conc-curb-len",
                "Curb Length",
                "Total linear length of curb and gutter (0–100,000).",
                "curbLength",
                "curbLengthUnit",
              )}
              {renderIntegerField(
                "conc-curb-qty",
                "Quantity",
                "Number of identical curb sections (1–1,000).",
                "curbQuantity",
                "units",
              )}
            </div>
          )}

          {form.mode === "stairs" && (
            <div className="input-grid">
              {renderDimensionField(
                "conc-stair-run",
                "Run (Tread Depth)",
                "Horizontal depth of each step tread (0–1,000).",
                "stairRun",
                "stairRunUnit",
              )}
              {renderDimensionField(
                "conc-stair-rise",
                "Rise (Step Height)",
                "Vertical height of each step riser (0–1,000).",
                "stairRise",
                "stairRiseUnit",
              )}
              {renderDimensionField(
                "conc-stair-width",
                "Stair Width",
                "Total width of the staircase (0–10,000).",
                "stairWidth",
                "stairWidthUnit",
              )}
              {renderDimensionField(
                "conc-stair-platform",
                "Top Platform Depth",
                "Optional landing depth at the top of stairs (0–10,000).",
                "stairPlatformDepth",
                "stairPlatformDepthUnit",
              )}
              {renderIntegerField(
                "conc-stair-steps",
                "Number of Steps",
                "Total number of step risers (1–100).",
                "stairSteps",
                "steps",
              )}
              {renderIntegerField(
                "conc-stair-qty",
                "Quantity",
                "Number of identical staircases (1–100).",
                "stairQuantity",
                "units",
              )}
            </div>
          )}

          <details className="mortgage-disclosure">
            <summary>Optional waste factor &amp; allowance ({form.wastePct || "0"}%)</summary>
            <div className="mortgage-disclosure__body">
              <div className="input-grid">
                <div className="field">
                  <label
                    title="Extra concrete allowance for uneven sub-grade or spillage (0%–50%)."
                    htmlFor="conc-waste"
                  >
                    Waste Factor (%)
                  </label>
                  <span className="sr-only" id="conc-waste-hint">
                    Extra concrete allowance for uneven sub-grade or spillage (0%–50%).
                  </span>
                  <div className={`number-input${fieldError("wastePct") ? " has-error" : ""}`}>
                    <input
                      id="conc-waste"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.wastePct}
                      aria-invalid={fieldError("wastePct") ? true : undefined}
                      aria-describedby={`conc-waste-hint${fieldError("wastePct") ? " conc-waste-error" : ""}`}
                      onChange={(e) => updateField("wastePct", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      %
                    </span>
                  </div>
                  {fieldError("wastePct") && (
                    <p className="field__error" id="conc-waste-error" role="alert">
                      {fieldError("wastePct")}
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
                <p className="answer-panel__label">
                  ESTIMATED CONCRETE NEEDED ({res.wastePct}% WASTE)
                </p>
                <p className="answer-panel__value">
                  {formatNumber(res.totalVolumeYd3, 2)} <span>cubic yards</span>
                </p>
                <p className="answer-panel__explanation">
                  Base volume {formatNumber(res.baseVolumeFt3, 2)} ft³ plus{" "}
                  {formatNumber(res.wasteVolumeFt3, 2)} ft³ waste ({res.wastePct}%) for{" "}
                  {res.modeLabel.toLowerCase()}.
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula:</span>
                {res.equationSummary}
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Cubic Feet</span>
                  <strong className="mortgage-stat__value">
                    {formatNumber(res.totalVolumeFt3, 2)} ft³
                  </strong>
                  <span className="mortgage-stat__sub">Base: {formatNumber(res.baseVolumeFt3, 2)} ft³</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Cubic Meters</span>
                  <strong className="mortgage-stat__value">
                    {formatNumber(res.totalVolumeM3, 2)} m³
                  </strong>
                  <span className="mortgage-stat__sub">1 yd³ = 0.7646 m³</span>
                </div>
                {res.bags.map((bag) => (
                  <div className="mortgage-stat" key={bag.weightLbs}>
                    <span className="mortgage-stat__label">{bag.weightLbs} lb Bags</span>
                    <strong className="mortgage-stat__value">
                      {bag.bagsNeeded.toLocaleString("en-US")} bags
                    </strong>
                    <span className="mortgage-stat__sub">
                      {bag.totalWeightLbs.toLocaleString("en-US")} lbs total
                    </span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok
                  ? calculation.error
                  : "Enter valid dimensions to estimate concrete volume."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="mortgage-results">
          <div className="mortgage-schedule">
            <div className="mortgage-schedule__header">
              <h3>Pre-mixed concrete bag comparison</h3>
            </div>
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">Bag Size</th>
                    <th scope="col">Yield per Bag</th>
                    <th scope="col">Bags Needed (Rounded Up)</th>
                    <th scope="col">Total Dry Weight</th>
                  </tr>
                </thead>
                <tbody>
                  {res.bags.map((bag) => (
                    <tr key={bag.weightLbs}>
                      <td>{bag.weightLbs} lb concrete mix bag</td>
                      <td>{bag.yieldFt3PerBag.toFixed(2)} ft³</td>
                      <td>{bag.bagsNeeded.toLocaleString("en-US")} bags</td>
                      <td>{bag.totalWeightLbs.toLocaleString("en-US")} lbs</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
