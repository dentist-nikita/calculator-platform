"use client";

import { useMemo, useState } from "react";
import {
  ACTIVITY_LEVELS,
  calculateTdee,
  type ActivityLevelId,
  type BiologicalSex,
  type BmrFormula,
  type EnergyUnit,
  type TdeeField,
  type TdeeInput,
  type UnitSystem,
} from "@/lib/calculators/tdee-calculator";

const INITIAL_INPUT: TdeeInput = {
  unitSystem: "us",
  age: "30",
  sex: "male",
  heightFeet: "5",
  heightInches: "10",
  weightLbs: "170",
  heightCm: "178",
  weightKg: "77",
  activityLevel: "moderate",
  formula: "mifflin",
  bodyFatPct: "20",
  energyUnit: "kcal",
};

export function TdeeCalculator() {
  const [form, setForm] = useState<TdeeInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateTdee(form), [form]);

  function updateField<K extends keyof TdeeInput>(key: K, value: TdeeInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: TdeeField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="tdee-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HEALTH &amp; FITNESS · TOTAL DAILY ENERGY EXPENDITURE</p>
          <h2 id="tdee-calculator-heading">Enter your body &amp; activity details</h2>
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
            <div className="field">
              <label title="Validated adult range: 15–100 years." htmlFor="tdee-age">
                Age (years)
              </label>
              <span className="sr-only" id="tdee-age-hint">
                Validated adult range: 15–100 years.
              </span>
              <div className={`number-input${fieldError("age") ? " has-error" : ""}`}>
                <input
                  id="tdee-age"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.age}
                  aria-invalid={fieldError("age") ? true : undefined}
                  aria-describedby={`tdee-age-hint${fieldError("age") ? " tdee-age-error" : ""}`}
                  onChange={(e) => updateField("age", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yrs</span>
              </div>
              {fieldError("age") && (
                <p className="field__error" id="tdee-age-error" role="alert">
                  {fieldError("age")}
                </p>
              )}
            </div>

            <div className="field">
              <span
                id="tdee-sex-label"
                style={{ marginBottom: "4px", fontSize: "12px", fontWeight: 700 }}
              >
                Biological sex
              </span>
              <span className="sr-only">
                Used by Mifflin-St Jeor and Revised Harris-Benedict equations.
              </span>
              <div
                className="mode-picker"
                role="group"
                aria-labelledby="tdee-sex-label"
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

            {form.unitSystem === "us" ? (
              <>
                <div className="field">
                  <label title="Feet portion (3–8 ft)." htmlFor="tdee-heightFeet">
                    Height (feet)
                  </label>
                  <span className="sr-only" id="tdee-heightFeet-hint">
                    Feet portion (3–8 ft).
                  </span>
                  <div className={`number-input${fieldError("heightFeet") ? " has-error" : ""}`}>
                    <input
                      id="tdee-heightFeet"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.heightFeet}
                      aria-invalid={fieldError("heightFeet") ? true : undefined}
                      aria-describedby={`tdee-heightFeet-hint${fieldError("heightFeet") ? " tdee-heightFeet-error" : ""}`}
                      onChange={(e) => updateField("heightFeet", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">ft</span>
                  </div>
                  {fieldError("heightFeet") && (
                    <p className="field__error" id="tdee-heightFeet-error" role="alert">
                      {fieldError("heightFeet")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Remaining inches (0–11.9 in)." htmlFor="tdee-heightInches">
                    Height (inches)
                  </label>
                  <span className="sr-only" id="tdee-heightInches-hint">
                    Remaining inches (0–11.9 in).
                  </span>
                  <div className={`number-input${fieldError("heightInches") ? " has-error" : ""}`}>
                    <input
                      id="tdee-heightInches"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.heightInches}
                      aria-invalid={fieldError("heightInches") ? true : undefined}
                      aria-describedby={`tdee-heightInches-hint${fieldError("heightInches") ? " tdee-heightInches-error" : ""}`}
                      onChange={(e) => updateField("heightInches", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">in</span>
                  </div>
                  {fieldError("heightInches") && (
                    <p className="field__error" id="tdee-heightInches-error" role="alert">
                      {fieldError("heightInches")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Body weight in pounds (55–770 lbs)." htmlFor="tdee-weightLbs">
                    Weight (lbs)
                  </label>
                  <span className="sr-only" id="tdee-weightLbs-hint">
                    Body weight in pounds (55–770 lbs).
                  </span>
                  <div className={`number-input${fieldError("weightLbs") ? " has-error" : ""}`}>
                    <input
                      id="tdee-weightLbs"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.weightLbs}
                      aria-invalid={fieldError("weightLbs") ? true : undefined}
                      aria-describedby={`tdee-weightLbs-hint${fieldError("weightLbs") ? " tdee-weightLbs-error" : ""}`}
                      onChange={(e) => updateField("weightLbs", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">lbs</span>
                  </div>
                  {fieldError("weightLbs") && (
                    <p className="field__error" id="tdee-weightLbs-error" role="alert">
                      {fieldError("weightLbs")}
                    </p>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="field">
                  <label title="Height in centimeters (90–250 cm)." htmlFor="tdee-heightCm">
                    Height (cm)
                  </label>
                  <span className="sr-only" id="tdee-heightCm-hint">
                    Height in centimeters (90–250 cm).
                  </span>
                  <div className={`number-input${fieldError("heightCm") ? " has-error" : ""}`}>
                    <input
                      id="tdee-heightCm"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.heightCm}
                      aria-invalid={fieldError("heightCm") ? true : undefined}
                      aria-describedby={`tdee-heightCm-hint${fieldError("heightCm") ? " tdee-heightCm-error" : ""}`}
                      onChange={(e) => updateField("heightCm", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">cm</span>
                  </div>
                  {fieldError("heightCm") && (
                    <p className="field__error" id="tdee-heightCm-error" role="alert">
                      {fieldError("heightCm")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Body weight in kilograms (25–350 kg)." htmlFor="tdee-weightKg">
                    Weight (kg)
                  </label>
                  <span className="sr-only" id="tdee-weightKg-hint">
                    Body weight in kilograms (25–350 kg).
                  </span>
                  <div className={`number-input${fieldError("weightKg") ? " has-error" : ""}`}>
                    <input
                      id="tdee-weightKg"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.weightKg}
                      aria-invalid={fieldError("weightKg") ? true : undefined}
                      aria-describedby={`tdee-weightKg-hint${fieldError("weightKg") ? " tdee-weightKg-error" : ""}`}
                      onChange={(e) => updateField("weightKg", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">kg</span>
                  </div>
                  {fieldError("weightKg") && (
                    <p className="field__error" id="tdee-weightKg-error" role="alert">
                      {fieldError("weightKg")}
                    </p>
                  )}
                </div>
              </>
            )}

            <div className="field" style={{ gridColumn: "1 / -1" }}>
              <label
                title="Physical activity level (PAL) multiplier applied to your BMR."
                htmlFor="tdee-activityLevel"
              >
                Activity level
              </label>
              <span className="sr-only" id="tdee-activityLevel-hint">
                Physical activity level multiplier applied to your BMR.
              </span>
              <div className="number-input">
                <select
                  id="tdee-activityLevel"
                  value={form.activityLevel}
                  aria-describedby="tdee-activityLevel-hint"
                  onChange={(e) => updateField("activityLevel", e.target.value as ActivityLevelId)}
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
                  {ACTIVITY_LEVELS.map((level) => (
                    <option key={level.id} value={level.id}>
                      {level.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <details className="mortgage-disclosure">
            <summary>Equation &amp; output units (Mifflin-St Jeor, Harris-Benedict, Katch-McArdle)</summary>
            <div className="mortgage-disclosure__body">
              <div className="input-grid">
                <div className="field">
                  <label
                    title="Mifflin-St Jeor is the standard default for healthy adults."
                    htmlFor="tdee-formula"
                  >
                    BMR equation
                  </label>
                  <span className="sr-only" id="tdee-formula-hint">
                    Mifflin-St Jeor is the standard default for healthy adults.
                  </span>
                  <div className="number-input">
                    <select
                      id="tdee-formula"
                      value={form.formula}
                      aria-describedby="tdee-formula-hint"
                      onChange={(e) => updateField("formula", e.target.value as BmrFormula)}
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
                      <option value="mifflin">Mifflin-St Jeor (1990 — Default)</option>
                      <option value="harris">Revised Harris-Benedict (1984)</option>
                      <option value="katch">Katch-McArdle (requires body fat %)</option>
                    </select>
                  </div>
                </div>

                <div className="field">
                  <span
                    id="tdee-energyUnit-label"
                    style={{ marginBottom: "4px", fontSize: "12px", fontWeight: 700 }}
                  >
                    Result energy unit
                  </span>
                  <span className="sr-only">1 kcal = 4.184 kJ</span>
                  <div
                    className="mode-picker"
                    role="group"
                    aria-labelledby="tdee-energyUnit-label"
                    style={{ marginBottom: 0 }}
                  >
                    {(
                      [
                        { id: "kcal", label: "Calories (kcal)" },
                        { id: "kj", label: "Kilojoules (kJ)" },
                      ] as Array<{ id: EnergyUnit; label: string }>
                    ).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className={`mode-picker__button${form.energyUnit === item.id ? " is-active" : ""}`}
                        aria-pressed={form.energyUnit === item.id}
                        onClick={() => updateField("energyUnit", item.id)}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                {form.formula === "katch" && (
                  <div className="field">
                    <label
                      title="Required for Katch-McArdle (3%–70%)."
                      htmlFor="tdee-bodyFatPct"
                    >
                      Body fat percentage (%)
                    </label>
                    <span className="sr-only" id="tdee-bodyFatPct-hint">
                      Required for Katch-McArdle (3%–70%).
                    </span>
                    <div className={`number-input${fieldError("bodyFatPct") ? " has-error" : ""}`}>
                      <input
                        id="tdee-bodyFatPct"
                        type="text"
                        inputMode="decimal"
                        maxLength={32}
                        value={form.bodyFatPct}
                        aria-invalid={fieldError("bodyFatPct") ? true : undefined}
                        aria-describedby={`tdee-bodyFatPct-hint${fieldError("bodyFatPct") ? " tdee-bodyFatPct-error" : ""}`}
                        onChange={(e) => updateField("bodyFatPct", e.target.value)}
                      />
                      <span className="number-input__suffix" aria-hidden="true">%</span>
                    </div>
                    {fieldError("bodyFatPct") && (
                      <p className="field__error" id="tdee-bodyFatPct-error" role="alert">
                        {fieldError("bodyFatPct")}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </details>
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div
                className="answer-panel answer-panel--success"
                aria-live="polite"
                aria-atomic="true"
              >
                <p className="answer-panel__label">ESTIMATED MAINTENANCE CALORIES (TDEE)</p>
                <p className="answer-panel__value">
                  {res.displayValue.toLocaleString("en-US")} <span>{res.unitLabel}</span>
                </p>
                <p className="answer-panel__explanation">
                  Estimated via {res.formulaLabel} ({res.bmrDisplayValue.toLocaleString("en-US")}{" "}
                  {res.unitLabel} BMR × {res.activityMultiplier}× {res.activityShortLabel}).
                  Population estimate only—not a medical diagnosis.
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula:</span>
                TDEE = BMR × {res.activityMultiplier} ({res.equationSummary})
              </p>
              <div className="calculator-workbench__stats">
                {res.goalEstimates
                  .filter((g) => ["cut", "mild-cut", "mild-bulk", "bulk"].includes(g.id))
                  .map((goal) => (
                    <div className="mortgage-stat" key={goal.id}>
                      <span className="mortgage-stat__label">{goal.label}</span>
                      <strong className="mortgage-stat__value">
                        {goal.displayValue.toLocaleString("en-US")} {res.unitLabel}
                      </strong>
                      <span className="mortgage-stat__sub">{goal.weeklyRate}</span>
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
                  : "Enter valid measurements to estimate TDEE."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="mortgage-results">
          <div className="mortgage-schedule">
            <div className="mortgage-schedule__header">
              <h3>TDEE across all activity levels</h3>
            </div>
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">Activity level</th>
                    <th scope="col">Multiplier</th>
                    <th scope="col">Daily energy ({res.unitLabel})</th>
                  </tr>
                </thead>
                <tbody>
                  {res.activityTable.map((row) => (
                    <tr key={row.id}>
                      <td>
                        {row.shortLabel} — {row.description}
                        {row.isSelected ? " (Selected)" : ""}
                      </td>
                      <td>{row.multiplier}×</td>
                      <td>{row.displayValue.toLocaleString("en-US")}</td>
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
