"use client";

import { useMemo, useState } from "react";
import {
  calculateBodySurfaceArea,
  type BodySurfaceAreaField,
  type BodySurfaceAreaInput,
  type UnitSystem,
} from "@/lib/calculators/body-surface-area-calculator";

const INITIAL_INPUT: BodySurfaceAreaInput = {
  unitSystem: "us",
  heightFeet: "5",
  heightInches: "9",
  weightLbs: "155",
  heightCm: "175",
  weightKg: "70",
};

export function BodySurfaceAreaCalculator() {
  const [form, setForm] = useState<BodySurfaceAreaInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateBodySurfaceArea(form), [form]);

  function updateField<K extends keyof BodySurfaceAreaInput>(
    key: K,
    value: BodySurfaceAreaInput[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: BodySurfaceAreaField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="bsa-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HEALTH &amp; FITNESS · BODY SURFACE AREA (BSA)</p>
          <h2 id="bsa-calculator-heading">Enter height and body weight</h2>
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
                  <label title="Feet portion of height (1–8 ft)." htmlFor="bsa-heightFeet">
                    Height (feet)
                  </label>
                  <span className="sr-only" id="bsa-heightFeet-hint">
                    Feet portion of height (1–8 ft).
                  </span>
                  <div className={`number-input${fieldError("heightFeet") ? " has-error" : ""}`}>
                    <input
                      id="bsa-heightFeet"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.heightFeet}
                      aria-invalid={fieldError("heightFeet") ? true : undefined}
                      aria-describedby={`bsa-heightFeet-hint${
                        fieldError("heightFeet") ? " bsa-heightFeet-error" : ""
                      }`}
                      onChange={(e) => updateField("heightFeet", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      ft
                    </span>
                  </div>
                  {fieldError("heightFeet") && (
                    <p className="field__error" id="bsa-heightFeet-error" role="alert">
                      {fieldError("heightFeet")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Inches portion of height (0–11.99 in)." htmlFor="bsa-heightInches">
                    Height (inches)
                  </label>
                  <span className="sr-only" id="bsa-heightInches-hint">
                    Inches portion of height (0–11.99 in).
                  </span>
                  <div className={`number-input${fieldError("heightInches") ? " has-error" : ""}`}>
                    <input
                      id="bsa-heightInches"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.heightInches}
                      aria-invalid={fieldError("heightInches") ? true : undefined}
                      aria-describedby={`bsa-heightInches-hint${
                        fieldError("heightInches") ? " bsa-heightInches-error" : ""
                      }`}
                      onChange={(e) => updateField("heightInches", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      in
                    </span>
                  </div>
                  {fieldError("heightInches") && (
                    <p className="field__error" id="bsa-heightInches-error" role="alert">
                      {fieldError("heightInches")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Body weight in pounds (5–700 lbs)." htmlFor="bsa-weightLbs">
                    Weight (lbs)
                  </label>
                  <span className="sr-only" id="bsa-weightLbs-hint">
                    Body weight in pounds (5–700 lbs).
                  </span>
                  <div className={`number-input${fieldError("weightLbs") ? " has-error" : ""}`}>
                    <input
                      id="bsa-weightLbs"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.weightLbs}
                      aria-invalid={fieldError("weightLbs") ? true : undefined}
                      aria-describedby={`bsa-weightLbs-hint${
                        fieldError("weightLbs") ? " bsa-weightLbs-error" : ""
                      }`}
                      onChange={(e) => updateField("weightLbs", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      lbs
                    </span>
                  </div>
                  {fieldError("weightLbs") && (
                    <p className="field__error" id="bsa-weightLbs-error" role="alert">
                      {fieldError("weightLbs")}
                    </p>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="field">
                  <label title="Height in centimeters (30–245 cm)." htmlFor="bsa-heightCm">
                    Height (cm)
                  </label>
                  <span className="sr-only" id="bsa-heightCm-hint">
                    Height in centimeters (30–245 cm).
                  </span>
                  <div className={`number-input${fieldError("heightCm") ? " has-error" : ""}`}>
                    <input
                      id="bsa-heightCm"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.heightCm}
                      aria-invalid={fieldError("heightCm") ? true : undefined}
                      aria-describedby={`bsa-heightCm-hint${
                        fieldError("heightCm") ? " bsa-heightCm-error" : ""
                      }`}
                      onChange={(e) => updateField("heightCm", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      cm
                    </span>
                  </div>
                  {fieldError("heightCm") && (
                    <p className="field__error" id="bsa-heightCm-error" role="alert">
                      {fieldError("heightCm")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Body weight in kilograms (2–320 kg)." htmlFor="bsa-weightKg">
                    Weight (kg)
                  </label>
                  <span className="sr-only" id="bsa-weightKg-hint">
                    Body weight in kilograms (2–320 kg).
                  </span>
                  <div className={`number-input${fieldError("weightKg") ? " has-error" : ""}`}>
                    <input
                      id="bsa-weightKg"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.weightKg}
                      aria-invalid={fieldError("weightKg") ? true : undefined}
                      aria-describedby={`bsa-weightKg-hint${
                        fieldError("weightKg") ? " bsa-weightKg-error" : ""
                      }`}
                      onChange={(e) => updateField("weightKg", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      kg
                    </span>
                  </div>
                  {fieldError("weightKg") && (
                    <p className="field__error" id="bsa-weightKg-error" role="alert">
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
                <p className="answer-panel__label">BODY SURFACE AREA (MOSTELLER 1987)</p>
                <p className="answer-panel__value">
                  {res.primaryMosteller.bsaM2.toFixed(2)} <span>m²</span>
                </p>
                <p className="answer-panel__explanation">
                  Equals <strong>{res.primaryMosteller.bsaFt2.toFixed(2)} ft²</strong> (
                  {Math.round(res.primaryMosteller.bsaCm2).toLocaleString("en-US")} cm²).
                  Informational estimate only—never use this tool to self-calculate medication or
                  chemotherapy doses; consult a qualified clinician or pharmacist.
                </p>
              </div>

              <p className="formula-caption">
                <span>Mosteller:</span>
                √(({res.heightCm.toFixed(1)} cm × {res.weightKg.toFixed(1)} kg) ÷ 3600) ={" "}
                {res.primaryMosteller.bsaM2.toFixed(3)} m²
              </p>

              <div className="calculator-workbench__stats">
                {res.formulas.slice(0, 3).map((f) => (
                  <div className="mortgage-stat" key={f.id}>
                    <span className="mortgage-stat__label">{f.name}</span>
                    <strong className="mortgage-stat__value">{f.bsaM2.toFixed(2)} m²</strong>
                    <span className="mortgage-stat__sub">{f.bsaFt2.toFixed(2)} ft²</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok
                  ? calculation.error
                  : "Enter valid height and weight measurements."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="mortgage-results">
          <div className="mortgage-schedule">
            <div className="mortgage-schedule__header">
              <h3>Body surface area formula comparison</h3>
            </div>
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">Formula</th>
                    <th scope="col">BSA (m²)</th>
                    <th scope="col">BSA (ft²)</th>
                    <th scope="col">BSA (cm²)</th>
                  </tr>
                </thead>
                <tbody>
                  {res.formulas.map((row) => (
                    <tr
                      key={row.id}
                      style={
                        row.id === "mosteller"
                          ? { backgroundColor: "#edf7f1", fontWeight: 700 }
                          : undefined
                      }
                    >
                      <td>
                        {row.name} ({row.year})
                      </td>
                      <td>{row.bsaM2.toFixed(3)} m²</td>
                      <td>{row.bsaFt2.toFixed(2)} ft²</td>
                      <td>{Math.round(row.bsaCm2).toLocaleString("en-US")} cm²</td>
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
