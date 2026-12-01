"use client";

import { useMemo, useState } from "react";
import {
  calculateBmr,
  type BiologicalSex,
  type BmrField,
  type BmrFormula,
  type BmrInput,
  type EnergyUnit,
  type UnitSystem,
} from "@/lib/calculators/bmr-calculator";

const INITIAL_INPUT: BmrInput = {
  unitSystem: "us",
  age: "30",
  sex: "male",
  heightFeet: "5",
  heightInches: "10",
  weightLbs: "170",
  heightCm: "178",
  weightKg: "77",
  formula: "mifflin",
  bodyFatPct: "20",
  energyUnit: "kcal",
};

export function BmrCalculator() {
  const [form, setForm] = useState<BmrInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateBmr(form), [form]);

  function updateField<K extends keyof BmrInput>(key: K, value: BmrInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: BmrField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="bmr-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HEALTH &amp; FITNESS · BASAL METABOLIC RATE</p>
          <h2 id="bmr-calculator-heading">Enter your body &amp; equation details</h2>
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
          <label title="Validated adult range: 15–100 years." htmlFor="bmr-age">Age (years)</label>
          <span className="sr-only" id="bmr-age-hint">
            Validated adult range: 15–100 years.
          </span>
          <div className={`number-input${fieldError("age") ? " has-error" : ""}`}>
            <input
              id="bmr-age"
              type="text"
              inputMode="decimal"
              maxLength={32}
              value={form.age}
              aria-invalid={fieldError("age") ? true : undefined}
              aria-describedby={`bmr-age-hint${fieldError("age") ? " bmr-age-error" : ""}`}
              onChange={(e) => updateField("age", e.target.value)}
            />
            <span className="number-input__suffix" aria-hidden="true">yrs</span>
          </div>
          {fieldError("age") && (
            <p className="field__error" id="bmr-age-error" role="alert">
              {fieldError("age")}
            </p>
          )}
        </div>

        <div className="field">
          <span
            id="bmr-sex-label"
            style={{ marginBottom: "4px", fontSize: "12px", fontWeight: 700 }}
          >
            Biological sex
          </span>
          <span className="sr-only">
            Used by Mifflin-St Jeor and Revised Harris-Benedict.
          </span>
          <div className="mode-picker" role="group" aria-labelledby="bmr-sex-label" style={{ marginBottom: 0 }}>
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
              <label title="Feet portion (3–8 ft)." htmlFor="bmr-heightFeet">Height (feet)</label>
              <span className="sr-only" id="bmr-heightFeet-hint">
                Feet portion (3–8 ft).
              </span>
              <div className={`number-input${fieldError("heightFeet") ? " has-error" : ""}`}>
                <input
                  id="bmr-heightFeet"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.heightFeet}
                  aria-invalid={fieldError("heightFeet") ? true : undefined}
                  aria-describedby={`bmr-heightFeet-hint${fieldError("heightFeet") ? " bmr-heightFeet-error" : ""}`}
                  onChange={(e) => updateField("heightFeet", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">ft</span>
              </div>
              {fieldError("heightFeet") && (
                <p className="field__error" id="bmr-heightFeet-error" role="alert">
                  {fieldError("heightFeet")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Remaining inches (0–11.9 in)." htmlFor="bmr-heightInches">Height (inches)</label>
              <span className="sr-only" id="bmr-heightInches-hint">
                Remaining inches (0–11.9 in).
              </span>
              <div className={`number-input${fieldError("heightInches") ? " has-error" : ""}`}>
                <input
                  id="bmr-heightInches"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.heightInches}
                  aria-invalid={fieldError("heightInches") ? true : undefined}
                  aria-describedby={`bmr-heightInches-hint${fieldError("heightInches") ? " bmr-heightInches-error" : ""}`}
                  onChange={(e) => updateField("heightInches", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">in</span>
              </div>
              {fieldError("heightInches") && (
                <p className="field__error" id="bmr-heightInches-error" role="alert">
                  {fieldError("heightInches")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Body weight in pounds (55–770 lbs)." htmlFor="bmr-weightLbs">Weight (lbs)</label>
              <span className="sr-only" id="bmr-weightLbs-hint">
                Body weight in pounds (55–770 lbs).
              </span>
              <div className={`number-input${fieldError("weightLbs") ? " has-error" : ""}`}>
                <input
                  id="bmr-weightLbs"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.weightLbs}
                  aria-invalid={fieldError("weightLbs") ? true : undefined}
                  aria-describedby={`bmr-weightLbs-hint${fieldError("weightLbs") ? " bmr-weightLbs-error" : ""}`}
                  onChange={(e) => updateField("weightLbs", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">lbs</span>
              </div>
              {fieldError("weightLbs") && (
                <p className="field__error" id="bmr-weightLbs-error" role="alert">
                  {fieldError("weightLbs")}
                </p>
              )}
            </div>
          </>
        ) : (
          <>
            <div className="field">
              <label title="Height in centimeters (90–250 cm)." htmlFor="bmr-heightCm">Height (cm)</label>
              <span className="sr-only" id="bmr-heightCm-hint">
                Height in centimeters (90–250 cm).
              </span>
              <div className={`number-input${fieldError("heightCm") ? " has-error" : ""}`}>
                <input
                  id="bmr-heightCm"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.heightCm}
                  aria-invalid={fieldError("heightCm") ? true : undefined}
                  aria-describedby={`bmr-heightCm-hint${fieldError("heightCm") ? " bmr-heightCm-error" : ""}`}
                  onChange={(e) => updateField("heightCm", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">cm</span>
              </div>
              {fieldError("heightCm") && (
                <p className="field__error" id="bmr-heightCm-error" role="alert">
                  {fieldError("heightCm")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Body weight in kilograms (25–350 kg)." htmlFor="bmr-weightKg">Weight (kg)</label>
              <span className="sr-only" id="bmr-weightKg-hint">
                Body weight in kilograms (25–350 kg).
              </span>
              <div className={`number-input${fieldError("weightKg") ? " has-error" : ""}`}>
                <input
                  id="bmr-weightKg"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.weightKg}
                  aria-invalid={fieldError("weightKg") ? true : undefined}
                  aria-describedby={`bmr-weightKg-hint${fieldError("weightKg") ? " bmr-weightKg-error" : ""}`}
                  onChange={(e) => updateField("weightKg", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">kg</span>
              </div>
              {fieldError("weightKg") && (
                <p className="field__error" id="bmr-weightKg-error" role="alert">
                  {fieldError("weightKg")}
                </p>
              )}
            </div>
          </>
        )}
      </div>

      <details className="mortgage-disclosure">
        <summary>Equation &amp; output units (Mifflin-St Jeor, Harris-Benedict, Katch-McArdle)</summary>
        <div className="mortgage-disclosure__body">
          <div className="input-grid">
            <div className="field">
              <label title="Mifflin-St Jeor is the standard default for healthy adults." htmlFor="bmr-formula">BMR equation</label>
              <span className="sr-only" id="bmr-formula-hint">
                Mifflin-St Jeor is the standard default for healthy adults.
              </span>
              <div className="number-input">
                <select
                  id="bmr-formula"
                  value={form.formula}
                  aria-describedby="bmr-formula-hint"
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
                id="bmr-energyUnit-label"
                style={{ marginBottom: "4px", fontSize: "12px", fontWeight: 700 }}
              >
                Result energy unit
              </span>
              <span className="sr-only">1 kcal = 4.184 kJ</span>
              <div
                className="mode-picker"
                role="group"
                aria-labelledby="bmr-energyUnit-label"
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
                <label title="Required for Katch-McArdle (3%–70%)." htmlFor="bmr-bodyFatPct">Body fat percentage (%)</label>
                <span className="sr-only" id="bmr-bodyFatPct-hint">
                  Required for Katch-McArdle (3%–70%).
                </span>
                <div className={`number-input${fieldError("bodyFatPct") ? " has-error" : ""}`}>
                  <input
                    id="bmr-bodyFatPct"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.bodyFatPct}
                    aria-invalid={fieldError("bodyFatPct") ? true : undefined}
                    aria-describedby={`bmr-bodyFatPct-hint${fieldError("bodyFatPct") ? " bmr-bodyFatPct-error" : ""}`}
                    onChange={(e) => updateField("bodyFatPct", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("bodyFatPct") && (
                  <p className="field__error" id="bmr-bodyFatPct-error" role="alert">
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
                <p className="answer-panel__label">ESTIMATED BASAL METABOLIC RATE (BMR)</p>
                <p className="answer-panel__value">
                  {res.displayValue.toLocaleString("en-US")} <span>{res.unitLabel}</span>
                </p>
                <p className="answer-panel__explanation">
                  Estimated using {res.formulaLabel}. This is the energy your body uses at complete rest
                  for breathing, circulation, and cellular maintenance. Population estimate only—not a
                  medical diagnosis.
                </p>
              </div>
              <p className="formula-caption">
                <span>Equation:</span>
                {res.equationSummary} ({res.citation})
              </p>
              <div className="calculator-workbench__stats">
                {res.activityTable
                  .filter((row) => ["sedentary", "light", "moderate", "active"].includes(row.id))
                  .map((row) => (
                    <div className="mortgage-stat" key={row.id}>
                      <span className="mortgage-stat__label">{row.shortLabel}</span>
                      <strong className="mortgage-stat__value">
                        {row.displayValue.toLocaleString("en-US")} {res.unitLabel}
                      </strong>
                      <span className="mortgage-stat__sub">{row.multiplier}× BMR</span>
                    </div>
                  ))}
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid measurements to estimate BMR."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="mortgage-results">
          <div className="mortgage-schedule">
            <div className="mortgage-schedule__header">
              <h3>Daily calorie needs by activity level</h3>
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
                      <td>{row.shortLabel} — {row.description}</td>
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
