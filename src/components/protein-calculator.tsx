"use client";

import { useMemo, useState } from "react";
import {
  calculateProtein,
  type ProteinField,
  type ProteinInput,
  type UnitSystem,
} from "@/lib/calculators/protein-calculator";
import { TdeeNutrientFields } from "@/components/tdee-nutrient-fields";

const INITIAL_INPUT: ProteinInput = {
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

export function ProteinCalculator() {
  const [form, setForm] = useState<ProteinInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateProtein(form), [form]);

  function updateField<K extends keyof ProteinInput>(key: K, value: ProteinInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: ProteinField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="protein-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HEALTH &amp; FITNESS · DAILY PROTEIN</p>
          <h2 id="protein-calculator-heading">Enter your body metrics &amp; activity</h2>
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
            idPrefix="pro"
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
                <p className="answer-panel__eyebrow">RECOMMENDED DAILY PROTEIN</p>
                <div className="answer-panel__value">
                  {res.recommendedMinGrams} – {res.recommendedMaxGrams} g/day
                </div>
                <p className="answer-panel__sub">
                  IOM RDA minimum: <strong>{res.rdaGrams} g/day</strong> (0.8 g/kg at{" "}
                  {res.weightKg.toFixed(1)} kg)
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
                {res.formulaLabel} · {res.activityLabel} · Target{" "}
                {res.targetCalories.toLocaleString("en-US")} kcal/day
              </p>

              <div className="mortgage-summary-grid">
                <div className="mortgage-stat">
                  <span>IOM AMDR (10%–35%)</span>
                  <strong>
                    {res.amdrMinGrams} – {res.amdrMaxGrams} g
                  </strong>
                </div>
                <div className="mortgage-stat">
                  <span>Across 3 Meals</span>
                  <strong>~{res.perMeal3Grams} g/meal</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Across 4 Meals</span>
                  <strong>~{res.perMeal4Grams} g/meal</strong>
                </div>
              </div>
            </>
          )}

          <p className="mortgage-disclosure">
            <strong>Nutrition note:</strong> Estimates combine IOM RDA/AMDR with ACSM/ISSN
            activity guidelines for healthy adults. Individuals with kidney disease should consult a
            physician or registered dietitian before increasing protein intake.
          </p>
        </div>
      </div>

      {res && (
        <div className="table-scroll" aria-label="Protein reference ranges by activity">
          <table className="schedule-table">
            <thead>
              <tr>
                <th>Guideline / Activity Tier</th>
                <th>g / kg Body Weight</th>
                <th>Daily Target</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {res.references.map((row) => (
                <tr key={row.id}>
                  <td>{row.label}</td>
                  <td>{row.gramsPerKgLabel}</td>
                  <td>
                    <strong>{row.gramsPerDay}</strong>
                  </td>
                  <td>{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
