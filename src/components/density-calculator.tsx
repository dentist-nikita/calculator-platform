"use client";

import { useMemo, useState } from "react";
import {
  DENSITY_UNIT_LABELS,
  MASS_UNIT_LABELS,
  VOLUME_UNIT_LABELS,
  calculateDensity,
  type DensityField,
  type DensityInput,
  type DensitySolveFor,
  type DensityUnit,
  type MassUnit,
  type VolumeUnit,
} from "@/lib/calculators/density-calculator";

const INITIAL_INPUT: DensityInput = {
  solveFor: "density",
  density: "8960",
  densityUnit: "kg/m3",
  mass: "8960",
  massUnit: "kg",
  volume: "1",
  volumeUnit: "m3",
};

const SOLVE_OPTIONS: { id: DensitySolveFor; label: string }[] = [
  { id: "density", label: "Solve Density (ρ)" },
  { id: "mass", label: "Solve Mass (m)" },
  { id: "volume", label: "Solve Volume (V)" },
];

function fmt(n: number, decimals = 4): string {
  if (Math.abs(n) >= 1e9 || (n !== 0 && Math.abs(n) < 1e-4)) return n.toExponential(4);
  return n.toLocaleString("en-US", { maximumFractionDigits: decimals });
}

export function DensityCalculator() {
  const [form, setForm] = useState<DensityInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateDensity(form), [form]);

  function fieldError(field: DensityField): string | undefined {
    return !calculation.ok && calculation.field === field ? calculation.error : undefined;
  }

  return (
    <section className="calculator-card" aria-label="Density calculator">
      <div className="calculator-card__topline">
        <span className="local-badge">Calculated on this device</span>
        <button type="button" className="reset-btn" onClick={() => setForm(INITIAL_INPUT)}>
          Reset defaults
        </button>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="mode-picker" role="group" aria-label="Solve for variable">
            {SOLVE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={form.solveFor === opt.id ? "is-active" : undefined}
                aria-pressed={form.solveFor === opt.id}
                onClick={() => setForm((prev) => ({ ...prev, solveFor: opt.id }))}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="input-grid">
            {form.solveFor !== "density" && (
              <div className="field">
                <label htmlFor="density-val" title="Material density (mass per unit volume)">
                  Density (ρ)
                </label>
                <span className="sr-only" id="density-val-hint">
                  Enter density as a positive number
                </span>
                <div className={`number-input${fieldError("density") ? " has-error" : ""}`}>
                  <input
                    id="density-val"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.density}
                    aria-invalid={fieldError("density") ? true : undefined}
                    aria-describedby={`density-val-hint${fieldError("density") ? " density-val-error" : ""}`}
                    onChange={(e) => setForm((prev) => ({ ...prev, density: e.target.value }))}
                  />
                  <span className="unit">{DENSITY_UNIT_LABELS[form.densityUnit]}</span>
                </div>
                {fieldError("density") && (
                  <p className="field__error" id="density-val-error" role="alert">
                    {fieldError("density")}
                  </p>
                )}
              </div>
            )}

            <div className="field">
              <label htmlFor="density-unit" title="Unit for density input or output">
                Density Unit
              </label>
              <span className="sr-only" id="density-unit-hint">
                Select density unit
              </span>
              <div className="number-input">
                <select
                  id="density-unit"
                  value={form.densityUnit}
                  aria-describedby="density-unit-hint"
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

            {form.solveFor !== "mass" && (
              <div className="field">
                <label htmlFor="density-mass" title="Object mass">
                  Mass (m)
                </label>
                <span className="sr-only" id="density-mass-hint">
                  Enter mass as a positive number
                </span>
                <div className={`number-input${fieldError("mass") ? " has-error" : ""}`}>
                  <input
                    id="density-mass"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.mass}
                    aria-invalid={fieldError("mass") ? true : undefined}
                    aria-describedby={`density-mass-hint${fieldError("mass") ? " density-mass-error" : ""}`}
                    onChange={(e) => setForm((prev) => ({ ...prev, mass: e.target.value }))}
                  />
                  <span className="unit">{MASS_UNIT_LABELS[form.massUnit]}</span>
                </div>
                {fieldError("mass") && (
                  <p className="field__error" id="density-mass-error" role="alert">
                    {fieldError("mass")}
                  </p>
                )}
              </div>
            )}

            <div className="field">
              <label htmlFor="density-mass-unit" title="Unit for mass input or output">
                Mass Unit
              </label>
              <span className="sr-only" id="density-mass-unit-hint">
                Select mass unit
              </span>
              <div className="number-input">
                <select
                  id="density-mass-unit"
                  value={form.massUnit}
                  aria-describedby="density-mass-unit-hint"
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

            {form.solveFor !== "volume" && (
              <div className="field">
                <label htmlFor="density-vol" title="Object volume">
                  Volume (V)
                </label>
                <span className="sr-only" id="density-vol-hint">
                  Enter volume as a positive number
                </span>
                <div className={`number-input${fieldError("volume") ? " has-error" : ""}`}>
                  <input
                    id="density-vol"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.volume}
                    aria-invalid={fieldError("volume") ? true : undefined}
                    aria-describedby={`density-vol-hint${fieldError("volume") ? " density-vol-error" : ""}`}
                    onChange={(e) => setForm((prev) => ({ ...prev, volume: e.target.value }))}
                  />
                  <span className="unit">{VOLUME_UNIT_LABELS[form.volumeUnit]}</span>
                </div>
                {fieldError("volume") && (
                  <p className="field__error" id="density-vol-error" role="alert">
                    {fieldError("volume")}
                  </p>
                )}
              </div>
            )}

            <div className="field">
              <label htmlFor="density-vol-unit" title="Unit for volume input or output">
                Volume Unit
              </label>
              <span className="sr-only" id="density-vol-unit-hint">
                Select volume unit
              </span>
              <div className="number-input">
                <select
                  id="density-vol-unit"
                  value={form.volumeUnit}
                  aria-describedby="density-vol-unit-hint"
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
                  {calculation.result.solveFor === "density"
                    ? "DENSITY (ρ = m ÷ V)"
                    : calculation.result.solveFor === "mass"
                      ? "MASS (m = ρ × V)"
                      : "VOLUME (V = m ÷ ρ)"}
                </span>
                <div className="answer-panel__value">
                  {fmt(calculation.result.primaryValue)} {calculation.result.primaryUnitLabel}
                </div>
                <div className="mortgage-summary-grid">
                  <div className="mortgage-stat">
                    <span>Density (kg/m³)</span>
                    <strong>{fmt(calculation.result.densityKgM3)} kg/m³</strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>Density (g/cm³)</span>
                    <strong>{fmt(calculation.result.densityGCm3)} g/cm³</strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>Mass (kg)</span>
                    <strong>{fmt(calculation.result.massKg)} kg</strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>Volume (L)</span>
                    <strong>{fmt(calculation.result.volumeLiters)} L</strong>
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
            Water at 4 °C has a density of ~1,000 kg/m³ (1.00 g/cm³).
          </p>
        </div>
      </div>
    </section>
  );
}
