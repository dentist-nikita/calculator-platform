"use client";

import { useMemo, useState } from "react";
import {
  AR_600_9_STANDARDS,
  calculateArmyBodyFat,
  type ArmyBodyFatField,
  type ArmyBodyFatInput,
  type Sex,
  type UnitSystem,
} from "@/lib/calculators/army-body-fat-calculator";

const INITIAL_INPUT: ArmyBodyFatInput = {
  unitSystem: "us",
  sex: "male",
  age: "21",
  weightLbs: "165",
  waistInches: "34",
  weightKg: "75",
  waistCm: "86",
};

export function ArmyBodyFatCalculator() {
  const [form, setForm] = useState<ArmyBodyFatInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateArmyBodyFat(form), [form]);

  function updateField<K extends keyof ArmyBodyFatInput>(key: K, value: ArmyBodyFatInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: ArmyBodyFatField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="army-bf-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HEALTH &amp; FITNESS · US ARMY ABCP (AR 600-9)</p>
          <h2 id="army-bf-calculator-heading">Enter age, weight, and waist circumference</h2>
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
            { id: "us", label: "US Units (lbs, in)" },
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
            <div className="field">
              <label title="Age in whole years (17–80) for AR 600-9 standard." htmlFor="abf-age">
                Age (years)
              </label>
              <span className="sr-only" id="abf-age-hint">
                Age in whole years (17–80) for AR 600-9 standard.
              </span>
              <div className={`number-input${fieldError("age") ? " has-error" : ""}`}>
                <input
                  id="abf-age"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.age}
                  aria-invalid={fieldError("age") ? true : undefined}
                  aria-describedby={`abf-age-hint${fieldError("age") ? " abf-age-error" : ""}`}
                  onChange={(e) => updateField("age", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  yrs
                </span>
              </div>
              {fieldError("age") && (
                <p className="field__error" id="abf-age-error" role="alert">
                  {fieldError("age")}
                </p>
              )}
            </div>

            {form.unitSystem === "us" ? (
              <>
                <div className="field">
                  <label title="Body weight in pounds (70–500 lbs)." htmlFor="abf-weightLbs">
                    Weight (lbs)
                  </label>
                  <span className="sr-only" id="abf-weightLbs-hint">
                    Body weight in pounds (70–500 lbs).
                  </span>
                  <div className={`number-input${fieldError("weightLbs") ? " has-error" : ""}`}>
                    <input
                      id="abf-weightLbs"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.weightLbs}
                      aria-invalid={fieldError("weightLbs") ? true : undefined}
                      aria-describedby={`abf-weightLbs-hint${
                        fieldError("weightLbs") ? " abf-weightLbs-error" : ""
                      }`}
                      onChange={(e) => updateField("weightLbs", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      lbs
                    </span>
                  </div>
                  {fieldError("weightLbs") && (
                    <p className="field__error" id="abf-weightLbs-error" role="alert">
                      {fieldError("weightLbs")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label
                    title="Waist circumference measured at the navel in inches (18–80 in)."
                    htmlFor="abf-waistInches"
                  >
                    Waist at navel (in)
                  </label>
                  <span className="sr-only" id="abf-waistInches-hint">
                    Waist circumference measured at the navel in inches (18–80 in).
                  </span>
                  <div className={`number-input${fieldError("waistInches") ? " has-error" : ""}`}>
                    <input
                      id="abf-waistInches"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.waistInches}
                      aria-invalid={fieldError("waistInches") ? true : undefined}
                      aria-describedby={`abf-waistInches-hint${
                        fieldError("waistInches") ? " abf-waistInches-error" : ""
                      }`}
                      onChange={(e) => updateField("waistInches", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      in
                    </span>
                  </div>
                  {fieldError("waistInches") && (
                    <p className="field__error" id="abf-waistInches-error" role="alert">
                      {fieldError("waistInches")}
                    </p>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="field">
                  <label title="Body weight in kilograms (32–230 kg)." htmlFor="abf-weightKg">
                    Weight (kg)
                  </label>
                  <span className="sr-only" id="abf-weightKg-hint">
                    Body weight in kilograms (32–230 kg).
                  </span>
                  <div className={`number-input${fieldError("weightKg") ? " has-error" : ""}`}>
                    <input
                      id="abf-weightKg"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.weightKg}
                      aria-invalid={fieldError("weightKg") ? true : undefined}
                      aria-describedby={`abf-weightKg-hint${
                        fieldError("weightKg") ? " abf-weightKg-error" : ""
                      }`}
                      onChange={(e) => updateField("weightKg", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      kg
                    </span>
                  </div>
                  {fieldError("weightKg") && (
                    <p className="field__error" id="abf-weightKg-error" role="alert">
                      {fieldError("weightKg")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label
                    title="Waist circumference measured at the navel in centimeters (45–205 cm)."
                    htmlFor="abf-waistCm"
                  >
                    Waist at navel (cm)
                  </label>
                  <span className="sr-only" id="abf-waistCm-hint">
                    Waist circumference measured at the navel in centimeters (45–205 cm).
                  </span>
                  <div className={`number-input${fieldError("waistCm") ? " has-error" : ""}`}>
                    <input
                      id="abf-waistCm"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.waistCm}
                      aria-invalid={fieldError("waistCm") ? true : undefined}
                      aria-describedby={`abf-waistCm-hint${
                        fieldError("waistCm") ? " abf-waistCm-error" : ""
                      }`}
                      onChange={(e) => updateField("waistCm", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      cm
                    </span>
                  </div>
                  {fieldError("waistCm") && (
                    <p className="field__error" id="abf-waistCm-error" role="alert">
                      {fieldError("waistCm")}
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
                <p className="answer-panel__label">ESTIMATED ARMY BODY FAT (AR 600-9 · JUNE 2023)</p>
                <p className="answer-panel__value">
                  {res.bodyFatPct.toFixed(1)}%{" "}
                  <span>
                    · {res.meetsStandard ? "Within standard" : "Exceeds standard"} (Max{" "}
                    {res.maxAllowablePct}%)
                  </span>
                </p>
                <p className="answer-panel__explanation">
                  Based on US Army Directive 2023-11 / AR 600-9 (effective June 2023) for{" "}
                  <strong>{res.ageGroupLabel}</strong>. Informational estimate only—official ABCP
                  assessments must be conducted by trained unit personnel.
                </p>
              </div>

              <p className="formula-caption">
                <span>Max allowable ({res.ageGroupLabel}):</span>
                {res.maxAllowablePct}% ({res.marginPct >= 0 ? `${res.marginPct.toFixed(1)}% below limit` : `${Math.abs(res.marginPct).toFixed(1)}% above limit`})
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Body fat mass</span>
                  <strong className="mortgage-stat__value">
                    {res.unitSystem === "us"
                      ? `${res.fatMassLbs.toFixed(1)} lbs`
                      : `${res.fatMassKg.toFixed(1)} kg`}
                  </strong>
                  <span className="mortgage-stat__sub">{res.bodyFatPct.toFixed(1)}% of weight</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Lean mass</span>
                  <strong className="mortgage-stat__value">
                    {res.unitSystem === "us"
                      ? `${res.leanMassLbs.toFixed(1)} lbs`
                      : `${res.leanMassKg.toFixed(1)} kg`}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {(100 - res.bodyFatPct).toFixed(1)}% of weight
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">AR 600-9 limit</span>
                  <strong className="mortgage-stat__value">{res.maxAllowablePct}%</strong>
                  <span className="mortgage-stat__sub">{res.ageGroupLabel}</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok
                  ? calculation.error
                  : "Enter valid age, weight, and waist measurements."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="mortgage-results">
          <div className="mortgage-schedule">
            <div className="mortgage-schedule__header">
              <h3>US Army AR 600-9 maximum allowable body fat standards</h3>
            </div>
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">Age group</th>
                    <th scope="col">Male max (%)</th>
                    <th scope="col">Female max (%)</th>
                  </tr>
                </thead>
                <tbody>
                  {AR_600_9_STANDARDS.map((row) => (
                    <tr
                      key={row.id}
                      style={
                        row.id === res.ageGroupId
                          ? { backgroundColor: "#edf7f1", fontWeight: 700 }
                          : undefined
                      }
                    >
                      <td>{row.ageGroup}</td>
                      <td>{row.maleMaxPct}%</td>
                      <td>{row.femaleMaxPct}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="mortgage-disclosure">
            Regulation note: Reflects the June 2023 Army Directive 2023-11 single-site waist
            circumference equation. Official Army Body Composition Program (ABCP) taping and
            exception rules (such as ACFT score exemptions) are governed by current HQDA policy.
          </p>
        </div>
      )}
    </section>
  );
}
