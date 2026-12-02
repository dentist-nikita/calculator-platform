import {
  ACTIVITY_LEVELS,
  calculateBmr,
  parseBoundedNumber,
  type ActivityLevelId,
  type BiologicalSex,
  type BmrField,
  type BmrFormula,
  type UnitSystem,
} from "./bmr-calculator";

export type { ActivityLevelId, BiologicalSex, BmrFormula, UnitSystem };
export { ACTIVITY_LEVELS };

export type WeightGoalId = "maintain" | "mild-loss" | "loss" | "mild-gain" | "gain";
export type MacroPresetId = "balanced" | "low-carb" | "high-protein" | "custom";

export type MacroField =
  | BmrField
  | "activityLevel"
  | "weightGoal"
  | "macroPreset"
  | "proteinPct"
  | "carbsPct"
  | "fatPct";

export interface WeightGoalOption {
  id: WeightGoalId;
  label: string;
  shortLabel: string;
  kcalDelta: number;
}

export interface MacroPresetOption {
  id: Exclude<MacroPresetId, "custom">;
  label: string;
  description: string;
  proteinPct: number;
  carbsPct: number;
  fatPct: number;
}

export const WEIGHT_GOALS: readonly WeightGoalOption[] = [
  { id: "maintain", label: "Maintain weight (0 kcal/day)", shortLabel: "Maintain", kcalDelta: 0 },
  {
    id: "mild-loss",
    label: "Mild weight loss (~0.5 lb/wk, −250 kcal/day)",
    shortLabel: "Mild loss (−250)",
    kcalDelta: -250,
  },
  {
    id: "loss",
    label: "Weight loss (~1 lb/wk, −500 kcal/day)",
    shortLabel: "Weight loss (−500)",
    kcalDelta: -500,
  },
  {
    id: "mild-gain",
    label: "Mild weight gain (~0.5 lb/wk, +250 kcal/day)",
    shortLabel: "Mild gain (+250)",
    kcalDelta: 250,
  },
  {
    id: "gain",
    label: "Weight gain (~1 lb/wk, +500 kcal/day)",
    shortLabel: "Weight gain (+500)",
    kcalDelta: 500,
  },
] as const;

export const MACRO_PRESETS: readonly MacroPresetOption[] = [
  {
    id: "balanced",
    label: "Balanced (25P / 45C / 30F)",
    description: "Within IOM Acceptable Macronutrient Distribution Ranges (AMDR).",
    proteinPct: 25,
    carbsPct: 45,
    fatPct: 30,
  },
  {
    id: "low-carb",
    label: "Low-Carb (35P / 20C / 45F)",
    description: "Lower carbohydrate share with higher fat and protein.",
    proteinPct: 35,
    carbsPct: 20,
    fatPct: 45,
  },
  {
    id: "high-protein",
    label: "High-Protein (40P / 35C / 25F)",
    description: "Higher protein emphasis for active training or cutting.",
    proteinPct: 40,
    carbsPct: 35,
    fatPct: 25,
  },
] as const;

export const KCAL_PER_GRAM = {
  protein: 4,
  carbs: 4,
  fat: 9,
} as const;

export interface MacroInput {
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
  macroPreset: MacroPresetId;
  proteinPct: string;
  carbsPct: string;
  fatPct: string;
  formula: BmrFormula;
  bodyFatPct: string;
}

export interface MacroTarget {
  proteinGrams: number;
  proteinCalories: number;
  proteinPct: number;
  carbsGrams: number;
  carbsCalories: number;
  carbsPct: number;
  fatGrams: number;
  fatCalories: number;
  fatPct: number;
}

export interface MacroPresetComparison extends MacroTarget {
  id: MacroPresetId;
  label: string;
  isSelected: boolean;
}

export interface MacroResult {
  bmrKcal: number;
  tdeeKcal: number;
  targetCalories: number;
  kcalDelta: number;
  belowMinimumCaution: boolean;
  activityShortLabel: string;
  activityMultiplier: number;
  goalLabel: string;
  macroPreset: MacroPresetId;
  macroPresetLabel: string;
  formulaLabel: string;
  citation: string;
  macros: MacroTarget;
  presetComparison: MacroPresetComparison[];
}

export type MacroEvaluation =
  | { ok: true; result: MacroResult }
  | { ok: false; field: MacroField; error: string };

function computeMacroGrams(
  targetCalories: number,
  proteinPct: number,
  carbsPct: number,
  fatPct: number
): MacroTarget {
  const proteinCalories = targetCalories * (proteinPct / 100);
  const carbsCalories = targetCalories * (carbsPct / 100);
  const fatCalories = targetCalories * (fatPct / 100);

  return {
    proteinGrams: Math.round(proteinCalories / KCAL_PER_GRAM.protein),
    proteinCalories: Math.round(proteinCalories),
    proteinPct,
    carbsGrams: Math.round(carbsCalories / KCAL_PER_GRAM.carbs),
    carbsCalories: Math.round(carbsCalories),
    carbsPct,
    fatGrams: Math.round(fatCalories / KCAL_PER_GRAM.fat),
    fatCalories: Math.round(fatCalories),
    fatPct,
  };
}

/**
 * Computes daily macronutrient targets (grams and calories for protein, carbs,
 * and fat) from body metrics, activity level, calorie goal, and macro ratio.
 */
export function calculateMacros(input: MacroInput): MacroEvaluation {
  const activity = ACTIVITY_LEVELS.find((item) => item.id === input.activityLevel);
  if (!activity) {
    return {
      ok: false,
      field: "activityLevel",
      error: "Select a valid physical activity level.",
    };
  }

  const goal = WEIGHT_GOALS.find((item) => item.id === input.weightGoal);
  if (!goal) {
    return {
      ok: false,
      field: "weightGoal",
      error: "Select a valid weight goal.",
    };
  }

  let proteinPct: number;
  let carbsPct: number;
  let fatPct: number;
  let macroPresetLabel: string;

  if (input.macroPreset === "custom") {
    const pParsed = parseBoundedNumber(
      input.proteinPct,
      0,
      100,
      "Enter a protein percentage between 0% and 100%."
    );
    if (!pParsed.ok) return { ok: false, field: "proteinPct", error: pParsed.error };

    const cParsed = parseBoundedNumber(
      input.carbsPct,
      0,
      100,
      "Enter a carbohydrate percentage between 0% and 100%."
    );
    if (!cParsed.ok) return { ok: false, field: "carbsPct", error: cParsed.error };

    const fParsed = parseBoundedNumber(
      input.fatPct,
      0,
      100,
      "Enter a fat percentage between 0% and 100%."
    );
    if (!fParsed.ok) return { ok: false, field: "fatPct", error: fParsed.error };

    const totalPct = pParsed.value + cParsed.value + fParsed.value;
    if (Math.abs(totalPct - 100) > 0.01) {
      const formattedSum = Number(totalPct.toFixed(2)).toLocaleString("en-US");
      return {
        ok: false,
        field: "fatPct",
        error: `Macro percentages must add up to 100% (currently ${formattedSum}%).`,
      };
    }

    proteinPct = pParsed.value;
    carbsPct = cParsed.value;
    fatPct = fParsed.value;
    macroPresetLabel = `Custom (${proteinPct}P / ${carbsPct}C / ${fatPct}F)`;
  } else {
    const preset = MACRO_PRESETS.find((item) => item.id === input.macroPreset);
    if (!preset) {
      return {
        ok: false,
        field: "macroPreset",
        error: "Select a valid macro split preset.",
      };
    }
    proteinPct = preset.proteinPct;
    carbsPct = preset.carbsPct;
    fatPct = preset.fatPct;
    macroPresetLabel = preset.label;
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
    energyUnit: "kcal",
  });

  if (!bmrEval.ok) {
    return bmrEval;
  }

  const bmrKcal = bmrEval.result.bmrKcal;
  const tdeeKcal = bmrKcal * activity.multiplier;
  const rawTarget = tdeeKcal + goal.kcalDelta;

  if (rawTarget < 600) {
    return {
      ok: false,
      field: "weightGoal",
      error:
        "Selected calorie deficit reduces daily intake below 600 kcal/day. Choose a smaller deficit or higher activity level.",
    };
  }

  const targetCalories = Math.round(rawTarget);
  const belowMinimumCaution = targetCalories < 1200;
  const macros = computeMacroGrams(rawTarget, proteinPct, carbsPct, fatPct);

  const presetComparison: MacroPresetComparison[] = MACRO_PRESETS.map((preset) => ({
    id: preset.id,
    label: preset.label,
    isSelected: input.macroPreset === preset.id,
    ...computeMacroGrams(rawTarget, preset.proteinPct, preset.carbsPct, preset.fatPct),
  }));

  if (input.macroPreset === "custom") {
    presetComparison.push({
      id: "custom",
      label: macroPresetLabel,
      isSelected: true,
      ...macros,
    });
  }

  return {
    ok: true,
    result: {
      bmrKcal: Math.round(bmrKcal),
      tdeeKcal: Math.round(tdeeKcal),
      targetCalories,
      kcalDelta: goal.kcalDelta,
      belowMinimumCaution,
      activityShortLabel: activity.shortLabel,
      activityMultiplier: activity.multiplier,
      goalLabel: goal.shortLabel,
      macroPreset: input.macroPreset,
      macroPresetLabel,
      formulaLabel: bmrEval.result.formulaLabel,
      citation: bmrEval.result.citation,
      macros,
      presetComparison,
    },
  };
}
