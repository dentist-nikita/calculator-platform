export type UnitSystem = "us" | "metric";

export type HealthyWeightField = "heightFeet" | "heightInches" | "heightCm";

export interface HealthyWeightInput {
  unitSystem: UnitSystem;
  heightFeet: string;
  heightInches: string;
  heightCm: string;
}

export interface WeightBandRow {
  id: string;
  category: string;
  bmiRange: string;
  minKg: number | null;
  maxKg: number | null;
  minLbs: number | null;
  maxLbs: number | null;
}

export interface HealthyWeightResult {
  unitSystem: UnitSystem;
  heightCm: number;
  heightM: number;
  totalInches: number;
  healthyMinKg: number;
  healthyMaxKg: number;
  healthyMidKg: number;
  healthyMinLbs: number;
  healthyMaxLbs: number;
  healthyMidLbs: number;
  bands: WeightBandRow[];
}

export type HealthyWeightCalculation =
  | { ok: true; result: HealthyWeightResult }
  | { ok: false; field: HealthyWeightField; error: string };

export const INCH_TO_CM = 2.54;
export const LB_TO_KG = 0.45359237;
export const HEALTHY_BMI_MIN = 18.5;
export const HEALTHY_BMI_MAX = 24.9;
export const HEALTHY_BMI_MID = 21.7;

function parseBoundedNumber(
  raw: string,
  field: HealthyWeightField,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; field: HealthyWeightField; error: string } {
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
 * Calculates CDC/WHO healthy adult weight range (BMI 18.5–24.9 kg/m²) and
 * category weight thresholds from height.
 */
export function calculateHealthyWeight(input: HealthyWeightInput): HealthyWeightCalculation {
  let heightCm: number;
  let totalInches: number;

  if (input.unitSystem === "us") {
    const feetRes = parseBoundedNumber(input.heightFeet, "heightFeet", "Height (feet)", 2, 8);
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
    if (totalInches < 36 || totalInches > 96) {
      return {
        ok: false,
        field: "heightFeet",
        error: "Total height must be between 3 ft (36 in) and 8 ft (96 in).",
      };
    }
    heightCm = totalInches * INCH_TO_CM;
  } else {
    const cmRes = parseBoundedNumber(input.heightCm, "heightCm", "Height (cm)", 90, 245);
    if (!cmRes.ok) return cmRes;
    heightCm = cmRes.value;
    totalInches = heightCm / INCH_TO_CM;
  }

  const heightM = heightCm / 100;
  const hSq = heightM * heightM;

  const kgAt = (bmi: number) => bmi * hSq;
  const lbsAt = (bmi: number) => kgAt(bmi) / LB_TO_KG;

  const healthyMinKg = kgAt(HEALTHY_BMI_MIN);
  const healthyMaxKg = kgAt(HEALTHY_BMI_MAX);
  const healthyMidKg = kgAt(HEALTHY_BMI_MID);

  const bands: WeightBandRow[] = [
    {
      id: "underweight",
      category: "Underweight",
      bmiRange: "< 18.5",
      minKg: null,
      maxKg: kgAt(18.5),
      minLbs: null,
      maxLbs: lbsAt(18.5),
    },
    {
      id: "healthy",
      category: "Healthy Weight",
      bmiRange: "18.5 – 24.9",
      minKg: healthyMinKg,
      maxKg: healthyMaxKg,
      minLbs: healthyMinKg / LB_TO_KG,
      maxLbs: healthyMaxKg / LB_TO_KG,
    },
    {
      id: "overweight",
      category: "Overweight",
      bmiRange: "25.0 – 29.9",
      minKg: kgAt(25.0),
      maxKg: kgAt(29.9),
      minLbs: lbsAt(25.0),
      maxLbs: lbsAt(29.9),
    },
    {
      id: "obesity-1",
      category: "Obesity (Class I)",
      bmiRange: "30.0 – 34.9",
      minKg: kgAt(30.0),
      maxKg: kgAt(34.9),
      minLbs: lbsAt(30.0),
      maxLbs: lbsAt(34.9),
    },
    {
      id: "obesity-2",
      category: "Obesity (Class II+)",
      bmiRange: "≥ 35.0",
      minKg: kgAt(35.0),
      maxKg: null,
      minLbs: lbsAt(35.0),
      maxLbs: null,
    },
  ];

  return {
    ok: true,
    result: {
      unitSystem: input.unitSystem,
      heightCm,
      heightM,
      totalInches,
      healthyMinKg,
      healthyMaxKg,
      healthyMidKg,
      healthyMinLbs: healthyMinKg / LB_TO_KG,
      healthyMaxLbs: healthyMaxKg / LB_TO_KG,
      healthyMidLbs: healthyMidKg / LB_TO_KG,
      bands,
    },
  };
}
