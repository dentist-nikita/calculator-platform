"use client";

import { useMemo, useState } from "react";
import { calculateMolecularWeight } from "@/lib/calculators/molecular-weight-calculator";

const COMMON_COMPOUNDS: { formula: string; label: string }[] = [
  { formula: "H2O", label: "H2O — Water" },
  { formula: "CO2", label: "CO2 — Carbon Dioxide" },
  { formula: "NaCl", label: "NaCl — Sodium Chloride" },
  { formula: "C6H12O6", label: "C6H12O6 — Glucose" },
  { formula: "H2SO4", label: "H2SO4 — Sulfuric Acid" },
  { formula: "Ca(OH)2", label: "Ca(OH)2 — Calcium Hydroxide" },
  { formula: "NH3", label: "NH3 — Ammonia" },
  { formula: "C2H5OH", label: "C2H5OH — Ethanol" },
  { formula: "CuSO4.5H2O", label: "CuSO4·5H2O — Copper(II) Sulfate Pentahydrate" },
];

export function MolecularWeightCalculator() {
  const [formula, setFormula] = useState("C6H12O6");
  const calculation = useMemo(() => calculateMolecularWeight(formula), [formula]);
  const err = !calculation.ok ? calculation.error : undefined;

  return (
    <section className="calculator-card" aria-label="Molecular weight calculator">
      <div className="calculator-card__topline">
        <span className="local-badge">Calculated on this device</span>
        <button type="button" className="reset-btn" onClick={() => setFormula("C6H12O6")}>
          Reset defaults
        </button>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label
                htmlFor="mw-formula"
                title="Case-sensitive chemical formula (e.g., H2O, Ca(OH)2, CuSO4.5H2O)"
              >
                Chemical Formula
              </label>
              <span className="sr-only" id="mw-formula-hint">
                Enter a case-sensitive chemical formula up to 32 characters
              </span>
              <div className={`number-input${err ? " has-error" : ""}`}>
                <input
                  id="mw-formula"
                  type="text"
                  inputMode="text"
                  maxLength={32}
                  value={formula}
                  aria-invalid={err ? true : undefined}
                  aria-describedby={`mw-formula-hint${err ? " mw-formula-error" : ""}`}
                  onChange={(e) => setFormula(e.target.value)}
                />
              </div>
              {err && (
                <p className="field__error" id="mw-formula-error" role="alert">
                  {err}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="mw-preset" title="Load a common chemical compound">
                Common Compounds
              </label>
              <span className="sr-only" id="mw-preset-hint">
                Select a common chemical compound to populate the formula
              </span>
              <div className="number-input">
                <select
                  id="mw-preset"
                  value=""
                  aria-describedby="mw-preset-hint"
                  onChange={(e) => {
                    if (e.target.value) setFormula(e.target.value);
                  }}
                  style={{ width: "100%", height: "100%", border: 0, background: "transparent", fontSize: "15px" }}
                >
                  <option value="">-- Select a compound --</option>
                  {COMMON_COMPOUNDS.map((c) => (
                    <option key={c.formula} value={c.formula}>
                      {c.label}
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
                <span className="answer-panel__eyebrow">MOLAR MASS (MOLECULAR WEIGHT)</span>
                <div className="answer-panel__value">
                  {calculation.result.molarMass.toFixed(3)} g/mol
                </div>
                <p className="formula-caption">
                  Formula: {calculation.result.formula} · {calculation.result.totalAtoms} atoms per
                  unit
                </p>
              </>
            ) : (
              <>
                <span className="answer-panel__eyebrow">CHECK YOUR INPUT</span>
                <p className="answer-panel__error">{calculation.error}</p>
              </>
            )}
          </div>
          <p className="mortgage-disclosure">
            Uses IUPAC CIAAW standard atomic weights (g/mol). Element symbols are case-sensitive.
          </p>
        </div>
      </div>

      {calculation.ok && (
        <div className="table-scroll" style={{ marginTop: "16px" }}>
          <table className="schedule-table">
            <thead>
              <tr>
                <th>Element</th>
                <th>Symbol</th>
                <th>Atoms</th>
                <th>Atomic Weight (g/mol)</th>
                <th>Subtotal (g/mol)</th>
                <th>Mass %</th>
              </tr>
            </thead>
            <tbody>
              {calculation.result.breakdown.map((row) => (
                <tr key={row.symbol}>
                  <td>{row.name}</td>
                  <td>{row.symbol}</td>
                  <td>{row.count}</td>
                  <td>{row.atomicWeight.toFixed(4)}</td>
                  <td>{row.subtotalMass.toFixed(4)}</td>
                  <td>{row.massPercent.toFixed(2)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
