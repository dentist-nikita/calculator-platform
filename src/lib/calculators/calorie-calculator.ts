import {
  ACTIVITY_LEVELS,
  calculateBmr,
  convertEnergy,
  type ActivityLevelId,
  type BmrField,
  type BmrInput,
  type BmrResult,
  type EnergyUnit,
} from "./bmr-calculator";

export type CalorieField = BmrField;

export interface CalorieInput extends BmrInput {
  activityLevel: ActivityLevelId;
}

export interface CalorieGoalTarget {
  id: "moderate-loss" | "mild-loss" | "maintenance" | "mild-gain" | "moderate-gain";
  label: string;
  weeklyRateLabel: string;
  deltaKcal: number;
  kcalPerDay: number;
  displayValue: number;
}

export interface CalorieResult {
  bmr: BmrResult;
  activityLevel: ActivityLevelId;
  activityLabel: string;
  activityMultiplier: number;
  maintenanceKcal: number;
  maintenanceDisplay: number;
  unitLabel: string;
  energyUnit: EnergyUnit;
  goals: CalorieGoalTarget[];
  minimumThresholdKcal: number;
  belowMinimumThreshold: boolean;
}

export type CalorieEvaluation =
  | { ok: true; result: CalorieResult }
  | { ok: false; field: CalorieField; error: string };

export function calculateCalories(input: CalorieInput): CalorieEvaluation {
  const bmrEval = calculateBmr(input);
  if (!bmrEval.ok) {
    return bmrEval;
  }

  const bmr = bmrEval.result;
  const activity =
    ACTIVITY_LEVELS.find((item) => item.id === input.activityLevel) ?? ACTIVITY_LEVELS[3];

  const maintenanceKcal = bmr.bmrKcal * activity.multiplier;
  const maintenanceDisplay = Math.round(convertEnergy(maintenanceKcal, input.energyUnit));

  const goalDefs: Array<{
    id: CalorieGoalTarget["id"];
    label: string;
    weeklyRateLabel: string;
    deltaKcal: number;
  }> = [
    {
      id: "maintenance",
      label: "Maintain weight",
      weeklyRateLabel: "0 lb/wk (0 kg/wk)",
      deltaKcal: 0,
    },
    {
      id: "mild-loss",
      label: "Mild weight loss",
      weeklyRateLabel: "−0.5 lb/wk (−0.25 kg/wk)",
      deltaKcal: -250,
    },
    {
      id: "moderate-loss",
      label: "Moderate weight loss",
      weeklyRateLabel: "−1 lb/wk (−0.5 kg/wk)",
      deltaKcal: -500,
    },
    {
      id: "mild-gain",
      label: "Mild weight gain",
      weeklyRateLabel: "+0.5 lb/wk (+0.25 kg/wk)",
      deltaKcal: 250,
    },
    {
      id: "moderate-gain",
      label: "Moderate weight gain",
      weeklyRateLabel: "+1 lb/wk (+0.5 kg/wk)",
      deltaKcal: 500,
    },
  ];

  const goals: CalorieGoalTarget[] = goalDefs.map((def) => {
    const rawKcal = Math.max(0, maintenanceKcal + def.deltaKcal);
    return {
      id: def.id,
      label: def.label,
      weeklyRateLabel: def.weeklyRateLabel,
      deltaKcal: def.deltaKcal,
      kcalPerDay: Math.round(rawKcal),
      displayValue: Math.round(convertEnergy(rawKcal, input.energyUnit)),
    };
  });

  const minimumThresholdKcal = input.sex === "female" ? 1200 : 1500;
  const moderateLoss = goals.find((g) => g.id === "moderate-loss");
  const belowMinimumThreshold = Boolean(
    moderateLoss && moderateLoss.kcalPerDay < minimumThresholdKcal
  );

  return {
    ok: true,
    result: {
      bmr,
      activityLevel: activity.id,
      activityLabel: activity.shortLabel,
      activityMultiplier: activity.multiplier,
      maintenanceKcal: Math.round(maintenanceKcal),
      maintenanceDisplay,
      unitLabel: bmr.unitLabel,
      energyUnit: input.energyUnit,
      goals,
      minimumThresholdKcal,
      belowMinimumThreshold,
    },
  };
}
