"use client";

import { useMemo, useState } from "react";
import {
  calculateMolarity,
  type ConcentrationUnit,
  type MolarMassUnit,
  type MolarityField,
  type MolarityInput,
  type MolarityMassUnit,
  type MolaritySolveFor,
  type MolarityVolumeUnit,
} from "@/lib/calculators/molarity-calculator";

const INITIAL_INPUT: MolarityInput = {
  solveFor: "concentration",
  mass: "58.44",
  massUnit: "g",
  molarMass: "58.44",
  molarMassUnit: "g/mol",
  volume: "1",
  volumeUnit: "L",
  concentration: "1",
  concentrationUnit: "M",
};

function fmt(n: number, decimals = 4): string {
  if (Math.abs(n) >= 1e8 || (n !== 0 && Math.abs(n) < 1e-4)) return n.toExponential(4);
  return n.toLocaleString("en-US", { maximumFractionDigits: decimals });
}

export function MolarityCalculator() {
  const [form, setForm] = useState<MolarityInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateMolarity(form), [form]);

  function fieldError(field: MolarityField): string | undefined {
    return !calculation.ok && calculation.field === field ? calculation.error : undefined;
  }

  return (
    <section className="calculator-card" aria-label="Molarity calculator">
      <div className="calculator-card__topline">
        <span className="local-badge">Calculated on this device</span>
        <button type="button" className="reset-btn" onClick={() => setForm(INITIAL_INPUT)}>
          Reset defaults
        </button>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="mode-picker" role="group" aria-label="Solve for variable">
            {(
              [
                { id: "concentration", label: "Solve Molarity (C)" },
                { id: "mass", label: "Solve Mass (m)" },
                { id: "volume", label: "Solve Volume (V)" },
                { id: "molarMass", label: "Solve Molar Mass" },
              ] as { id: MolaritySolveFor; label: string }[]
            ).map((opt) => (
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
            {form.solveFor !== "mass" && (
              <div className="field">
                <label htmlFor="mol-mass" title="Mass of solute">
                  Solute Mass (m)
                </label>
                <span className="sr-only" id="mol-mass-hint">
                  Enter solute mass
                </span>
                <div className={`number-input${fieldError("mass") ? " has-error" : ""}`}>
                  <input
                    id="mol-mass"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.mass}
                    aria-invalid={fieldError("mass") ? true : undefined}
                    aria-describedby={`mol-mass-hint${fieldError("mass") ? " mol-mass-error" : ""}`}
                    onChange={(e) => setForm((prev) => ({ ...prev, mass: e.target.value }))}
                  />
                  <span className="unit">{form.massUnit === "ug" ? "μg" : form.massUnit}</span>
                </div>
                {fieldError("mass") && (
                  <p className="field__error" id="mol-mass-error" role="alert">
                    {fieldError("mass")}
                  </p>
                )}
              </div>
            )}

            <div className="field">
              <label htmlFor="mol-mass-unit" title="Unit of solute mass">
                Mass Unit
              </label>
              <span className="sr-only" id="mol-mass-unit-hint">
                Select mass unit
              </span>
              <div className="number-input">
                <select
                  id="mol-mass-unit"
                  value={form.massUnit}
                  aria-describedby="mol-mass-unit-hint"
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, massUnit: e.target.value as MolarityMassUnit }))
                  }
                  style={{ width: "100%", height: "100%", border: 0, background: "transparent", fontSize: "15px" }}
                >
                  <option value="g">Grams (g)</option>
                  <option value="kg">Kilograms (kg)</option>
                  <option value="mg">Milligrams (mg)</option>
                  <option value="ug">Micrograms (μg)</option>
                </select>
              </div>
            </div>

            {form.solveFor !== "molarMass" && (
              <div className="field">
                <label htmlFor="mol-mw" title="Formula weight / molar mass of solute">
                  Molar Mass (M<sub>w</sub>)
                </label>
                <span className="sr-only" id="mol-mw-hint">
                  Enter molar mass in g/mol or kg/mol
                </span>
                <div className={`number-input${fieldError("molarMass") ? " has-error" : ""}`}>
                  <input
                    id="mol-mw"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.molarMass}
                    aria-invalid={fieldError("molarMass") ? true : undefined}
                    aria-describedby={`mol-mw-hint${fieldError("molarMass") ? " mol-mw-error" : ""}`}
                    onChange={(e) => setForm((prev) => ({ ...prev, molarMass: e.target.value }))}
                  />
                  <span className="unit">{form.molarMassUnit}</span>
                </div>
                {fieldError("molarMass") && (
                  <p className="field__error" id="mol-mw-error" role="alert">
                    {fieldError("molarMass")}
                  </p>
                )}
              </div>
            )}

            <div className="field">
              <label htmlFor="mol-mw-unit" title="Unit of molar mass">
                Molar Mass Unit
              </label>
              <span className="sr-only" id="mol-mw-unit-hint">
                Select molar mass unit
              </span>
              <div className="number-input">
                <select
                  id="mol-mw-unit"
                  value={form.molarMassUnit}
                  aria-describedby="mol-mw-unit-hint"
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, molarMassUnit: e.target.value as MolarMassUnit }))
                  }
                  style={{ width: "100%", height: "100%", border: 0, background: "transparent", fontSize: "15px" }}
                >
                  <option value="g/mol">g/mol</option>
                  <option value="kg/mol">kg/mol</option>
                </select>
              </div>
            </div>

            {form.solveFor !== "volume" && (
              <div className="field">
                <label htmlFor="mol-vol" title="Total solution volume">
                  Solution Volume (V)
                </label>
                <span className="sr-only" id="mol-vol-hint">
                  Enter solution volume
                </span>
                <div className={`number-input${fieldError("volume") ? " has-error" : ""}`}>
                  <input
                    id="mol-vol"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.volume}
                    aria-invalid={fieldError("volume") ? true : undefined}
                    aria-describedby={`mol-vol-hint${fieldError("volume") ? " mol-vol-error" : ""}`}
                    onChange={(e) => setForm((prev) => ({ ...prev, volume: e.target.value }))}
                  />
                  <span className="unit">{form.volumeUnit === "uL" ? "μL" : form.volumeUnit}</span>
                </div>
                {fieldError("volume") && (
                  <p className="field__error" id="mol-vol-error" role="alert">
                    {fieldError("volume")}
                  </p>
                )}
              </div>
            )}

            <div className="field">
              <label htmlFor="mol-vol-unit" title="Unit of solution volume">
                Volume Unit
              </label>
              <span className="sr-only" id="mol-vol-unit-hint">
                Select volume unit
              </span>
              <div className="number-input">
                <select
                  id="mol-vol-unit"
                  value={form.volumeUnit}
                  aria-describedby="mol-vol-unit-hint"
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      volumeUnit: e.target.value as MolarityVolumeUnit,
                    }))
                  }
                  style={{ width: "100%", height: "100%", border: 0, background: "transparent", fontSize: "15px" }}
                >
                  <option value="L">Liters (L)</option>
                  <option value="mL">Milliliters (mL)</option>
                  <option value="uL">Microliters (μL)</option>
                  <option value="m3">Cubic Meters (m³)</option>
                  <option value="gal">US Gallons (gal)</option>
                </select>
              </div>
            </div>

            {form.solveFor !== "concentration" && (
              <div className="field">
                <label htmlFor="mol-conc" title="Molar concentration">
                  Concentration (C)
                </label>
                <span className="sr-only" id="mol-conc-hint">
                  Enter molar concentration
                </span>
                <div className={`number-input${fieldError("concentration") ? " has-error" : ""}`}>
                  <input
                    id="mol-conc"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.concentration}
                    aria-invalid={fieldError("concentration") ? true : undefined}
                    aria-describedby={`mol-conc-hint${fieldError("concentration") ? " mol-conc-error" : ""}`}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, concentration: e.target.value }))
                    }
                  />
                  <span className="unit">
                    {form.concentrationUnit === "uM" ? "μM" : form.concentrationUnit}
                  </span>
                </div>
                {fieldError("concentration") && (
                  <p className="field__error" id="mol-conc-error" role="alert">
                    {fieldError("concentration")}
                  </p>
                )}
              </div>
            )}

            <div className="field">
              <label htmlFor="mol-conc-unit" title="Unit of molar concentration">
                Concentration Unit
              </label>
              <span className="sr-only" id="mol-conc-unit-hint">
                Select concentration unit
              </span>
              <div className="number-input">
                <select
                  id="mol-conc-unit"
                  value={form.concentrationUnit}
                  aria-describedby="mol-conc-unit-hint"
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      concentrationUnit: e.target.value as ConcentrationUnit,
                    }))
                  }
                  style={{ width: "100%", height: "100%", border: 0, background: "transparent", fontSize: "15px" }}
                >
                  <option value="M">M (mol/L)</option>
                  <option value="mM">mM (mmol/L)</option>
                  <option value="uM">μM (μmol/L)</option>
                  <option value="nM">nM (nmol/L)</option>
                  <option value="mol/m3">mol/m³</option>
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
                  {calculation.result.solveFor === "concentration"
                    ? "MOLARITY (C = n ÷ V)"
                    : calculation.result.solveFor === "mass"
                      ? "REQUIRED SOLUTE MASS"
                      : calculation.result.solveFor === "volume"
                        ? "REQUIRED SOLUTION VOLUME"
                        : "SOLUTE MOLAR MASS"}
                </span>
                <div className="answer-panel__value">
                  {fmt(calculation.result.primaryValue)} {calculation.result.primaryUnitLabel}
                </div>
                <p className="formula-caption">
                  Moles of solute (n): {fmt(calculation.result.moles, 6)} mol
                </p>
                <div className="mortgage-summary-grid">
                  <div className="mortgage-stat">
                    <span>Molarity (M)</span>
                    <strong>{fmt(calculation.result.concentrationM)} M</strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>Millimolar (mM)</span>
                    <strong>{fmt(calculation.result.concentrationMM)} mM</strong>
                  </div>
                  <div className="mortgage-stat">
                    <span>Mass (g)</span>
                    <strong>{fmt(calculation.result.massGrams)} g</strong>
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
            Molarity (M = mol/L) is based on total solution volume, not just solvent volume.
          </p>
        </div>
      </div>
    </section>
  );
}
