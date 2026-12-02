"use client";

import { useMemo, useState } from "react";
import {
  calculateSlope,
  type SlopeField,
  type SlopeInput,
} from "@/lib/calculators/slope-calculator";

const INITIAL_INPUT: SlopeInput = {
  x1: "1",
  y1: "2",
  x2: "4",
  y2: "8",
};

function fmt(n: number, decimals = 4): string {
  const rounded = Number(n.toFixed(decimals));
  const clean = Object.is(rounded, -0) ? 0 : rounded;
  return clean.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  });
}

export function SlopeCalculator() {
  const [form, setForm] = useState<SlopeInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateSlope(form), [form]);

  function fieldError(field: SlopeField): string | undefined {
    return !calculation.ok && calculation.field === field ? calculation.error : undefined;
  }

  function renderCoordField(field: SlopeField, label: string, tooltip: string) {
    const err = fieldError(field);
    return (
      <div className="field">
        <label htmlFor={`slope-${field}`} title={tooltip}>
          {label}
        </label>
        <span className="sr-only" id={`slope-${field}-hint`}>
          {tooltip}
        </span>
        <div className={`number-input${err ? " has-error" : ""}`}>
          <input
            id={`slope-${field}`}
            type="text"
            inputMode="decimal"
            maxLength={32}
            value={form[field]}
            aria-invalid={err ? true : undefined}
            aria-describedby={`slope-${field}-hint${err ? ` slope-${field}-error` : ""}`}
            onChange={(e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))}
          />
        </div>
        {err && (
          <p className="field__error" id={`slope-${field}-error`} role="alert">
            {err}
          </p>
        )}
      </div>
    );
  }

  return (
    <section className="calculator-card" aria-label="Slope calculator">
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
          <div className="input-grid">
            {renderCoordField("x1", "Point 1: x₁", "X-coordinate of the first point")}
            {renderCoordField("y1", "Point 1: y₁", "Y-coordinate of the first point")}
            {renderCoordField("x2", "Point 2: x₂", "X-coordinate of the second point")}
            {renderCoordField("y2", "Point 2: y₂", "Y-coordinate of the second point")}
          </div>
        </div>

        <div className="calculator-workbench__result">
          <div
            className={`answer-panel${calculation.ok ? " answer-panel--success" : ""}`}
            aria-live="polite"
          >
            {calculation.ok ? (
              <>
                <span className="answer-panel__eyebrow">SLOPE &amp; LINE EQUATION</span>
                <div className="answer-panel__value">
                  {calculation.result.isVertical
                    ? "Undefined (Vertical)"
                    : `m = ${fmt(calculation.result.slope ?? 0)}`}
                </div>
                <p className="formula-caption">
                  Line equation: <strong>{calculation.result.equation}</strong>
                </p>

                <div className="mortgage-summary-grid">
                  <div className="mortgage-stat">
                    <span>Angle (θ)</span>
                    <strong>{fmt(calculation.result.angleDeg, 2)}°</strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>Distance (d)</span>
                    <strong>{fmt(calculation.result.distance)}</strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>Midpoint</span>
                    <strong>
                      ({fmt(calculation.result.midpoint.x)}, {fmt(calculation.result.midpoint.y)})
                    </strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>Δx / Δy</span>
                    <strong>
                      {fmt(calculation.result.dx)} / {fmt(calculation.result.dy)}
                    </strong>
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
            Vertical lines (Δx = 0) have undefined slope and a 90° angle of inclination.
          </p>
        </div>
      </div>
    </section>
  );
}
