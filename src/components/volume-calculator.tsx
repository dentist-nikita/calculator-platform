"use client";

import { useMemo, useState } from "react";
import {
  calculateVolume,
  VOLUME_UNIT_SHORT,
  type VolumeField,
  type VolumeInput,
  type VolumeLengthUnit,
  type VolumeShape,
} from "@/lib/calculators/volume-calculator";

const INITIAL_INPUT: VolumeInput = {
  shape: "sphere",
  unit: "meters",
  radius: "3",
  edge: "4",
  length: "4",
  width: "3",
  height: "5",
};

const SHAPE_OPTIONS: { id: VolumeShape; label: string }[] = [
  { id: "sphere", label: "Sphere" },
  { id: "cone", label: "Cone" },
  { id: "cube", label: "Cube" },
  { id: "cylinder", label: "Cylinder" },
  { id: "rectangular-tank", label: "Rectangular Tank" },
  { id: "capsule", label: "Capsule" },
];

const UNIT_OPTIONS: VolumeLengthUnit[] = ["meters", "centimeters", "feet", "inches", "yards"];

function fmt(n: number, decimals = 4): string {
  return n.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  });
}

export function VolumeCalculator() {
  const [form, setForm] = useState<VolumeInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateVolume(form), [form]);
  const unitShort = VOLUME_UNIT_SHORT[form.unit];

  function fieldError(field: VolumeField): string | undefined {
    return !calculation.ok && calculation.field === field ? calculation.error : undefined;
  }

  function renderField(field: VolumeField, label: string, tooltip: string) {
    const err = fieldError(field);
    return (
      <div className="field" key={field}>
        <label htmlFor={`vol-${field}`} title={tooltip}>
          {label}
        </label>
        <span className="sr-only" id={`vol-${field}-hint`}>
          {tooltip}
        </span>
        <div className={`number-input${err ? " has-error" : ""}`}>
          <input
            id={`vol-${field}`}
            type="text"
            inputMode="decimal"
            maxLength={32}
            value={form[field]}
            aria-invalid={err ? true : undefined}
            aria-describedby={`vol-${field}-hint${err ? ` vol-${field}-error` : ""}`}
            onChange={(e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))}
          />
          <span className="unit">{unitShort}</span>
        </div>
        {err && (
          <p className="field__error" id={`vol-${field}-error`} role="alert">
            {err}
          </p>
        )}
      </div>
    );
  }

  return (
    <section className="calculator-card" aria-label="Volume calculator">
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
              <label htmlFor="vol-unit" title="Unit applied to all dimensions">
                Measurement Unit
              </label>
              <span className="sr-only" id="vol-unit-hint">
                Select the linear unit for all 3D dimensions.
              </span>
              <div className="number-input">
                <select
                  id="vol-unit"
                  aria-describedby="vol-unit-hint"
                  value={form.unit}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, unit: e.target.value as VolumeLengthUnit }))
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
                      {u.charAt(0).toUpperCase() + u.slice(1)} ({VOLUME_UNIT_SHORT[u]})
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
            {form.shape === "rectangular-tank" && (
              <>
                {renderField("length", "Length (l)", "Length of the rectangular tank")}
                {renderField("width", "Width (w)", "Width of the rectangular tank")}
                {renderField("height", "Height (h)", "Height of the rectangular tank")}
              </>
            )}
            {form.shape === "capsule" && (
              <>
                {renderField("radius", "Radius (r)", "Radius of the cylinder and hemisphere caps")}
                {renderField("height", "Cylinder Height (h)", "Length of the cylindrical midsection")}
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
                <span className="answer-panel__eyebrow">VOLUME RESULT</span>
                <div className="answer-panel__value">
                  {fmt(calculation.result.volumeInSelectedUnit)} {unitShort}³
                </div>
                <p className="formula-caption">{calculation.result.formulaNote}</p>

                <div className="mortgage-summary-grid">
                  <div className="mortgage-stat">
                    <span>Cubic Meters</span>
                    <strong>{fmt(calculation.result.volumeCubicMeters)} m³</strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>Cubic Feet</span>
                    <strong>{fmt(calculation.result.volumeCubicFeet)} ft³</strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>Liters</span>
                    <strong>{fmt(calculation.result.volumeLiters, 2)} L</strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>US Gallons</span>
                    <strong>{fmt(calculation.result.volumeUsGallons, 2)} gal</strong>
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
            1 m³ = 1,000 liters; 1 US liquid gallon = 3.785411784 liters (NIST SP 811).
          </p>
        </div>
      </div>
    </section>
  );
}
