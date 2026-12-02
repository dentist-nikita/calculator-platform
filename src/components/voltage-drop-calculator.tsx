"use client";

import { useMemo, useState } from "react";
import {
  AWG_SIZES,
  calculateVoltageDrop,
  PHASE_LABELS,
  type AwgSize,
  type CircuitPhase,
  type ConductorMaterial,
  type DistanceUnit,
  type VoltageDropField,
  type VoltageDropInput,
} from "@/lib/calculators/voltage-drop-calculator";

const INITIAL_INPUT: VoltageDropInput = {
  phase: "single-phase",
  material: "copper",
  wireSize: "12",
  voltage: "120",
  current: "20",
  distance: "100",
  distanceUnit: "feet",
};

function fmt(val: number, decimals = 2): string {
  return val.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function VoltageDropCalculator() {
  const [form, setForm] = useState<VoltageDropInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateVoltageDrop(form), [form]);

  function updateField<K extends keyof VoltageDropInput>(key: K, value: VoltageDropInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(field: VoltageDropField): string | undefined {
    return !calculation.ok && calculation.field === field ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="vd-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">ELECTRONICS &amp; CIRCUITS · NEC CHAPTER 9 TABLE 8</p>
          <h2 id="vd-calculator-heading">Estimate circuit voltage drop &amp; load voltage</h2>
        </div>
        <div className="calculator-card__actions">
          <span className="local-badge">
            <span aria-hidden="true">●</span> Calculated on this device
          </span>
          <button
            type="button"
            className="reset-btn"
            onClick={() => setForm(INITIAL_INPUT)}
          >
            Reset defaults
          </button>
        </div>
      </div>

      <div className="mode-picker" role="group" aria-label="Circuit phase type">
        {(["dc", "single-phase", "three-phase"] as CircuitPhase[]).map((p) => (
          <button
            key={p}
            type="button"
            className={`mode-picker__button${form.phase === p ? " is-active" : ""}`}
            aria-pressed={form.phase === p}
            onClick={() => updateField("phase", p)}
          >
            {PHASE_LABELS[p]}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label
                htmlFor="vd-material"
                title="Conductor metal (Copper or Aluminum, NEC Chapter 9 Table 8 at 75°C)."
              >
                Conductor Material
              </label>
              <span className="sr-only" id="vd-material-hint">
                Conductor metal (Copper or Aluminum, NEC Chapter 9 Table 8 at 75°C).
              </span>
              <div className="number-input">
                <select
                  id="vd-material"
                  value={form.material}
                  aria-describedby="vd-material-hint"
                  onChange={(e) => updateField("material", e.target.value as ConductorMaterial)}
                  style={{ width: "100%", height: "100%", border: 0, background: "transparent", padding: "0 10px" }}
                >
                  <option value="copper">Copper</option>
                  <option value="aluminum">Aluminum</option>
                </select>
              </div>
            </div>

            <div className="field">
              <label
                htmlFor="vd-wireSize"
                title="American Wire Gauge (AWG) conductor size from 14 AWG to 4/0 AWG."
              >
                Wire Size (AWG)
              </label>
              <span className="sr-only" id="vd-wireSize-hint">
                American Wire Gauge (AWG) conductor size from 14 AWG to 4/0 AWG.
              </span>
              <div className="number-input">
                <select
                  id="vd-wireSize"
                  value={form.wireSize}
                  aria-describedby="vd-wireSize-hint"
                  onChange={(e) => updateField("wireSize", e.target.value as AwgSize)}
                  style={{ width: "100%", height: "100%", border: 0, background: "transparent", padding: "0 10px" }}
                >
                  {AWG_SIZES.map((size) => (
                    <option key={size} value={size}>
                      {size} AWG
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="field">
              <label htmlFor="vd-voltage" title="Nominal source voltage in volts (V).">
                Source Voltage (V)
              </label>
              <span className="sr-only" id="vd-voltage-hint">
                Nominal source voltage in volts (V).
              </span>
              <div className={`number-input${fieldError("voltage") ? " has-error" : ""}`}>
                <input
                  id="vd-voltage"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.voltage}
                  aria-invalid={fieldError("voltage") ? true : undefined}
                  aria-describedby={`vd-voltage-hint${fieldError("voltage") ? " vd-voltage-error" : ""}`}
                  onChange={(e) => updateField("voltage", e.target.value)}
                />
                <span className="input-suffix">V</span>
              </div>
              {fieldError("voltage") && (
                <p className="field__error" id="vd-voltage-error" role="alert">
                  {fieldError("voltage")}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="vd-current" title="Continuous or peak load current in amperes (A).">
                Load Current (A)
              </label>
              <span className="sr-only" id="vd-current-hint">
                Continuous or peak load current in amperes (A).
              </span>
              <div className={`number-input${fieldError("current") ? " has-error" : ""}`}>
                <input
                  id="vd-current"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.current}
                  aria-invalid={fieldError("current") ? true : undefined}
                  aria-describedby={`vd-current-hint${fieldError("current") ? " vd-current-error" : ""}`}
                  onChange={(e) => updateField("current", e.target.value)}
                />
                <span className="input-suffix">A</span>
              </div>
              {fieldError("current") && (
                <p className="field__error" id="vd-current-error" role="alert">
                  {fieldError("current")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                htmlFor="vd-distance"
                title="One-way wire run distance from power source to load."
              >
                One-Way Wire Length
              </label>
              <span className="sr-only" id="vd-distance-hint">
                One-way wire run distance from power source to load.
              </span>
              <div className={`number-input${fieldError("distance") ? " has-error" : ""}`}>
                <input
                  id="vd-distance"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.distance}
                  aria-invalid={fieldError("distance") ? true : undefined}
                  aria-describedby={`vd-distance-hint${fieldError("distance") ? " vd-distance-error" : ""}`}
                  onChange={(e) => updateField("distance", e.target.value)}
                />
                <select
                  aria-label="Wire length unit"
                  value={form.distanceUnit}
                  onChange={(e) => updateField("distanceUnit", e.target.value as DistanceUnit)}
                  style={{
                    height: "100%",
                    border: 0,
                    borderLeft: "1px solid #dce4de",
                    background: "transparent",
                    padding: "0 8px",
                    fontSize: "13px",
                    color: "#536159",
                    cursor: "pointer",
                  }}
                >
                  <option value="feet">ft</option>
                  <option value="meters">m</option>
                </select>
              </div>
              {fieldError("distance") && (
                <p className="field__error" id="vd-distance-error" role="alert">
                  {fieldError("distance")}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="calculator-workbench__result">
          <div
            className={`answer-panel${res ? " answer-panel--success" : ""}`}
            aria-live="polite"
          >
            {res ? (
              <>
                <span className="answer-panel__label">
                  VOLTAGE DROP ({res.wireSize} AWG {res.material.toUpperCase()})
                </span>
                <strong className="answer-panel__value">
                  {fmt(res.voltageDropV)} V ({fmt(res.voltageDropPct)}%)
                </strong>
                <p className="answer-panel__sub">
                  Voltage at load: {fmt(res.voltageAtLoadV)} V · {res.phaseLabel}
                </p>
              </>
            ) : (
              <>
                <span className="answer-panel__label">CHECK YOUR INPUT</span>
                <strong className="answer-panel__value">—</strong>
                <p className="answer-panel__sub">{!calculation.ok ? calculation.error : ""}</p>
              </>
            )}
          </div>

          {res && (
            <>
              <div className="formula-caption">
                <span>NEC 3% Branch / 5% Total Guidance</span>
                <strong
                  style={{
                    color:
                      res.necStatus === "pass-branch"
                        ? "var(--green-dark)"
                        : res.necStatus === "pass-total"
                          ? "#b45309"
                          : "#b91c1c",
                  }}
                >
                  {res.necStatus === "pass-branch"
                    ? "≤ 3% (Branch OK)"
                    : res.necStatus === "pass-total"
                      ? "3%–5% (Feeder+Branch)"
                      : "> 5% (Upsize Wire)"}
                </strong>
              </div>

              <div className="mortgage-summary-grid">
                <div className="mortgage-stat">
                  <span>Voltage at Load</span>
                  <strong>{fmt(res.voltageAtLoadV)} V</strong>
                </div>
                <div className="mortgage-stat">
                  <span>NEC Resistance (75°C)</span>
                  <strong>{res.resistancePer1000Ft} Ω/1,000 ft</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Min AWG for ≤ 3%</span>
                  <strong>{res.recommendedMinAwg ? `${res.recommendedMinAwg} AWG` : "Larger than 4/0"}</strong>
                </div>
                <div className="mortgage-stat">
                  <span>One-Way Length</span>
                  <strong>
                    {fmt(res.distanceFt, 1)} ft ({fmt(res.distanceM, 1)} m)
                  </strong>
                </div>
              </div>

              <p className="mortgage-disclosure" role="note">
                {res.necGuidance} Estimates use NEC Chapter 9 Table 8 DC resistance at 75°C;
                inductive reactance, conduit type, ampacity limits, and ambient temperature
                derating are not modeled. Always consult a licensed electrician and local code.
              </p>
            </>
          )}
        </div>
      </div>

      {res && (
        <details style={{ marginTop: "20px" }}>
          <summary style={{ cursor: "pointer", fontWeight: 600, fontSize: "15px" }}>
            Compare all wire sizes (14 AWG to 4/0 AWG {res.material})
          </summary>
          <div className="table-scroll" style={{ marginTop: "12px" }}>
            <table className="schedule-table">
              <thead>
                <tr>
                  <th scope="col">Wire Size</th>
                  <th scope="col">Resistance (Ω/1,000 ft)</th>
                  <th scope="col">Voltage Drop (V)</th>
                  <th scope="col">Drop (%)</th>
                  <th scope="col">Load Voltage (V)</th>
                  <th scope="col">NEC ≤ 3%</th>
                </tr>
              </thead>
              <tbody>
                {res.comparisonRows.map((row) => (
                  <tr
                    key={row.wireSize}
                    style={row.isSelected ? { backgroundColor: "#eef6f0", fontWeight: 600 } : undefined}
                  >
                    <td>{row.wireSize} AWG</td>
                    <td>{row.resistancePer1000Ft}</td>
                    <td>{fmt(row.voltageDropV)} V</td>
                    <td>{fmt(row.voltageDropPct)}%</td>
                    <td>{fmt(row.voltageAtLoadV)} V</td>
                    <td>{row.meetsBranchLimit ? "Yes" : "No"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      )}
    </section>
  );
}
