"use client";

import { useMemo, useState } from "react";
import {
  ACTIVITY_LEVELS,
  type ActivityLevelId,
  type BiologicalSex,
  type BmrFormula,
  type EnergyUnit,
  type UnitSystem,
} from "@/lib/calculators/bmr-calculator";
import {
  calculateCalories,
  type CalorieField,
  type CalorieInput,
} from "@/lib/calculators/calorie-calculator";

const INITIAL_INPUT: CalorieInput = {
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

export function CalorieCalculator() {
  const [form, setForm] = useState<CalorieInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateCalories(form), [form]);

  function updateField<K extends keyof CalorieInput>(key: K, value: CalorieInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: CalorieField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="calorie-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HEALTH &amp; FITNESS · DAILY CALORIE NEEDS</p>
          <h2 id="calorie-calculator-heading">Enter your profile &amp; activity level</h2>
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
          <label title="Validated adult range: 15–100 years." htmlFor="cal-age">Age (years)</label>
          <span className="sr-only" id="cal-age-hint">
            Validated adult range: 15–100 years.
          </span>
          <div className={`number-input${fieldError("age") ? " has-error" : ""}`}>
            <input
              id="cal-age"
              type="text"
              inputMode="decimal"
              maxLength={32}
              value={form.age}
              aria-invalid={fieldError("age") ? true : undefined}
              aria-describedby={`cal-age-hint${fieldError("age") ? " cal-age-error" : ""}`}
              onChange={(e) => updateField("age", e.target.value)}
            />
            <span className="number-input__suffix" aria-hidden="true">yrs</span>
          </div>
          {fieldError("age") && (
            <p className="field__error" id="cal-age-error" role="alert">
              {fieldError("age")}
            </p>
          )}
        </div>

        <div className="field">
          <span
            id="cal-sex-label"
            style={{ marginBottom: "4px", fontSize: "12px", fontWeight: 700 }}
          >
            Biological sex
          </span>
          <span className="sr-only">
            Used by Mifflin-St Jeor and Revised Harris-Benedict.
          </span>
          <div
            className="mode-picker"
            role="group"
            aria-labelledby="cal-sex-label"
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
              <label title="Feet portion (3–8 ft)." htmlFor="cal-heightFeet">Height (feet)</label>
              <span className="sr-only" id="cal-heightFeet-hint">
                Feet portion (3–8 ft).
              </span>
              <div className={`number-input${fieldError("heightFeet") ? " has-error" : ""}`}>
                <input
                  id="cal-heightFeet"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.heightFeet}
                  aria-invalid={fieldError("heightFeet") ? true : undefined}
                  aria-describedby={`cal-heightFeet-hint${fieldError("heightFeet") ? " cal-heightFeet-error" : ""}`}
                  onChange={(e) => updateField("heightFeet", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">ft</span>
              </div>
              {fieldError("heightFeet") && (
                <p className="field__error" id="cal-heightFeet-error" role="alert">
                  {fieldError("heightFeet")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Remaining inches (0–11.9 in)." htmlFor="cal-heightInches">Height (inches)</label>
              <span className="sr-only" id="cal-heightInches-hint">
                Remaining inches (0–11.9 in).
              </span>
              <div className={`number-input${fieldError("heightInches") ? " has-error" : ""}`}>
                <input
                  id="cal-heightInches"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.heightInches}
                  aria-invalid={fieldError("heightInches") ? true : undefined}
                  aria-describedby={`cal-heightInches-hint${fieldError("heightInches") ? " cal-heightInches-error" : ""}`}
                  onChange={(e) => updateField("heightInches", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">in</span>
              </div>
              {fieldError("heightInches") && (
                <p className="field__error" id="cal-heightInches-error" role="alert">
                  {fieldError("heightInches")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Body weight in pounds (55–770 lbs)." htmlFor="cal-weightLbs">Weight (lbs)</label>
              <span className="sr-only" id="cal-weightLbs-hint">
                Body weight in pounds (55–770 lbs).
              </span>
              <div className={`number-input${fieldError("weightLbs") ? " has-error" : ""}`}>
                <input
                  id="cal-weightLbs"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.weightLbs}
                  aria-invalid={fieldError("weightLbs") ? true : undefined}
                  aria-describedby={`cal-weightLbs-hint${fieldError("weightLbs") ? " cal-weightLbs-error" : ""}`}
                  onChange={(e) => updateField("weightLbs", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">lbs</span>
              </div>
              {fieldError("weightLbs") && (
                <p className="field__error" id="cal-weightLbs-error" role="alert">
                  {fieldError("weightLbs")}
                </p>
              )}
            </div>
          </>
        ) : (
          <>
            <div className="field">
              <label title="Height in centimeters (90–250 cm)." htmlFor="cal-heightCm">Height (cm)</label>
              <span className="sr-only" id="cal-heightCm-hint">
                Height in centimeters (90–250 cm).
              </span>
              <div className={`number-input${fieldError("heightCm") ? " has-error" : ""}`}>
                <input
                  id="cal-heightCm"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.heightCm}
                  aria-invalid={fieldError("heightCm") ? true : undefined}
                  aria-describedby={`cal-heightCm-hint${fieldError("heightCm") ? " cal-heightCm-error" : ""}`}
                  onChange={(e) => updateField("heightCm", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">cm</span>
              </div>
              {fieldError("heightCm") && (
                <p className="field__error" id="cal-heightCm-error" role="alert">
                  {fieldError("heightCm")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Body weight in kilograms (25–350 kg)." htmlFor="cal-weightKg">Weight (kg)</label>
              <span className="sr-only" id="cal-weightKg-hint">
                Body weight in kilograms (25–350 kg).
              </span>
              <div className={`number-input${fieldError("weightKg") ? " has-error" : ""}`}>
                <input
                  id="cal-weightKg"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.weightKg}
                  aria-invalid={fieldError("weightKg") ? true : undefined}
                  aria-describedby={`cal-weightKg-hint${fieldError("weightKg") ? " cal-weightKg-error" : ""}`}
                  onChange={(e) => updateField("weightKg", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">kg</span>
              </div>
              {fieldError("weightKg") && (
                <p className="field__error" id="cal-weightKg-error" role="alert">
                  {fieldError("weightKg")}
                </p>
              )}
            </div>
          </>
        )}

        <div className="field">
          <label title="Multiplies BMR to estimate Total Daily Energy Expenditure." htmlFor="cal-activityLevel">Activity level</label>
          <span className="sr-only" id="cal-activityLevel-hint">
            Multiplies BMR to estimate Total Daily Energy Expenditure.
          </span>
          <div className="number-input">
            <select
              id="cal-activityLevel"
              value={form.activityLevel}
              aria-describedby="cal-activityLevel-hint"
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
              <label title="Mifflin-St Jeor is the standard default for healthy adults." htmlFor="cal-formula">BMR equation</label>
              <span className="sr-only" id="cal-formula-hint">
                Mifflin-St Jeor is the standard default for healthy adults.
              </span>
              <div className="number-input">
                <select
                  id="cal-formula"
                  value={form.formula}
                  aria-describedby="cal-formula-hint"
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
                id="cal-energyUnit-label"
                style={{ marginBottom: "4px", fontSize: "12px", fontWeight: 700 }}
              >
                Result energy unit
              </span>
              <span className="sr-only">1 kcal = 4.184 kJ</span>
              <div
                className="mode-picker"
                role="group"
                aria-labelledby="cal-energyUnit-label"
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
                <label title="Required for Katch-McArdle (3%–70%)." htmlFor="cal-bodyFatPct">Body fat percentage (%)</label>
                <span className="sr-only" id="cal-bodyFatPct-hint">
                  Required for Katch-McArdle (3%–70%).
                </span>
                <div className={`number-input${fieldError("bodyFatPct") ? " has-error" : ""}`}>
                  <input
                    id="cal-bodyFatPct"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.bodyFatPct}
                    aria-invalid={fieldError("bodyFatPct") ? true : undefined}
                    aria-describedby={`cal-bodyFatPct-hint${fieldError("bodyFatPct") ? " cal-bodyFatPct-error" : ""}`}
                    onChange={(e) => updateField("bodyFatPct", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("bodyFatPct") && (
                  <p className="field__error" id="cal-bodyFatPct-error" role="alert">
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
          <div
            className={`answer-panel${res ? " answer-panel--success" : ""}`}
            aria-live="polite"
          >
            {res ? (
              <>
                <p className="answer-panel__label">ESTIMATED MAINTENANCE CALORIES (TDEE)</p>
                <p className="answer-panel__value">
                  {res.maintenanceDisplay.toLocaleString("en-US")} <span>{res.unitLabel}</span>
                </p>
                <p className="answer-panel__explanation">
                  Based on {res.bmr.formulaLabel} BMR ({res.bmr.displayValue.toLocaleString("en-US")}{" "}
                  {res.unitLabel}) × {res.activityMultiplier} ({res.activityLabel}). General wellness
                  estimate only—not a medical prescription.
                </p>
              </>
            ) : (
              <>
                <p className="answer-panel__label">CHECK YOUR INPUT</p>
                <p className="answer-panel__explanation">
                  {!calculation.ok ? calculation.error : "Enter valid measurements to estimate calories."}
                </p>
              </>
            )}
          </div>

          {res && (
            <>
              <p className="formula-caption">
                <span>Equation:</span>
                {res.bmr.equationSummary} · Activity ×{res.activityMultiplier}
              </p>

              <div className="calculator-workbench__stats">
                {res.goals
                  .filter((g) => g.id !== "maintenance")
                  .slice(0, 4)
                  .map((goal) => (
                    <div key={goal.id} className="mortgage-stat">
                      <span className="mortgage-stat__label">{goal.label}</span>
                      <strong className="mortgage-stat__value">
                        {goal.displayValue.toLocaleString("en-US")} {res.unitLabel}
                      </strong>
                      <span className="mortgage-stat__sub">
                        {goal.weeklyRateLabel} ({goal.deltaKcal > 0 ? `+${goal.deltaKcal}` : goal.deltaKcal} kcal/day)
                      </span>
                    </div>
                  ))}
              </div>
            </>
          )}
        </div>
      </div>

      {res && res.belowMinimumThreshold && (
        <div className="mortgage-results">
          <p className="field__error" role="note" style={{ marginTop: 0 }}>
            Note: The moderate weight-loss estimate falls below {res.minimumThresholdKcal.toLocaleString("en-US")} kcal/day. Very low-calorie diets should only be undertaken with guidance from a physician or registered dietitian.
          </p>
        </div>
      )}
    </section>
  );
}
