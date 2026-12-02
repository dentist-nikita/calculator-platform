"use client";

import { useMemo, useState } from "react";
import {
  calculateLeanBodyMass,
  type LeanBodyMassField,
  type LeanBodyMassInput,
  type Sex,
  type UnitSystem,
} from "@/lib/calculators/lean-body-mass-calculator";

const INITIAL_INPUT: LeanBodyMassInput = {
  unitSystem: "us",
  sex: "male",
  heightFeet: "5",
  heightInches: "10",
  weightLbs: "160",
  heightCm: "178",
  weightKg: "72",
};

export function LeanBodyMassCalculator() {
  const [form, setForm] = useState<LeanBodyMassInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateLeanBodyMass(form), [form]);

  function updateField<K extends keyof LeanBodyMassInput>(key: K, value: LeanBodyMassInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: LeanBodyMassField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="lbm-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HEALTH &amp; FITNESS · LEAN BODY MASS</p>
          <h2 id="lbm-calculator-heading">Enter sex, height, and body weight</h2>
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

      <div className="mode-picker" role="group" aria-label="Sex">
        {(
          [
            { id: "male", label: "Male" },
            { id: "female", label: "Female" },
          ] as Array<{ id: Sex; label: string }>
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mode-picker__button${form.sex === item.id ? " is-active" : ""}`}
            aria-pressed={form.sex === item.id}
            onClick={() => updateField("sex", item.id)}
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
                  <label title="Feet portion of height (4–8 ft)." htmlFor="lbm-heightFeet">
                    Height (feet)
                  </label>
                  <span className="sr-only" id="lbm-heightFeet-hint">
                    Feet portion of height (4–8 ft).
                  </span>
                  <div className={`number-input${fieldError("heightFeet") ? " has-error" : ""}`}>
                    <input
                      id="lbm-heightFeet"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.heightFeet}
                      aria-invalid={fieldError("heightFeet") ? true : undefined}
                      aria-describedby={`lbm-heightFeet-hint${
                        fieldError("heightFeet") ? " lbm-heightFeet-error" : ""
                      }`}
                      onChange={(e) => updateField("heightFeet", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      ft
                    </span>
                  </div>
                  {fieldError("heightFeet") && (
                    <p className="field__error" id="lbm-heightFeet-error" role="alert">
                      {fieldError("heightFeet")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Inches portion of height (0–11.99 in)." htmlFor="lbm-heightInches">
                    Height (inches)
                  </label>
                  <span className="sr-only" id="lbm-heightInches-hint">
                    Inches portion of height (0–11.99 in).
                  </span>
                  <div className={`number-input${fieldError("heightInches") ? " has-error" : ""}`}>
                    <input
                      id="lbm-heightInches"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.heightInches}
                      aria-invalid={fieldError("heightInches") ? true : undefined}
                      aria-describedby={`lbm-heightInches-hint${
                        fieldError("heightInches") ? " lbm-heightInches-error" : ""
                      }`}
                      onChange={(e) => updateField("heightInches", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      in
                    </span>
                  </div>
                  {fieldError("heightInches") && (
                    <p className="field__error" id="lbm-heightInches-error" role="alert">
                      {fieldError("heightInches")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Body weight in pounds (55–650 lbs)." htmlFor="lbm-weightLbs">
                    Weight (lbs)
                  </label>
                  <span className="sr-only" id="lbm-weightLbs-hint">
                    Body weight in pounds (55–650 lbs).
                  </span>
                  <div className={`number-input${fieldError("weightLbs") ? " has-error" : ""}`}>
                    <input
                      id="lbm-weightLbs"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.weightLbs}
                      aria-invalid={fieldError("weightLbs") ? true : undefined}
                      aria-describedby={`lbm-weightLbs-hint${
                        fieldError("weightLbs") ? " lbm-weightLbs-error" : ""
                      }`}
                      onChange={(e) => updateField("weightLbs", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      lbs
                    </span>
                  </div>
                  {fieldError("weightLbs") && (
                    <p className="field__error" id="lbm-weightLbs-error" role="alert">
                      {fieldError("weightLbs")}
                    </p>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="field">
                  <label title="Height in centimeters (120–245 cm)." htmlFor="lbm-heightCm">
                    Height (cm)
                  </label>
                  <span className="sr-only" id="lbm-heightCm-hint">
                    Height in centimeters (120–245 cm).
                  </span>
                  <div className={`number-input${fieldError("heightCm") ? " has-error" : ""}`}>
                    <input
                      id="lbm-heightCm"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.heightCm}
                      aria-invalid={fieldError("heightCm") ? true : undefined}
                      aria-describedby={`lbm-heightCm-hint${
                        fieldError("heightCm") ? " lbm-heightCm-error" : ""
                      }`}
                      onChange={(e) => updateField("heightCm", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      cm
                    </span>
                  </div>
                  {fieldError("heightCm") && (
                    <p className="field__error" id="lbm-heightCm-error" role="alert">
                      {fieldError("heightCm")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Body weight in kilograms (25–300 kg)." htmlFor="lbm-weightKg">
                    Weight (kg)
                  </label>
                  <span className="sr-only" id="lbm-weightKg-hint">
                    Body weight in kilograms (25–300 kg).
                  </span>
                  <div className={`number-input${fieldError("weightKg") ? " has-error" : ""}`}>
                    <input
                      id="lbm-weightKg"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.weightKg}
                      aria-invalid={fieldError("weightKg") ? true : undefined}
                      aria-describedby={`lbm-weightKg-hint${
                        fieldError("weightKg") ? " lbm-weightKg-error" : ""
                      }`}
                      onChange={(e) => updateField("weightKg", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      kg
                    </span>
                  </div>
                  {fieldError("weightKg") && (
                    <p className="field__error" id="lbm-weightKg-error" role="alert">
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
                <p className="answer-panel__label">ESTIMATED LEAN BODY MASS (BOER 1984)</p>
                <p className="answer-panel__value">
                  {res.unitSystem === "us"
                    ? `${res.primaryBoer.lbmLbs.toFixed(1)} lbs`
                    : `${res.primaryBoer.lbmKg.toFixed(1)} kg`}{" "}
                  <span>({res.primaryBoer.lbmPct.toFixed(1)}% of weight)</span>
                </p>
                <p className="answer-panel__explanation">
                  Estimated body fat:{" "}
                  <strong>{res.primaryBoer.bodyFatPct.toFixed(1)}%</strong>. Anthropometric
                  estimate only—not a direct body-composition scan or clinical diagnosis.
                  {res.jamesWarning &&
                    " Note: The James equation can underestimate LBM at high weight-to-height ratios."}
                </p>
              </div>

              <p className="formula-caption">
                <span>Boer (1984):</span>
                {res.primaryBoer.lbmKg.toFixed(1)} kg ({res.primaryBoer.lbmLbs.toFixed(1)} lbs)
              </p>

              <div className="calculator-workbench__stats">
                {res.formulas.map((f) => (
                  <div className="mortgage-stat" key={f.id}>
                    <span className="mortgage-stat__label">
                      {f.name} ({f.year})
                    </span>
                    <strong className="mortgage-stat__value">
                      {f.outOfDomain
                        ? "Out of range"
                        : res.unitSystem === "us"
                          ? `${f.lbmLbs.toFixed(1)} lbs`
                          : `${f.lbmKg.toFixed(1)} kg`}
                    </strong>
                    <span className="mortgage-stat__sub">
                      {f.outOfDomain ? "High W/H ratio" : `${f.lbmPct.toFixed(1)}% LBM`}
                    </span>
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
              <h3>Lean body mass equation comparison</h3>
            </div>
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">Equation</th>
                    <th scope="col">LBM (lbs)</th>
                    <th scope="col">LBM (kg)</th>
                    <th scope="col">LBM (%)</th>
                    <th scope="col">Est. Body Fat (%)</th>
                  </tr>
                </thead>
                <tbody>
                  {res.formulas.map((row) => (
                    <tr
                      key={row.id}
                      style={
                        row.id === "boer"
                          ? { backgroundColor: "#edf7f1", fontWeight: 700 }
                          : undefined
                      }
                    >
                      <td>
                        {row.name} ({row.year})
                      </td>
                      <td>{row.outOfDomain ? "—" : `${row.lbmLbs.toFixed(1)} lbs`}</td>
                      <td>{row.outOfDomain ? "—" : `${row.lbmKg.toFixed(1)} kg`}</td>
                      <td>{row.outOfDomain ? "—" : `${row.lbmPct.toFixed(1)}%`}</td>
                      <td>{row.outOfDomain ? "Out of range" : `${row.bodyFatPct.toFixed(1)}%`}</td>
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
