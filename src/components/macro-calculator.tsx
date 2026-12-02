"use client";

import { useMemo, useState } from "react";
import {
  ACTIVITY_LEVELS,
  calculateMacros,
  MACRO_PRESETS,
  WEIGHT_GOALS,
  type ActivityLevelId,
  type BiologicalSex,
  type BmrFormula,
  type MacroField,
  type MacroInput,
  type MacroPresetId,
  type UnitSystem,
  type WeightGoalId,
} from "@/lib/calculators/macro-calculator";

const INITIAL_INPUT: MacroInput = {
  unitSystem: "us",
  age: "30",
  sex: "male",
  heightFeet: "5",
  heightInches: "10",
  weightLbs: "170",
  heightCm: "178",
  weightKg: "77",
  activityLevel: "moderate",
  weightGoal: "maintain",
  macroPreset: "balanced",
  proteinPct: "30",
  carbsPct: "40",
  fatPct: "30",
  formula: "mifflin",
  bodyFatPct: "20",
};

export function MacroCalculator() {
  const [form, setForm] = useState<MacroInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateMacros(form), [form]);

  function updateField<K extends keyof MacroInput>(key: K, value: MacroInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: MacroField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="macro-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HEALTH &amp; FITNESS · MACRONUTRIENT TARGETS</p>
          <h2 id="macro-calculator-heading">Enter your body, goal &amp; macro split</h2>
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
              <label title="Validated adult range: 15–100 years." htmlFor="macro-age">
                Age (years)
              </label>
              <span className="sr-only" id="macro-age-hint">
                Validated adult range: 15–100 years.
              </span>
              <div className={`number-input${fieldError("age") ? " has-error" : ""}`}>
                <input
                  id="macro-age"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.age}
                  aria-invalid={fieldError("age") ? true : undefined}
                  aria-describedby={`macro-age-hint${fieldError("age") ? " macro-age-error" : ""}`}
                  onChange={(e) => updateField("age", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">yrs</span>
              </div>
              {fieldError("age") && (
                <p className="field__error" id="macro-age-error" role="alert">
                  {fieldError("age")}
                </p>
              )}
            </div>

            <div className="field">
              <span
                id="macro-sex-label"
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
                aria-labelledby="macro-sex-label"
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
                  <label title="Feet portion (3–8 ft)." htmlFor="macro-heightFeet">
                    Height (feet)
                  </label>
                  <span className="sr-only" id="macro-heightFeet-hint">
                    Feet portion (3–8 ft).
                  </span>
                  <div className={`number-input${fieldError("heightFeet") ? " has-error" : ""}`}>
                    <input
                      id="macro-heightFeet"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.heightFeet}
                      aria-invalid={fieldError("heightFeet") ? true : undefined}
                      aria-describedby={`macro-heightFeet-hint${fieldError("heightFeet") ? " macro-heightFeet-error" : ""}`}
                      onChange={(e) => updateField("heightFeet", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">ft</span>
                  </div>
                  {fieldError("heightFeet") && (
                    <p className="field__error" id="macro-heightFeet-error" role="alert">
                      {fieldError("heightFeet")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Remaining inches (0–11.9 in)." htmlFor="macro-heightInches">
                    Height (inches)
                  </label>
                  <span className="sr-only" id="macro-heightInches-hint">
                    Remaining inches (0–11.9 in).
                  </span>
                  <div className={`number-input${fieldError("heightInches") ? " has-error" : ""}`}>
                    <input
                      id="macro-heightInches"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.heightInches}
                      aria-invalid={fieldError("heightInches") ? true : undefined}
                      aria-describedby={`macro-heightInches-hint${fieldError("heightInches") ? " macro-heightInches-error" : ""}`}
                      onChange={(e) => updateField("heightInches", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">in</span>
                  </div>
                  {fieldError("heightInches") && (
                    <p className="field__error" id="macro-heightInches-error" role="alert">
                      {fieldError("heightInches")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Body weight in pounds (55–770 lbs)." htmlFor="macro-weightLbs">
                    Weight (lbs)
                  </label>
                  <span className="sr-only" id="macro-weightLbs-hint">
                    Body weight in pounds (55–770 lbs).
                  </span>
                  <div className={`number-input${fieldError("weightLbs") ? " has-error" : ""}`}>
                    <input
                      id="macro-weightLbs"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.weightLbs}
                      aria-invalid={fieldError("weightLbs") ? true : undefined}
                      aria-describedby={`macro-weightLbs-hint${fieldError("weightLbs") ? " macro-weightLbs-error" : ""}`}
                      onChange={(e) => updateField("weightLbs", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">lbs</span>
                  </div>
                  {fieldError("weightLbs") && (
                    <p className="field__error" id="macro-weightLbs-error" role="alert">
                      {fieldError("weightLbs")}
                    </p>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="field">
                  <label title="Height in centimeters (90–250 cm)." htmlFor="macro-heightCm">
                    Height (cm)
                  </label>
                  <span className="sr-only" id="macro-heightCm-hint">
                    Height in centimeters (90–250 cm).
                  </span>
                  <div className={`number-input${fieldError("heightCm") ? " has-error" : ""}`}>
                    <input
                      id="macro-heightCm"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.heightCm}
                      aria-invalid={fieldError("heightCm") ? true : undefined}
                      aria-describedby={`macro-heightCm-hint${fieldError("heightCm") ? " macro-heightCm-error" : ""}`}
                      onChange={(e) => updateField("heightCm", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">cm</span>
                  </div>
                  {fieldError("heightCm") && (
                    <p className="field__error" id="macro-heightCm-error" role="alert">
                      {fieldError("heightCm")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Body weight in kilograms (25–350 kg)." htmlFor="macro-weightKg">
                    Weight (kg)
                  </label>
                  <span className="sr-only" id="macro-weightKg-hint">
                    Body weight in kilograms (25–350 kg).
                  </span>
                  <div className={`number-input${fieldError("weightKg") ? " has-error" : ""}`}>
                    <input
                      id="macro-weightKg"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.weightKg}
                      aria-invalid={fieldError("weightKg") ? true : undefined}
                      aria-describedby={`macro-weightKg-hint${fieldError("weightKg") ? " macro-weightKg-error" : ""}`}
                      onChange={(e) => updateField("weightKg", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">kg</span>
                  </div>
                  {fieldError("weightKg") && (
                    <p className="field__error" id="macro-weightKg-error" role="alert">
                      {fieldError("weightKg")}
                    </p>
                  )}
                </div>
              </>
            )}

            <div className="field">
              <label
                title="Physical activity level (PAL) multiplier applied to your BMR."
                htmlFor="macro-activityLevel"
              >
                Activity level
              </label>
              <span className="sr-only" id="macro-activityLevel-hint">
                Physical activity level multiplier applied to your BMR.
              </span>
              <div className="number-input">
                <select
                  id="macro-activityLevel"
                  value={form.activityLevel}
                  aria-describedby="macro-activityLevel-hint"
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

            <div className="field">
              <label
                title="Calorie adjustment applied to your maintenance TDEE."
                htmlFor="macro-weightGoal"
              >
                Weight goal
              </label>
              <span className="sr-only" id="macro-weightGoal-hint">
                Calorie adjustment applied to your maintenance TDEE.
              </span>
              <div className={`number-input${fieldError("weightGoal") ? " has-error" : ""}`}>
                <select
                  id="macro-weightGoal"
                  value={form.weightGoal}
                  aria-invalid={fieldError("weightGoal") ? true : undefined}
                  aria-describedby={`macro-weightGoal-hint${fieldError("weightGoal") ? " macro-weightGoal-error" : ""}`}
                  onChange={(e) => updateField("weightGoal", e.target.value as WeightGoalId)}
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
                  {WEIGHT_GOALS.map((goal) => (
                    <option key={goal.id} value={goal.id}>
                      {goal.label}
                    </option>
                  ))}
                </select>
              </div>
              {fieldError("weightGoal") && (
                <p className="field__error" id="macro-weightGoal-error" role="alert">
                  {fieldError("weightGoal")}
                </p>
              )}
            </div>

            <div className="field" style={{ gridColumn: "1 / -1" }}>
              <label
                title="Choose a preset ratio or switch to Custom to set your own percentages."
                htmlFor="macro-preset"
              >
                Macronutrient split
              </label>
              <span className="sr-only" id="macro-preset-hint">
                Choose Balanced, Low-Carb, High-Protein, or Custom percentages summing to 100%.
              </span>
              <div className="number-input">
                <select
                  id="macro-preset"
                  value={form.macroPreset}
                  aria-describedby="macro-preset-hint"
                  onChange={(e) => updateField("macroPreset", e.target.value as MacroPresetId)}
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
                  {MACRO_PRESETS.map((preset) => (
                    <option key={preset.id} value={preset.id}>
                      {preset.label}
                    </option>
                  ))}
                  <option value="custom">Custom percentages (must total 100%)</option>
                </select>
              </div>
            </div>

            {form.macroPreset === "custom" && (
              <>
                <div className="field">
                  <label title="Share of daily calories from protein (4 kcal/g)." htmlFor="macro-proteinPct">
                    Protein (%)
                  </label>
                  <span className="sr-only" id="macro-proteinPct-hint">
                    Share of daily calories from protein, 0% to 100%.
                  </span>
                  <div className={`number-input${fieldError("proteinPct") ? " has-error" : ""}`}>
                    <input
                      id="macro-proteinPct"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.proteinPct}
                      aria-invalid={fieldError("proteinPct") ? true : undefined}
                      aria-describedby={`macro-proteinPct-hint${fieldError("proteinPct") ? " macro-proteinPct-error" : ""}`}
                      onChange={(e) => updateField("proteinPct", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">%</span>
                  </div>
                  {fieldError("proteinPct") && (
                    <p className="field__error" id="macro-proteinPct-error" role="alert">
                      {fieldError("proteinPct")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Share of daily calories from carbohydrates (4 kcal/g)." htmlFor="macro-carbsPct">
                    Carbs (%)
                  </label>
                  <span className="sr-only" id="macro-carbsPct-hint">
                    Share of daily calories from carbohydrates, 0% to 100%.
                  </span>
                  <div className={`number-input${fieldError("carbsPct") ? " has-error" : ""}`}>
                    <input
                      id="macro-carbsPct"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.carbsPct}
                      aria-invalid={fieldError("carbsPct") ? true : undefined}
                      aria-describedby={`macro-carbsPct-hint${fieldError("carbsPct") ? " macro-carbsPct-error" : ""}`}
                      onChange={(e) => updateField("carbsPct", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">%</span>
                  </div>
                  {fieldError("carbsPct") && (
                    <p className="field__error" id="macro-carbsPct-error" role="alert">
                      {fieldError("carbsPct")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Share of daily calories from fat (9 kcal/g). All three must sum to 100%." htmlFor="macro-fatPct">
                    Fat (%)
                  </label>
                  <span className="sr-only" id="macro-fatPct-hint">
                    Share of daily calories from fat, 0% to 100%. Protein, carbs, and fat must sum to 100%.
                  </span>
                  <div className={`number-input${fieldError("fatPct") ? " has-error" : ""}`}>
                    <input
                      id="macro-fatPct"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.fatPct}
                      aria-invalid={fieldError("fatPct") ? true : undefined}
                      aria-describedby={`macro-fatPct-hint${fieldError("fatPct") ? " macro-fatPct-error" : ""}`}
                      onChange={(e) => updateField("fatPct", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">%</span>
                  </div>
                  {fieldError("fatPct") && (
                    <p className="field__error" id="macro-fatPct-error" role="alert">
                      {fieldError("fatPct")}
                    </p>
                  )}
                </div>
              </>
            )}
          </div>

          <details className="mortgage-disclosure">
            <summary>BMR equation options (Mifflin-St Jeor, Harris-Benedict, Katch-McArdle)</summary>
            <div className="mortgage-disclosure__body">
              <div className="input-grid">
                <div className="field">
                  <label
                    title="Mifflin-St Jeor is the standard default for healthy adults."
                    htmlFor="macro-formula"
                  >
                    BMR equation
                  </label>
                  <span className="sr-only" id="macro-formula-hint">
                    Mifflin-St Jeor is the standard default for healthy adults.
                  </span>
                  <div className="number-input">
                    <select
                      id="macro-formula"
                      value={form.formula}
                      aria-describedby="macro-formula-hint"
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

                {form.formula === "katch" && (
                  <div className="field">
                    <label
                      title="Required for Katch-McArdle (3%–70%)."
                      htmlFor="macro-bodyFatPct"
                    >
                      Body fat percentage (%)
                    </label>
                    <span className="sr-only" id="macro-bodyFatPct-hint">
                      Required for Katch-McArdle (3%–70%).
                    </span>
                    <div className={`number-input${fieldError("bodyFatPct") ? " has-error" : ""}`}>
                      <input
                        id="macro-bodyFatPct"
                        type="text"
                        inputMode="decimal"
                        maxLength={32}
                        value={form.bodyFatPct}
                        aria-invalid={fieldError("bodyFatPct") ? true : undefined}
                        aria-describedby={`macro-bodyFatPct-hint${fieldError("bodyFatPct") ? " macro-bodyFatPct-error" : ""}`}
                        onChange={(e) => updateField("bodyFatPct", e.target.value)}
                      />
                      <span className="number-input__suffix" aria-hidden="true">%</span>
                    </div>
                    {fieldError("bodyFatPct") && (
                      <p className="field__error" id="macro-bodyFatPct-error" role="alert">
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
                <p className="answer-panel__label">DAILY CALORIE &amp; MACRO TARGET</p>
                <p className="answer-panel__value">
                  {res.targetCalories.toLocaleString("en-US")} <span>kcal/day</span>
                </p>
                <p className="answer-panel__explanation">
                  {res.macros.proteinGrams}g protein · {res.macros.carbsGrams}g carbs ·{" "}
                  {res.macros.fatGrams}g fat ({res.macroPresetLabel}).{" "}
                  {res.belowMinimumCaution
                    ? "Note: targets below 1,200 kcal/day should be reviewed with a clinician or registered dietitian. "
                    : ""}
                  Population estimate only—not medical advice.
                </p>
              </div>
              <p className="formula-caption">
                <span>Atwater factors:</span>
                Protein 4 kcal/g · Carbs 4 kcal/g · Fat 9 kcal/g (TDEE:{" "}
                {res.tdeeKcal.toLocaleString("en-US")} kcal/day)
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Protein ({res.macros.proteinPct}%)</span>
                  <strong className="mortgage-stat__value">
                    {res.macros.proteinGrams.toLocaleString("en-US")} g/day
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.macros.proteinCalories.toLocaleString("en-US")} kcal
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Carbs ({res.macros.carbsPct}%)</span>
                  <strong className="mortgage-stat__value">
                    {res.macros.carbsGrams.toLocaleString("en-US")} g/day
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.macros.carbsCalories.toLocaleString("en-US")} kcal
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Fat ({res.macros.fatPct}%)</span>
                  <strong className="mortgage-stat__value">
                    {res.macros.fatGrams.toLocaleString("en-US")} g/day
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.macros.fatCalories.toLocaleString("en-US")} kcal
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Maintenance TDEE</span>
                  <strong className="mortgage-stat__value">
                    {res.tdeeKcal.toLocaleString("en-US")} kcal
                  </strong>
                  <span className="mortgage-stat__sub">{res.goalLabel}</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok
                  ? calculation.error
                  : "Enter valid measurements to estimate daily macros."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="mortgage-results">
          <div className="mortgage-schedule">
            <div className="mortgage-schedule__header">
              <h3>Macro split comparison at {res.targetCalories.toLocaleString("en-US")} kcal/day</h3>
            </div>
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">Split</th>
                    <th scope="col">Protein</th>
                    <th scope="col">Carbohydrates</th>
                    <th scope="col">Fat</th>
                  </tr>
                </thead>
                <tbody>
                  {res.presetComparison.map((row) => (
                    <tr key={row.id}>
                      <td>
                        {row.label}
                        {row.isSelected ? " (Selected)" : ""}
                      </td>
                      <td>
                        {row.proteinGrams} g ({row.proteinCalories} kcal)
                      </td>
                      <td>
                        {row.carbsGrams} g ({row.carbsCalories} kcal)
                      </td>
                      <td>
                        {row.fatGrams} g ({row.fatCalories} kcal)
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
