export type BacSex = "male" | "female";
export type WeightUnit = "lbs" | "kg";
export type AlcoholInputMode = "drinks" | "grams";

export type BacField = "bodyWeight" | "standardDrinks" | "alcoholGrams" | "hoursElapsed";

export interface BacInput {
  sex: BacSex;
  weightUnit: WeightUnit;
  bodyWeight: string;
  alcoholInputMode: AlcoholInputMode;
  standardDrinks: string;
  alcoholGrams: string;
  hoursElapsed: string;
}

export interface BacResult {
  sex: BacSex;
  widmarkR: number;
  weightKg: number;
  weightLbs: number;
  alcoholGrams: number;
  standardDrinksEquivalent: number;
  hoursElapsed: number;
  peakBacPercent: number;
  estimatedBacPercent: number;
  hoursToZeroFromNow: number;
  totalHoursToZeroFromStart: number;
  aboveUsLegalLimit: boolean;
  impairmentBand: string;
  formulaSummary: string;
}

export type BacCalculation =
  | { ok: true; result: BacResult }
  | { ok: false; field: BacField; error: string };

export const WIDMARK_R_MALE = 0.68;
export const WIDMARK_R_FEMALE = 0.55;
export const US_STANDARD_DRINK_GRAMS = 14;
export const BAC_ELIMINATION_RATE_PER_HOUR = 0.015;
export const US_LEGAL_DUI_LIMIT = 0.08;
export const LB_TO_KG = 0.45359237;

const NUMBER_RE = /^[+-]?(?:\d+\.?\d*|\.\d+)$/;

function parseBoundedNumber(
  raw: string,
  min: number,
  max: number,
  label: string
): { ok: true; value: number } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, error: `Enter ${label}.` };
  }
  if (trimmed.length > 32 || !NUMBER_RE.test(trimmed)) {
    return { ok: false, error: `${label} must be a valid number.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, error: `${label} must be finite.` };
  }
  if (value < min || value > max) {
    return { ok: false, error: `${label} must be between ${min} and ${max}.` };
  }
  return { ok: true, value };
}

function classifyImpairmentBand(bac: number): string {
  if (bac <= 0) return "0.00% — Estimated cleared";
  if (bac < 0.02) return "0.001% – 0.019% — Minimal / trace";
  if (bac < 0.05) return "0.02% – 0.049% — Mild relaxation, altered judgment";
  if (bac < 0.08) return "0.05% – 0.079% — Impaired coordination & reaction time";
  if (bac < 0.15) return "0.08% – 0.149% — Legally impaired in all US states (≥ 0.08%)";
  if (bac < 0.30) return "0.15% – 0.299% — Severe motor & cognitive impairment";
  return "≥ 0.30% — Potentially life-threatening alcohol poisoning range";
}

export function calculateBac(input: BacInput): BacCalculation {
  const weightBounds =
    input.weightUnit === "lbs"
      ? { min: 60, max: 600, label: "Body weight (lbs)" }
      : { min: 27, max: 275, label: "Body weight (kg)" };

  const weightParsed = parseBoundedNumber(
    input.bodyWeight,
    weightBounds.min,
    weightBounds.max,
    weightBounds.label
  );
  if (!weightParsed.ok) {
    return { ok: false, field: "bodyWeight", error: weightParsed.error };
  }

  let alcoholGrams: number;
  if (input.alcoholInputMode === "drinks") {
    const drinksParsed = parseBoundedNumber(
      input.standardDrinks,
      0,
      30,
      "US standard drinks"
    );
    if (!drinksParsed.ok) {
      return { ok: false, field: "standardDrinks", error: drinksParsed.error };
    }
    alcoholGrams = drinksParsed.value * US_STANDARD_DRINK_GRAMS;
  } else {
    const gramsParsed = parseBoundedNumber(
      input.alcoholGrams,
      0,
      420,
      "Pure alcohol (grams)"
    );
    if (!gramsParsed.ok) {
      return { ok: false, field: "alcoholGrams", error: gramsParsed.error };
    }
    alcoholGrams = gramsParsed.value;
  }

  const hoursParsed = parseBoundedNumber(
    input.hoursElapsed,
    0,
    48,
    "Hours since first drink"
  );
  if (!hoursParsed.ok) {
    return { ok: false, field: "hoursElapsed", error: hoursParsed.error };
  }

  const weightKg =
    input.weightUnit === "kg" ? weightParsed.value : weightParsed.value * LB_TO_KG;
  const weightLbs = weightKg / LB_TO_KG;
  const weightGrams = weightKg * 1000;
  const widmarkR = input.sex === "male" ? WIDMARK_R_MALE : WIDMARK_R_FEMALE;
  const hoursElapsed = hoursParsed.value;

  const peakBacPercent = (alcoholGrams / (weightGrams * widmarkR)) * 100;
  const estimatedBacPercent = Math.max(
    0,
    peakBacPercent - BAC_ELIMINATION_RATE_PER_HOUR * hoursElapsed
  );
  const hoursToZeroFromNow = estimatedBacPercent / BAC_ELIMINATION_RATE_PER_HOUR;
  const totalHoursToZeroFromStart = peakBacPercent / BAC_ELIMINATION_RATE_PER_HOUR;

  return {
    ok: true,
    result: {
      sex: input.sex,
      widmarkR,
      weightKg,
      weightLbs,
      alcoholGrams,
      standardDrinksEquivalent: alcoholGrams / US_STANDARD_DRINK_GRAMS,
      hoursElapsed,
      peakBacPercent,
      estimatedBacPercent,
      hoursToZeroFromNow,
      totalHoursToZeroFromStart,
      aboveUsLegalLimit: estimatedBacPercent >= US_LEGAL_DUI_LIMIT,
      impairmentBand: classifyImpairmentBand(estimatedBacPercent),
      formulaSummary: `BAC% = (${alcoholGrams.toFixed(1)} g ÷ (${Math.round(weightGrams)} g × ${widmarkR})) × 100 − (0.015 × ${hoursElapsed})`,
    },
  };
}
