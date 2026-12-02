"use client";

import { useMemo, useState } from "react";
import {
  calculateFatIntake,
  type FatIntakeField,
  type FatIntakeInput,
  type UnitSystem,
} from "@/lib/calculators/fat-intake-calculator";
import { TdeeNutrientFields } from "@/components/tdee-nutrient-fields";

const INITIAL_INPUT: FatIntakeInput = {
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

export function FatIntakeCalculator() {
  const [form, setForm] = useState<FatIntakeInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateFatIntake(form), [form]);

  function updateField<K extends keyof FatIntakeInput>(key: K, value: FatIntakeInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: FatIntakeField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="fat-intake-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HEALTH &amp; FITNESS · DIETARY FAT INTAKE</p>
          <h2 id="fat-intake-calculator-heading">Enter your body metrics &amp; activity</h2>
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
            idPrefix="fat"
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
                <p className="answer-panel__eyebrow">IOM AMDR TOTAL FAT RANGE (20%–35%)</p>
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
                {res.formulaLabel} · {res.activityLabel} · 9 kcal/g dietary fat
              </p>

              <div className="mortgage-summary-grid">
                <div className="mortgage-stat">
                  <span>USDA Sat. Fat Cap (&lt;10%)</span>
                  <strong>{res.saturatedLimit10Grams} g/day</strong>
                </div>
                <div className="mortgage-stat">
                  <span>AHA Sat. Fat Target (&lt;6%)</span>
                  <strong>{res.saturatedTargetAha6Grams} g/day</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Maintenance TDEE</span>
                  <strong>{res.tdeeKcal.toLocaleString("en-US")} kcal</strong>
                </div>
              </div>
            </>
          )}

          <p className="mortgage-disclosure">
            <strong>Nutrition note:</strong> Estimates follow IOM AMDR (20%–35% of calories from
            fat), USDA Dietary Guidelines (&lt;10% saturated fat), and AHA (&lt;6% saturated fat)
            for general adult guidance.
          </p>
        </div>
      </div>

      {res && (
        <div className="table-scroll" aria-label="Daily fat intake targets by percentage">
          <table className="schedule-table">
            <thead>
              <tr>
                <th>Fat Share</th>
                <th>Total Fat / Day</th>
                <th>Calories / Day</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {res.tiers.map((tier) => (
                <tr key={tier.id}>
                  <td>{tier.label}</td>
                  <td>
                    <strong>{tier.totalFatGrams} g</strong>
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
