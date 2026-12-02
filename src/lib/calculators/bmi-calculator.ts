export type UnitSystem = "us" | "metric";

export type BmiCategoryId =
  | "severe-thinness"
  | "moderate-thinness"
  | "mild-thinness"
  | "healthy"
  | "overweight"
  | "obesity-1"
  | "obesity-2"
  | "obesity-3";

export interface BmiCategoryInfo {
  id: BmiCategoryId;
  cdcLabel: string;
  whoLabel: string;
  rangeLabel: string;
  minInclusive: number | null;
  maxExclusive: number | null;
}

export const INCH_TO_CM = 2.54;
export const LB_TO_KG = 0.45359237;
export const US_BMI_FACTOR = 703;
export const BMI_PRIME_REFERENCE = 25;
export const HEALTHY_BMI_MIN = 18.5;
export const HEALTHY_BMI_MAX = 24.9;

export const BMI_CATEGORIES: readonly BmiCategoryInfo[] = [
  {
    id: "severe-thinness",
    cdcLabel: "Underweight",
    whoLabel: "Severe Thinness",
    rangeLabel: "< 16.0",
    minInclusive: null,
    maxExclusive: 16.0,
  },
  {
    id: "moderate-thinness",
    cdcLabel: "Underweight",
    whoLabel: "Moderate Thinness",
    rangeLabel: "16.0 – 16.9",
    minInclusive: 16.0,
    maxExclusive: 17.0,
  },
  {
    id: "mild-thinness",
    cdcLabel: "Underweight",
    whoLabel: "Mild Thinness",
    rangeLabel: "17.0 – 18.4",
    minInclusive: 17.0,
    maxExclusive: 18.5,
  },
  {
    id: "healthy",
    cdcLabel: "Healthy Weight",
    whoLabel: "Normal Range",
    rangeLabel: "18.5 – 24.9",
    minInclusive: 18.5,
    maxExclusive: 25.0,
  },
  {
    id: "overweight",
    cdcLabel: "Overweight",
    whoLabel: "Pre-obese (Overweight)",
    rangeLabel: "25.0 – 29.9",
    minInclusive: 25.0,
    maxExclusive: 30.0,
  },
  {
    id: "obesity-1",
    cdcLabel: "Obesity (Class I)",
    whoLabel: "Obese Class I",
    rangeLabel: "30.0 – 34.9",
    minInclusive: 30.0,
    maxExclusive: 35.0,
  },
  {
    id: "obesity-2",
    cdcLabel: "Obesity (Class II)",
    whoLabel: "Obese Class II",
    rangeLabel: "35.0 – 39.9",
    minInclusive: 35.0,
    maxExclusive: 40.0,
  },
  {
    id: "obesity-3",
    cdcLabel: "Obesity (Class III)",
    whoLabel: "Obese Class III",
    rangeLabel: "≥ 40.0",
    minInclusive: 40.0,
    maxExclusive: null,
  },
] as const;

export type BmiField =
  | "heightFeet"
  | "heightInches"
  | "weightLbs"
  | "heightCm"
  | "weightKg";

export interface BmiInput {
  unitSystem: UnitSystem;
  heightFeet: string;
  heightInches: string;
  weightLbs: string;
  heightCm: string;
  weightKg: string;
}

export interface BmiResult {
  unitSystem: UnitSystem;
  bmi: number;
  bmiPrime: number;
  ponderalIndex: number;
  category: BmiCategoryInfo;
  heightCm: number;
  heightM: number;
  weightKg: number;
  weightLbs: number;
  healthyWeightMinLbs: number;
  healthyWeightMaxLbs: number;
  healthyWeightMinKg: number;
  healthyWeightMaxKg: number;
  formulaSummary: string;
}

export type BmiCalculation =
  | { ok: true; result: BmiResult }
  | { ok: false; field: BmiField; error: string };

function parseBoundedNumber(
  raw: string,
  field: BmiField,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; field: BmiField; error: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, field, error: `Enter a value for ${label}.` };
  }
  if (trimmed.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const normalized = trimmed.replaceAll(",", "");
  if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(normalized)) {
    return { ok: false, field, error: `Enter a valid number for ${label}.` };
  }
  const value = Number(normalized);
  if (!Number.isFinite(value)) {
    return { ok: false, field, error: `${label} must be a finite number.` };
  }
  if (value < min || value > max) {
    return {
      ok: false,
      field,
      error: `${label} must be between ${min} and ${max}.`,
    };
  }
  return { ok: true, value };
}

export function classifyBmi(bmi: number): BmiCategoryInfo {
  const roundedForDisplay = Math.round(bmi * 10) / 10;
  for (const category of BMI_CATEGORIES) {
    const aboveMin =
      category.minInclusive === null || roundedForDisplay >= category.minInclusive;
    const belowMax =
      category.maxExclusive === null || roundedForDisplay < category.maxExclusive;
    if (aboveMin && belowMax) {
      return category;
    }
  }
  return BMI_CATEGORIES[BMI_CATEGORIES.length - 1];
}

export function calculateBmi(input: BmiInput): BmiCalculation {
  let heightCm: number;
  let heightM: number;
  let weightKg: number;
  let weightLbs: number;
  let bmi: number;
  let formulaSummary: string;

  if (input.unitSystem === "us") {
    const feet = parseBoundedNumber(input.heightFeet, "heightFeet", "Height (feet)", 2, 8);
    if (!feet.ok) return feet;

    const inches = parseBoundedNumber(
      input.heightInches,
      "heightInches",
      "Height (inches)",
      0,
      11.99
    );
    if (!inches.ok) return inches;

    const lbs = parseBoundedNumber(input.weightLbs, "weightLbs", "Weight (lbs)", 40, 1000);
    if (!lbs.ok) return lbs;

    const totalInches = feet.value * 12 + inches.value;
    if (totalInches < 24 || totalInches > 108) {
      return {
        ok: false,
        field: "heightFeet",
        error: "Total height must be between 24 and 108 inches.",
      };
    }

    heightCm = totalInches * INCH_TO_CM;
    heightM = heightCm / 100;
    weightLbs = lbs.value;
    weightKg = weightLbs * LB_TO_KG;
    bmi = (weightLbs / (totalInches * totalInches)) * US_BMI_FACTOR;
    formulaSummary = `(${weightLbs} lbs ÷ ${totalInches.toFixed(1).replace(/\.0$/, "")} in²) × 703`;
  } else {
    const cm = parseBoundedNumber(input.heightCm, "heightCm", "Height (cm)", 60, 275);
    if (!cm.ok) return cm;

    const kg = parseBoundedNumber(input.weightKg, "weightKg", "Weight (kg)", 18, 450);
    if (!kg.ok) return kg;

    heightCm = cm.value;
    heightM = heightCm / 100;
    weightKg = kg.value;
    weightLbs = weightKg / LB_TO_KG;
    bmi = weightKg / (heightM * heightM);
    formulaSummary = `${weightKg} kg ÷ (${heightM.toFixed(2)} m)²`;
  }

  const bmiPrime = bmi / BMI_PRIME_REFERENCE;
  const ponderalIndex = weightKg / (heightM * heightM * heightM);
  const category = classifyBmi(bmi);

  const healthyWeightMinKg = HEALTHY_BMI_MIN * heightM * heightM;
  const healthyWeightMaxKg = HEALTHY_BMI_MAX * heightM * heightM;
  const healthyWeightMinLbs = healthyWeightMinKg / LB_TO_KG;
  const healthyWeightMaxLbs = healthyWeightMaxKg / LB_TO_KG;

  return {
    ok: true,
    result: {
      unitSystem: input.unitSystem,
      bmi,
      bmiPrime,
      ponderalIndex,
      category,
      heightCm,
      heightM,
      weightKg,
      weightLbs,
      healthyWeightMinLbs,
      healthyWeightMaxLbs,
      healthyWeightMinKg,
      healthyWeightMaxKg,
      formulaSummary,
    },
  };
}
