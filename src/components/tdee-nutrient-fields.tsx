"use client";

import {
  ACTIVITY_LEVELS,
  type ActivityLevelId,
  type BiologicalSex,
  type BmrField,
  type BmrFormula,
  type UnitSystem,
} from "@/lib/calculators/bmr-calculator";
import { WEIGHT_GOALS, type WeightGoalId } from "@/lib/calculators/macro-calculator";

export type TdeeNutrientFormState = {
  unitSystem: UnitSystem;
  age: string;
  sex: BiologicalSex;
  heightFeet: string;
  heightInches: string;
  weightLbs: string;
  heightCm: string;
  weightKg: string;
  activityLevel: ActivityLevelId;
  weightGoal: WeightGoalId;
  formula: BmrFormula;
  bodyFatPct: string;
};

export type TdeeNutrientFieldKey = BmrField | "activityLevel" | "weightGoal";

interface TdeeNutrientFieldsProps {
  idPrefix: string;
  form: TdeeNutrientFormState;
  onChange: <K extends keyof TdeeNutrientFormState>(
    key: K,
    value: TdeeNutrientFormState[K],
  ) => void;
  fieldError: (key: TdeeNutrientFieldKey) => string | undefined;
}

const FORMULA_OPTIONS: Array<{ id: BmrFormula; label: string }> = [
  { id: "mifflin", label: "Mifflin-St Jeor" },
  { id: "harris", label: "Harris-Benedict" },
  { id: "katch", label: "Katch-McArdle" },
];

export function TdeeNutrientFields({
  idPrefix,
  form,
  onChange,
  fieldError,
}: TdeeNutrientFieldsProps) {
  return (
    <div className="input-grid">
      <div className="field">
        <label title="Age in years between 15 and 100." htmlFor={`${idPrefix}-age`}>
          Age (15–100 years)
        </label>
        <span className="sr-only" id={`${idPrefix}-age-hint`}>
          Enter your age in years from 15 to 100.
        </span>
        <div className={`number-input${fieldError("age") ? " has-error" : ""}`}>
          <input
            id={`${idPrefix}-age`}
            type="text"
            inputMode="numeric"
            maxLength={32}
            value={form.age}
            aria-invalid={fieldError("age") ? true : undefined}
            aria-describedby={`${idPrefix}-age-hint${
              fieldError("age") ? ` ${idPrefix}-age-error` : ""
            }`}
            onChange={(e) => onChange("age", e.target.value)}
          />
          <span className="number-input__suffix" aria-hidden="true">
            yrs
          </span>
        </div>
        {fieldError("age") && (
          <p className="field__error" id={`${idPrefix}-age-error`} role="alert">
            {fieldError("age")}
          </p>
        )}
      </div>

      <div className="field">
        <label title="Biological sex used in BMR regression equations." htmlFor={`${idPrefix}-sex`}>
          Biological sex
        </label>
        <span className="sr-only" id={`${idPrefix}-sex-hint`}>
          Select biological sex for basal metabolic rate estimation.
        </span>
        <select
          id={`${idPrefix}-sex`}
          className="number-input"
          value={form.sex}
          aria-describedby={`${idPrefix}-sex-hint`}
          onChange={(e) => onChange("sex", e.target.value as BiologicalSex)}
        >
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
      </div>

      {form.unitSystem === "us" ? (
        <>
          <div className="field">
            <label title="Height feet component (3 to 8 feet)." htmlFor={`${idPrefix}-heightFeet`}>
              Height (feet)
            </label>
            <span className="sr-only" id={`${idPrefix}-heightFeet-hint`}>
              Enter height feet from 3 to 8.
            </span>
            <div className={`number-input${fieldError("heightFeet") ? " has-error" : ""}`}>
              <input
                id={`${idPrefix}-heightFeet`}
                type="text"
                inputMode="numeric"
                maxLength={32}
                value={form.heightFeet}
                aria-invalid={fieldError("heightFeet") ? true : undefined}
                aria-describedby={`${idPrefix}-heightFeet-hint${
                  fieldError("heightFeet") ? ` ${idPrefix}-heightFeet-error` : ""
                }`}
                onChange={(e) => onChange("heightFeet", e.target.value)}
              />
              <span className="number-input__suffix" aria-hidden="true">
                ft
              </span>
            </div>
            {fieldError("heightFeet") && (
              <p className="field__error" id={`${idPrefix}-heightFeet-error`} role="alert">
                {fieldError("heightFeet")}
              </p>
            )}
          </div>

          <div className="field">
            <label
              title="Height inches component (0 to 11.9 inches)."
              htmlFor={`${idPrefix}-heightInches`}
            >
              Height (inches)
            </label>
            <span className="sr-only" id={`${idPrefix}-heightInches-hint`}>
              Enter remaining height inches from 0 to 11.9.
            </span>
            <div className={`number-input${fieldError("heightInches") ? " has-error" : ""}`}>
              <input
                id={`${idPrefix}-heightInches`}
                type="text"
                inputMode="decimal"
                maxLength={32}
                value={form.heightInches}
                aria-invalid={fieldError("heightInches") ? true : undefined}
                aria-describedby={`${idPrefix}-heightInches-hint${
                  fieldError("heightInches") ? ` ${idPrefix}-heightInches-error` : ""
                }`}
                onChange={(e) => onChange("heightInches", e.target.value)}
              />
              <span className="number-input__suffix" aria-hidden="true">
                in
              </span>
            </div>
            {fieldError("heightInches") && (
              <p className="field__error" id={`${idPrefix}-heightInches-error`} role="alert">
                {fieldError("heightInches")}
              </p>
            )}
          </div>

          <div className="field">
            <label title="Body weight in pounds (45 to 700 lbs)." htmlFor={`${idPrefix}-weightLbs`}>
              Weight (lbs)
            </label>
            <span className="sr-only" id={`${idPrefix}-weightLbs-hint`}>
              Enter body weight in pounds from 45 to 700.
            </span>
            <div className={`number-input${fieldError("weightLbs") ? " has-error" : ""}`}>
              <input
                id={`${idPrefix}-weightLbs`}
                type="text"
                inputMode="decimal"
                maxLength={32}
                value={form.weightLbs}
                aria-invalid={fieldError("weightLbs") ? true : undefined}
                aria-describedby={`${idPrefix}-weightLbs-hint${
                  fieldError("weightLbs") ? ` ${idPrefix}-weightLbs-error` : ""
                }`}
                onChange={(e) => onChange("weightLbs", e.target.value)}
              />
              <span className="number-input__suffix" aria-hidden="true">
                lbs
              </span>
            </div>
            {fieldError("weightLbs") && (
              <p className="field__error" id={`${idPrefix}-weightLbs-error`} role="alert">
                {fieldError("weightLbs")}
              </p>
            )}
          </div>
        </>
      ) : (
        <>
          <div className="field">
            <label title="Height in centimeters (90 to 250 cm)." htmlFor={`${idPrefix}-heightCm`}>
              Height (cm)
            </label>
            <span className="sr-only" id={`${idPrefix}-heightCm-hint`}>
              Enter height in centimeters from 90 to 250.
            </span>
            <div className={`number-input${fieldError("heightCm") ? " has-error" : ""}`}>
              <input
                id={`${idPrefix}-heightCm`}
                type="text"
                inputMode="decimal"
                maxLength={32}
                value={form.heightCm}
                aria-invalid={fieldError("heightCm") ? true : undefined}
                aria-describedby={`${idPrefix}-heightCm-hint${
                  fieldError("heightCm") ? ` ${idPrefix}-heightCm-error` : ""
                }`}
                onChange={(e) => onChange("heightCm", e.target.value)}
              />
              <span className="number-input__suffix" aria-hidden="true">
                cm
              </span>
            </div>
            {fieldError("heightCm") && (
              <p className="field__error" id={`${idPrefix}-heightCm-error`} role="alert">
                {fieldError("heightCm")}
              </p>
            )}
          </div>

          <div className="field">
            <label title="Body weight in kilograms (20 to 320 kg)." htmlFor={`${idPrefix}-weightKg`}>
              Weight (kg)
            </label>
            <span className="sr-only" id={`${idPrefix}-weightKg-hint`}>
              Enter body weight in kilograms from 20 to 320.
            </span>
            <div className={`number-input${fieldError("weightKg") ? " has-error" : ""}`}>
              <input
                id={`${idPrefix}-weightKg`}
                type="text"
                inputMode="decimal"
                maxLength={32}
                value={form.weightKg}
                aria-invalid={fieldError("weightKg") ? true : undefined}
                aria-describedby={`${idPrefix}-weightKg-hint${
                  fieldError("weightKg") ? ` ${idPrefix}-weightKg-error` : ""
                }`}
                onChange={(e) => onChange("weightKg", e.target.value)}
              />
              <span className="number-input__suffix" aria-hidden="true">
                kg
              </span>
            </div>
            {fieldError("weightKg") && (
              <p className="field__error" id={`${idPrefix}-weightKg-error`} role="alert">
                {fieldError("weightKg")}
              </p>
            )}
          </div>
        </>
      )}

      <div className="field">
        <label
          title="Weekly exercise frequency used to scale BMR into Total Daily Energy Expenditure."
          htmlFor={`${idPrefix}-activity`}
        >
          Activity level
        </label>
        <span className="sr-only" id={`${idPrefix}-activity-hint`}>
          Select your typical weekly physical activity level.
        </span>
        <select
          id={`${idPrefix}-activity`}
          className="number-input"
          value={form.activityLevel}
          aria-describedby={`${idPrefix}-activity-hint`}
          onChange={(e) => onChange("activityLevel", e.target.value as ActivityLevelId)}
        >
          {ACTIVITY_LEVELS.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label
          title="Daily calorie adjustment relative to maintenance TDEE."
          htmlFor={`${idPrefix}-goal`}
        >
          Weight goal
        </label>
        <span className="sr-only" id={`${idPrefix}-goal-hint`}>
          Select whether you want to maintain, lose, or gain weight.
        </span>
        <select
          id={`${idPrefix}-goal`}
          className="number-input"
          value={form.weightGoal}
          aria-describedby={`${idPrefix}-goal-hint`}
          onChange={(e) => onChange("weightGoal", e.target.value as WeightGoalId)}
        >
          {WEIGHT_GOALS.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <details className="field" style={{ gridColumn: "1 / -1" }}>
        <summary>BMR formula options (Mifflin-St Jeor default)</summary>
        <div className="input-grid" style={{ marginTop: "0.75rem" }}>
          <div className="field">
            <label
              title="Basal metabolic rate equation."
              htmlFor={`${idPrefix}-formula`}
            >
              BMR equation
            </label>
            <span className="sr-only" id={`${idPrefix}-formula-hint`}>
              Choose the basal metabolic rate formula.
            </span>
            <select
              id={`${idPrefix}-formula`}
              className="number-input"
              value={form.formula}
              aria-describedby={`${idPrefix}-formula-hint`}
              onChange={(e) => onChange("formula", e.target.value as BmrFormula)}
            >
              {FORMULA_OPTIONS.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label}
                </option>
              ))}
            </select>
          </div>

          {form.formula === "katch" && (
            <div className="field">
              <label
                title="Estimated body fat percentage (2% to 70%) required for Katch-McArdle."
                htmlFor={`${idPrefix}-bodyFatPct`}
              >
                Body fat % (Katch-McArdle)
              </label>
              <span className="sr-only" id={`${idPrefix}-bodyFatPct-hint`}>
                Enter estimated body fat percentage from 2 to 70.
              </span>
              <div className={`number-input${fieldError("bodyFatPct") ? " has-error" : ""}`}>
                <input
                  id={`${idPrefix}-bodyFatPct`}
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.bodyFatPct}
                  aria-invalid={fieldError("bodyFatPct") ? true : undefined}
                  aria-describedby={`${idPrefix}-bodyFatPct-hint${
                    fieldError("bodyFatPct") ? ` ${idPrefix}-bodyFatPct-error` : ""
                  }`}
                  onChange={(e) => onChange("bodyFatPct", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  %
                </span>
              </div>
              {fieldError("bodyFatPct") && (
                <p className="field__error" id={`${idPrefix}-bodyFatPct-error`} role="alert">
                  {fieldError("bodyFatPct")}
                </p>
              )}
            </div>
          )}
        </div>
      </details>
    </div>
  );
}
