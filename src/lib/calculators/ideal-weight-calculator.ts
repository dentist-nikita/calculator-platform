export type UnitSystem = "us" | "metric";
export type Sex = "male" | "female";

export type IdealWeightField = "heightFeet" | "heightInches" | "heightCm";

export interface IdealWeightInput {
  unitSystem: UnitSystem;
  sex: Sex;
  heightFeet: string;
  heightInches: string;
  heightCm: string;
}

export interface FormulaEstimate {
  id: "robinson" | "miller" | "devine" | "hamwi";
  name: string;
  year: number;
  weightKg: number;
  weightLbs: number;
}

export interface IdealWeightResult {
  unitSystem: UnitSystem;
  sex: Sex;
  heightCm: number;
  totalInches: number;
  inchesOverFiveFeet: number;
  belowFiveFeetWarning: boolean;
  formulas: FormulaEstimate[];
  averageKg: number;
  averageLbs: number;
  minFormulaKg: number;
  maxFormulaKg: number;
  minFormulaLbs: number;
  maxFormulaLbs: number;
  bmiHealthyMinKg: number;
  bmiHealthyMaxKg: number;
  bmiHealthyMinLbs: number;
  bmiHealthyMaxLbs: number;
}

export type IdealWeightCalculation =
  | { ok: true; result: IdealWeightResult }
  | { ok: false; field: IdealWeightField; error: string };

export const INCH_TO_CM = 2.54;
export const LB_TO_KG = 0.45359237;
export const HEALTHY_BMI_MIN = 18.5;
export const HEALTHY_BMI_MAX = 24.9;

function parseBoundedNumber(
  raw: string,
  field: IdealWeightField,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; field: IdealWeightField; error: string } {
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

/**
 * Computes adult Ideal Body Weight (IBW) across Robinson (1983), Miller (1983),
 * Devine (1974), and Hamwi (1964), alongside the WHO/CDC Healthy BMI range (18.5-24.9).
 */
export function calculateIdealWeight(input: IdealWeightInput): IdealWeightCalculation {
  let heightCm: number;
  let totalInches: number;

  if (input.unitSystem === "us") {
    const feetRes = parseBoundedNumber(input.heightFeet, "heightFeet", "Height (feet)", 4, 8);
    if (!feetRes.ok) return feetRes;

    const inchesRes = parseBoundedNumber(
      input.heightInches,
      "heightInches",
      "Height (inches)",
      0,
      11.99
    );
    if (!inchesRes.ok) return inchesRes;

    totalInches = feetRes.value * 12 + inchesRes.value;
    if (totalInches < 48 || totalInches > 96) {
      return {
        ok: false,
        field: "heightFeet",
        error: "Total height must be between 4 ft (48 in) and 8 ft (96 in).",
      };
    }
    heightCm = totalInches * INCH_TO_CM;
  } else {
    const cmRes = parseBoundedNumber(input.heightCm, "heightCm", "Height (cm)", 120, 245);
    if (!cmRes.ok) return cmRes;
    heightCm = cmRes.value;
    totalInches = heightCm / INCH_TO_CM;
  }

  const inchesOverFiveFeet = totalInches - 60;
  const isMale = input.sex === "male";

  const robinsonKg = (isMale ? 52 : 49) + (isMale ? 1.9 : 1.7) * inchesOverFiveFeet;
  const millerKg = (isMale ? 56.2 : 53.1) + (isMale ? 1.41 : 1.36) * inchesOverFiveFeet;
  const devineKg = (isMale ? 50.0 : 45.5) + 2.3 * inchesOverFiveFeet;
  const hamwiKg = (isMale ? 48.0 : 45.5) + (isMale ? 2.7 : 2.2) * inchesOverFiveFeet;

  const formulas: FormulaEstimate[] = [
    {
      id: "robinson",
      name: "Robinson",
      year: 1983,
      weightKg: robinsonKg,
      weightLbs: robinsonKg / LB_TO_KG,
    },
    {
      id: "miller",
      name: "Miller",
      year: 1983,
      weightKg: millerKg,
      weightLbs: millerKg / LB_TO_KG,
    },
    {
      id: "devine",
      name: "Devine",
      year: 1974,
      weightKg: devineKg,
      weightLbs: devineKg / LB_TO_KG,
    },
    {
      id: "hamwi",
      name: "Hamwi",
      year: 1964,
      weightKg: hamwiKg,
      weightLbs: hamwiKg / LB_TO_KG,
    },
  ];

  const weightsKg = formulas.map((f) => f.weightKg);
  const averageKg = weightsKg.reduce((sum, w) => sum + w, 0) / formulas.length;
  const minFormulaKg = Math.min(...weightsKg);
  const maxFormulaKg = Math.max(...weightsKg);

  const heightM = heightCm / 100;
  const bmiHealthyMinKg = HEALTHY_BMI_MIN * heightM * heightM;
  const bmiHealthyMaxKg = HEALTHY_BMI_MAX * heightM * heightM;

  return {
    ok: true,
    result: {
      unitSystem: input.unitSystem,
      sex: input.sex,
      heightCm,
      totalInches,
      inchesOverFiveFeet,
      belowFiveFeetWarning: totalInches < 60,
      formulas,
      averageKg,
      averageLbs: averageKg / LB_TO_KG,
      minFormulaKg,
      maxFormulaKg,
      minFormulaLbs: minFormulaKg / LB_TO_KG,
      maxFormulaLbs: maxFormulaKg / LB_TO_KG,
      bmiHealthyMinKg,
      bmiHealthyMaxKg,
      bmiHealthyMinLbs: bmiHealthyMinKg / LB_TO_KG,
      bmiHealthyMaxLbs: bmiHealthyMaxKg / LB_TO_KG,
    },
  };
}
