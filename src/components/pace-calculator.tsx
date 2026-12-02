"use client";

import { useMemo, useState } from "react";
import {
  calculatePace,
  RACE_PRESETS,
  type DistanceUnit,
  type PaceField,
  type PaceInput,
  type PaceMode,
  type PaceUnit,
} from "@/lib/calculators/pace-calculator";

const INITIAL_INPUT: PaceInput = {
  mode: "pace",
  time: "00:25:00",
  distance: "5",
  distanceUnit: "km",
  pace: "08:00",
  paceUnit: "per-mile",
};

const DISTANCE_UNIT_LABELS: Record<DistanceUnit, string> = {
  mi: "Miles",
  km: "Kilometers",
  m: "Meters",
  yd: "Yards",
};

export function PaceCalculator() {
  const [form, setForm] = useState<PaceInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculatePace(form), [form]);

  function updateField<K extends keyof PaceInput>(key: K, value: PaceInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function applyPreset(distance: string, unit: DistanceUnit) {
    setForm((prev) => ({ ...prev, distance, distanceUnit: unit }));
  }

  function fieldError(key: PaceField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="pace-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HEALTH &amp; FITNESS · RUNNING &amp; ENDURANCE</p>
          <h2 id="pace-calculator-heading">Solve for pace, finish time, or distance</h2>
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

      <div className="mode-picker" role="group" aria-label="Solve for">
        {(
          [
            { id: "pace", label: "Calculate Pace" },
            { id: "time", label: "Calculate Finish Time" },
            { id: "distance", label: "Calculate Distance" },
          ] as Array<{ id: PaceMode; label: string }>
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mode-picker__button${form.mode === item.id ? " is-active" : ""}`}
            aria-pressed={form.mode === item.id}
            onClick={() => updateField("mode", item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            {form.mode !== "time" && (
              <div className="field">
                <label title="Enter duration in mm:ss or hh:mm:ss format (e.g., 25:00 or 01:45:00)." htmlFor="pace-time">
                  Time (hh:mm:ss)
                </label>
                <span className="sr-only" id="pace-time-hint">
                  Enter duration in mm:ss or hh:mm:ss format.
                </span>
                <div className={`number-input${fieldError("time") ? " has-error" : ""}`}>
                  <input
                    id="pace-time"
                    type="text"
                    inputMode="text"
                    maxLength={32}
                    value={form.time}
                    aria-invalid={fieldError("time") ? true : undefined}
                    aria-describedby={`pace-time-hint${fieldError("time") ? " pace-time-error" : ""}`}
                    onChange={(e) => updateField("time", e.target.value)}
                  />
                </div>
                {fieldError("time") && (
                  <p className="field__error" id="pace-time-error" role="alert">
                    {fieldError("time")}
                  </p>
                )}
              </div>
            )}

            {form.mode !== "distance" && (
              <>
                <div className="field">
                  <label title="Positive numeric distance (up to 100,000)." htmlFor="pace-distance">
                    Distance
                  </label>
                  <span className="sr-only" id="pace-distance-hint">
                    Positive numeric distance (up to 100,000).
                  </span>
                  <div className={`number-input${fieldError("distance") ? " has-error" : ""}`}>
                    <input
                      id="pace-distance"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.distance}
                      aria-invalid={fieldError("distance") ? true : undefined}
                      aria-describedby={`pace-distance-hint${
                        fieldError("distance") ? " pace-distance-error" : ""
                      }`}
                      onChange={(e) => updateField("distance", e.target.value)}
                    />
                  </div>
                  {fieldError("distance") && (
                    <p className="field__error" id="pace-distance-error" role="alert">
                      {fieldError("distance")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Select miles, kilometers, meters, or yards." htmlFor="pace-distanceUnit">
                    Distance unit
                  </label>
                  <span className="sr-only" id="pace-distanceUnit-hint">
                    Select miles, kilometers, meters, or yards.
                  </span>
                  <div className="number-input">
                    <select
                      id="pace-distanceUnit"
                      value={form.distanceUnit}
                      aria-describedby="pace-distanceUnit-hint"
                      onChange={(e) => updateField("distanceUnit", e.target.value as DistanceUnit)}
                      style={{
                        width: "100%",
                        height: "100%",
                        padding: "0 12px",
                        border: 0,
                        background: "transparent",
                        color: "#23332d",
                        fontSize: "14px",
                      }}
                    >
                      {(Object.keys(DISTANCE_UNIT_LABELS) as DistanceUnit[]).map((u) => (
                        <option key={u} value={u}>
                          {DISTANCE_UNIT_LABELS[u]}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </>
            )}

            {form.mode !== "pace" && (
              <div className="field">
                <label title="Enter pace in mm:ss or hh:mm:ss format (e.g., 08:10)." htmlFor="pace-pace">
                  Pace (mm:ss)
                </label>
                <span className="sr-only" id="pace-pace-hint">
                  Enter pace in mm:ss or hh:mm:ss format.
                </span>
                <div className={`number-input${fieldError("pace") ? " has-error" : ""}`}>
                  <input
                    id="pace-pace"
                    type="text"
                    inputMode="text"
                    maxLength={32}
                    value={form.pace}
                    aria-invalid={fieldError("pace") ? true : undefined}
                    aria-describedby={`pace-pace-hint${fieldError("pace") ? " pace-pace-error" : ""}`}
                    onChange={(e) => updateField("pace", e.target.value)}
                  />
                </div>
                {fieldError("pace") && (
                  <p className="field__error" id="pace-pace-error" role="alert">
                    {fieldError("pace")}
                  </p>
                )}
              </div>
            )}

            <div className="field">
              <span
                id="pace-unit-label"
                style={{ marginBottom: "4px", fontSize: "12px", fontWeight: 700 }}
              >
                Pace unit
              </span>
              <span className="sr-only">
                Choose minutes per mile or minutes per kilometer.
              </span>
              <div
                className="mode-picker"
                role="group"
                aria-labelledby="pace-unit-label"
                style={{ marginBottom: 0 }}
              >
                {(
                  [
                    { id: "per-mile", label: "min / mile" },
                    { id: "per-km", label: "min / km" },
                  ] as Array<{ id: PaceUnit; label: string }>
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`mode-picker__button${form.paceUnit === item.id ? " is-active" : ""}`}
                    aria-pressed={form.paceUnit === item.id}
                    onClick={() => updateField("paceUnit", item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {form.mode === "distance" && (
              <div className="field">
                <label title="Output unit for calculated distance." htmlFor="pace-outDistUnit">
                  Output distance unit
                </label>
                <span className="sr-only" id="pace-outDistUnit-hint">
                  Output unit for calculated distance.
                </span>
                <div className="number-input">
                  <select
                    id="pace-outDistUnit"
                    value={form.distanceUnit}
                    aria-describedby="pace-outDistUnit-hint"
                    onChange={(e) => updateField("distanceUnit", e.target.value as DistanceUnit)}
                    style={{
                      width: "100%",
                      height: "100%",
                      padding: "0 12px",
                      border: 0,
                      background: "transparent",
                      color: "#23332d",
                      fontSize: "14px",
                    }}
                  >
                    {(Object.keys(DISTANCE_UNIT_LABELS) as DistanceUnit[]).map((u) => (
                      <option key={u} value={u}>
                        {DISTANCE_UNIT_LABELS[u]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}
          </div>

          {form.mode !== "distance" && (
            <div style={{ marginTop: "12px" }}>
              <span
                style={{
                  display: "block",
                  marginBottom: "6px",
                  fontSize: "12px",
                  fontWeight: 700,
                  color: "#4d6159",
                }}
              >
                Standard race presets
              </span>
              <div className="mode-picker" role="group" aria-label="Race distance presets" style={{ marginBottom: 0 }}>
                {RACE_PRESETS.slice(0, 4).map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    className="mode-picker__button"
                    onClick={() => applyPreset(preset.distance, preset.unit)}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div
                className="answer-panel answer-panel--success"
                aria-live="polite"
                aria-atomic="true"
              >
                <p className="answer-panel__label">
                  {res.mode === "pace"
                    ? "CALCULATED PACE"
                    : res.mode === "time"
                      ? "ESTIMATED FINISH TIME"
                      : "ESTIMATED DISTANCE"}
                </p>
                <p className="answer-panel__value">
                  {res.mode === "pace" && (
                    <>
                      {res.paceUnit === "per-mile"
                        ? res.formattedPacePerMile
                        : res.formattedPacePerKm}{" "}
                      <span>{res.paceUnit === "per-mile" ? "min/mi" : "min/km"}</span>
                    </>
                  )}
                  {res.mode === "time" && (
                    <>
                      {res.formattedTime} <span>total time</span>
                    </>
                  )}
                  {res.mode === "distance" && (
                    <>
                      {res.distanceInSelectedUnit.toFixed(2)}{" "}
                      <span>{DISTANCE_UNIT_LABELS[res.distanceUnit]}</span>
                    </>
                  )}
                </p>
                <p className="answer-panel__explanation">
                  Covering {res.distanceMiles.toFixed(2)} miles ({res.distanceKm.toFixed(2)} km) in{" "}
                  {res.formattedTime} corresponds to an average speed of{" "}
                  <strong>{res.speedMph.toFixed(2)} mph</strong> ({res.speedKph.toFixed(2)} km/h).
                </p>
              </div>

              <p className="formula-caption">
                <span>Formula:</span>
                Pace = Time ÷ Distance (1 mi = 1,609.344 m)
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Pace per mile</span>
                  <strong className="mortgage-stat__value">{res.formattedPacePerMile}</strong>
                  <span className="mortgage-stat__sub">min/mi</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Pace per km</span>
                  <strong className="mortgage-stat__value">{res.formattedPacePerKm}</strong>
                  <span className="mortgage-stat__sub">min/km</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Average speed</span>
                  <strong className="mortgage-stat__value">{res.speedMph.toFixed(1)} mph</strong>
                  <span className="mortgage-stat__sub">{res.speedKph.toFixed(1)} km/h</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok
                  ? calculation.error
                  : "Enter valid time, distance, or pace values."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="mortgage-results">
          <div className="mortgage-schedule">
            <div className="mortgage-schedule__header">
              <h3>Projected finish times at this pace</h3>
            </div>
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">Race / distance</th>
                    <th scope="col">Length</th>
                    <th scope="col">Projected time</th>
                  </tr>
                </thead>
                <tbody>
                  {res.raceSplits.map((row) => (
                    <tr key={row.id}>
                      <td>{row.label}</td>
                      <td>{row.distanceLabel}</td>
                      <td>{row.formattedTime}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
