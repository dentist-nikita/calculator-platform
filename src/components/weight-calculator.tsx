"use client";

import { useMemo, useState } from "react";
import { MASS_UNIT_LABELS, type MassUnit } from "@/lib/calculators/density-calculator";
import {
  calculateWeight,
  type WeightBodyPreset,
  type WeightField,
  type WeightInput,
} from "@/lib/calculators/weight-calculator";

const INITIAL_INPUT: WeightInput = {
  mode: "weightForce",
  mass: "70",
  massUnit: "kg",
  body: "earth",
  customGravity: "9.80665",
  targetMassUnit: "lb",
};

function fmt(n: number, decimals = 3): string {
  if (Math.abs(n) >= 1e9 || (n !== 0 && Math.abs(n) < 1e-4)) return n.toExponential(4);
  return n.toLocaleString("en-US", { maximumFractionDigits: decimals });
}

export function WeightCalculator() {
  const [form, setForm] = useState<WeightInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateWeight(form), [form]);

  function fieldError(field: WeightField): string | undefined {
    return !calculation.ok && calculation.field === field ? calculation.error : undefined;
  }

  return (
    <section className="calculator-card" aria-label="Weight calculator">
      <div className="calculator-card__topline">
        <span className="local-badge">Calculated on this device</span>
        <button type="button" className="reset-btn" onClick={() => setForm(INITIAL_INPUT)}>
          Reset defaults
        </button>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="mode-picker" role="group" aria-label="Weight calculator mode">
            <button
              type="button"
              className={form.mode === "weightForce" ? "is-active" : undefined}
              aria-pressed={form.mode === "weightForce"}
              onClick={() => setForm((prev) => ({ ...prev, mode: "weightForce" }))}
            >
              Weight Force (W = m × g)
            </button>
            <button
              type="button"
              className={form.mode === "unitConvert" ? "is-active" : undefined}
              aria-pressed={form.mode === "unitConvert"}
              onClick={() => setForm((prev) => ({ ...prev, mode: "unitConvert" }))}
            >
              Mass / Weight Unit Converter
            </button>
          </div>

          <div className="input-grid">
            <div className="field">
              <label htmlFor="weight-mass" title="Object mass">
                Mass (m)
              </label>
              <span className="sr-only" id="weight-mass-hint">
                Enter mass as a non-negative number
              </span>
              <div className={`number-input${fieldError("mass") ? " has-error" : ""}`}>
                <input
                  id="weight-mass"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.mass}
                  aria-invalid={fieldError("mass") ? true : undefined}
                  aria-describedby={`weight-mass-hint${fieldError("mass") ? " weight-mass-error" : ""}`}
                  onChange={(e) => setForm((prev) => ({ ...prev, mass: e.target.value }))}
                />
                <span className="unit">{MASS_UNIT_LABELS[form.massUnit]}</span>
              </div>
              {fieldError("mass") && (
                <p className="field__error" id="weight-mass-error" role="alert">
                  {fieldError("mass")}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="weight-mass-unit" title="Unit of mass input">
                Mass Unit
              </label>
              <span className="sr-only" id="weight-mass-unit-hint">
                Select mass unit
              </span>
              <div className="number-input">
                <select
                  id="weight-mass-unit"
                  value={form.massUnit}
                  aria-describedby="weight-mass-unit-hint"
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, massUnit: e.target.value as MassUnit }))
                  }
                  style={{ width: "100%", height: "100%", border: 0, background: "transparent", fontSize: "15px" }}
                >
                  {Object.entries(MASS_UNIT_LABELS).map(([k, lbl]) => (
                    <option key={k} value={k}>
                      {lbl}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {form.mode === "weightForce" ? (
              <>
                <div className="field">
                  <label htmlFor="weight-body" title="Celestial body or custom gravity">
                    Gravity Environment
                  </label>
                  <span className="sr-only" id="weight-body-hint">
                    Select planet or custom gravitational acceleration
                  </span>
                  <div className="number-input">
                    <select
                      id="weight-body"
                      value={form.body}
                      aria-describedby="weight-body-hint"
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          body: e.target.value as WeightBodyPreset,
                        }))
                      }
                      style={{ width: "100%", height: "100%", border: 0, background: "transparent", fontSize: "15px" }}
                    >
                      <option value="earth">Earth (9.80665 m/s²)</option>
                      <option value="moon">Moon (1.62 m/s²)</option>
                      <option value="mars">Mars (3.72076 m/s²)</option>
                      <option value="jupiter">Jupiter (24.79 m/s²)</option>
                      <option value="custom">Custom (m/s²)</option>
                    </select>
                  </div>
                </div>

                {form.body === "custom" && (
                  <div className="field">
                    <label htmlFor="weight-custom-g" title="Custom gravitational acceleration">
                      Custom Gravity
                    </label>
                    <span className="sr-only" id="weight-custom-g-hint">
                      Enter custom gravity in m/s²
                    </span>
                    <div className={`number-input${fieldError("customGravity") ? " has-error" : ""}`}>
                      <input
                        id="weight-custom-g"
                        type="text"
                        inputMode="decimal"
                        maxLength={32}
                        value={form.customGravity}
                        aria-invalid={fieldError("customGravity") ? true : undefined}
                        aria-describedby={`weight-custom-g-hint${fieldError("customGravity") ? " weight-custom-g-error" : ""}`}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, customGravity: e.target.value }))
                        }
                      />
                      <span className="unit">m/s²</span>
                    </div>
                    {fieldError("customGravity") && (
                      <p className="field__error" id="weight-custom-g-error" role="alert">
                        {fieldError("customGravity")}
                      </p>
                    )}
                  </div>
                )}
              </>
            ) : (
              <div className="field">
                <label htmlFor="weight-target-unit" title="Target unit">
                  Convert To
                </label>
                <span className="sr-only" id="weight-target-unit-hint">
                  Select target unit
                </span>
                <div className="number-input">
                  <select
                    id="weight-target-unit"
                    value={form.targetMassUnit}
                    aria-describedby="weight-target-unit-hint"
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, targetMassUnit: e.target.value as MassUnit }))
                    }
                    style={{ width: "100%", height: "100%", border: 0, background: "transparent", fontSize: "15px" }}
                  >
                    {Object.entries(MASS_UNIT_LABELS).map(([k, lbl]) => (
                      <option key={k} value={k}>
                        {lbl}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="calculator-workbench__result">
          <div
            className={`answer-panel${calculation.ok ? " answer-panel--success" : ""}`}
            aria-live="polite"
          >
            {calculation.ok ? (
              calculation.result.mode === "weightForce" ? (
                <>
                  <span className="answer-panel__eyebrow">WEIGHT FORCE (W = m × g)</span>
                  <div className="answer-panel__value">
                    {fmt(calculation.result.weightNewtons)} N
                  </div>
                  <p className="formula-caption">
                    {fmt(calculation.result.weightPoundsForce)} lbf ·{" "}
                    {fmt(calculation.result.weightKilogramForce)} kgf
                  </p>
                  <div className="mortgage-summary-grid">
                    <div className="mortgage-stat">
                      <span>On Earth</span>
                      <strong>{fmt(calculation.result.earthNewtons)} N</strong>
                    </div>
                    <div className="mortgage-stat">
                      <span>On Moon</span>
                      <strong>{fmt(calculation.result.moonNewtons)} N</strong>
                    </div>
                    <div className="mortgage-stat">
                      <span>On Mars</span>
                      <strong>{fmt(calculation.result.marsNewtons)} N</strong>
                    </div>
                    <div className="mortgage-stat">
                      <span>Kilonewtons</span>
                      <strong>{fmt(calculation.result.weightKilonewtons, 4)} kN</strong>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <span className="answer-panel__eyebrow">CONVERTED WEIGHT / MASS</span>
                  <div className="answer-panel__value">
                    {fmt(calculation.result.convertedMass, 6)}{" "}
                    {MASS_UNIT_LABELS[calculation.result.toUnit]}
                  </div>
                  <div className="mortgage-summary-grid">
                    <div className="mortgage-stat">
                      <span>Kilograms</span>
                      <strong>{fmt(calculation.result.massKg, 4)} kg</strong>
                    </div>
                    <div className="mortgage-stat">
                      <span>Pounds</span>
                      <strong>{fmt(calculation.result.massPounds, 4)} lb</strong>
                    </div>
                    <div className="mortgage-stat">
                      <span>Grams</span>
                      <strong>{fmt(calculation.result.massGrams, 2)} g</strong>
                    </div>
                    <div className="mortgage-stat">
                      <span>Ounces</span>
                      <strong>{fmt(calculation.result.massOunces, 2)} oz</strong>
                    </div>
                  </div>
                </>
              )
            ) : (
              <>
                <span className="answer-panel__eyebrow">CHECK YOUR INPUT</span>
                <p className="answer-panel__error">{calculation.error}</p>
              </>
            )}
          </div>
          <p className="mortgage-disclosure">
            In physics, weight is gravitational force (Newtons), while scales calibrated for Earth report mass (kg or lb).
          </p>
        </div>
      </div>
    </section>
  );
}
