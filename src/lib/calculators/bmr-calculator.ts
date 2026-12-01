export type UnitSystem = "us" | "metric";
export type BiologicalSex = "male" | "female";
export type BmrFormula = "mifflin" | "harris" | "katch";
export type EnergyUnit = "kcal" | "kj";
export type ActivityLevelId = "bmr" | "sedentary" | "light" | "moderate" | "active" | "extra";

export interface ActivityLevelOption {
  id: ActivityLevelId;
  label: string;
  shortLabel: string;
  multiplier: number;
  description: string;
}

export const KCAL_TO_KJ = 4.184;
export const INCH_TO_CM = 2.54;
export const LB_TO_KG = 0.45359237;

export const ACTIVITY_LEVELS: readonly ActivityLevelOption[] = [
  {
    id: "bmr",
    label: "Basal Metabolic Rate (BMR only — 1.0×)",
    shortLabel: "BMR only",
    multiplier: 1.0,
    description: "Resting energy expenditure with zero activity multiplier.",
  },
  {
    id: "sedentary",
    label: "Sedentary: little or no exercise (1.2×)",
    shortLabel: "Sedentary",
    multiplier: 1.2,
    description: "Desk work or minimal daily movement.",
  },
  {
    id: "light",
    label: "Light: exercise 1–3 days/week (1.375×)",
    shortLabel: "Light",
    multiplier: 1.375,
    description: "Light exercise or sports 1 to 3 days per week.",
  },
  {
    id: "moderate",
    label: "Moderate: exercise 3–5 days/week (1.55×)",
    shortLabel: "Moderate",
    multiplier: 1.55,
    description: "Moderate exercise 3 to 5 days per week.",
  },
  {
    id: "active",
    label: "Active: hard exercise 6–7 days/week (1.725×)",
    shortLabel: "Active",
    multiplier: 1.725,
    description: "Daily or vigorous exercise 6 to 7 days per week.",
  },
  {
    id: "extra",
    label: "Very Active: intense daily training or physical job (1.9×)",
    shortLabel: "Very Active",
    multiplier: 1.9,
    description: "Twice-daily training or physically demanding labor.",
  },
] as const;

export const FORMULA_META: Record<
  BmrFormula,
  { label: string; citation: string; equationSummary: string }
> = {
  mifflin: {
    label: "Mifflin-St Jeor (1990)",
    citation: "Mifflin et al., Am J Clin Nutr 1990;51(2):241–247",
    equationSummary: "10×kg + 6.25×cm − 5×age + s (s = +5 male, −161 female)",
  },
  harris: {
    label: "Revised Harris-Benedict (1984)",
    citation: "Roza & Shizgal, Am J Clin Nutr 1984;40(1):168–182",
    equationSummary: "Male: 13.397×kg + 4.799×cm − 5.677×age + 88.362",
  },
  katch: {
    label: "Katch-McArdle (1996)",
    citation: "McArdle, Katch & Katch, Exercise Physiology",
    equationSummary: "370 + 21.6 × Lean Body Mass (kg)",
  },
};

export type BmrField =
  | "age"
  | "heightFeet"
  | "heightInches"
  | "weightLbs"
  | "heightCm"
  | "weightKg"
  | "bodyFatPct";

export interface BmrInput {
  unitSystem: UnitSystem;
  age: string;
  sex: BiologicalSex;
  heightFeet: string;
  heightInches: string;
  weightLbs: string;
  heightCm: string;
  weightKg: string;
  formula: BmrFormula;
  bodyFatPct: string;
  energyUnit: EnergyUnit;
}

export interface ActivityCalorieRow {
  id: ActivityLevelId;
  shortLabel: string;
  description: string;
  multiplier: number;
  kcalPerDay: number;
  displayValue: number;
}

export interface BmrResult {
  bmrKcal: number;
  bmrKj: number;
  displayValue: number;
  energyUnit: EnergyUnit;
  unitLabel: string;
  formula: BmrFormula;
  formulaLabel: string;
  citation: string;
  equationSummary: string;
  weightKg: number;
  heightCm: number;
  ageYears: number;
  leanBodyMassKg: number | null;
  activityTable: ActivityCalorieRow[];
}

export type BmrEvaluation =
  | { ok: true; result: BmrResult }
  | { ok: false; field: BmrField; error: string };

const MAX_INPUT_LENGTH = 32;
const NUMBER_PATTERN = /^[+-]?(\d+(\.\d*)?|\.\d+)$/;

export function parseBoundedNumber(
  raw: string,
  min: number,
  max: number,
  errorMessage: string
): { ok: true; value: number } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > MAX_INPUT_LENGTH || !NUMBER_PATTERN.test(trimmed)) {
    return { ok: false, error: errorMessage };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value) || value < min || value > max) {
    return { ok: false, error: errorMessage };
  }
  return { ok: true, value };
}

export function convertEnergy(kcal: number, unit: EnergyUnit): number {
  return unit === "kj" ? kcal * KCAL_TO_KJ : kcal;
}

export function formatEnergy(kcal: number, unit: EnergyUnit): string {
  const rounded = Math.round(convertEnergy(kcal, unit));
  return rounded.toLocaleString("en-US");
}

export function calculateBmr(input: BmrInput): BmrEvaluation {
  const ageParsed = parseBoundedNumber(
    input.age,
    15,
    100,
    "Enter an age between 15 and 100 years."
  );
  if (!ageParsed.ok) {
    return { ok: false, field: "age", error: ageParsed.error };
  }
  const ageYears = ageParsed.value;

  let heightCm: number;
  let weightKg: number;

  if (input.unitSystem === "us") {
    const feetParsed = parseBoundedNumber(
      input.heightFeet,
      3,
      8,
      "Enter feet between 3 and 8."
    );
    if (!feetParsed.ok) {
      return { ok: false, field: "heightFeet", error: feetParsed.error };
    }

    const inchesParsed = parseBoundedNumber(
      input.heightInches,
      0,
      11.99,
      "Enter inches between 0 and 11.9."
    );
    if (!inchesParsed.ok) {
      return { ok: false, field: "heightInches", error: inchesParsed.error };
    }

    heightCm = (feetParsed.value * 12 + inchesParsed.value) * INCH_TO_CM;
    if (heightCm < 90 || heightCm > 250) {
      return {
        ok: false,
        field: "heightFeet",
        error: "Enter a total height between 3 ft 0 in and 8 ft 2 in (90–250 cm).",
      };
    }

    const weightParsed = parseBoundedNumber(
      input.weightLbs,
      55,
      770,
      "Enter a weight between 55 and 770 lbs."
    );
    if (!weightParsed.ok) {
      return { ok: false, field: "weightLbs", error: weightParsed.error };
    }
    weightKg = weightParsed.value * LB_TO_KG;
  } else {
    const heightParsed = parseBoundedNumber(
      input.heightCm,
      90,
      250,
      "Enter a height between 90 and 250 cm."
    );
    if (!heightParsed.ok) {
      return { ok: false, field: "heightCm", error: heightParsed.error };
    }
    heightCm = heightParsed.value;

    const weightParsed = parseBoundedNumber(
      input.weightKg,
      25,
      350,
      "Enter a weight between 25 and 350 kg."
    );
    if (!weightParsed.ok) {
      return { ok: false, field: "weightKg", error: weightParsed.error };
    }
    weightKg = weightParsed.value;
  }

  let bmrKcal: number;
  let leanBodyMassKg: number | null = null;

  if (input.formula === "mifflin") {
    const sexConstant = input.sex === "male" ? 5 : -161;
    bmrKcal = 10 * weightKg + 6.25 * heightCm - 5 * ageYears + sexConstant;
  } else if (input.formula === "harris") {
    bmrKcal =
      input.sex === "male"
        ? 13.397 * weightKg + 4.799 * heightCm - 5.677 * ageYears + 88.362
        : 9.247 * weightKg + 3.098 * heightCm - 4.33 * ageYears + 447.593;
  } else {
    const bfParsed = parseBoundedNumber(
      input.bodyFatPct,
      3,
      70,
      "Enter body fat between 3% and 70%."
    );
    if (!bfParsed.ok) {
      return { ok: false, field: "bodyFatPct", error: bfParsed.error };
    }
    leanBodyMassKg = weightKg * (1 - bfParsed.value / 100);
    bmrKcal = 370 + 21.6 * leanBodyMassKg;
  }

  const bmrKj = bmrKcal * KCAL_TO_KJ;
  const displayValue = Math.round(convertEnergy(bmrKcal, input.energyUnit));
  const unitLabel = input.energyUnit === "kj" ? "kJ/day" : "kcal/day";
  const meta = FORMULA_META[input.formula];

  const activityTable: ActivityCalorieRow[] = ACTIVITY_LEVELS.filter(
    (level) => level.id !== "bmr"
  ).map((level) => {
    const kcalPerDay = bmrKcal * level.multiplier;
    return {
      id: level.id,
      shortLabel: level.shortLabel,
      description: level.description,
      multiplier: level.multiplier,
      kcalPerDay: Math.round(kcalPerDay),
      displayValue: Math.round(convertEnergy(kcalPerDay, input.energyUnit)),
    };
  });

  return {
    ok: true,
    result: {
      bmrKcal,
      bmrKj,
      displayValue,
      energyUnit: input.energyUnit,
      unitLabel,
      formula: input.formula,
      formulaLabel: meta.label,
      citation: meta.citation,
      equationSummary: meta.equationSummary,
      weightKg,
      heightCm,
      ageYears,
      leanBodyMassKg,
      activityTable,
    },
  };
}
