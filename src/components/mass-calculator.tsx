"use client";

import { useMemo, useState } from "react";
import {
  DENSITY_UNIT_LABELS,
  VOLUME_UNIT_LABELS,
  type DensityUnit,
  type VolumeUnit,
} from "@/lib/calculators/density-calculator";
import {
  calculateMass,
  type ForceUnit,
  type GravityPreset,
  type MassField,
  type MassInput,
} from "@/lib/calculators/mass-calculator";

const INITIAL_INPUT: MassInput = {
  mode: "densityVolume",
  density: "8900",
  densityUnit: "kg/m3",
  volume: "1",
  volumeUnit: "m3",
  force: "980.665",
  forceUnit: "N",
  gravityPreset: "earth",
  customGravity: "9.80665",
};

function fmt(n: number, decimals = 4): string {
  if (Math.abs(n) >= 1e9 || (n !== 0 && Math.abs(n) < 1e-4)) return n.toExponential(4);
  return n.toLocaleString("en-US", { maximumFractionDigits: decimals });
}

export function MassCalculator() {
  const [form, setForm] = useState<MassInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateMass(form), [form]);

  function fieldError(field: MassField): string | undefined {
    return !calculation.ok && calculation.field === field ? calculation.error : undefined;
  }

  return (
    <section className="calculator-card" aria-label="Mass calculator">
      <div className="calculator-card__topline">
        <span className="local-badge">Calculated on this device</span>
        <button type="button" className="reset-btn" onClick={() => setForm(INITIAL_INPUT)}>
          Reset defaults
        </button>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="mode-picker" role="group" aria-label="Mass formula mode">
            <button
              type="button"
              className={form.mode === "densityVolume" ? "is-active" : undefined}
              aria-pressed={form.mode === "densityVolume"}
              onClick={() => setForm((prev) => ({ ...prev, mode: "densityVolume" }))}
            >
              Density × Volume (m = ρV)
            </button>
            <button
              type="button"
              className={form.mode === "forceGravity" ? "is-active" : undefined}
              aria-pressed={form.mode === "forceGravity"}
              onClick={() => setForm((prev) => ({ ...prev, mode: "forceGravity" }))}
            >
              Force ÷ Gravity (m = F/g)
            </button>
          </div>

          <div className="input-grid">
            {form.mode === "densityVolume" ? (
              <>
                <div className="field">
                  <label htmlFor="mass-density" title="Material density">
                    Density (ρ)
                  </label>
                  <span className="sr-only" id="mass-density-hint">
                    Enter material density
                  </span>
                  <div className={`number-input${fieldError("density") ? " has-error" : ""}`}>
                    <input
                      id="mass-density"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.density}
                      aria-invalid={fieldError("density") ? true : undefined}
                      aria-describedby={`mass-density-hint${fieldError("density") ? " mass-density-error" : ""}`}
                      onChange={(e) => setForm((prev) => ({ ...prev, density: e.target.value }))}
                    />
                    <span className="unit">{DENSITY_UNIT_LABELS[form.densityUnit]}</span>
                  </div>
                  {fieldError("density") && (
                    <p className="field__error" id="mass-density-error" role="alert">
                      {fieldError("density")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="mass-density-unit" title="Unit of density">
                    Density Unit
                  </label>
                  <span className="sr-only" id="mass-density-unit-hint">
                    Select density unit
                  </span>
                  <div className="number-input">
                    <select
                      id="mass-density-unit"
                      value={form.densityUnit}
                      aria-describedby="mass-density-unit-hint"
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, densityUnit: e.target.value as DensityUnit }))
                      }
                      style={{ width: "100%", height: "100%", border: 0, background: "transparent", fontSize: "15px" }}
                    >
                      {Object.entries(DENSITY_UNIT_LABELS).map(([k, lbl]) => (
                        <option key={k} value={k}>
                          {lbl}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="mass-volume" title="Object volume">
                    Volume (V)
                  </label>
                  <span className="sr-only" id="mass-volume-hint">
                    Enter object volume
                  </span>
                  <div className={`number-input${fieldError("volume") ? " has-error" : ""}`}>
                    <input
                      id="mass-volume"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.volume}
                      aria-invalid={fieldError("volume") ? true : undefined}
                      aria-describedby={`mass-volume-hint${fieldError("volume") ? " mass-volume-error" : ""}`}
                      onChange={(e) => setForm((prev) => ({ ...prev, volume: e.target.value }))}
                    />
                    <span className="unit">{VOLUME_UNIT_LABELS[form.volumeUnit]}</span>
                  </div>
                  {fieldError("volume") && (
                    <p className="field__error" id="mass-volume-error" role="alert">
                      {fieldError("volume")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="mass-volume-unit" title="Unit of volume">
                    Volume Unit
                  </label>
                  <span className="sr-only" id="mass-volume-unit-hint">
                    Select volume unit
                  </span>
                  <div className="number-input">
                    <select
                      id="mass-volume-unit"
                      value={form.volumeUnit}
                      aria-describedby="mass-volume-unit-hint"
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, volumeUnit: e.target.value as VolumeUnit }))
                      }
                      style={{ width: "100%", height: "100%", border: 0, background: "transparent", fontSize: "15px" }}
                    >
                      {Object.entries(VOLUME_UNIT_LABELS).map(([k, lbl]) => (
                        <option key={k} value={k}>
                          {lbl}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="field">
                  <label htmlFor="mass-force" title="Gravitational force / weight">
                    Weight / Force (F)
                  </label>
                  <span className="sr-only" id="mass-force-hint">
                    Enter force or weight
                  </span>
                  <div className={`number-input${fieldError("force") ? " has-error" : ""}`}>
                    <input
                      id="mass-force"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.force}
                      aria-invalid={fieldError("force") ? true : undefined}
                      aria-describedby={`mass-force-hint${fieldError("force") ? " mass-force-error" : ""}`}
                      onChange={(e) => setForm((prev) => ({ ...prev, force: e.target.value }))}
                    />
                    <span className="unit">{form.forceUnit}</span>
                  </div>
                  {fieldError("force") && (
                    <p className="field__error" id="mass-force-error" role="alert">
                      {fieldError("force")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="mass-force-unit" title="Unit of force">
                    Force Unit
                  </label>
                  <span className="sr-only" id="mass-force-unit-hint">
                    Select force unit
                  </span>
                  <div className="number-input">
                    <select
                      id="mass-force-unit"
                      value={form.forceUnit}
                      aria-describedby="mass-force-unit-hint"
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, forceUnit: e.target.value as ForceUnit }))
                      }
                      style={{ width: "100%", height: "100%", border: 0, background: "transparent", fontSize: "15px" }}
                    >
                      <option value="N">Newtons (N)</option>
                      <option value="kN">Kilonewtons (kN)</option>
                      <option value="lbf">Pounds-force (lbf)</option>
                      <option value="kgf">Kilogram-force (kgf)</option>
                      <option value="dyn">Dynes (dyn)</option>
                    </select>
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="mass-gravity-preset" title="Gravitational acceleration preset">
                    Gravity (g)
                  </label>
                  <span className="sr-only" id="mass-gravity-preset-hint">
                    Select celestial body or custom gravity
                  </span>
                  <div className="number-input">
                    <select
                      id="mass-gravity-preset"
                      value={form.gravityPreset}
                      aria-describedby="mass-gravity-preset-hint"
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          gravityPreset: e.target.value as GravityPreset,
                        }))
                      }
                      style={{ width: "100%", height: "100%", border: 0, background: "transparent", fontSize: "15px" }}
                    >
                      <option value="earth">Earth (9.80665 m/s²)</option>
                      <option value="moon">Moon (1.62 m/s²)</option>
                      <option value="mars">Mars (3.72076 m/s²)</option>
                      <option value="custom">Custom (m/s²)</option>
                    </select>
                  </div>
                </div>

                {form.gravityPreset === "custom" && (
                  <div className="field">
                    <label htmlFor="mass-custom-g" title="Custom gravitational acceleration">
                      Custom Gravity
                    </label>
                    <span className="sr-only" id="mass-custom-g-hint">
                      Enter custom gravity in m/s²
                    </span>
                    <div className={`number-input${fieldError("customGravity") ? " has-error" : ""}`}>
                      <input
                        id="mass-custom-g"
                        type="text"
                        inputMode="decimal"
                        maxLength={32}
                        value={form.customGravity}
                        aria-invalid={fieldError("customGravity") ? true : undefined}
                        aria-describedby={`mass-custom-g-hint${fieldError("customGravity") ? " mass-custom-g-error" : ""}`}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, customGravity: e.target.value }))
                        }
                      />
                      <span className="unit">m/s²</span>
                    </div>
                    {fieldError("customGravity") && (
                      <p className="field__error" id="mass-custom-g-error" role="alert">
                        {fieldError("customGravity")}
                      </p>
                    )}
                  </div>
                )}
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
                <span className="answer-panel__eyebrow">COMPUTED MASS</span>
                <div className="answer-panel__value">{fmt(calculation.result.massKg)} kg</div>
                <p className="formula-caption">{calculation.result.formulaNote}</p>
                <div className="mortgage-summary-grid">
                  <div className="mortgage-stat">
                    <span>Grams</span>
                    <strong>{fmt(calculation.result.massGrams)} g</strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>Pounds</span>
                    <strong>{fmt(calculation.result.massPounds)} lb</strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>Ounces</span>
                    <strong>{fmt(calculation.result.massOunces)} oz</strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>Metric Tons</span>
                    <strong>{fmt(calculation.result.massMetricTons)} t</strong>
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
            Mass (kg) is an intrinsic property of matter and stays constant regardless of gravity.
          </p>
        </div>
      </div>
    </section>
  );
}
