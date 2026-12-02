"use client";

import { useMemo, useState } from "react";
import {
  calculateTriangle,
  type TriangleAngleUnit,
  type TriangleField,
  type TriangleInput,
  type TriangleSolveMode,
} from "@/lib/calculators/triangle-calculator";

const INITIAL_INPUT: TriangleInput = {
  mode: "sss",
  angleUnit: "degrees",
  a: "3",
  b: "4",
  c: "5",
  angleA: "45",
  angleB: "45",
  angleC: "60",
};

const MODE_OPTIONS: { id: TriangleSolveMode; label: string }[] = [
  { id: "sss", label: "SSS (3 Sides)" },
  { id: "sas", label: "SAS (2 Sides + Angle)" },
  { id: "asa", label: "ASA (2 Angles + Side)" },
  { id: "aas", label: "AAS (2 Angles + Side)" },
];

function fmt(n: number, decimals = 4): string {
  return n.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  });
}

export function TriangleCalculator() {
  const [form, setForm] = useState<TriangleInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateTriangle(form), [form]);

  function fieldError(field: TriangleField): string | undefined {
    return !calculation.ok && calculation.field === field ? calculation.error : undefined;
  }

  function renderField(
    field: TriangleField,
    label: string,
    tooltip: string,
    unit: string,
  ) {
    const err = fieldError(field);
    return (
      <div className="field" key={field}>
        <label htmlFor={`tri-${field}`} title={tooltip}>
          {label}
        </label>
        <span className="sr-only" id={`tri-${field}-hint`}>
          {tooltip}
        </span>
        <div className={`number-input${err ? " has-error" : ""}`}>
          <input
            id={`tri-${field}`}
            type="text"
            inputMode="decimal"
            maxLength={32}
            value={form[field]}
            aria-invalid={err ? true : undefined}
            aria-describedby={`tri-${field}-hint${err ? ` tri-${field}-error` : ""}`}
            onChange={(e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))}
          />
          <span className="unit">{unit}</span>
        </div>
        {err && (
          <p className="field__error" id={`tri-${field}-error`} role="alert">
            {err}
          </p>
        )}
      </div>
    );
  }

  const angleUnitLabel = form.angleUnit === "degrees" ? "deg" : "rad";

  return (
    <section className="calculator-card" aria-label="Triangle calculator">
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
          <div className="mode-picker" role="group" aria-label="Triangle solve mode">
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
            {(["degrees", "radians"] as TriangleAngleUnit[]).map((u) => (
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
            {form.mode === "sss" && (
              <>
                {renderField("a", "Side a", "Length of side a (opposite angle A)", "units")}
                {renderField("b", "Side b", "Length of side b (opposite angle B)", "units")}
                {renderField("c", "Side c", "Length of side c (opposite angle C)", "units")}
              </>
            )}
            {form.mode === "sas" && (
              <>
                {renderField("a", "Side a", "Length of side a", "units")}
                {renderField("angleC", "Included Angle C", "Angle C between sides a and b", angleUnitLabel)}
                {renderField("b", "Side b", "Length of side b", "units")}
              </>
            )}
            {form.mode === "asa" && (
              <>
                {renderField("angleA", "Angle A", "Interior angle A", angleUnitLabel)}
                {renderField("c", "Included Side c", "Side c between angles A and B", "units")}
                {renderField("angleB", "Angle B", "Interior angle B", angleUnitLabel)}
              </>
            )}
            {form.mode === "aas" && (
              <>
                {renderField("angleA", "Angle A", "Interior angle A (opposite side a)", angleUnitLabel)}
                {renderField("angleB", "Angle B", "Interior angle B", angleUnitLabel)}
                {renderField("a", "Side a", "Side a opposite angle A", "units")}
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
                <span className="answer-panel__eyebrow">
                  {calculation.result.sideType.toUpperCase()} ·{" "}
                  {calculation.result.angleType.toUpperCase()} TRIANGLE
                </span>
                <div className="answer-panel__value">
                  Area = {fmt(calculation.result.area)}
                </div>
                <p className="formula-caption">
                  Perimeter: {fmt(calculation.result.perimeter)} · Inradius:{" "}
                  {fmt(calculation.result.inradius)} · Circumradius:{" "}
                  {fmt(calculation.result.circumradius)}
                </p>

                <div className="mortgage-summary-grid">
                  <div className="mortgage-stat">
                    <span>Sides (a, b, c)</span>
                    <strong>
                      {fmt(calculation.result.a, 3)}, {fmt(calculation.result.b, 3)},{" "}
                      {fmt(calculation.result.c, 3)}
                    </strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>Angles (A, B, C)</span>
                    <strong>
                      {form.angleUnit === "degrees"
                        ? `${fmt(calculation.result.angleADeg, 2)}°, ${fmt(calculation.result.angleBDeg, 2)}°, ${fmt(calculation.result.angleCDeg, 2)}°`
                        : `${fmt(calculation.result.angleARad, 4)}, ${fmt(calculation.result.angleBRad, 4)}, ${fmt(calculation.result.angleCRad, 4)} rad`}
                    </strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>Altitudes (hₐ, h_b, h_c)</span>
                    <strong>
                      {fmt(calculation.result.heightA, 2)}, {fmt(calculation.result.heightB, 2)},{" "}
                      {fmt(calculation.result.heightC, 2)}
                    </strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>Semiperimeter (s)</span>
                    <strong>{fmt(calculation.result.semiperimeter)}</strong>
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
            Solved using the Law of Cosines, Law of Sines, and Heron&apos;s formula.
          </p>
        </div>
      </div>
    </section>
  );
}
