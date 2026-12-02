"use client";

import { useMemo, useState } from "react";
import {
  ACE_BODY_FAT_CATEGORIES,
  calculateBodyFat,
  type BiologicalSex,
  type BodyFatField,
  type BodyFatInput,
  type UnitSystem,
} from "@/lib/calculators/body-fat-calculator";

const INITIAL_INPUT: BodyFatInput = {
  unitSystem: "us",
  sex: "male",
  age: "25",
  weightLbs: "170",
  heightFeet: "5",
  heightInches: "10",
  neckInches: "15.5",
  waistInches: "34",
  hipInches: "37",
  weightKg: "77",
  heightCm: "178",
  neckCm: "39",
  waistCm: "86",
  hipCm: "94",
};

export function BodyFatCalculator() {
  const [form, setForm] = useState<BodyFatInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateBodyFat(form), [form]);

  function updateField<K extends keyof BodyFatInput>(key: K, value: BodyFatInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: BodyFatField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="body-fat-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HEALTH &amp; FITNESS · BODY COMPOSITION</p>
          <h2 id="body-fat-calculator-heading">Enter your body &amp; circumference measurements</h2>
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
            { id: "us", label: "US Units (lbs, ft, in)" },
            { id: "metric", label: "Metric Units (kg, cm)" },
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
              <span
                id="bf-sex-label"
                style={{ marginBottom: "4px", fontSize: "12px", fontWeight: 700 }}
              >
                Biological sex
              </span>
              <span className="sr-only">
                Selects male or female U.S. Navy and BMI body fat equations.
              </span>
              <div
                className="mode-picker"
                role="group"
                aria-labelledby="bf-sex-label"
                style={{ marginBottom: 0 }}
              >
                {(
                  [
                    { id: "male", label: "Male" },
                    { id: "female", label: "Female" },
                  ] as Array<{ id: BiologicalSex; label: string }>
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
            </div>

            <div className="field">
              <label title="Adult age in years (18–100) used for the BMI-based estimate." htmlFor="bf-age">
                Age (years)
              </label>
              <span className="sr-only" id="bf-age-hint">
                Adult age in years (18–100) used for the BMI-based estimate.
              </span>
              <div className={`number-input${fieldError("age") ? " has-error" : ""}`}>
                <input
                  id="bf-age"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.age}
                  aria-invalid={fieldError("age") ? true : undefined}
                  aria-describedby={`bf-age-hint${fieldError("age") ? " bf-age-error" : ""}`}
                  onChange={(e) => updateField("age", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  yrs
                </span>
              </div>
              {fieldError("age") && (
                <p className="field__error" id="bf-age-error" role="alert">
                  {fieldError("age")}
                </p>
              )}
            </div>

            {form.unitSystem === "us" ? (
              <>
                <div className="field">
                  <label title="Body weight in pounds (50–800 lbs)." htmlFor="bf-weightLbs">
                    Weight (lbs)
                  </label>
                  <span className="sr-only" id="bf-weightLbs-hint">
                    Body weight in pounds (50–800 lbs).
                  </span>
                  <div className={`number-input${fieldError("weightLbs") ? " has-error" : ""}`}>
                    <input
                      id="bf-weightLbs"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.weightLbs}
                      aria-invalid={fieldError("weightLbs") ? true : undefined}
                      aria-describedby={`bf-weightLbs-hint${
                        fieldError("weightLbs") ? " bf-weightLbs-error" : ""
                      }`}
                      onChange={(e) => updateField("weightLbs", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      lbs
                    </span>
                  </div>
                  {fieldError("weightLbs") && (
                    <p className="field__error" id="bf-weightLbs-error" role="alert">
                      {fieldError("weightLbs")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Feet portion (3–8 ft)." htmlFor="bf-heightFeet">
                    Height (feet)
                  </label>
                  <span className="sr-only" id="bf-heightFeet-hint">
                    Feet portion (3–8 ft).
                  </span>
                  <div className={`number-input${fieldError("heightFeet") ? " has-error" : ""}`}>
                    <input
                      id="bf-heightFeet"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.heightFeet}
                      aria-invalid={fieldError("heightFeet") ? true : undefined}
                      aria-describedby={`bf-heightFeet-hint${
                        fieldError("heightFeet") ? " bf-heightFeet-error" : ""
                      }`}
                      onChange={(e) => updateField("heightFeet", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      ft
                    </span>
                  </div>
                  {fieldError("heightFeet") && (
                    <p className="field__error" id="bf-heightFeet-error" role="alert">
                      {fieldError("heightFeet")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Inches portion (0–11.99 in)." htmlFor="bf-heightInches">
                    Height (inches)
                  </label>
                  <span className="sr-only" id="bf-heightInches-hint">
                    Inches portion (0–11.99 in).
                  </span>
                  <div className={`number-input${fieldError("heightInches") ? " has-error" : ""}`}>
                    <input
                      id="bf-heightInches"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.heightInches}
                      aria-invalid={fieldError("heightInches") ? true : undefined}
                      aria-describedby={`bf-heightInches-hint${
                        fieldError("heightInches") ? " bf-heightInches-error" : ""
                      }`}
                      onChange={(e) => updateField("heightInches", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      in
                    </span>
                  </div>
                  {fieldError("heightInches") && (
                    <p className="field__error" id="bf-heightInches-error" role="alert">
                      {fieldError("heightInches")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Neck circumference just below the larynx (8–35 in)." htmlFor="bf-neckInches">
                    Neck (inches)
                  </label>
                  <span className="sr-only" id="bf-neckInches-hint">
                    Neck circumference just below the larynx (8–35 in).
                  </span>
                  <div className={`number-input${fieldError("neckInches") ? " has-error" : ""}`}>
                    <input
                      id="bf-neckInches"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.neckInches}
                      aria-invalid={fieldError("neckInches") ? true : undefined}
                      aria-describedby={`bf-neckInches-hint${
                        fieldError("neckInches") ? " bf-neckInches-error" : ""
                      }`}
                      onChange={(e) => updateField("neckInches", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      in
                    </span>
                  </div>
                  {fieldError("neckInches") && (
                    <p className="field__error" id="bf-neckInches-error" role="alert">
                      {fieldError("neckInches")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Waist circumference at navel for men or narrowest point for women (18–80 in)." htmlFor="bf-waistInches">
                    Waist (inches)
                  </label>
                  <span className="sr-only" id="bf-waistInches-hint">
                    Waist circumference at navel for men or narrowest point for women (18–80 in).
                  </span>
                  <div className={`number-input${fieldError("waistInches") ? " has-error" : ""}`}>
                    <input
                      id="bf-waistInches"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.waistInches}
                      aria-invalid={fieldError("waistInches") ? true : undefined}
                      aria-describedby={`bf-waistInches-hint${
                        fieldError("waistInches") ? " bf-waistInches-error" : ""
                      }`}
                      onChange={(e) => updateField("waistInches", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      in
                    </span>
                  </div>
                  {fieldError("waistInches") && (
                    <p className="field__error" id="bf-waistInches-error" role="alert">
                      {fieldError("waistInches")}
                    </p>
                  )}
                </div>

                {form.sex === "female" && (
                  <div className="field">
                    <label title="Hip circumference at widest point, required for female U.S. Navy formula (20–85 in)." htmlFor="bf-hipInches">
                      Hip (inches)
                    </label>
                    <span className="sr-only" id="bf-hipInches-hint">
                      Hip circumference at widest point, required for female U.S. Navy formula (20–85 in).
                    </span>
                    <div className={`number-input${fieldError("hipInches") ? " has-error" : ""}`}>
                      <input
                        id="bf-hipInches"
                        type="text"
                        inputMode="decimal"
                        maxLength={32}
                        value={form.hipInches}
                        aria-invalid={fieldError("hipInches") ? true : undefined}
                        aria-describedby={`bf-hipInches-hint${
                          fieldError("hipInches") ? " bf-hipInches-error" : ""
                        }`}
                        onChange={(e) => updateField("hipInches", e.target.value)}
                      />
                      <span className="number-input__suffix" aria-hidden="true">
                        in
                      </span>
                    </div>
                    {fieldError("hipInches") && (
                      <p className="field__error" id="bf-hipInches-error" role="alert">
                        {fieldError("hipInches")}
                      </p>
                    )}
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="field">
                  <label title="Body weight in kilograms (22–360 kg)." htmlFor="bf-weightKg">
                    Weight (kg)
                  </label>
                  <span className="sr-only" id="bf-weightKg-hint">
                    Body weight in kilograms (22–360 kg).
                  </span>
                  <div className={`number-input${fieldError("weightKg") ? " has-error" : ""}`}>
                    <input
                      id="bf-weightKg"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.weightKg}
                      aria-invalid={fieldError("weightKg") ? true : undefined}
                      aria-describedby={`bf-weightKg-hint${
                        fieldError("weightKg") ? " bf-weightKg-error" : ""
                      }`}
                      onChange={(e) => updateField("weightKg", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      kg
                    </span>
                  </div>
                  {fieldError("weightKg") && (
                    <p className="field__error" id="bf-weightKg-error" role="alert">
                      {fieldError("weightKg")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Height in centimeters (90–255 cm)." htmlFor="bf-heightCm">
                    Height (cm)
                  </label>
                  <span className="sr-only" id="bf-heightCm-hint">
                    Height in centimeters (90–255 cm).
                  </span>
                  <div className={`number-input${fieldError("heightCm") ? " has-error" : ""}`}>
                    <input
                      id="bf-heightCm"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.heightCm}
                      aria-invalid={fieldError("heightCm") ? true : undefined}
                      aria-describedby={`bf-heightCm-hint${
                        fieldError("heightCm") ? " bf-heightCm-error" : ""
                      }`}
                      onChange={(e) => updateField("heightCm", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      cm
                    </span>
                  </div>
                  {fieldError("heightCm") && (
                    <p className="field__error" id="bf-heightCm-error" role="alert">
                      {fieldError("heightCm")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Neck circumference just below the larynx (20–90 cm)." htmlFor="bf-neckCm">
                    Neck (cm)
                  </label>
                  <span className="sr-only" id="bf-neckCm-hint">
                    Neck circumference just below the larynx (20–90 cm).
                  </span>
                  <div className={`number-input${fieldError("neckCm") ? " has-error" : ""}`}>
                    <input
                      id="bf-neckCm"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.neckCm}
                      aria-invalid={fieldError("neckCm") ? true : undefined}
                      aria-describedby={`bf-neckCm-hint${
                        fieldError("neckCm") ? " bf-neckCm-error" : ""
                      }`}
                      onChange={(e) => updateField("neckCm", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      cm
                    </span>
                  </div>
                  {fieldError("neckCm") && (
                    <p className="field__error" id="bf-neckCm-error" role="alert">
                      {fieldError("neckCm")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Waist circumference in centimeters (45–200 cm)." htmlFor="bf-waistCm">
                    Waist (cm)
                  </label>
                  <span className="sr-only" id="bf-waistCm-hint">
                    Waist circumference in centimeters (45–200 cm).
                  </span>
                  <div className={`number-input${fieldError("waistCm") ? " has-error" : ""}`}>
                    <input
                      id="bf-waistCm"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.waistCm}
                      aria-invalid={fieldError("waistCm") ? true : undefined}
                      aria-describedby={`bf-waistCm-hint${
                        fieldError("waistCm") ? " bf-waistCm-error" : ""
                      }`}
                      onChange={(e) => updateField("waistCm", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      cm
                    </span>
                  </div>
                  {fieldError("waistCm") && (
                    <p className="field__error" id="bf-waistCm-error" role="alert">
                      {fieldError("waistCm")}
                    </p>
                  )}
                </div>

                {form.sex === "female" && (
                  <div className="field">
                    <label title="Hip circumference at widest point (50–215 cm)." htmlFor="bf-hipCm">
                      Hip (cm)
                    </label>
                    <span className="sr-only" id="bf-hipCm-hint">
                      Hip circumference at widest point (50–215 cm).
                    </span>
                    <div className={`number-input${fieldError("hipCm") ? " has-error" : ""}`}>
                      <input
                        id="bf-hipCm"
                        type="text"
                        inputMode="decimal"
                        maxLength={32}
                        value={form.hipCm}
                        aria-invalid={fieldError("hipCm") ? true : undefined}
                        aria-describedby={`bf-hipCm-hint${
                          fieldError("hipCm") ? " bf-hipCm-error" : ""
                        }`}
                        onChange={(e) => updateField("hipCm", e.target.value)}
                      />
                      <span className="number-input__suffix" aria-hidden="true">
                        cm
                      </span>
                    </div>
                    {fieldError("hipCm") && (
                      <p className="field__error" id="bf-hipCm-error" role="alert">
                        {fieldError("hipCm")}
                      </p>
                    )}
                  </div>
                )}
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
                <p className="answer-panel__label">U.S. NAVY BODY FAT ESTIMATE</p>
                <p className="answer-panel__value">
                  {res.navyBodyFatPct.toFixed(1)}% <span>· {res.category.label}</span>
                </p>
                <p className="answer-panel__explanation">
                  ACE category for {res.sex === "male" ? "men" : "women"}:{" "}
                  <strong>{res.category.label}</strong> (
                  {res.sex === "male" ? res.category.maleRange : res.category.femaleRange}).
                  Circumference and BMI equations are population estimates (±3–4% vs. DEXA), not a
                  clinical diagnosis.
                </p>
              </div>

              <p className="formula-caption">
                <span>U.S. Navy:</span>
                {res.navyEquationSummary}
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Fat mass</span>
                  <strong className="mortgage-stat__value">
                    {res.unitSystem === "us"
                      ? `${res.fatMassLbs.toFixed(1)} lbs`
                      : `${res.fatMassKg.toFixed(1)} kg`}
                  </strong>
                  <span className="mortgage-stat__sub">{res.navyBodyFatPct.toFixed(1)}% of weight</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Lean body mass</span>
                  <strong className="mortgage-stat__value">
                    {res.unitSystem === "us"
                      ? `${res.leanMassLbs.toFixed(1)} lbs`
                      : `${res.leanMassKg.toFixed(1)} kg`}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {(100 - res.navyBodyFatPct).toFixed(1)}% of weight
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">BMI-based estimate</span>
                  <strong className="mortgage-stat__value">
                    {res.bmiBodyFatPct.toFixed(1)}%
                  </strong>
                  <span className="mortgage-stat__sub">Deurenberg (BMI {res.bmi.toFixed(1)})</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok
                  ? calculation.error
                  : "Enter valid circumference and weight measurements."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="mortgage-results">
          <div className="mortgage-schedule">
            <div className="mortgage-schedule__header">
              <h3>ACE body fat percentage reference categories</h3>
            </div>
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">Category</th>
                    <th scope="col">Men</th>
                    <th scope="col">Women</th>
                  </tr>
                </thead>
                <tbody>
                  {ACE_BODY_FAT_CATEGORIES.map((row) => (
                    <tr
                      key={row.id}
                      style={
                        row.id === res.category.id
                          ? { backgroundColor: "#edf7f1", fontWeight: 700 }
                          : undefined
                      }
                    >
                      <td>{row.label}</td>
                      <td>{row.maleRange}</td>
                      <td>{row.femaleRange}</td>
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
