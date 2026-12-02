"use client";

import { useMemo, useState } from "react";
import {
  calculateHealthyWeight,
  type HealthyWeightField,
  type HealthyWeightInput,
  type UnitSystem,
} from "@/lib/calculators/healthy-weight-calculator";

const INITIAL_INPUT: HealthyWeightInput = {
  unitSystem: "us",
  heightFeet: "5",
  heightInches: "10",
  heightCm: "178",
};

export function HealthyWeightCalculator() {
  const [form, setForm] = useState<HealthyWeightInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateHealthyWeight(form), [form]);

  function updateField<K extends keyof HealthyWeightInput>(key: K, value: HealthyWeightInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: HealthyWeightField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="healthy-weight-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HEALTH &amp; FITNESS · HEALTHY WEIGHT RANGE</p>
          <h2 id="healthy-weight-calculator-heading">Enter your height</h2>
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

      <div className="mode-picker" role="group" aria-label="Unit system">
        {(
          [
            { id: "us", label: "US Units (ft, in, lbs)" },
            { id: "metric", label: "Metric Units (cm, kg)" },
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
            {form.unitSystem === "us" ? (
              <>
                <div className="field">
                  <label title="Feet portion of height (2–8 ft)." htmlFor="hw-heightFeet">
                    Height (feet)
                  </label>
                  <span className="sr-only" id="hw-heightFeet-hint">
                    Feet portion of height (2–8 ft).
                  </span>
                  <div className={`number-input${fieldError("heightFeet") ? " has-error" : ""}`}>
                    <input
                      id="hw-heightFeet"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.heightFeet}
                      aria-invalid={fieldError("heightFeet") ? true : undefined}
                      aria-describedby={`hw-heightFeet-hint${
                        fieldError("heightFeet") ? " hw-heightFeet-error" : ""
                      }`}
                      onChange={(e) => updateField("heightFeet", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      ft
                    </span>
                  </div>
                  {fieldError("heightFeet") && (
                    <p className="field__error" id="hw-heightFeet-error" role="alert">
                      {fieldError("heightFeet")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Inches portion of height (0–11.99 in)." htmlFor="hw-heightInches">
                    Height (inches)
                  </label>
                  <span className="sr-only" id="hw-heightInches-hint">
                    Inches portion of height (0–11.99 in).
                  </span>
                  <div className={`number-input${fieldError("heightInches") ? " has-error" : ""}`}>
                    <input
                      id="hw-heightInches"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.heightInches}
                      aria-invalid={fieldError("heightInches") ? true : undefined}
                      aria-describedby={`hw-heightInches-hint${
                        fieldError("heightInches") ? " hw-heightInches-error" : ""
                      }`}
                      onChange={(e) => updateField("heightInches", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      in
                    </span>
                  </div>
                  {fieldError("heightInches") && (
                    <p className="field__error" id="hw-heightInches-error" role="alert">
                      {fieldError("heightInches")}
                    </p>
                  )}
                </div>
              </>
            ) : (
              <div className="field">
                <label title="Height in centimeters (90–245 cm)." htmlFor="hw-heightCm">
                  Height (cm)
                </label>
                <span className="sr-only" id="hw-heightCm-hint">
                  Height in centimeters (90–245 cm).
                </span>
                <div className={`number-input${fieldError("heightCm") ? " has-error" : ""}`}>
                  <input
                    id="hw-heightCm"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.heightCm}
                    aria-invalid={fieldError("heightCm") ? true : undefined}
                    aria-describedby={`hw-heightCm-hint${
                      fieldError("heightCm") ? " hw-heightCm-error" : ""
                    }`}
                    onChange={(e) => updateField("heightCm", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">
                    cm
                  </span>
                </div>
                {fieldError("heightCm") && (
                  <p className="field__error" id="hw-heightCm-error" role="alert">
                    {fieldError("heightCm")}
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
                <p className="answer-panel__label">CDC / WHO HEALTHY WEIGHT RANGE (BMI 18.5–24.9)</p>
                <p className="answer-panel__value">
                  {res.unitSystem === "us"
                    ? `${res.healthyMinLbs.toFixed(1)} – ${res.healthyMaxLbs.toFixed(1)} lbs`
                    : `${res.healthyMinKg.toFixed(1)} – ${res.healthyMaxKg.toFixed(1)} kg`}
                </p>
                <p className="answer-panel__explanation">
                  Midpoint (BMI 21.7):{" "}
                  <strong>
                    {res.unitSystem === "us"
                      ? `${res.healthyMidLbs.toFixed(1)} lbs (${res.healthyMidKg.toFixed(1)} kg)`
                      : `${res.healthyMidKg.toFixed(1)} kg (${res.healthyMidLbs.toFixed(1)} lbs)`}
                  </strong>
                  . Population-level BMI screening range for adults 20+; does not account for
                  muscle mass, frame size, or individual medical factors.
                </p>
              </div>

              <p className="formula-caption">
                <span>Formula:</span>
                Weight (kg) = BMI × ({res.heightM.toFixed(3)} m)²
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Lower bound (BMI 18.5)</span>
                  <strong className="mortgage-stat__value">
                    {res.unitSystem === "us"
                      ? `${res.healthyMinLbs.toFixed(1)} lbs`
                      : `${res.healthyMinKg.toFixed(1)} kg`}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.unitSystem === "us"
                      ? `${res.healthyMinKg.toFixed(1)} kg`
                      : `${res.healthyMinLbs.toFixed(1)} lbs`}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Midpoint (BMI 21.7)</span>
                  <strong className="mortgage-stat__value">
                    {res.unitSystem === "us"
                      ? `${res.healthyMidLbs.toFixed(1)} lbs`
                      : `${res.healthyMidKg.toFixed(1)} kg`}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.unitSystem === "us"
                      ? `${res.healthyMidKg.toFixed(1)} kg`
                      : `${res.healthyMidLbs.toFixed(1)} lbs`}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Upper bound (BMI 24.9)</span>
                  <strong className="mortgage-stat__value">
                    {res.unitSystem === "us"
                      ? `${res.healthyMaxLbs.toFixed(1)} lbs`
                      : `${res.healthyMaxKg.toFixed(1)} kg`}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.unitSystem === "us"
                      ? `${res.healthyMaxKg.toFixed(1)} kg`
                      : `${res.healthyMaxLbs.toFixed(1)} lbs`}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok
                  ? calculation.error
                  : "Enter a valid height to view your healthy weight range."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="mortgage-results">
          <div className="mortgage-schedule">
            <div className="mortgage-schedule__header">
              <h3>Weight thresholds by CDC/WHO adult BMI category</h3>
            </div>
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">Category</th>
                    <th scope="col">BMI (kg/m²)</th>
                    <th scope="col">Weight (lbs)</th>
                    <th scope="col">Weight (kg)</th>
                  </tr>
                </thead>
                <tbody>
                  {res.bands.map((row) => (
                    <tr
                      key={row.id}
                      style={
                        row.id === "healthy"
                          ? { backgroundColor: "#edf7f1", fontWeight: 700 }
                          : undefined
                      }
                    >
                      <td>{row.category}</td>
                      <td>{row.bmiRange}</td>
                      <td>
                        {row.minLbs === null
                          ? `< ${row.maxLbs!.toFixed(1)} lbs`
                          : row.maxLbs === null
                            ? `≥ ${row.minLbs.toFixed(1)} lbs`
                            : `${row.minLbs.toFixed(1)} – ${row.maxLbs.toFixed(1)} lbs`}
                      </td>
                      <td>
                        {row.minKg === null
                          ? `< ${row.maxKg!.toFixed(1)} kg`
                          : row.maxKg === null
                            ? `≥ ${row.minKg.toFixed(1)} kg`
                            : `${row.minKg.toFixed(1)} – ${row.maxKg.toFixed(1)} kg`}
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
