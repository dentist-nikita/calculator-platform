"use client";

import { useMemo, useState } from "react";
import {
  ACTIVITY_OPTIONS,
  calculateCaloriesBurned,
  type CaloriesBurnedField,
  type CaloriesBurnedInput,
  type UnitSystem,
} from "@/lib/calculators/calories-burned-calculator";

const INITIAL_INPUT: CaloriesBurnedInput = {
  unitSystem: "us",
  activityId: "running-6mph",
  customMet: "5.0",
  weightLbs: "160",
  weightKg: "72",
  durationMinutes: "30",
};

export function CaloriesBurnedCalculator() {
  const [form, setForm] = useState<CaloriesBurnedInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateCaloriesBurned(form), [form]);

  function updateField<K extends keyof CaloriesBurnedInput>(
    key: K,
    value: CaloriesBurnedInput[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: CaloriesBurnedField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="calories-burned-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HEALTH &amp; FITNESS · MET ENERGY EXPENDITURE</p>
          <h2 id="calories-burned-calculator-heading">Select activity, duration, and weight</h2>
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

      <div className="mode-picker" role="group" aria-label="Weight unit system">
        {(
          [
            { id: "us", label: "US Units (lbs)" },
            { id: "metric", label: "Metric Units (kg)" },
          ] as Array<{ id: UnitSystem; label: string }>
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mode-picker__button${form.unitSystem === item.id ? " is-active" : ""}`}
            aria-pressed={form.unitSystem === item.id}
            onClick={() => updateField("unitSystem", item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label
                title="Physical activity or custom MET value from the Compendium of Physical Activities."
                htmlFor="cb-activity"
              >
                Activity
              </label>
              <span className="sr-only" id="cb-activity-hint">
                Select an activity to set its MET intensity value, or choose Custom MET.
              </span>
              <select
                id="cb-activity"
                className="number-input"
                value={form.activityId}
                aria-describedby="cb-activity-hint"
                onChange={(e) => updateField("activityId", e.target.value)}
              >
                {ACTIVITY_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label} ({opt.id === "custom" ? "custom" : `${opt.met} MET`})
                  </option>
                ))}
              </select>
            </div>

            {form.activityId === "custom" && (
              <div className="field">
                <label title="Metabolic Equivalent of Task (0.9–25.0 MET)." htmlFor="cb-customMet">
                  Custom MET
                </label>
                <span className="sr-only" id="cb-customMet-hint">
                  Metabolic Equivalent of Task (0.9–25.0 MET).
                </span>
                <div className={`number-input${fieldError("customMet") ? " has-error" : ""}`}>
                  <input
                    id="cb-customMet"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.customMet}
                    aria-invalid={fieldError("customMet") ? true : undefined}
                    aria-describedby={`cb-customMet-hint${
                      fieldError("customMet") ? " cb-customMet-error" : ""
                    }`}
                    onChange={(e) => updateField("customMet", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">
                    MET
                  </span>
                </div>
                {fieldError("customMet") && (
                  <p className="field__error" id="cb-customMet-error" role="alert">
                    {fieldError("customMet")}
                  </p>
                )}
              </div>
            )}

            <div className="field">
              <label title="Activity duration in minutes (1–1,440 min)." htmlFor="cb-duration">
                Duration (minutes)
              </label>
              <span className="sr-only" id="cb-duration-hint">
                Activity duration in minutes (1–1,440 min).
              </span>
              <div className={`number-input${fieldError("durationMinutes") ? " has-error" : ""}`}>
                <input
                  id="cb-duration"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.durationMinutes}
                  aria-invalid={fieldError("durationMinutes") ? true : undefined}
                  aria-describedby={`cb-duration-hint${
                    fieldError("durationMinutes") ? " cb-duration-error" : ""
                  }`}
                  onChange={(e) => updateField("durationMinutes", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  min
                </span>
              </div>
              {fieldError("durationMinutes") && (
                <p className="field__error" id="cb-duration-error" role="alert">
                  {fieldError("durationMinutes")}
                </p>
              )}
            </div>

            {form.unitSystem === "us" ? (
              <div className="field">
                <label title="Body weight in pounds (45–700 lbs)." htmlFor="cb-weightLbs">
                  Body weight (lbs)
                </label>
                <span className="sr-only" id="cb-weightLbs-hint">
                  Body weight in pounds (45–700 lbs).
                </span>
                <div className={`number-input${fieldError("weightLbs") ? " has-error" : ""}`}>
                  <input
                    id="cb-weightLbs"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.weightLbs}
                    aria-invalid={fieldError("weightLbs") ? true : undefined}
                    aria-describedby={`cb-weightLbs-hint${
                      fieldError("weightLbs") ? " cb-weightLbs-error" : ""
                    }`}
                    onChange={(e) => updateField("weightLbs", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">
                    lbs
                  </span>
                </div>
                {fieldError("weightLbs") && (
                  <p className="field__error" id="cb-weightLbs-error" role="alert">
                    {fieldError("weightLbs")}
                  </p>
                )}
              </div>
            ) : (
              <div className="field">
                <label title="Body weight in kilograms (20–320 kg)." htmlFor="cb-weightKg">
                  Body weight (kg)
                </label>
                <span className="sr-only" id="cb-weightKg-hint">
                  Body weight in kilograms (20–320 kg).
                </span>
                <div className={`number-input${fieldError("weightKg") ? " has-error" : ""}`}>
                  <input
                    id="cb-weightKg"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.weightKg}
                    aria-invalid={fieldError("weightKg") ? true : undefined}
                    aria-describedby={`cb-weightKg-hint${
                      fieldError("weightKg") ? " cb-weightKg-error" : ""
                    }`}
                    onChange={(e) => updateField("weightKg", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">
                    kg
                  </span>
                </div>
                {fieldError("weightKg") && (
                  <p className="field__error" id="cb-weightKg-error" role="alert">
                    {fieldError("weightKg")}
                  </p>
                )}
              </div>
            )}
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
                <p className="answer-panel__label">ESTIMATED CALORIES BURNED</p>
                <p className="answer-panel__value">
                  {Math.round(res.caloriesBurned).toLocaleString("en-US")}{" "}
                  <span>kcal ({res.durationMinutes} min)</span>
                </p>
                <p className="answer-panel__explanation">
                  <strong>{res.activityLabel}</strong> at <strong>{res.met.toFixed(1)} MET</strong>{" "}
                  burns about <strong>{res.caloriesPerMinute.toFixed(1)} kcal/min</strong>.
                  Population MET estimate only—actual burn varies with fitness, terrain, and
                  metabolism.
                </p>
              </div>

              <p className="formula-caption">
                <span>ACSM formula:</span>
                ({res.met.toFixed(1)} × 3.5 × {res.weightKg.toFixed(1)} kg ÷ 200) ×{" "}
                {res.durationMinutes} min = {res.caloriesBurned.toFixed(1)} kcal
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Burn rate / min</span>
                  <strong className="mortgage-stat__value">
                    {res.caloriesPerMinute.toFixed(1)} kcal
                  </strong>
                  <span className="mortgage-stat__sub">Per minute</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Burn rate / hour</span>
                  <strong className="mortgage-stat__value">
                    {Math.round(res.caloriesPerHour).toLocaleString("en-US")} kcal
                  </strong>
                  <span className="mortgage-stat__sub">60 minutes</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Intensity</span>
                  <strong className="mortgage-stat__value">{res.met.toFixed(1)} MET</strong>
                  <span className="mortgage-stat__sub">Compendium factor</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok
                  ? calculation.error
                  : "Enter valid duration, weight, and MET values."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="mortgage-results">
          <div className="mortgage-schedule">
            <div className="mortgage-schedule__header">
              <h3>Estimated calories burned by duration ({res.activityLabel})</h3>
            </div>
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">Duration</th>
                    <th scope="col">Estimated calories (kcal)</th>
                  </tr>
                </thead>
                <tbody>
                  {res.breakdown.map((row) => (
                    <tr
                      key={row.minutes}
                      style={
                        row.minutes === res.durationMinutes
                          ? { backgroundColor: "#edf7f1", fontWeight: 700 }
                          : undefined
                      }
                    >
                      <td>{row.minutes} minutes</td>
                      <td>{Math.round(row.calories).toLocaleString("en-US")} kcal</td>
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
