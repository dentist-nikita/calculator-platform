"use client";

import { useMemo, useState } from "react";
import {
  AREA_UNIT_SHORT,
  calculateArea,
  type AreaField,
  type AreaInput,
  type AreaLengthUnit,
  type AreaShape,
  type SectorAngleUnit,
} from "@/lib/calculators/area-calculator";

const INITIAL_INPUT: AreaInput = {
  shape: "rectangle",
  unit: "meters",
  angleUnit: "degrees",
  length: "10",
  width: "5",
  base: "8",
  base2: "12",
  height: "4",
  radius: "6",
  angle: "90",
  semiMajor: "5",
  semiMinor: "3",
};

const SHAPE_OPTIONS: { id: AreaShape; label: string }[] = [
  { id: "rectangle", label: "Rectangle" },
  { id: "triangle", label: "Triangle" },
  { id: "trapezoid", label: "Trapezoid" },
  { id: "circle", label: "Circle" },
  { id: "sector", label: "Sector" },
  { id: "ellipse", label: "Ellipse" },
  { id: "parallelogram", label: "Parallelogram" },
];

const UNIT_OPTIONS: AreaLengthUnit[] = ["meters", "centimeters", "feet", "inches", "yards"];

function fmt(n: number, decimals = 4): string {
  return n.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  });
}

export function AreaCalculator() {
  const [form, setForm] = useState<AreaInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateArea(form), [form]);
  const unitShort = AREA_UNIT_SHORT[form.unit];

  function fieldError(field: AreaField): string | undefined {
    return !calculation.ok && calculation.field === field ? calculation.error : undefined;
  }

  function renderField(field: AreaField, label: string, tooltip: string, unitLabel = unitShort) {
    const err = fieldError(field);
    return (
      <div className="field" key={field}>
        <label htmlFor={`area-${field}`} title={tooltip}>
          {label}
        </label>
        <span className="sr-only" id={`area-${field}-hint`}>
          {tooltip}
        </span>
        <div className={`number-input${err ? " has-error" : ""}`}>
          <input
            id={`area-${field}`}
            type="text"
            inputMode="decimal"
            maxLength={32}
            value={form[field]}
            aria-invalid={err ? true : undefined}
            aria-describedby={`area-${field}-hint${err ? ` area-${field}-error` : ""}`}
            onChange={(e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))}
          />
          <span className="unit">{unitLabel}</span>
        </div>
        {err && (
          <p className="field__error" id={`area-${field}-error`} role="alert">
            {err}
          </p>
        )}
      </div>
    );
  }

  return (
    <section className="calculator-card" aria-label="Area calculator">
      <div className="calculator-card__topline">
        <span className="local-badge">Calculated on this device</span>
        <button
          type="button"
          className="reset-btn"
          onClick={() => setForm(INITIAL_INPUT)}
        >
          Reset defaults
        </button>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="mode-picker" role="group" aria-label="2D shape">
            {SHAPE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={form.shape === opt.id ? "is-active" : undefined}
                aria-pressed={form.shape === opt.id}
                onClick={() => setForm((prev) => ({ ...prev, shape: opt.id }))}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="input-grid">
            <div className="field">
              <label htmlFor="area-unit" title="Unit applied to all linear dimensions">
                Measurement Unit
              </label>
              <span className="sr-only" id="area-unit-hint">
                Select the linear unit for all shape dimensions.
              </span>
              <div className="number-input">
                <select
                  id="area-unit"
                  aria-describedby="area-unit-hint"
                  value={form.unit}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, unit: e.target.value as AreaLengthUnit }))
                  }
                  style={{
                    width: "100%",
                    height: "100%",
                    border: 0,
                    background: "transparent",
                    fontSize: "15px",
                  }}
                >
                  {UNIT_OPTIONS.map((u) => (
                    <option key={u} value={u}>
                      {u.charAt(0).toUpperCase() + u.slice(1)} ({AREA_UNIT_SHORT[u]})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {form.shape === "rectangle" && (
              <>
                {renderField("length", "Length (l)", "Length of the rectangle")}
                {renderField("width", "Width (w)", "Width of the rectangle")}
              </>
            )}
            {form.shape === "triangle" && (
              <>
                {renderField("base", "Base (b)", "Base length of the triangle")}
                {renderField("height", "Height (h)", "Perpendicular height of the triangle")}
              </>
            )}
            {form.shape === "trapezoid" && (
              <>
                {renderField("base", "Base 1 (b₁)", "First parallel side of the trapezoid")}
                {renderField("base2", "Base 2 (b₂)", "Second parallel side of the trapezoid")}
                {renderField("height", "Height (h)", "Perpendicular distance between bases")}
              </>
            )}
            {form.shape === "circle" &&
              renderField("radius", "Radius (r)", "Radius of the circle")}
            {form.shape === "sector" && (
              <>
                {renderField("radius", "Radius (r)", "Radius of the circular sector")}
                {renderField(
                  "angle",
                  "Central Angle (θ)",
                  "Central angle of the sector",
                  form.angleUnit === "degrees" ? "deg" : "rad",
                )}
                <div className="field">
                  <label htmlFor="area-angle-unit" title="Select degrees or radians">
                    Angle Unit
                  </label>
                  <span className="sr-only" id="area-angle-unit-hint">
                    Choose degrees or radians for the sector central angle.
                  </span>
                  <div className="number-input">
                    <select
                      id="area-angle-unit"
                      aria-describedby="area-angle-unit-hint"
                      value={form.angleUnit}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          angleUnit: e.target.value as SectorAngleUnit,
                        }))
                      }
                      style={{
                        width: "100%",
                        height: "100%",
                        border: 0,
                        background: "transparent",
                        fontSize: "15px",
                      }}
                    >
                      <option value="degrees">Degrees (°)</option>
                      <option value="radians">Radians (rad)</option>
                    </select>
                  </div>
                </div>
              </>
            )}
            {form.shape === "ellipse" && (
              <>
                {renderField("semiMajor", "Semi-major Axis (a)", "Half of the longest diameter")}
                {renderField("semiMinor", "Semi-minor Axis (b)", "Half of the shortest diameter")}
              </>
            )}
            {form.shape === "parallelogram" && (
              <>
                {renderField("base", "Base (b)", "Base length of the parallelogram")}
                {renderField("height", "Height (h)", "Perpendicular height of the parallelogram")}
              </>
            )}
          </div>
        </div>

        <div className="calculator-workbench__result">
          <div
            className={`answer-panel${calculation.ok ? " answer-panel--success" : ""}`}
            aria-live="polite"
          >
            {calculation.ok ? (
              <>
                <span className="answer-panel__eyebrow">AREA RESULT</span>
                <div className="answer-panel__value">
                  {fmt(calculation.result.areaInSelectedUnit)} {unitShort}²
                </div>
                <p className="formula-caption">
                  {calculation.result.formulaNote}
                  {calculation.result.extraLabel && calculation.result.extraValue !== undefined
                    ? ` · ${calculation.result.extraLabel}: ${fmt(calculation.result.extraValue)} ${unitShort}`
                    : ""}
                </p>

                <div className="mortgage-summary-grid">
                  <div className="mortgage-stat">
                    <span>Square Meters</span>
                    <strong>{fmt(calculation.result.areaSqMeters)} m²</strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>Square Feet</span>
                    <strong>{fmt(calculation.result.areaSqFeet)} ft²</strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>Square Yards</span>
                    <strong>{fmt(calculation.result.areaSqYards)} yd²</strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>Square Inches</span>
                    <strong>{fmt(calculation.result.areaSqInches, 2)} in²</strong>
                  </div>
                </div>
              </>
            ) : (
              <>
                <span className="answer-panel__eyebrow">CHECK YOUR INPUT</span>
                <p className="answer-panel__error">{calculation.error}</p>
              </>
            )}
          </div>
          <p className="mortgage-disclosure">
            Conversions use exact NIST SP 811 factors (1 ft = 0.3048 m, 1 yd = 0.9144 m).
          </p>
        </div>
      </div>
    </section>
  );
}
