"use client";

import { useMemo, useState } from "react";
import {
  BMI_CATEGORIES,
  calculateBmi,
  type BmiField,
  type BmiInput,
  type UnitSystem,
} from "@/lib/calculators/bmi-calculator";

const INITIAL_INPUT: BmiInput = {
  unitSystem: "us",
  heightFeet: "5",
  heightInches: "10",
  weightLbs: "160",
  heightCm: "178",
  weightKg: "72",
};

export function BmiCalculator() {
  const [form, setForm] = useState<BmiInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateBmi(form), [form]);

  function updateField<K extends keyof BmiInput>(key: K, value: BmiInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: BmiField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="bmi-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HEALTH &amp; FITNESS · BODY MASS INDEX</p>
          <h2 id="bmi-calculator-heading">Enter your height and weight</h2>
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
                  <label title="Feet portion (2–8 ft)." htmlFor="bmi-heightFeet">
                    Height (feet)
                  </label>
                  <span className="sr-only" id="bmi-heightFeet-hint">
                    Feet portion (2–8 ft).
                  </span>
                  <div className={`number-input${fieldError("heightFeet") ? " has-error" : ""}`}>
                    <input
                      id="bmi-heightFeet"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.heightFeet}
                      aria-invalid={fieldError("heightFeet") ? true : undefined}
                      aria-describedby={`bmi-heightFeet-hint${
                        fieldError("heightFeet") ? " bmi-heightFeet-error" : ""
                      }`}
                      onChange={(e) => updateField("heightFeet", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      ft
                    </span>
                  </div>
                  {fieldError("heightFeet") && (
                    <p className="field__error" id="bmi-heightFeet-error" role="alert">
                      {fieldError("heightFeet")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Inches portion (0–11.99 in)." htmlFor="bmi-heightInches">
                    Height (inches)
                  </label>
                  <span className="sr-only" id="bmi-heightInches-hint">
                    Inches portion (0–11.99 in).
                  </span>
                  <div className={`number-input${fieldError("heightInches") ? " has-error" : ""}`}>
                    <input
                      id="bmi-heightInches"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.heightInches}
                      aria-invalid={fieldError("heightInches") ? true : undefined}
                      aria-describedby={`bmi-heightInches-hint${
                        fieldError("heightInches") ? " bmi-heightInches-error" : ""
                      }`}
                      onChange={(e) => updateField("heightInches", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      in
                    </span>
                  </div>
                  {fieldError("heightInches") && (
                    <p className="field__error" id="bmi-heightInches-error" role="alert">
                      {fieldError("heightInches")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Body weight in pounds (40–1000 lbs)." htmlFor="bmi-weightLbs">
                    Weight (lbs)
                  </label>
                  <span className="sr-only" id="bmi-weightLbs-hint">
                    Body weight in pounds (40–1000 lbs).
                  </span>
                  <div className={`number-input${fieldError("weightLbs") ? " has-error" : ""}`}>
                    <input
                      id="bmi-weightLbs"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.weightLbs}
                      aria-invalid={fieldError("weightLbs") ? true : undefined}
                      aria-describedby={`bmi-weightLbs-hint${
                        fieldError("weightLbs") ? " bmi-weightLbs-error" : ""
                      }`}
                      onChange={(e) => updateField("weightLbs", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      lbs
                    </span>
                  </div>
                  {fieldError("weightLbs") && (
                    <p className="field__error" id="bmi-weightLbs-error" role="alert">
                      {fieldError("weightLbs")}
                    </p>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="field">
                  <label title="Height in centimeters (60–275 cm)." htmlFor="bmi-heightCm">
                    Height (cm)
                  </label>
                  <span className="sr-only" id="bmi-heightCm-hint">
                    Height in centimeters (60–275 cm).
                  </span>
                  <div className={`number-input${fieldError("heightCm") ? " has-error" : ""}`}>
                    <input
                      id="bmi-heightCm"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.heightCm}
                      aria-invalid={fieldError("heightCm") ? true : undefined}
                      aria-describedby={`bmi-heightCm-hint${
                        fieldError("heightCm") ? " bmi-heightCm-error" : ""
                      }`}
                      onChange={(e) => updateField("heightCm", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      cm
                    </span>
                  </div>
                  {fieldError("heightCm") && (
                    <p className="field__error" id="bmi-heightCm-error" role="alert">
                      {fieldError("heightCm")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Body weight in kilograms (18–450 kg)." htmlFor="bmi-weightKg">
                    Weight (kg)
                  </label>
                  <span className="sr-only" id="bmi-weightKg-hint">
                    Body weight in kilograms (18–450 kg).
                  </span>
                  <div className={`number-input${fieldError("weightKg") ? " has-error" : ""}`}>
                    <input
                      id="bmi-weightKg"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.weightKg}
                      aria-invalid={fieldError("weightKg") ? true : undefined}
                      aria-describedby={`bmi-weightKg-hint${
                        fieldError("weightKg") ? " bmi-weightKg-error" : ""
                      }`}
                      onChange={(e) => updateField("weightKg", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      kg
                    </span>
                  </div>
                  {fieldError("weightKg") && (
                    <p className="field__error" id="bmi-weightKg-error" role="alert">
                      {fieldError("weightKg")}
                    </p>
                  )}
                </div>
              </>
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
                <p className="answer-panel__label">ADULT BODY MASS INDEX (BMI)</p>
                <p className="answer-panel__value">
                  {res.bmi.toFixed(1)} <span>kg/m² · {res.category.cdcLabel}</span>
                </p>
                <p className="answer-panel__explanation">
                  CDC/WHO adult screening category: <strong>{res.category.whoLabel}</strong> (BMI{" "}
                  {res.category.rangeLabel}). Screening tool only—BMI does not directly measure body
                  fat or diagnose health or disease risk.
                </p>
              </div>

              <p className="formula-caption">
                <span>Formula:</span>
                {res.formulaSummary} = {res.bmi.toFixed(2)} kg/m²
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Healthy weight range</span>
                  <strong className="mortgage-stat__value">
                    {res.unitSystem === "us"
                      ? `${Math.round(res.healthyWeightMinLbs)} – ${Math.round(res.healthyWeightMaxLbs)} lbs`
                      : `${res.healthyWeightMinKg.toFixed(1)} – ${res.healthyWeightMaxKg.toFixed(1)} kg`}
                  </strong>
                  <span className="mortgage-stat__sub">BMI 18.5–24.9</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">BMI Prime</span>
                  <strong className="mortgage-stat__value">{res.bmiPrime.toFixed(2)}</strong>
                  <span className="mortgage-stat__sub">BMI ÷ 25.0</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Ponderal Index</span>
                  <strong className="mortgage-stat__value">
                    {res.ponderalIndex.toFixed(1)} kg/m³
                  </strong>
                  <span className="mortgage-stat__sub">Weight ÷ Height³</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok
                  ? calculation.error
                  : "Enter valid height and weight measurements to calculate BMI."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="mortgage-results">
          <div className="mortgage-schedule">
            <div className="mortgage-schedule__header">
              <h3>WHO &amp; CDC adult BMI classification (ages 20+)</h3>
            </div>
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">WHO classification</th>
                    <th scope="col">CDC adult category</th>
                    <th scope="col">BMI range (kg/m²)</th>
                  </tr>
                </thead>
                <tbody>
                  {BMI_CATEGORIES.map((row) => (
                    <tr
                      key={row.id}
                      style={
                        row.id === res.category.id
                          ? { backgroundColor: "#edf7f1", fontWeight: 700 }
                          : undefined
                      }
                    >
                      <td>{row.whoLabel}</td>
                      <td>{row.cdcLabel}</td>
                      <td>{row.rangeLabel}</td>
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
