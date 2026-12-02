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

export type ProteinField = BmrField | "activityLevel" | "weightGoal";

export interface ProteinInput {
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

export interface ProteinReferenceRow {
  id: string;
  label: string;
  gramsPerKgLabel: string;
  gramsPerDay: string;
  note: string;
}

export interface ProteinResult {
  weightKg: number;
  bmrKcal: number;
  tdeeKcal: number;
  targetCalories: number;
  recommendedMinGrams: number;
  recommendedMaxGrams: number;
  rdaGrams: number;
  amdrMinGrams: number;
  amdrMaxGrams: number;
  perMeal3Grams: number;
  perMeal4Grams: number;
  references: ProteinReferenceRow[];
  formulaLabel: string;
  activityLabel: string;
  goalLabel: string;
}

export type ProteinCalculation =
  | { ok: true; result: ProteinResult }
  | { ok: false; field: ProteinField; error: string };

export const PROTEIN_KCAL_PER_GRAM = 4;
export const PROTEIN_RDA_G_PER_KG = 0.8;

const ACTIVITY_PROTEIN_RANGE: Record<ActivityLevelId, [number, number]> = {
  bmr: [0.8, 1.0],
  sedentary: [0.8, 1.0],
  light: [1.0, 1.2],
  moderate: [1.2, 1.5],
  active: [1.4, 1.8],
  extra: [1.6, 2.2],
};

/**
 * Estimates daily protein requirements from body weight, activity level,
 * and energy target using IOM DRI (0.8 g/kg RDA, 10%–35% AMDR) and ISSN/ACSM
 * activity-based guidelines.
 */
export function calculateProtein(input: ProteinInput): ProteinCalculation {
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

  const { weightKg, bmrKcal } = bmrCalc.result;
  const tdeeKcal = Math.round(bmrKcal * activity.multiplier);
  const targetCalories = Math.max(800, tdeeKcal + goal.kcalDelta);

  const [baseMinPerKg, baseMaxPerKg] = ACTIVITY_PROTEIN_RANGE[activity.id];
  const isCutting = goal.id === "loss" || goal.id === "mild-loss";
  const minPerKg = isCutting ? Math.max(baseMinPerKg, 1.2) : baseMinPerKg;
  const maxPerKg = isCutting ? Math.max(baseMaxPerKg, 1.8) : baseMaxPerKg;

  const recommendedMinGrams = Math.round(weightKg * minPerKg);
  const recommendedMaxGrams = Math.round(weightKg * maxPerKg);
  const rdaGrams = Math.round(weightKg * PROTEIN_RDA_G_PER_KG);
  const amdrMinGrams = Math.round((targetCalories * 0.1) / PROTEIN_KCAL_PER_GRAM);
  const amdrMaxGrams = Math.round((targetCalories * 0.35) / PROTEIN_KCAL_PER_GRAM);

  const midpoint = (recommendedMinGrams + recommendedMaxGrams) / 2;
  const perMeal3Grams = Math.round(midpoint / 3);
  const perMeal4Grams = Math.round(midpoint / 4);

  const references: ProteinReferenceRow[] = [
    {
      id: "rda",
      label: "IOM RDA Minimum",
      gramsPerKgLabel: "0.8 g/kg",
      gramsPerDay: `${rdaGrams} g/day`,
      note: "Baseline minimum for sedentary adults.",
    },
    {
      id: "recreational",
      label: "Light / Moderate Fitness",
      gramsPerKgLabel: "1.0 – 1.2 g/kg",
      gramsPerDay: `${Math.round(weightKg * 1.0)} – ${Math.round(weightKg * 1.2)} g/day`,
      note: "General active lifestyle & maintenance.",
    },
    {
      id: "endurance",
      label: "Endurance & Team Sports",
      gramsPerKgLabel: "1.2 – 1.6 g/kg",
      gramsPerDay: `${Math.round(weightKg * 1.2)} – ${Math.round(weightKg * 1.6)} g/day`,
      note: "ACSM / Academy of Nutrition & Dietetics range.",
    },
    {
      id: "strength",
      label: "Strength / Fat Loss",
      gramsPerKgLabel: "1.6 – 2.2 g/kg",
      gramsPerDay: `${Math.round(weightKg * 1.6)} – ${Math.round(weightKg * 2.2)} g/day`,
      note: "ISSN position stand for lean mass retention/gain.",
    },
  ];

  return {
    ok: true,
    result: {
      weightKg,
      bmrKcal,
      tdeeKcal,
      targetCalories,
      recommendedMinGrams,
      recommendedMaxGrams,
      rdaGrams,
      amdrMinGrams,
      amdrMaxGrams,
      perMeal3Grams,
      perMeal4Grams,
      references,
      formulaLabel: bmrCalc.result.formulaLabel,
      activityLabel: activity.shortLabel,
      goalLabel: goal.shortLabel,
    },
  };
}
