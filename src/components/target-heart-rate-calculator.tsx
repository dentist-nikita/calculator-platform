"use client";

import { useMemo, useState } from "react";
import {
  calculateTargetHeartRate,
  type IntensityMethod,
  type MaxHrMethod,
  type TargetHeartRateField,
  type TargetHeartRateInput,
} from "@/lib/calculators/target-heart-rate-calculator";

const INITIAL_INPUT: TargetHeartRateInput = {
  maxHrMethod: "fox",
  intensityMethod: "karvonen",
  age: "30",
  testedMaxHr: "190",
  restingHr: "70",
};

export function TargetHeartRateCalculator() {
  const [form, setForm] = useState<TargetHeartRateInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateTargetHeartRate(form), [form]);

  function updateField<K extends keyof TargetHeartRateInput>(
    key: K,
    value: TargetHeartRateInput[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: TargetHeartRateField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="thr-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HEALTH &amp; FITNESS · HEART RATE ZONES</p>
          <h2 id="thr-calculator-heading">Enter age (or tested Max HR) and resting heart rate</h2>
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

      <div className="mode-picker" role="group" aria-label="Maximum heart rate method">
        {(
          [
            { id: "fox", label: "Haskell & Fox (220 − age)" },
            { id: "tanaka", label: "Tanaka (208 − 0.7 × age)" },
            { id: "custom", label: "Tested Max HR" },
          ] as Array<{ id: MaxHrMethod; label: string }>
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mode-picker__button${form.maxHrMethod === item.id ? " is-active" : ""}`}
            aria-pressed={form.maxHrMethod === item.id}
            onClick={() => updateField("maxHrMethod", item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mode-picker" role="group" aria-label="Zone intensity method">
        {(
          [
            { id: "karvonen", label: "Karvonen (Heart Rate Reserve)" },
            { id: "percent-mhr", label: "% of Maximum Heart Rate" },
          ] as Array<{ id: IntensityMethod; label: string }>
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mode-picker__button${form.intensityMethod === item.id ? " is-active" : ""}`}
            aria-pressed={form.intensityMethod === item.id}
            onClick={() => updateField("intensityMethod", item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            {form.maxHrMethod === "custom" ? (
              <div className="field">
                <label
                  title="Measured maximum heart rate in beats per minute (100–230 bpm)."
                  htmlFor="thr-testedMaxHr"
                >
                  Tested Max HR (bpm)
                </label>
                <span className="sr-only" id="thr-testedMaxHr-hint">
                  Measured maximum heart rate in beats per minute (100–230 bpm).
                </span>
                <div className={`number-input${fieldError("testedMaxHr") ? " has-error" : ""}`}>
                  <input
                    id="thr-testedMaxHr"
                    type="text"
                    inputMode="numeric"
                    maxLength={32}
                    value={form.testedMaxHr}
                    aria-invalid={fieldError("testedMaxHr") ? true : undefined}
                    aria-describedby={`thr-testedMaxHr-hint${
                      fieldError("testedMaxHr") ? " thr-testedMaxHr-error" : ""
                    }`}
                    onChange={(e) => updateField("testedMaxHr", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">
                    bpm
                  </span>
                </div>
                {fieldError("testedMaxHr") && (
                  <p className="field__error" id="thr-testedMaxHr-error" role="alert">
                    {fieldError("testedMaxHr")}
                  </p>
                )}
              </div>
            ) : (
              <div className="field">
                <label title="Age in years (10–100)." htmlFor="thr-age">
                  Age (years)
                </label>
                <span className="sr-only" id="thr-age-hint">
                  Age in years (10–100).
                </span>
                <div className={`number-input${fieldError("age") ? " has-error" : ""}`}>
                  <input
                    id="thr-age"
                    type="text"
                    inputMode="numeric"
                    maxLength={32}
                    value={form.age}
                    aria-invalid={fieldError("age") ? true : undefined}
                    aria-describedby={`thr-age-hint${fieldError("age") ? " thr-age-error" : ""}`}
                    onChange={(e) => updateField("age", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">
                    yrs
                  </span>
                </div>
                {fieldError("age") && (
                  <p className="field__error" id="thr-age-error" role="alert">
                    {fieldError("age")}
                  </p>
                )}
              </div>
            )}

            <div className="field">
              <label
                title="Resting heart rate in beats per minute (30–120 bpm)."
                htmlFor="thr-restingHr"
              >
                Resting Heart Rate (bpm)
              </label>
              <span className="sr-only" id="thr-restingHr-hint">
                Resting heart rate in beats per minute (30–120 bpm).
              </span>
              <div className={`number-input${fieldError("restingHr") ? " has-error" : ""}`}>
                <input
                  id="thr-restingHr"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.restingHr}
                  aria-invalid={fieldError("restingHr") ? true : undefined}
                  aria-describedby={`thr-restingHr-hint${
                    fieldError("restingHr") ? " thr-restingHr-error" : ""
                  }`}
                  onChange={(e) => updateField("restingHr", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  bpm
                </span>
              </div>
              {fieldError("restingHr") && (
                <p className="field__error" id="thr-restingHr-error" role="alert">
                  {fieldError("restingHr")}
                </p>
              )}
            </div>
          </div>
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
                  MODERATE TARGET ZONE (50–70% ·{" "}
                  {res.intensityMethod === "karvonen" ? "KARVONEN HRR" : "% MAX HR"})
                </p>
                <p className="answer-panel__value">
                  {Math.round(res.moderateMinBpm)} – {Math.round(res.moderateMaxBpm)}{" "}
                  <span>bpm</span>
                </p>
                <p className="answer-panel__explanation">
                  Vigorous zone (70–85%):{" "}
                  <strong>
                    {Math.round(res.vigorousMinBpm)} – {Math.round(res.vigorousMaxBpm)} bpm
                  </strong>
                  . Fitness guidance only—consult a clinician before vigorous exercise if you take
                  heart-rate-lowering medications (such as beta-blockers) or have cardiovascular
                  concerns.
                </p>
              </div>

              <p className="formula-caption">
                <span>Max HR:</span>
                {Math.round(res.maxHrBpm)} bpm · <span>Heart Rate Reserve:</span>{" "}
                {Math.round(res.heartRateReserveBpm)} bpm
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Max Heart Rate</span>
                  <strong className="mortgage-stat__value">{Math.round(res.maxHrBpm)} bpm</strong>
                  <span className="mortgage-stat__sub">
                    {res.maxHrMethod === "fox"
                      ? "Haskell & Fox"
                      : res.maxHrMethod === "tanaka"
                        ? "Tanaka (2001)"
                        : "Tested"}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Heart Rate Reserve</span>
                  <strong className="mortgage-stat__value">
                    {Math.round(res.heartRateReserveBpm)} bpm
                  </strong>
                  <span className="mortgage-stat__sub">Max HR − Resting HR</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Vigorous (70–85%)</span>
                  <strong className="mortgage-stat__value">
                    {Math.round(res.vigorousMinBpm)}–{Math.round(res.vigorousMaxBpm)}
                  </strong>
                  <span className="mortgage-stat__sub">bpm</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok
                  ? calculation.error
                  : "Enter valid age or Max HR and resting heart rate."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="mortgage-results">
          <div className="mortgage-schedule">
            <div className="mortgage-schedule__header">
              <h3>5-zone heart rate training table</h3>
            </div>
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">Zone</th>
                    <th scope="col">Intensity</th>
                    <th scope="col">Karvonen HRR (bpm)</th>
                    <th scope="col">% Max HR (bpm)</th>
                  </tr>
                </thead>
                <tbody>
                  {res.zones.map((row) => (
                    <tr key={row.zone}>
                      <td>
                        Zone {row.zone}: {row.name}
                      </td>
                      <td>{row.intensityLabel}</td>
                      <td
                        style={
                          res.intensityMethod === "karvonen" ? { fontWeight: 700 } : undefined
                        }
                      >
                        {Math.round(row.karvonenMinBpm)} – {Math.round(row.karvonenMaxBpm)} bpm
                      </td>
                      <td
                        style={
                          res.intensityMethod === "percent-mhr" ? { fontWeight: 700 } : undefined
                        }
                      >
                        {Math.round(row.percentMhrMinBpm)} – {Math.round(row.percentMhrMaxBpm)} bpm
                      </td>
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
