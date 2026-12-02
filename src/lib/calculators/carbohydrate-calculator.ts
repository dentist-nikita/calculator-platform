import {
  ACTIVITY_LEVELS,
  calculateBmr,
  type ActivityLevelId,
  type BiologicalSex,
  type BmrField,
  type BmrFormula,
  type UnitSystem,
} from "./bmr-calculator";
import { WEIGHT_GOALS, type WeightGoalId } from "./macro-calculator";

export type { ActivityLevelId, BiologicalSex, BmrFormula, UnitSystem, WeightGoalId };
export { ACTIVITY_LEVELS, WEIGHT_GOALS };

export type CarbohydrateField = BmrField | "activityLevel" | "weightGoal";

export interface CarbohydrateInput {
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
}

export interface CarbohydrateTier {
  id: string;
  label: string;
  sharePct: number;
  gramsPerDay: number;
  kcalPerDay: number;
  note: string;
}

export interface CarbohydrateResult {
  bmrKcal: number;
  tdeeKcal: number;
  targetCalories: number;
  amdrMinGrams: number;
  amdrMaxGrams: number;
  rdaMinGrams: number;
  fiberTargetGrams: number;
  addedSugarLimitGrams: number;
  tiers: CarbohydrateTier[];
  formulaLabel: string;
  activityLabel: string;
  goalLabel: string;
  belowSafetyFloor: boolean;
}

export type CarbohydrateCalculation =
  | { ok: true; result: CarbohydrateResult }
  | { ok: false; field: CarbohydrateField; error: string };

export const CARB_KCAL_PER_GRAM = 4;
export const CARB_RDA_MIN_GRAMS = 130;

/**
 * Estimates daily carbohydrate requirements using Mifflin-St Jeor / Harris-Benedict /
 * Katch-McArdle TDEE and IOM Dietary Reference Intakes (45%–65% AMDR, 4 kcal/g).
 */
export function calculateCarbohydrates(input: CarbohydrateInput): CarbohydrateCalculation {
  const bmrCalc = calculateBmr({
    unitSystem: input.unitSystem,
    age: input.age,
    sex: input.sex,
    heightFeet: input.heightFeet,
    heightInches: input.heightInches,
    weightLbs: input.weightLbs,
    heightCm: input.heightCm,
    weightKg: input.weightKg,
    formula: input.formula,
    bodyFatPct: input.bodyFatPct,
    energyUnit: "kcal",
  });

  if (!bmrCalc.ok) {
    return bmrCalc;
  }

  const activity = ACTIVITY_LEVELS.find((a) => a.id === input.activityLevel);
  if (!activity) {
    return { ok: false, field: "activityLevel", error: "Select a valid activity level." };
  }

  const goal = WEIGHT_GOALS.find((g) => g.id === input.weightGoal);
  if (!goal) {
    return { ok: false, field: "weightGoal", error: "Select a valid weight goal." };
  }

  const bmrKcal = bmrCalc.result.bmrKcal;
  const tdeeKcal = Math.round(bmrKcal * activity.multiplier);
  const rawTargetCalories = tdeeKcal + goal.kcalDelta;
  const targetCalories = Math.max(800, rawTargetCalories);
  const belowSafetyFloor = rawTargetCalories < 1200;

  const amdrMinGrams = Math.round((targetCalories * 0.45) / CARB_KCAL_PER_GRAM);
  const amdrMaxGrams = Math.round((targetCalories * 0.65) / CARB_KCAL_PER_GRAM);
  const fiberTargetGrams = Math.round((targetCalories / 1000) * 14);
  const addedSugarLimitGrams = Math.round((targetCalories * 0.1) / CARB_KCAL_PER_GRAM);

  const tierDefs: Array<{ id: string; label: string; pct: number; note: string }> = [
    { id: "low", label: "Lower-Carb (25%)", pct: 25, note: "Below standard AMDR; higher fat/protein." },
    { id: "moderate", label: "Moderate (40%)", pct: 40, note: "Common weight-management target." },
    { id: "amdr-low", label: "IOM AMDR Low (45%)", pct: 45, note: "Lower bound of IOM DRI range." },
    { id: "balanced", label: "Balanced Standard (55%)", pct: 55, note: "Midpoint of IOM DRI range." },
    { id: "endurance", label: "IOM AMDR High (65%)", pct: 65, note: "Upper bound; high-volume endurance." },
  ];

  const tiers: CarbohydrateTier[] = tierDefs.map((t) => {
    const kcalPerDay = Math.round(targetCalories * (t.pct / 100));
    const gramsPerDay = Math.round(kcalPerDay / CARB_KCAL_PER_GRAM);
    return {
      id: t.id,
      label: t.label,
      sharePct: t.pct,
      gramsPerDay,
      kcalPerDay,
      note: t.note,
    };
  });

  return {
    ok: true,
    result: {
      bmrKcal,
      tdeeKcal,
      targetCalories,
      amdrMinGrams,
      amdrMaxGrams,
      rdaMinGrams: CARB_RDA_MIN_GRAMS,
      fiberTargetGrams,
      addedSugarLimitGrams,
      tiers,
      formulaLabel: bmrCalc.result.formulaLabel,
      activityLabel: activity.shortLabel,
      goalLabel: goal.shortLabel,
      belowSafetyFloor,
    },
  };
}
