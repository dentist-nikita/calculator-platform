"use client";

import { useMemo, useState } from "react";
import {
  calculateRightTriangle,
  type RightTriangleAngleUnit,
  type RightTriangleField,
  type RightTriangleInput,
  type RightTriangleMode,
} from "@/lib/calculators/right-triangle-calculator";

const INITIAL_INPUT: RightTriangleInput = {
  mode: "legs",
  angleUnit: "degrees",
  a: "3",
  b: "4",
  c: "5",
  alpha: "36.87",
  beta: "53.13",
};

const MODE_OPTIONS: { id: RightTriangleMode; label: string }[] = [
  { id: "legs", label: "Legs a & b" },
  { id: "leg-a-hyp", label: "Leg a & Hyp c" },
  { id: "leg-b-hyp", label: "Leg b & Hyp c" },
  { id: "leg-a-alpha", label: "Leg a & ∠α" },
  { id: "leg-a-beta", label: "Leg a & ∠β" },
  { id: "hyp-alpha", label: "Hyp c & ∠α" },
];

function fmt(n: number, decimals = 4): string {
  return n.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  });
}

export function RightTriangleCalculator() {
  const [form, setForm] = useState<RightTriangleInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateRightTriangle(form), [form]);

  function fieldError(field: RightTriangleField): string | undefined {
    return !calculation.ok && calculation.field === field ? calculation.error : undefined;
  }

  function renderField(
    field: RightTriangleField,
    label: string,
    tooltip: string,
    unit: string,
  ) {
    const err = fieldError(field);
    return (
      <div className="field" key={field}>
        <label htmlFor={`rt-${field}`} title={tooltip}>
          {label}
        </label>
        <span className="sr-only" id={`rt-${field}-hint`}>
          {tooltip}
        </span>
        <div className={`number-input${err ? " has-error" : ""}`}>
          <input
            id={`rt-${field}`}
            type="text"
            inputMode="decimal"
            maxLength={32}
            value={form[field]}
            aria-invalid={err ? true : undefined}
            aria-describedby={`rt-${field}-hint${err ? ` rt-${field}-error` : ""}`}
            onChange={(e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))}
          />
          <span className="unit">{unit}</span>
        </div>
        {err && (
          <p className="field__error" id={`rt-${field}-error`} role="alert">
            {err}
          </p>
        )}
      </div>
    );
  }

  const angleUnitLabel = form.angleUnit === "degrees" ? "deg" : "rad";

  return (
    <section className="calculator-card" aria-label="Right triangle calculator">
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
          <div className="mode-picker" role="group" aria-label="Known pair">
            {MODE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={form.mode === opt.id ? "is-active" : undefined}
                aria-pressed={form.mode === opt.id}
                onClick={() => setForm((prev) => ({ ...prev, mode: opt.id }))}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="mode-picker" role="group" aria-label="Angle unit">
            {(["degrees", "radians"] as RightTriangleAngleUnit[]).map((u) => (
              <button
                key={u}
                type="button"
                className={form.angleUnit === u ? "is-active" : undefined}
                aria-pressed={form.angleUnit === u}
                onClick={() => setForm((prev) => ({ ...prev, angleUnit: u }))}
              >
                {u === "degrees" ? "Degrees (°)" : "Radians (rad)"}
              </button>
            ))}
          </div>

          <div className="input-grid">
            {(form.mode === "legs" ||
              form.mode === "leg-a-hyp" ||
              form.mode === "leg-a-alpha" ||
              form.mode === "leg-a-beta") &&
              renderField("a", "Leg a", "Length of leg a (opposite angle α)", "units")}

            {(form.mode === "legs" || form.mode === "leg-b-hyp") &&
              renderField("b", "Leg b", "Length of leg b (opposite angle β)", "units")}

            {(form.mode === "leg-a-hyp" ||
              form.mode === "leg-b-hyp" ||
              form.mode === "hyp-alpha") &&
              renderField("c", "Hypotenuse c", "Length of hypotenuse c (opposite 90°)", "units")}

            {(form.mode === "leg-a-alpha" || form.mode === "hyp-alpha") &&
              renderField("alpha", "Angle α", "Acute angle α opposite leg a", angleUnitLabel)}

            {form.mode === "leg-a-beta" &&
              renderField("beta", "Angle β", "Acute angle β opposite leg b", angleUnitLabel)}
          </div>
        </div>

        <div className="calculator-workbench__result">
          <div
            className={`answer-panel${calculation.ok ? " answer-panel--success" : ""}`}
            aria-live="polite"
          >
            {calculation.ok ? (
              <>
                <span className="answer-panel__eyebrow">RIGHT TRIANGLE SOLUTION</span>
                <div className="answer-panel__value">
                  c = {fmt(calculation.result.c)} · Area = {fmt(calculation.result.area)}
                </div>
                <p className="formula-caption">
                  a = {fmt(calculation.result.a)} · b = {fmt(calculation.result.b)} · Altitude h ={" "}
                  {fmt(calculation.result.altitude)}
                </p>

                <div className="mortgage-summary-grid">
                  <div className="mortgage-stat">
                    <span>Angles (α, β)</span>
                    <strong>
                      {form.angleUnit === "degrees"
                        ? `${fmt(calculation.result.alphaDeg, 2)}°, ${fmt(calculation.result.betaDeg, 2)}°`
                        : `${fmt(calculation.result.alphaRad, 4)}, ${fmt(calculation.result.betaRad, 4)} rad`}
                    </strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>Perimeter (P)</span>
                    <strong>{fmt(calculation.result.perimeter)}</strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>Inradius (r)</span>
                    <strong>{fmt(calculation.result.inradius)}</strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>Circumradius (R)</span>
                    <strong>{fmt(calculation.result.circumradius)}</strong>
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
            Angle γ is fixed at 90° (π/2 rad) opposite hypotenuse c.
          </p>
        </div>
      </div>
    </section>
  );
}
