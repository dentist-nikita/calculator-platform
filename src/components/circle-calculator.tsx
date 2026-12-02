"use client";

import { useMemo, useState } from "react";
import {
  calculateCircle,
  type CircleInput,
  type CircleKnownParam,
} from "@/lib/calculators/circle-calculator";

const INITIAL_INPUT: CircleInput = {
  knownParam: "radius",
  value: "5",
};

const PARAM_OPTIONS: { id: CircleKnownParam; label: string; short: string; unit: string }[] = [
  { id: "radius", label: "Radius (r)", short: "r", unit: "units" },
  { id: "diameter", label: "Diameter (D)", short: "D", unit: "units" },
  { id: "circumference", label: "Circumference (C)", short: "C", unit: "units" },
  { id: "area", label: "Area (A)", short: "A", unit: "sq units" },
];

function fmt(n: number, decimals = 4): string {
  return n.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  });
}

export function CircleCalculator() {
  const [form, setForm] = useState<CircleInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateCircle(form), [form]);
  const activeOption = PARAM_OPTIONS.find((opt) => opt.id === form.knownParam) ?? PARAM_OPTIONS[0];
  const err = !calculation.ok ? calculation.error : undefined;

  return (
    <section className="calculator-card" aria-label="Circle calculator">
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
          <div className="mode-picker" role="group" aria-label="Known circle parameter">
            {PARAM_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={form.knownParam === opt.id ? "is-active" : undefined}
                aria-pressed={form.knownParam === opt.id}
                onClick={() => setForm((prev) => ({ ...prev, knownParam: opt.id }))}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="input-grid">
            <div className="field">
              <label
                htmlFor="circle-value"
                title={`Enter a positive number for ${activeOption.label}`}
              >
                {activeOption.label}
              </label>
              <span className="sr-only" id="circle-value-hint">
                Enter a positive numeric value for {activeOption.label}.
              </span>
              <div className={`number-input${err ? " has-error" : ""}`}>
                <input
                  id="circle-value"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.value}
                  aria-invalid={err ? true : undefined}
                  aria-describedby={`circle-value-hint${err ? " circle-value-error" : ""}`}
                  onChange={(e) => setForm((prev) => ({ ...prev, value: e.target.value }))}
                />
                <span className="unit">{activeOption.unit}</span>
              </div>
              {err && (
                <p className="field__error" id="circle-value-error" role="alert">
                  {err}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="calculator-workbench__result">
          <div
            className={`answer-panel${calculation.ok ? " answer-panel--success" : ""}`}
            aria-live="polite"
          >
            {calculation.ok ? (
              <>
                <span className="answer-panel__eyebrow">CIRCLE PROPERTIES</span>
                <div className="answer-panel__value">
                  r = {fmt(calculation.result.radius)}
                </div>
                <p className="formula-caption">{calculation.result.formulaNote}</p>

                <div className="mortgage-summary-grid">
                  <div className="mortgage-stat">
                    <span>Radius (r)</span>
                    <strong>{fmt(calculation.result.radius)}</strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>Diameter (D)</span>
                    <strong>{fmt(calculation.result.diameter)}</strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>Circumference (C)</span>
                    <strong>{fmt(calculation.result.circumference)}</strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>Area (A)</span>
                    <strong>{fmt(calculation.result.area)}</strong>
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
            All values use consistent linear units (and square units for area) with double-precision π.
          </p>
        </div>
      </div>
    </section>
  );
}
