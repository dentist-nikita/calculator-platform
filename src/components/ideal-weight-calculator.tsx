"use client";

import { useMemo, useState } from "react";
import {
  calculateIdealWeight,
  type IdealWeightField,
  type IdealWeightInput,
  type Sex,
  type UnitSystem,
} from "@/lib/calculators/ideal-weight-calculator";

const INITIAL_INPUT: IdealWeightInput = {
  unitSystem: "us",
  sex: "male",
  heightFeet: "5",
  heightInches: "10",
  heightCm: "178",
};

export function IdealWeightCalculator() {
  const [form, setForm] = useState<IdealWeightInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateIdealWeight(form), [form]);

  function updateField<K extends keyof IdealWeightInput>(key: K, value: IdealWeightInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: IdealWeightField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="ideal-weight-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HEALTH &amp; FITNESS · IDEAL BODY WEIGHT</p>
          <h2 id="ideal-weight-calculator-heading">Enter sex and height</h2>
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

      <div className="mode-picker" role="group" aria-label="Reference sex">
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
                  <label title="Feet portion of adult height (4–8 ft)." htmlFor="ibw-heightFeet">
                    Height (feet)
                  </label>
                  <span className="sr-only" id="ibw-heightFeet-hint">
                    Feet portion of adult height (4–8 ft).
                  </span>
                  <div className={`number-input${fieldError("heightFeet") ? " has-error" : ""}`}>
                    <input
                      id="ibw-heightFeet"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.heightFeet}
                      aria-invalid={fieldError("heightFeet") ? true : undefined}
                      aria-describedby={`ibw-heightFeet-hint${
                        fieldError("heightFeet") ? " ibw-heightFeet-error" : ""
                      }`}
                      onChange={(e) => updateField("heightFeet", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      ft
                    </span>
                  </div>
                  {fieldError("heightFeet") && (
                    <p className="field__error" id="ibw-heightFeet-error" role="alert">
                      {fieldError("heightFeet")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label
                    title="Inches portion of adult height (0–11.99 in)."
                    htmlFor="ibw-heightInches"
                  >
                    Height (inches)
                  </label>
                  <span className="sr-only" id="ibw-heightInches-hint">
                    Inches portion of adult height (0–11.99 in).
                  </span>
                  <div className={`number-input${fieldError("heightInches") ? " has-error" : ""}`}>
                    <input
                      id="ibw-heightInches"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.heightInches}
                      aria-invalid={fieldError("heightInches") ? true : undefined}
                      aria-describedby={`ibw-heightInches-hint${
                        fieldError("heightInches") ? " ibw-heightInches-error" : ""
                      }`}
                      onChange={(e) => updateField("heightInches", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      in
                    </span>
                  </div>
                  {fieldError("heightInches") && (
                    <p className="field__error" id="ibw-heightInches-error" role="alert">
                      {fieldError("heightInches")}
                    </p>
                  )}
                </div>
              </>
            ) : (
              <div className="field">
                <label title="Adult height in centimeters (120–245 cm)." htmlFor="ibw-heightCm">
                  Height (cm)
                </label>
                <span className="sr-only" id="ibw-heightCm-hint">
                  Adult height in centimeters (120–245 cm).
                </span>
                <div className={`number-input${fieldError("heightCm") ? " has-error" : ""}`}>
                  <input
                    id="ibw-heightCm"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.heightCm}
                    aria-invalid={fieldError("heightCm") ? true : undefined}
                    aria-describedby={`ibw-heightCm-hint${
                      fieldError("heightCm") ? " ibw-heightCm-error" : ""
                    }`}
                    onChange={(e) => updateField("heightCm", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">
                    cm
                  </span>
                </div>
                {fieldError("heightCm") && (
                  <p className="field__error" id="ibw-heightCm-error" role="alert">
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
                <p className="answer-panel__label">IDEAL WEIGHT ESTIMATE (4-FORMULA RANGE)</p>
                <p className="answer-panel__value">
                  {res.unitSystem === "us"
                    ? `${res.minFormulaLbs.toFixed(1)} – ${res.maxFormulaLbs.toFixed(1)} lbs`
                    : `${res.minFormulaKg.toFixed(1)} – ${res.maxFormulaKg.toFixed(1)} kg`}
                </p>
                <p className="answer-panel__explanation">
                  Average across Robinson, Miller, Devine, and Hamwi:{" "}
                  <strong>
                    {res.unitSystem === "us"
                      ? `${res.averageLbs.toFixed(1)} lbs (${res.averageKg.toFixed(1)} kg)`
                      : `${res.averageKg.toFixed(1)} kg (${res.averageLbs.toFixed(1)} lbs)`}
                  </strong>
                  . Historical reference estimate only—not a medical diagnosis or target for
                  individual health.
                  {res.belowFiveFeetWarning &&
                    " Note: Classic IBW equations were derived for adults 5 ft (152.4 cm) and taller; values below 5 ft are linear extrapolations."}
                </p>
              </div>

              <p className="formula-caption">
                <span>Healthy BMI 18.5–24.9:</span>
                {res.unitSystem === "us"
                  ? `${res.bmiHealthyMinLbs.toFixed(1)} – ${res.bmiHealthyMaxLbs.toFixed(1)} lbs`
                  : `${res.bmiHealthyMinKg.toFixed(1)} – ${res.bmiHealthyMaxKg.toFixed(1)} kg`}
              </p>

              <div className="calculator-workbench__stats">
                {res.formulas.slice(0, 3).map((item) => (
                  <div className="mortgage-stat" key={item.id}>
                    <span className="mortgage-stat__label">
                      {item.name} ({item.year})
                    </span>
                    <strong className="mortgage-stat__value">
                      {res.unitSystem === "us"
                        ? `${item.weightLbs.toFixed(1)} lbs`
                        : `${item.weightKg.toFixed(1)} kg`}
                    </strong>
                    <span className="mortgage-stat__sub">
                      {res.unitSystem === "us"
                        ? `${item.weightKg.toFixed(1)} kg`
                        : `${item.weightLbs.toFixed(1)} lbs`}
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
                  : "Enter a valid height to calculate ideal weight estimates."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="mortgage-results">
          <div className="mortgage-schedule">
            <div className="mortgage-schedule__header">
              <h3>Ideal body weight formulas &amp; healthy BMI range</h3>
            </div>
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">Method</th>
                    <th scope="col">Pounds (lbs)</th>
                    <th scope="col">Kilograms (kg)</th>
                  </tr>
                </thead>
                <tbody>
                  {res.formulas.map((row) => (
                    <tr key={row.id}>
                      <td>
                        {row.name} ({row.year})
                      </td>
                      <td>{row.weightLbs.toFixed(1)} lbs</td>
                      <td>{row.weightKg.toFixed(1)} kg</td>
                    </tr>
                  ))}
                  <tr style={{ backgroundColor: "#edf7f1", fontWeight: 700 }}>
                    <td>Healthy BMI Range (18.5–24.9)</td>
                    <td>
                      {res.bmiHealthyMinLbs.toFixed(1)} – {res.bmiHealthyMaxLbs.toFixed(1)} lbs
                    </td>
                    <td>
                      {res.bmiHealthyMinKg.toFixed(1)} – {res.bmiHealthyMaxKg.toFixed(1)} kg
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
