"use client";

import { useMemo, useState } from "react";
import {
  calculateStairs,
  STAIR_UNIT_LABELS,
  type StairField,
  type StairInput,
  type StairLengthUnit,
  type StairStepMode,
} from "@/lib/calculators/stair-calculator";

const INITIAL_INPUT: StairInput = {
  stepMode: "auto",
  totalRise: "108",
  totalRiseUnit: "inches",
  treadDepth: "10.5",
  treadDepthUnit: "inches",
  targetRiser: "7.25",
  targetRiserUnit: "inches",
  numberOfSteps: "15",
  includeTopTread: false,
};

const UNIT_OPTIONS: StairLengthUnit[] = ["inches", "feet", "centimeters", "meters"];

function fmt(val: number, decimals = 2): string {
  return val.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function StairCalculator() {
  const [form, setForm] = useState<StairInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateStairs(form), [form]);

  function updateField<K extends keyof StairInput>(key: K, value: StairInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(field: StairField): string | undefined {
    return !calculation.ok && calculation.field === field ? calculation.error : undefined;
  }

  function renderDimensionField(
    id: string,
    label: string,
    tooltip: string,
    valueKey: StairField & keyof StairInput,
    unitKey: "totalRiseUnit" | "treadDepthUnit" | "targetRiserUnit",
  ) {
    const err = fieldError(valueKey);
    return (
      <div className="field">
        <label htmlFor={id} title={tooltip}>
          {label}
        </label>
        <span className="sr-only" id={`${id}-hint`}>
          {tooltip}
        </span>
        <div className={`number-input${err ? " has-error" : ""}`}>
          <input
            id={id}
            type="text"
            inputMode="decimal"
            maxLength={32}
            value={form[valueKey] as string}
            aria-invalid={err ? true : undefined}
            aria-describedby={`${id}-hint${err ? ` ${id}-error` : ""}`}
            onChange={(e) => updateField(valueKey, e.target.value as StairInput[typeof valueKey])}
          />
          <select
            aria-label={`${label} unit`}
            value={form[unitKey]}
            onChange={(e) => updateField(unitKey, e.target.value as StairLengthUnit)}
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
            {UNIT_OPTIONS.map((u) => (
              <option key={u} value={u}>
                {STAIR_UNIT_LABELS[u]}
              </option>
            ))}
          </select>
        </div>
        {err && (
          <p className="field__error" id={`${id}-error`} role="alert">
            {err}
          </p>
        )}
      </div>
    );
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="stair-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HOUSING &amp; BUILDING · STAIRWAY GEOMETRY</p>
          <h2 id="stair-calculator-heading">Calculate stair rise, run, stringer &amp; IRC check</h2>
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

      <div className="mode-picker" role="group" aria-label="Step count calculation mode">
        {(
          [
            { id: "auto", label: "Auto steps (from target riser)" },
            { id: "manual", label: "Fixed number of steps" },
          ] as { id: StairStepMode; label: string }[]
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            className={`mode-picker__button${form.stepMode === m.id ? " is-active" : ""}`}
            aria-pressed={form.stepMode === m.id}
            onClick={() => updateField("stepMode", m.id)}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            {renderDimensionField(
              "stair-totalRise",
              "Total Rise",
              "Vertical height from finished lower floor to finished upper floor.",
              "totalRise",
              "totalRiseUnit",
            )}

            {renderDimensionField(
              "stair-treadDepth",
              "Tread Depth (Run)",
              "Horizontal depth of each step tread (IRC minimum 10 in).",
              "treadDepth",
              "treadDepthUnit",
            )}

            {form.stepMode === "auto" ? (
              renderDimensionField(
                "stair-targetRiser",
                "Target Riser Height",
                "Desired vertical height per step; total rise is divided to nearest whole step count.",
                "targetRiser",
                "targetRiserUnit",
              )
            ) : (
              <div className="field">
                <label
                  htmlFor="stair-numberOfSteps"
                  title="Exact number of risers (vertical steps) between floors (1 to 100)."
                >
                  Number of Steps (Risers)
                </label>
                <span className="sr-only" id="stair-numberOfSteps-hint">
                  Exact number of risers (vertical steps) between floors (1 to 100).
                </span>
                <div
                  className={`number-input${fieldError("numberOfSteps") ? " has-error" : ""}`}
                >
                  <input
                    id="stair-numberOfSteps"
                    type="text"
                    inputMode="numeric"
                    maxLength={32}
                    value={form.numberOfSteps}
                    aria-invalid={fieldError("numberOfSteps") ? true : undefined}
                    aria-describedby={`stair-numberOfSteps-hint${fieldError("numberOfSteps") ? " stair-numberOfSteps-error" : ""}`}
                    onChange={(e) => updateField("numberOfSteps", e.target.value)}
                  />
                </div>
                {fieldError("numberOfSteps") && (
                  <p className="field__error" id="stair-numberOfSteps-error" role="alert">
                    {fieldError("numberOfSteps")}
                  </p>
                )}
              </div>
            )}
          </div>

          <label
            className="checkbox-row"
            style={{ marginTop: "14px", marginBottom: 0 }}
            title="Standard stairs land flush with the upper floor (N - 1 treads). Uncheck for standard framing or check if top tread is below upper landing."
          >
            <input
              type="checkbox"
              checked={form.includeTopTread}
              onChange={(e) => updateField("includeTopTread", e.target.checked)}
            />
            <span>Include top tread in total run ({form.includeTopTread ? "N treads" : "N − 1 treads, standard flush top"})</span>
          </label>
        </div>

        <div className="calculator-workbench__result">
          <div
            className={`answer-panel${res ? " answer-panel--success" : ""}`}
            aria-live="polite"
          >
            {res ? (
              <>
                <span className="answer-panel__label">
                  {res.numberOfRisers} RISERS · {res.numberOfTreads} TREADS
                </span>
                <strong className="answer-panel__value">
                  {fmt(res.riserHeightIn)} in riser
                </strong>
                <p className="answer-panel__sub">
                  {res.riserFractionLabel} ({fmt(res.riserHeightCm)} cm) · Stringer{" "}
                  {fmt(res.stringerLengthIn)} in ({fmt(res.stringerLengthFt)} ft)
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
                <span>
                  IRC R311.7.5 Check (Riser ≤ 7.75 in, Tread ≥ 10 in)
                </span>
                <strong style={{ color: res.ircCompliant ? "var(--green-dark)" : "#b45309" }}>
                  {res.ircCompliant ? "Meets IRC Guidelines" : "Check Dimensions"}
                </strong>
              </div>

              <div className="mortgage-summary-grid">
                <div className="mortgage-stat">
                  <span>Total Run</span>
                  <strong>
                    {fmt(res.totalRunIn)} in ({fmt(res.totalRunFt)} ft)
                  </strong>
                </div>
                <div className="mortgage-stat">
                  <span>Stringer Length</span>
                  <strong>
                    {fmt(res.stringerLengthIn)} in ({fmt(res.stringerLengthFt)} ft)
                  </strong>
                </div>
                <div className="mortgage-stat">
                  <span>Stair Angle</span>
                  <strong>{fmt(res.stairAngleDeg, 1)}°</strong>
                </div>
                <div className="mortgage-stat">
                  <span>2R + T Comfort Sum</span>
                  <strong>{fmt(res.blondelSumIn)} in</strong>
                </div>
              </div>

              <p className="mortgage-disclosure" role="note">
                {res.ircNotes.join(" ")} Always verify local municipal building codes, headroom
                clearance (typically 6 ft 8 in minimum), nosing, and structural stringer sizing
                with a local inspector or licensed contractor.
              </p>
            </>
          )}
        </div>
      </div>

      {res && (
        <details style={{ marginTop: "20px" }}>
          <summary style={{ cursor: "pointer", fontWeight: 600, fontSize: "15px" }}>
            Step-by-step cumulative rise &amp; run layout ({res.numberOfRisers} steps)
          </summary>
          <div className="table-scroll" style={{ marginTop: "12px" }}>
            <table className="schedule-table">
              <thead>
                <tr>
                  <th scope="col">Step</th>
                  <th scope="col">Cumulative Rise (in)</th>
                  <th scope="col">Cumulative Rise (cm)</th>
                  <th scope="col">Cumulative Run (in)</th>
                  <th scope="col">Cumulative Run (cm)</th>
                </tr>
              </thead>
              <tbody>
                {res.steps.map((step) => (
                  <tr key={step.stepNumber}>
                    <td>Step {step.stepNumber}</td>
                    <td>{fmt(step.cumulativeRiseIn)} in</td>
                    <td>{fmt(step.cumulativeRiseIn * 2.54)} cm</td>
                    <td>{step.hasTread ? `${fmt(step.cumulativeRunIn)} in` : "Top landing"}</td>
                    <td>{step.hasTread ? `${fmt(step.cumulativeRunIn * 2.54)} cm` : "—"}</td>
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
