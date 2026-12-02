"use client";

import { useMemo, useState } from "react";
import {
  calculateSurfaceArea,
  SA_UNIT_SHORT,
  type SurfaceAreaField,
  type SurfaceAreaInput,
  type SurfaceAreaShape,
  type SurfaceAreaUnit,
} from "@/lib/calculators/surface-area-calculator";

const INITIAL_INPUT: SurfaceAreaInput = {
  shape: "sphere",
  unit: "meters",
  radius: "3",
  edge: "4",
  length: "4",
  width: "3",
  height: "4",
};

const SHAPE_OPTIONS: { id: SurfaceAreaShape; label: string }[] = [
  { id: "sphere", label: "Sphere" },
  { id: "cone", label: "Cone" },
  { id: "cube", label: "Cube" },
  { id: "cylinder", label: "Cylinder" },
  { id: "rectangular-prism", label: "Rectangular Prism" },
];

const UNIT_OPTIONS: SurfaceAreaUnit[] = ["meters", "centimeters", "feet", "inches", "yards"];

function fmt(n: number, decimals = 4): string {
  return n.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  });
}

export function SurfaceAreaCalculator() {
  const [form, setForm] = useState<SurfaceAreaInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateSurfaceArea(form), [form]);
  const unitShort = SA_UNIT_SHORT[form.unit];

  function fieldError(field: SurfaceAreaField): string | undefined {
    return !calculation.ok && calculation.field === field ? calculation.error : undefined;
  }

  function renderField(field: SurfaceAreaField, label: string, tooltip: string) {
    const err = fieldError(field);
    return (
      <div className="field" key={field}>
        <label htmlFor={`sa-${field}`} title={tooltip}>
          {label}
        </label>
        <span className="sr-only" id={`sa-${field}-hint`}>
          {tooltip}
        </span>
        <div className={`number-input${err ? " has-error" : ""}`}>
          <input
            id={`sa-${field}`}
            type="text"
            inputMode="decimal"
            maxLength={32}
            value={form[field]}
            aria-invalid={err ? true : undefined}
            aria-describedby={`sa-${field}-hint${err ? ` sa-${field}-error` : ""}`}
            onChange={(e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))}
          />
          <span className="unit">{unitShort}</span>
        </div>
        {err && (
          <p className="field__error" id={`sa-${field}-error`} role="alert">
            {err}
          </p>
        )}
      </div>
    );
  }

  return (
    <section className="calculator-card" aria-label="Surface area calculator">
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
          <div className="mode-picker" role="group" aria-label="3D shape">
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
              <label htmlFor="sa-unit" title="Unit applied to all dimensions">
                Measurement Unit
              </label>
              <span className="sr-only" id="sa-unit-hint">
                Select the linear unit for all shape dimensions.
              </span>
              <div className="number-input">
                <select
                  id="sa-unit"
                  aria-describedby="sa-unit-hint"
                  value={form.unit}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, unit: e.target.value as SurfaceAreaUnit }))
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
                      {u.charAt(0).toUpperCase() + u.slice(1)} ({SA_UNIT_SHORT[u]})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {form.shape === "sphere" &&
              renderField("radius", "Radius (r)", "Radius of the sphere")}
            {form.shape === "cone" && (
              <>
                {renderField("radius", "Base Radius (r)", "Radius of the circular base")}
                {renderField("height", "Height (h)", "Perpendicular height of the cone")}
              </>
            )}
            {form.shape === "cube" &&
              renderField("edge", "Edge Length (a)", "Side length of the cube")}
            {form.shape === "cylinder" && (
              <>
                {renderField("radius", "Radius (r)", "Radius of the circular base")}
                {renderField("height", "Height (h)", "Height of the cylinder")}
              </>
            )}
            {form.shape === "rectangular-prism" && (
              <>
                {renderField("length", "Length (l)", "Length of the rectangular prism")}
                {renderField("width", "Width (w)", "Width of the rectangular prism")}
                {renderField("height", "Height (h)", "Height of the rectangular prism")}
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
                <span className="answer-panel__eyebrow">TOTAL SURFACE AREA</span>
                <div className="answer-panel__value">
                  {fmt(calculation.result.totalInSelectedUnit)} {unitShort}²
                </div>
                <p className="formula-caption">
                  {calculation.result.formulaNote}
                  {calculation.result.lateralInSelectedUnit !== null
                    ? ` · Lateral: ${fmt(calculation.result.lateralInSelectedUnit)} ${unitShort}²`
                    : ""}
                </p>

                <div className="mortgage-summary-grid">
                  <div className="mortgage-stat">
                    <span>Square Meters</span>
                    <strong>{fmt(calculation.result.totalSqMeters)} m²</strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>Square Feet</span>
                    <strong>{fmt(calculation.result.totalSqFeet)} ft²</strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>Square Inches</span>
                    <strong>{fmt(calculation.result.totalSqInches, 2)} in²</strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>Square Centimeters</span>
                    <strong>{fmt(calculation.result.totalSqCm, 2)} cm²</strong>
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
            Includes all outer faces (both circular bases for closed cylinders; base + lateral cone
            surface).
          </p>
        </div>
      </div>
    </section>
  );
}
