import {
  ACTIVITY_LEVELS,
  calculateBmr,
  convertEnergy,
  KCAL_TO_KJ,
  type ActivityLevelId,
  type BiologicalSex,
  type BmrField,
  type BmrFormula,
  type EnergyUnit,
  type UnitSystem,
} from "./bmr-calculator";

export type { ActivityLevelId, BiologicalSex, BmrFormula, EnergyUnit, UnitSystem };
export { ACTIVITY_LEVELS };

export type TdeeField = BmrField | "activityLevel";

export interface TdeeInput {
  unitSystem: UnitSystem;
  age: string;
  sex: BiologicalSex;
  heightFeet: string;
  heightInches: string;
  weightLbs: string;
  heightCm: string;
  weightKg: string;
  activityLevel: ActivityLevelId;
  formula: BmrFormula;
  bodyFatPct: string;
  energyUnit: EnergyUnit;
}

export interface TdeeGoalEstimate {
  id: "mild-cut" | "cut" | "maintain" | "mild-bulk" | "bulk";
  label: string;
  weeklyRate: string;
  kcalDelta: number;
  kcalPerDay: number;
  displayValue: number;
}

export interface TdeeActivityRow {
  id: ActivityLevelId;
  shortLabel: string;
  description: string;
  multiplier: number;
  kcalPerDay: number;
  displayValue: number;
  isSelected: boolean;
}

export interface TdeeResult {
  tdeeKcal: number;
  tdeeKj: number;
  displayValue: number;
  bmrKcal: number;
  bmrDisplayValue: number;
  energyUnit: EnergyUnit;
  unitLabel: string;
  activityLevel: ActivityLevelId;
  activityLabel: string;
  activityShortLabel: string;
  activityMultiplier: number;
  formula: BmrFormula;
  formulaLabel: string;
  citation: string;
  equationSummary: string;
  weightKg: number;
  heightCm: number;
  ageYears: number;
  leanBodyMassKg: number | null;
  goalEstimates: TdeeGoalEstimate[];
  activityTable: TdeeActivityRow[];
}

export type TdeeEvaluation =
  | { ok: true; result: TdeeResult }
  | { ok: false; field: TdeeField; error: string };

const GOAL_ADJUSTMENTS: ReadonlyArray<{
  id: TdeeGoalEstimate["id"];
  label: string;
  weeklyRate: string;
  kcalDelta: number;
}> = [
  { id: "cut", label: "Standard Weight Loss", weeklyRate: "−1 lb (0.45 kg)/week", kcalDelta: -500 },
  { id: "mild-cut", label: "Mild Weight Loss", weeklyRate: "−0.5 lb (0.23 kg)/week", kcalDelta: -250 },
  { id: "maintain", label: "Maintenance", weeklyRate: "0 lb/week", kcalDelta: 0 },
  { id: "mild-bulk", label: "Mild Weight Gain", weeklyRate: "+0.5 lb (0.23 kg)/week", kcalDelta: 250 },
  { id: "bulk", label: "Standard Weight Gain", weeklyRate: "+1 lb (0.45 kg)/week", kcalDelta: 500 },
];

/**
 * Estimates Total Daily Energy Expenditure (TDEE) by multiplying BMR
 * (Mifflin-St Jeor, Revised Harris-Benedict, or Katch-McArdle) by a standard
 * physical activity level (PAL) multiplier.
 */
export function calculateTdee(input: TdeeInput): TdeeEvaluation {
  const activity = ACTIVITY_LEVELS.find((item) => item.id === input.activityLevel);
  if (!activity) {
    return {
      ok: false,
      field: "activityLevel",
      error: "Select a valid physical activity level.",
    };
  }

  const bmrEval = calculateBmr({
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
    energyUnit: input.energyUnit,
  });

  if (!bmrEval.ok) {
    return bmrEval;
  }

  const bmr = bmrEval.result;
  const tdeeKcal = bmr.bmrKcal * activity.multiplier;
  const tdeeKj = tdeeKcal * KCAL_TO_KJ;
  const displayValue = Math.round(convertEnergy(tdeeKcal, input.energyUnit));

  const goalEstimates: TdeeGoalEstimate[] = GOAL_ADJUSTMENTS.map((goal) => {
    const kcalPerDay = Math.max(0, tdeeKcal + goal.kcalDelta);
    return {
      id: goal.id,
      label: goal.label,
      weeklyRate: goal.weeklyRate,
      kcalDelta: goal.kcalDelta,
      kcalPerDay: Math.round(kcalPerDay),
      displayValue: Math.round(convertEnergy(kcalPerDay, input.energyUnit)),
    };
  });

  const activityTable: TdeeActivityRow[] = ACTIVITY_LEVELS.map((level) => {
    const kcalPerDay = bmr.bmrKcal * level.multiplier;
    return {
      id: level.id,
      shortLabel: level.shortLabel,
      description: level.description,
      multiplier: level.multiplier,
      kcalPerDay: Math.round(kcalPerDay),
      displayValue: Math.round(convertEnergy(kcalPerDay, input.energyUnit)),
      isSelected: level.id === activity.id,
    };
  });

  return {
    ok: true,
    result: {
      tdeeKcal,
      tdeeKj,
      displayValue,
      bmrKcal: bmr.bmrKcal,
      bmrDisplayValue: bmr.displayValue,
      energyUnit: bmr.energyUnit,
      unitLabel: bmr.unitLabel,
      activityLevel: activity.id,
      activityLabel: activity.label,
      activityShortLabel: activity.shortLabel,
      activityMultiplier: activity.multiplier,
      formula: bmr.formula,
      formulaLabel: bmr.formulaLabel,
      citation: bmr.citation,
      equationSummary: bmr.equationSummary,
      weightKg: bmr.weightKg,
      heightCm: bmr.heightCm,
      ageYears: bmr.ageYears,
      leanBodyMassKg: bmr.leanBodyMassKg,
      goalEstimates,
      activityTable,
    },
  };
}
