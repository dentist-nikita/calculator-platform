"use client";

import { useMemo, useState } from "react";
import {
  calculateCarbohydrates,
  type CarbohydrateField,
  type CarbohydrateInput,
  type UnitSystem,
} from "@/lib/calculators/carbohydrate-calculator";
import { TdeeNutrientFields } from "@/components/tdee-nutrient-fields";

const INITIAL_INPUT: CarbohydrateInput = {
  unitSystem: "us",
  age: "25",
  sex: "male",
  heightFeet: "5",
  heightInches: "10",
  weightLbs: "160",
  heightCm: "180",
  weightKg: "72",
  activityLevel: "light",
  weightGoal: "maintain",
  formula: "mifflin",
  bodyFatPct: "20",
};

export function CarbohydrateCalculator() {
  const [form, setForm] = useState<CarbohydrateInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateCarbohydrates(form), [form]);

  function updateField<K extends keyof CarbohydrateInput>(
    key: K,
    value: CarbohydrateInput[K],
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: CarbohydrateField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="carbohydrate-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HEALTH &amp; FITNESS · DAILY CARBOHYDRATES</p>
          <h2 id="carbohydrate-calculator-heading">Enter your body metrics &amp; activity</h2>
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
            className={`mode-pill${form.unitSystem === item.id ? " is-active" : ""}`}
            aria-pressed={form.unitSystem === item.id}
            onClick={() => updateField("unitSystem", item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <TdeeNutrientFields
            idPrefix="carb"
            form={form}
            onChange={updateField}
            fieldError={fieldError}
          />
        </div>

        <div className="calculator-workbench__result">
          <div
            className={`answer-panel${res ? " answer-panel--success" : ""}`}
            aria-live="polite"
            aria-atomic="true"
          >
            {res ? (
              <>
                <p className="answer-panel__eyebrow">IOM AMDR CARBOHYDRATE RANGE (45%–65%)</p>
                <div className="answer-panel__value">
                  {res.amdrMinGrams} – {res.amdrMaxGrams} g/day
                </div>
                <p className="answer-panel__sub">
                  Target energy: <strong>{res.targetCalories.toLocaleString("en-US")} kcal/day</strong>{" "}
                  ({res.goalLabel})
                </p>
              </>
            ) : (
              <>
                <p className="answer-panel__eyebrow">CHECK YOUR INPUT</p>
                <div className="answer-panel__value">—</div>
                <p className="answer-panel__sub">
                  {!calculation.ok ? calculation.error : "Enter valid measurements."}
                </p>
              </>
            )}
          </div>

          {res && (
            <>
              <p className="formula-caption">
                {res.formulaLabel} · {res.activityLabel} · 4 kcal/g carbohydrates
              </p>

              <div className="mortgage-summary-grid">
                <div className="mortgage-stat">
                  <span>IOM RDA Minimum</span>
                  <strong>{res.rdaMinGrams} g/day</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Dietary Fiber Target</span>
                  <strong>{res.fiberTargetGrams} g/day</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Added Sugar Cap (&lt;10%)</span>
                  <strong>{res.addedSugarLimitGrams} g/day</strong>
                </div>
              </div>
            </>
          )}

          <p className="mortgage-disclosure">
            <strong>Nutrition note:</strong> Estimates follow IOM Dietary Reference Intakes (AMDR
            45%–65%, RDA 130 g/day) and are not individualized medical nutrition therapy.
            {res?.belowSafetyFloor
              ? " Note: Calculated target is below 1,200 kcal/day; consult a clinician before very low-calorie diets."
              : ""}
          </p>
        </div>
      </div>

      {res && (
        <div className="table-scroll" aria-label="Carbohydrate intake targets by percentage">
          <table className="schedule-table">
            <thead>
              <tr>
                <th>Carb Share</th>
                <th>Grams / Day</th>
                <th>Calories / Day</th>
                <th>Typical Use</th>
              </tr>
            </thead>
            <tbody>
              {res.tiers.map((tier) => (
                <tr key={tier.id}>
                  <td>{tier.label}</td>
                  <td>
                    <strong>{tier.gramsPerDay} g</strong>
                  </td>
                  <td>{tier.kcalPerDay.toLocaleString("en-US")} kcal</td>
                  <td>{tier.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
