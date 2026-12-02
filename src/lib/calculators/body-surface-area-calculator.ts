export type UnitSystem = "us" | "metric";

export type BodySurfaceAreaField =
  | "heightFeet"
  | "heightInches"
  | "weightLbs"
  | "heightCm"
  | "weightKg";

export interface BodySurfaceAreaInput {
  unitSystem: UnitSystem;
  heightFeet: string;
  heightInches: string;
  weightLbs: string;
  heightCm: string;
  weightKg: string;
}

export interface BsaFormulaResult {
  id: "dubois" | "mosteller" | "haycock" | "gehan-george";
  name: string;
  year: number;
  bsaM2: number;
  bsaFt2: number;
  bsaCm2: number;
}

export interface BodySurfaceAreaResult {
  unitSystem: UnitSystem;
  heightCm: number;
  weightKg: number;
  primaryMosteller: BsaFormulaResult;
  formulas: BsaFormulaResult[];
}

export type BodySurfaceAreaCalculation =
  | { ok: true; result: BodySurfaceAreaResult }
  | { ok: false; field: BodySurfaceAreaField; error: string };

export const INCH_TO_CM = 2.54;
export const LB_TO_KG = 0.45359237;
export const M2_TO_FT2 = 10.7639104167;

function parseBoundedNumber(
  raw: string,
  field: BodySurfaceAreaField,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; field: BodySurfaceAreaField; error: string } {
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

function makeBsaRow(
  id: BsaFormulaResult["id"],
  name: string,
  year: number,
  bsaM2: number
): BsaFormulaResult {
  return {
    id,
    name,
    year,
    bsaM2,
    bsaFt2: bsaM2 * M2_TO_FT2,
    bsaCm2: bsaM2 * 10000,
  };
}

/**
 * Calculates Body Surface Area (BSA in m²) using:
 * - Du Bois & Du Bois (1916): 0.007184 * W^0.425 * H^0.725
 * - Mosteller (1987): sqrt((H * W) / 3600)
 * - Haycock (1978): 0.024265 * W^0.5378 * H^0.3964
 * - Gehan & George (1970): 0.0235 * W^0.51456 * H^0.42246
 */
export function calculateBodySurfaceArea(
  input: BodySurfaceAreaInput
): BodySurfaceAreaCalculation {
  let heightCm: number;
  let weightKg: number;

  if (input.unitSystem === "us") {
    const feetRes = parseBoundedNumber(input.heightFeet, "heightFeet", "Height (feet)", 1, 8);
    if (!feetRes.ok) return feetRes;

    const inchesRes = parseBoundedNumber(
      input.heightInches,
      "heightInches",
      "Height (inches)",
      0,
      11.99
    );
    if (!inchesRes.ok) return inchesRes;

    const weightRes = parseBoundedNumber(input.weightLbs, "weightLbs", "Weight (lbs)", 5, 700);
    if (!weightRes.ok) return weightRes;

    const totalInches = feetRes.value * 12 + inchesRes.value;
    if (totalInches < 12 || totalInches > 96) {
      return {
        ok: false,
        field: "heightFeet",
        error: "Total height must be between 1 ft (12 in) and 8 ft (96 in).",
      };
    }

    heightCm = totalInches * INCH_TO_CM;
    weightKg = weightRes.value * LB_TO_KG;
  } else {
    const cmRes = parseBoundedNumber(input.heightCm, "heightCm", "Height (cm)", 30, 245);
    if (!cmRes.ok) return cmRes;

    const kgRes = parseBoundedNumber(input.weightKg, "weightKg", "Weight (kg)", 2, 320);
    if (!kgRes.ok) return kgRes;

    heightCm = cmRes.value;
    weightKg = kgRes.value;
  }

  const dubois = makeBsaRow(
    "dubois",
    "Du Bois & Du Bois",
    1916,
    0.007184 * Math.pow(weightKg, 0.425) * Math.pow(heightCm, 0.725)
  );
  const mosteller = makeBsaRow(
    "mosteller",
    "Mosteller",
    1987,
    Math.sqrt((heightCm * weightKg) / 3600)
  );
  const haycock = makeBsaRow(
    "haycock",
    "Haycock",
    1978,
    0.024265 * Math.pow(weightKg, 0.5378) * Math.pow(heightCm, 0.3964)
  );
  const gehanGeorge = makeBsaRow(
    "gehan-george",
    "Gehan & George",
    1970,
    0.0235 * Math.pow(weightKg, 0.51456) * Math.pow(heightCm, 0.42246)
  );

  return {
    ok: true,
    result: {
      unitSystem: input.unitSystem,
      heightCm,
      weightKg,
      primaryMosteller: mosteller,
      formulas: [mosteller, dubois, haycock, gehanGeorge],
    },
  };
}
