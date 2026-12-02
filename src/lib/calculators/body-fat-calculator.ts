export type UnitSystem = "us" | "metric";
export type BiologicalSex = "male" | "female";

export interface BodyFatCategory {
  id: string;
  label: string;
  maleRange: string;
  femaleRange: string;
}

export const INCH_TO_CM = 2.54;
export const LB_TO_KG = 0.45359237;

export const ACE_BODY_FAT_CATEGORIES: readonly BodyFatCategory[] = [
  { id: "below-essential", label: "Below Essential Fat", maleRange: "< 2%", femaleRange: "< 10%" },
  { id: "essential", label: "Essential Fat", maleRange: "2% – 5.9%", femaleRange: "10% – 13.9%" },
  { id: "athletes", label: "Athletes", maleRange: "6% – 13.9%", femaleRange: "14% – 20.9%" },
  { id: "fitness", label: "Fitness", maleRange: "14% – 17.9%", femaleRange: "21% – 24.9%" },
  { id: "average", label: "Average", maleRange: "18% – 24.9%", femaleRange: "25% – 31.9%" },
  { id: "high", label: "Above Average (Obese)", maleRange: "≥ 25%", femaleRange: "≥ 32%" },
] as const;

export type BodyFatField =
  | "age"
  | "weightLbs"
  | "heightFeet"
  | "heightInches"
  | "neckInches"
  | "waistInches"
  | "hipInches"
  | "weightKg"
  | "heightCm"
  | "neckCm"
  | "waistCm"
  | "hipCm";

export interface BodyFatInput {
  unitSystem: UnitSystem;
  sex: BiologicalSex;
  age: string;
  weightLbs: string;
  heightFeet: string;
  heightInches: string;
  neckInches: string;
  waistInches: string;
  hipInches: string;
  weightKg: string;
  heightCm: string;
  neckCm: string;
  waistCm: string;
  hipCm: string;
}

export interface BodyFatResult {
  unitSystem: UnitSystem;
  sex: BiologicalSex;
  navyBodyFatPct: number;
  bmiBodyFatPct: number;
  bmi: number;
  category: BodyFatCategory;
  fatMassLbs: number;
  leanMassLbs: number;
  fatMassKg: number;
  leanMassKg: number;
  weightLbs: number;
  weightKg: number;
  navyEquationSummary: string;
}

export type BodyFatCalculation =
  | { ok: true; result: BodyFatResult }
  | { ok: false; field: BodyFatField; error: string };

function parseBoundedNumber(
  raw: string,
  field: BodyFatField,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; field: BodyFatField; error: string } {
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

export function classifyBodyFat(bfPct: number, sex: BiologicalSex): BodyFatCategory {
  const rounded = Math.round(bfPct * 10) / 10;
  if (sex === "male") {
    if (rounded < 2) return ACE_BODY_FAT_CATEGORIES[0];
    if (rounded < 6) return ACE_BODY_FAT_CATEGORIES[1];
    if (rounded < 14) return ACE_BODY_FAT_CATEGORIES[2];
    if (rounded < 18) return ACE_BODY_FAT_CATEGORIES[3];
    if (rounded < 25) return ACE_BODY_FAT_CATEGORIES[4];
    return ACE_BODY_FAT_CATEGORIES[5];
  } else {
    if (rounded < 10) return ACE_BODY_FAT_CATEGORIES[0];
    if (rounded < 14) return ACE_BODY_FAT_CATEGORIES[1];
    if (rounded < 21) return ACE_BODY_FAT_CATEGORIES[2];
    if (rounded < 25) return ACE_BODY_FAT_CATEGORIES[3];
    if (rounded < 32) return ACE_BODY_FAT_CATEGORIES[4];
    return ACE_BODY_FAT_CATEGORIES[5];
  }
}

export function calculateBodyFat(input: BodyFatInput): BodyFatCalculation {
  const age = parseBoundedNumber(input.age, "age", "Age (years)", 18, 100);
  if (!age.ok) return age;

  let weightKg: number;
  let weightLbs: number;
  let heightCm: number;
  let neckCm: number;
  let waistCm: number;
  let hipCm = 0;

  if (input.unitSystem === "us") {
    const lbs = parseBoundedNumber(input.weightLbs, "weightLbs", "Weight (lbs)", 50, 800);
    if (!lbs.ok) return lbs;

    const feet = parseBoundedNumber(input.heightFeet, "heightFeet", "Height (feet)", 3, 8);
    if (!feet.ok) return feet;

    const inches = parseBoundedNumber(
      input.heightInches,
      "heightInches",
      "Height (inches)",
      0,
      11.99
    );
    if (!inches.ok) return inches;

    const neck = parseBoundedNumber(input.neckInches, "neckInches", "Neck (inches)", 8, 35);
    if (!neck.ok) return neck;

    const waist = parseBoundedNumber(input.waistInches, "waistInches", "Waist (inches)", 18, 80);
    if (!waist.ok) return waist;

    if (input.sex === "female") {
      const hip = parseBoundedNumber(input.hipInches, "hipInches", "Hip (inches)", 20, 85);
      if (!hip.ok) return hip;
      hipCm = hip.value * INCH_TO_CM;
    }

    const totalInches = feet.value * 12 + inches.value;
    if (totalInches < 36 || totalInches > 100) {
      return {
        ok: false,
        field: "heightFeet",
        error: "Total height must be between 36 and 100 inches.",
      };
    }

    weightLbs = lbs.value;
    weightKg = weightLbs * LB_TO_KG;
    heightCm = totalInches * INCH_TO_CM;
    neckCm = neck.value * INCH_TO_CM;
    waistCm = waist.value * INCH_TO_CM;
  } else {
    const kg = parseBoundedNumber(input.weightKg, "weightKg", "Weight (kg)", 22, 360);
    if (!kg.ok) return kg;

    const cm = parseBoundedNumber(input.heightCm, "heightCm", "Height (cm)", 90, 255);
    if (!cm.ok) return cm;

    const neck = parseBoundedNumber(input.neckCm, "neckCm", "Neck (cm)", 20, 90);
    if (!neck.ok) return neck;

    const waist = parseBoundedNumber(input.waistCm, "waistCm", "Waist (cm)", 45, 200);
    if (!waist.ok) return waist;

    if (input.sex === "female") {
      const hip = parseBoundedNumber(input.hipCm, "hipCm", "Hip (cm)", 50, 215);
      if (!hip.ok) return hip;
      hipCm = hip.value;
    }

    weightKg = kg.value;
    weightLbs = weightKg / LB_TO_KG;
    heightCm = cm.value;
    neckCm = neck.value;
    waistCm = waist.value;
  }

  let navyBodyFatPct: number;
  let navyEquationSummary: string;

  if (input.sex === "male") {
    const diff = waistCm - neckCm;
    if (diff <= 0) {
      return {
        ok: false,
        field: input.unitSystem === "us" ? "waistInches" : "waistCm",
        error: "Waist circumference must be greater than neck circumference.",
      };
    }
    const denominator =
      1.0324 - 0.19077 * Math.log10(diff) + 0.15456 * Math.log10(heightCm);
    navyBodyFatPct = 495 / denominator - 450;
    navyEquationSummary =
      "495 ÷ (1.0324 − 0.19077×log₁₀(waist − neck) + 0.15456×log₁₀(height)) − 450";
  } else {
    const sumMinusNeck = waistCm + hipCm - neckCm;
    if (sumMinusNeck <= 0) {
      return {
        ok: false,
        field: input.unitSystem === "us" ? "waistInches" : "waistCm",
        error: "Waist plus hip circumference must be greater than neck circumference.",
      };
    }
    const denominator =
      1.29579 - 0.35004 * Math.log10(sumMinusNeck) + 0.221 * Math.log10(heightCm);
    navyBodyFatPct = 495 / denominator - 450;
    navyEquationSummary =
      "495 ÷ (1.29579 − 0.35004×log₁₀(waist + hip − neck) + 0.22100×log₁₀(height)) − 450";
  }

  if (!Number.isFinite(navyBodyFatPct) || navyBodyFatPct < 1 || navyBodyFatPct > 75) {
    return {
      ok: false,
      field: input.unitSystem === "us" ? "waistInches" : "waistCm",
      error: "Measurements produce an out-of-range body fat estimate (1%–75%). Check circumferences.",
    };
  }

  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  const sexFactor = input.sex === "male" ? 1 : 0;
  const bmiBodyFatPct = 1.2 * bmi + 0.23 * age.value - 10.8 * sexFactor - 5.4;

  const fatMassKg = weightKg * (navyBodyFatPct / 100);
  const leanMassKg = weightKg - fatMassKg;
  const fatMassLbs = weightLbs * (navyBodyFatPct / 100);
  const leanMassLbs = weightLbs - fatMassLbs;
  const category = classifyBodyFat(navyBodyFatPct, input.sex);

  return {
    ok: true,
    result: {
      unitSystem: input.unitSystem,
      sex: input.sex,
      navyBodyFatPct,
      bmiBodyFatPct,
      bmi,
      category,
      fatMassLbs,
      leanMassLbs,
      fatMassKg,
      leanMassKg,
      weightLbs,
      weightKg,
      navyEquationSummary,
    },
  };
}
