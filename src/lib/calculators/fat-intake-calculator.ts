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

export type FatIntakeField = BmrField | "activityLevel" | "weightGoal";

export interface FatIntakeInput {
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

export interface FatIntakeTier {
  id: string;
  label: string;
  sharePct: number;
  totalFatGrams: number;
  kcalPerDay: number;
  note: string;
}

export interface FatIntakeResult {
  bmrKcal: number;
  tdeeKcal: number;
  targetCalories: number;
  amdrMinGrams: number;
  amdrMaxGrams: number;
  saturatedLimit10Grams: number;
  saturatedTargetAha6Grams: number;
  tiers: FatIntakeTier[];
  formulaLabel: string;
  activityLabel: string;
  goalLabel: string;
}

export type FatIntakeCalculation =
  | { ok: true; result: FatIntakeResult }
  | { ok: false; field: FatIntakeField; error: string };

export const FAT_KCAL_PER_GRAM = 9;

/**
 * Estimates daily dietary fat intake and saturated fat limits from TDEE
 * using IOM AMDR (20%–35% of calories, 9 kcal/g) and USDA/AHA guidelines.
 */
export function calculateFatIntake(input: FatIntakeInput): FatIntakeCalculation {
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
  const targetCalories = Math.max(800, tdeeKcal + goal.kcalDelta);

  const amdrMinGrams = Math.round((targetCalories * 0.2) / FAT_KCAL_PER_GRAM);
  const amdrMaxGrams = Math.round((targetCalories * 0.35) / FAT_KCAL_PER_GRAM);
  const saturatedLimit10Grams = Math.round((targetCalories * 0.1) / FAT_KCAL_PER_GRAM);
  const saturatedTargetAha6Grams = Math.round((targetCalories * 0.06) / FAT_KCAL_PER_GRAM);

  const tierDefs: Array<{ id: string; label: string; pct: number; note: string }> = [
    { id: "amdr-low", label: "AMDR Low (20%)", pct: 20, note: "Lower bound of IOM AMDR range." },
    { id: "moderate-low", label: "Moderate-Low (25%)", pct: 25, note: "Common lean/athletic target." },
    { id: "balanced", label: "Balanced (30%)", pct: 30, note: "Midpoint for everyday nutrition." },
    { id: "amdr-high", label: "AMDR High (35%)", pct: 35, note: "Upper bound of IOM AMDR range." },
  ];

  const tiers: FatIntakeTier[] = tierDefs.map((t) => {
    const kcalPerDay = Math.round(targetCalories * (t.pct / 100));
    const totalFatGrams = Math.round(kcalPerDay / FAT_KCAL_PER_GRAM);
    return {
      id: t.id,
      label: t.label,
      sharePct: t.pct,
      totalFatGrams,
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
      saturatedLimit10Grams,
      saturatedTargetAha6Grams,
      tiers,
      formulaLabel: bmrCalc.result.formulaLabel,
      activityLabel: activity.shortLabel,
      goalLabel: goal.shortLabel,
    },
  };
}
