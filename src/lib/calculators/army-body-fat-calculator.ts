export type UnitSystem = "us" | "metric";
export type Sex = "male" | "female";

export type ArmyBodyFatField =
  | "age"
  | "weightLbs"
  | "waistInches"
  | "weightKg"
  | "waistCm";

export interface ArmyBodyFatInput {
  unitSystem: UnitSystem;
  sex: Sex;
  age: string;
  weightLbs: string;
  waistInches: string;
  weightKg: string;
  waistCm: string;
}

export interface AgeStandardRow {
  id: string;
  ageGroup: string;
  maleMaxPct: number;
  femaleMaxPct: number;
}

export const AR_600_9_STANDARDS: readonly AgeStandardRow[] = [
  { id: "17-20", ageGroup: "17–20 years", maleMaxPct: 20, femaleMaxPct: 30 },
  { id: "21-27", ageGroup: "21–27 years", maleMaxPct: 22, femaleMaxPct: 32 },
  { id: "28-39", ageGroup: "28–39 years", maleMaxPct: 24, femaleMaxPct: 34 },
  { id: "40+", ageGroup: "40+ years", maleMaxPct: 26, femaleMaxPct: 36 },
] as const;

export interface ArmyBodyFatResult {
  unitSystem: UnitSystem;
  sex: Sex;
  age: number;
  weightLbs: number;
  weightKg: number;
  waistInches: number;
  waistCm: number;
  rawBodyFatPct: number;
  bodyFatPct: number;
  fatMassLbs: number;
  fatMassKg: number;
  leanMassLbs: number;
  leanMassKg: number;
  maxAllowablePct: number;
  ageGroupId: string;
  ageGroupLabel: string;
  meetsStandard: boolean;
  marginPct: number;
}

export type ArmyBodyFatCalculation =
  | { ok: true; result: ArmyBodyFatResult }
  | { ok: false; field: ArmyBodyFatField; error: string };

export const INCH_TO_CM = 2.54;
export const LB_TO_KG = 0.45359237;

function parseBoundedNumber(
  raw: string,
  field: ArmyBodyFatField,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; field: ArmyBodyFatField; error: string } {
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
    return { ok: false, field, error: `${label} must be between ${min} and ${max}.` };
  }
  return { ok: true, value };
}

function getStandardForAge(age: number): AgeStandardRow {
  if (age <= 20) return AR_600_9_STANDARDS[0];
  if (age <= 27) return AR_600_9_STANDARDS[1];
  if (age <= 39) return AR_600_9_STANDARDS[2];
  return AR_600_9_STANDARDS[3];
}

/**
 * Calculates body fat percentage using the US Army Directive 2023-11 / AR 600-9
 * single-site circumference formula (effective June 2023):
 *   Male:   %BF = -26.97 - (0.12 * weight_lbs) + (1.99 * waist_in)
 *   Female: %BF =  -9.15 - (0.015 * weight_lbs) + (1.27 * waist_in)
 */
export function calculateArmyBodyFat(input: ArmyBodyFatInput): ArmyBodyFatCalculation {
  const ageRes = parseBoundedNumber(input.age, "age", "Age", 17, 80);
  if (!ageRes.ok) return ageRes;
  const age = Math.floor(ageRes.value);
  if (age !== ageRes.value) {
    return { ok: false, field: "age", error: "Age must be a whole number between 17 and 80." };
  }

  let weightLbs: number;
  let weightKg: number;
  let waistInches: number;
  let waistCm: number;

  if (input.unitSystem === "us") {
    const wRes = parseBoundedNumber(input.weightLbs, "weightLbs", "Weight (lbs)", 70, 500);
    if (!wRes.ok) return wRes;
    const waistRes = parseBoundedNumber(
      input.waistInches,
      "waistInches",
      "Waist circumference (in)",
      18,
      80
    );
    if (!waistRes.ok) return waistRes;

    weightLbs = wRes.value;
    weightKg = weightLbs * LB_TO_KG;
    waistInches = waistRes.value;
    waistCm = waistInches * INCH_TO_CM;
  } else {
    const wRes = parseBoundedNumber(input.weightKg, "weightKg", "Weight (kg)", 32, 230);
    if (!wRes.ok) return wRes;
    const waistRes = parseBoundedNumber(
      input.waistCm,
      "waistCm",
      "Waist circumference (cm)",
      45,
      205
    );
    if (!waistRes.ok) return waistRes;

    weightKg = wRes.value;
    weightLbs = weightKg / LB_TO_KG;
    waistCm = waistRes.value;
    waistInches = waistCm / INCH_TO_CM;
  }

  const rawBodyFatPct =
    input.sex === "male"
      ? -26.97 - 0.12 * weightLbs + 1.99 * waistInches
      : -9.15 - 0.015 * weightLbs + 1.27 * waistInches;

  if (rawBodyFatPct <= 0 || rawBodyFatPct >= 75) {
    return {
      ok: false,
      field: input.unitSystem === "us" ? "waistInches" : "waistCm",
      error:
        "Entered weight and waist circumference fall outside the valid physiological range for the AR 600-9 equation.",
    };
  }

  const bodyFatPct = rawBodyFatPct;
  const fatMassLbs = weightLbs * (bodyFatPct / 100);
  const fatMassKg = weightKg * (bodyFatPct / 100);
  const leanMassLbs = weightLbs - fatMassLbs;
  const leanMassKg = weightKg - fatMassKg;

  const standard = getStandardForAge(age);
  const maxAllowablePct =
    input.sex === "male" ? standard.maleMaxPct : standard.femaleMaxPct;
  const roundedForCompliance = Math.round(bodyFatPct);
  const meetsStandard = roundedForCompliance <= maxAllowablePct;
  const marginPct = maxAllowablePct - bodyFatPct;

  return {
    ok: true,
    result: {
      unitSystem: input.unitSystem,
      sex: input.sex,
      age,
      weightLbs,
      weightKg,
      waistInches,
      waistCm,
      rawBodyFatPct,
      bodyFatPct,
      fatMassLbs,
      fatMassKg,
      leanMassLbs,
      leanMassKg,
      maxAllowablePct,
      ageGroupId: standard.id,
      ageGroupLabel: standard.ageGroup,
      meetsStandard,
      marginPct,
    },
  };
}
