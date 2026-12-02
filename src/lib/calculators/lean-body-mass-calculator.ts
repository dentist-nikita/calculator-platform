export type UnitSystem = "us" | "metric";
export type Sex = "male" | "female";

export type LeanBodyMassField =
  | "heightFeet"
  | "heightInches"
  | "weightLbs"
  | "heightCm"
  | "weightKg";

export interface LeanBodyMassInput {
  unitSystem: UnitSystem;
  sex: Sex;
  heightFeet: string;
  heightInches: string;
  weightLbs: string;
  heightCm: string;
  weightKg: string;
}

export interface LbmFormulaResult {
  id: "boer" | "james" | "hume";
  name: string;
  year: number;
  lbmKg: number;
  lbmLbs: number;
  lbmPct: number;
  bodyFatPct: number;
  outOfDomain: boolean;
}

export interface LeanBodyMassResult {
  unitSystem: UnitSystem;
  sex: Sex;
  heightCm: number;
  weightKg: number;
  weightLbs: number;
  primaryBoer: LbmFormulaResult;
  formulas: LbmFormulaResult[];
  jamesWarning: boolean;
}

export type LeanBodyMassCalculation =
  | { ok: true; result: LeanBodyMassResult }
  | { ok: false; field: LeanBodyMassField; error: string };

export const INCH_TO_CM = 2.54;
export const LB_TO_KG = 0.45359237;

function parseBoundedNumber(
  raw: string,
  field: LeanBodyMassField,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; field: LeanBodyMassField; error: string } {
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

function makeFormulaResult(
  id: LbmFormulaResult["id"],
  name: string,
  year: number,
  lbmKg: number,
  totalWeightKg: number
): LbmFormulaResult {
  const outOfDomain = lbmKg <= 0 || lbmKg >= totalWeightKg;
  const lbmPct = (lbmKg / totalWeightKg) * 100;
  return {
    id,
    name,
    year,
    lbmKg,
    lbmLbs: lbmKg / LB_TO_KG,
    lbmPct,
    bodyFatPct: 100 - lbmPct,
    outOfDomain,
  };
}

/**
 * Calculates adult Lean Body Mass (LBM) using Boer (1984), James (1976), and Hume (1966).
 */
export function calculateLeanBodyMass(input: LeanBodyMassInput): LeanBodyMassCalculation {
  let heightCm: number;
  let weightKg: number;
  let weightLbs: number;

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

    const weightRes = parseBoundedNumber(input.weightLbs, "weightLbs", "Weight (lbs)", 55, 650);
    if (!weightRes.ok) return weightRes;

    const totalInches = feetRes.value * 12 + inchesRes.value;
    if (totalInches < 48 || totalInches > 96) {
      return {
        ok: false,
        field: "heightFeet",
        error: "Total height must be between 4 ft (48 in) and 8 ft (96 in).",
      };
    }

    heightCm = totalInches * INCH_TO_CM;
    weightLbs = weightRes.value;
    weightKg = weightLbs * LB_TO_KG;
  } else {
    const cmRes = parseBoundedNumber(input.heightCm, "heightCm", "Height (cm)", 120, 245);
    if (!cmRes.ok) return cmRes;

    const kgRes = parseBoundedNumber(input.weightKg, "weightKg", "Weight (kg)", 25, 300);
    if (!kgRes.ok) return kgRes;

    heightCm = cmRes.value;
    weightKg = kgRes.value;
    weightLbs = weightKg / LB_TO_KG;
  }

  const isMale = input.sex === "male";

  const boerKg = isMale
    ? 0.407 * weightKg + 0.267 * heightCm - 19.2
    : 0.252 * weightKg + 0.473 * heightCm - 48.3;

  const ratioSq = (weightKg / heightCm) ** 2;
  const jamesKg = isMale ? 1.1 * weightKg - 128 * ratioSq : 1.07 * weightKg - 148 * ratioSq;

  const humeKg = isMale
    ? 0.3281 * weightKg + 0.33929 * heightCm - 29.5336
    : 0.29569 * weightKg + 0.41813 * heightCm - 43.2933;

  const boer = makeFormulaResult("boer", "Boer", 1984, boerKg, weightKg);
  const james = makeFormulaResult("james", "James", 1976, jamesKg, weightKg);
  const hume = makeFormulaResult("hume", "Hume", 1966, humeKg, weightKg);

  return {
    ok: true,
    result: {
      unitSystem: input.unitSystem,
      sex: input.sex,
      heightCm,
      weightKg,
      weightLbs,
      primaryBoer: boer,
      formulas: [boer, james, hume],
      jamesWarning: james.outOfDomain,
    },
  };
}
