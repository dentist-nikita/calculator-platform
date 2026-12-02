export type UnitSystem = "us" | "metric";
export type PregnancyCountType = "singleton" | "twins";
export type PrePregnancyBmiCategoryId = "underweight" | "normal" | "overweight" | "obese";

export type PregnancyWeightGainField =
  | "currentWeek"
  | "heightFeet"
  | "heightInches"
  | "preWeightLbs"
  | "currentWeightLbs"
  | "heightCm"
  | "preWeightKg"
  | "currentWeightKg";

export interface PregnancyWeightGainInput {
  unitSystem: UnitSystem;
  pregnancyType: PregnancyCountType;
  currentWeek: string;
  heightFeet: string;
  heightInches: string;
  preWeightLbs: string;
  currentWeightLbs: string;
  heightCm: string;
  preWeightKg: string;
  currentWeightKg: string;
}

export interface WeightGainGuidelineRow {
  categoryId: PrePregnancyBmiCategoryId;
  categoryLabel: string;
  bmiRangeLabel: string;
  singletonTotalLbs: [number, number];
  singletonTotalKg: [number, number];
  singletonWeeklyRateLbs: string;
  twinsTotalLbs: [number, number] | null;
  twinsTotalKg: [number, number] | null;
}

export interface PregnancyWeightGainResult {
  unitSystem: UnitSystem;
  pregnancyType: PregnancyCountType;
  currentWeek: number;
  prePregnancyBmi: number;
  bmiCategoryId: PrePregnancyBmiCategoryId;
  bmiCategoryLabel: string;
  hasOfficialGuideline: boolean;
  totalRecommendedMinLbs: number | null;
  totalRecommendedMaxLbs: number | null;
  totalRecommendedMinKg: number | null;
  totalRecommendedMaxKg: number | null;
  currentWeekMinLbs: number | null;
  currentWeekMaxLbs: number | null;
  currentWeekMinKg: number | null;
  currentWeekMaxKg: number | null;
  actualGainLbs: number;
  actualGainKg: number;
  statusLabel: "Below recommended range" | "Within recommended range" | "Above recommended range" | "Individualized clinical guidance";
  formulaSummary: string;
}

export type PregnancyWeightGainCalculation =
  | { ok: true; result: PregnancyWeightGainResult }
  | { ok: false; field: PregnancyWeightGainField; error: string };

export const INCH_TO_CM = 2.54;
export const LB_TO_KG = 0.45359237;
export const FIRST_TRIMESTER_WEEKS = 13;
export const FULL_TERM_WEEKS = 40;
export const FIRST_TRIMESTER_MIN_LBS = 1.1;
export const FIRST_TRIMESTER_MAX_LBS = 4.4;

export const IOM_2009_GUIDELINES: readonly WeightGainGuidelineRow[] = [
  {
    categoryId: "underweight",
    categoryLabel: "Underweight",
    bmiRangeLabel: "< 18.5",
    singletonTotalLbs: [28, 40],
    singletonTotalKg: [12.5, 18.0],
    singletonWeeklyRateLbs: "1.0 – 1.3 lb/wk",
    twinsTotalLbs: null,
    twinsTotalKg: null,
  },
  {
    categoryId: "normal",
    categoryLabel: "Normal Weight",
    bmiRangeLabel: "18.5 – 24.9",
    singletonTotalLbs: [25, 35],
    singletonTotalKg: [11.5, 16.0],
    singletonWeeklyRateLbs: "0.8 – 1.0 lb/wk",
    twinsTotalLbs: [37, 54],
    twinsTotalKg: [16.8, 24.5],
  },
  {
    categoryId: "overweight",
    categoryLabel: "Overweight",
    bmiRangeLabel: "25.0 – 29.9",
    singletonTotalLbs: [15, 25],
    singletonTotalKg: [7.0, 11.5],
    singletonWeeklyRateLbs: "0.5 – 0.7 lb/wk",
    twinsTotalLbs: [31, 50],
    twinsTotalKg: [14.1, 22.7],
  },
  {
    categoryId: "obese",
    categoryLabel: "Obese",
    bmiRangeLabel: "≥ 30.0",
    singletonTotalLbs: [11, 20],
    singletonTotalKg: [5.0, 9.0],
    singletonWeeklyRateLbs: "0.4 – 0.6 lb/wk",
    twinsTotalLbs: [25, 42],
    twinsTotalKg: [11.3, 19.1],
  },
] as const;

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

function parseBoundedInt(
  raw: string,
  min: number,
  max: number,
  label: string
): { ok: true; value: number } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, error: `Enter ${label}.` };
  }
  if (trimmed.length > 32 || !/^\d+$/.test(trimmed)) {
    return { ok: false, error: `${label} must be a whole number.` };
  }
  const value = Number(trimmed);
  if (!Number.isSafeInteger(value) || value < min || value > max) {
    return { ok: false, error: `${label} must be between ${min} and ${max}.` };
  }
  return { ok: true, value };
}

function classifyPrePregnancyBmi(bmi: number): WeightGainGuidelineRow {
  if (bmi < 18.5) return IOM_2009_GUIDELINES[0];
  if (bmi < 25.0) return IOM_2009_GUIDELINES[1];
  if (bmi < 30.0) return IOM_2009_GUIDELINES[2];
  return IOM_2009_GUIDELINES[3];
}

function interpolateWeekGainLbs(week: number, totalMinLbs: number, totalMaxLbs: number): [number, number] {
  if (week <= FIRST_TRIMESTER_WEEKS) {
    const ratio = week / FIRST_TRIMESTER_WEEKS;
    return [FIRST_TRIMESTER_MIN_LBS * ratio, FIRST_TRIMESTER_MAX_LBS * ratio];
  }
  const remainingFraction = (week - FIRST_TRIMESTER_WEEKS) / (FULL_TERM_WEEKS - FIRST_TRIMESTER_WEEKS);
  const minGain = FIRST_TRIMESTER_MIN_LBS + (totalMinLbs - FIRST_TRIMESTER_MIN_LBS) * remainingFraction;
  const maxGain = FIRST_TRIMESTER_MAX_LBS + (totalMaxLbs - FIRST_TRIMESTER_MAX_LBS) * remainingFraction;
  return [minGain, maxGain];
}

export function calculatePregnancyWeightGain(
  input: PregnancyWeightGainInput
): PregnancyWeightGainCalculation {
  const weekParsed = parseBoundedInt(input.currentWeek, 1, 40, "Pregnancy week");
  if (!weekParsed.ok) {
    return { ok: false, field: "currentWeek", error: weekParsed.error };
  }
  const currentWeek = weekParsed.value;

  let heightMeters: number;
  let preWeightKg: number;
  let currentWeightKg: number;
  let preWeightLbs: number;
  let currentWeightLbs: number;

  if (input.unitSystem === "us") {
    const ftParsed = parseBoundedNumber(input.heightFeet, 3, 7, "Height (feet)");
    if (!ftParsed.ok) {
      return { ok: false, field: "heightFeet", error: ftParsed.error };
    }
    const inParsed = parseBoundedNumber(input.heightInches, 0, 11.99, "Height (inches)");
    if (!inParsed.ok) {
      return { ok: false, field: "heightInches", error: inParsed.error };
    }
    const preParsed = parseBoundedNumber(
      input.preWeightLbs,
      60,
      500,
      "Pre-pregnancy weight (lbs)"
    );
    if (!preParsed.ok) {
      return { ok: false, field: "preWeightLbs", error: preParsed.error };
    }
    const curParsed = parseBoundedNumber(
      input.currentWeightLbs,
      60,
      600,
      "Current weight (lbs)"
    );
    if (!curParsed.ok) {
      return { ok: false, field: "currentWeightLbs", error: curParsed.error };
    }
    const totalInches = ftParsed.value * 12 + inParsed.value;
    if (totalInches <= 0) {
      return { ok: false, field: "heightFeet", error: "Height must be greater than 0." };
    }
    heightMeters = (totalInches * INCH_TO_CM) / 100;
    preWeightLbs = preParsed.value;
    currentWeightLbs = curParsed.value;
    preWeightKg = preWeightLbs * LB_TO_KG;
    currentWeightKg = currentWeightLbs * LB_TO_KG;
  } else {
    const cmParsed = parseBoundedNumber(input.heightCm, 100, 230, "Height (cm)");
    if (!cmParsed.ok) {
      return { ok: false, field: "heightCm", error: cmParsed.error };
    }
    const preParsed = parseBoundedNumber(
      input.preWeightKg,
      25,
      230,
      "Pre-pregnancy weight (kg)"
    );
    if (!preParsed.ok) {
      return { ok: false, field: "preWeightKg", error: preParsed.error };
    }
    const curParsed = parseBoundedNumber(
      input.currentWeightKg,
      25,
      275,
      "Current weight (kg)"
    );
    if (!curParsed.ok) {
      return { ok: false, field: "currentWeightKg", error: curParsed.error };
    }
    heightMeters = cmParsed.value / 100;
    preWeightKg = preParsed.value;
    currentWeightKg = curParsed.value;
    preWeightLbs = preWeightKg / LB_TO_KG;
    currentWeightLbs = currentWeightKg / LB_TO_KG;
  }

  const prePregnancyBmi = preWeightKg / (heightMeters * heightMeters);
  const guideline = classifyPrePregnancyBmi(prePregnancyBmi);
  const actualGainLbs = currentWeightLbs - preWeightLbs;
  const actualGainKg = currentWeightKg - preWeightKg;

  const totalRangeLbs =
    input.pregnancyType === "singleton" ? guideline.singletonTotalLbs : guideline.twinsTotalLbs;
  const totalRangeKg =
    input.pregnancyType === "singleton" ? guideline.singletonTotalKg : guideline.twinsTotalKg;

  if (!totalRangeLbs || !totalRangeKg) {
    return {
      ok: true,
      result: {
        unitSystem: input.unitSystem,
        pregnancyType: input.pregnancyType,
        currentWeek,
        prePregnancyBmi,
        bmiCategoryId: guideline.categoryId,
        bmiCategoryLabel: guideline.categoryLabel,
        hasOfficialGuideline: false,
        totalRecommendedMinLbs: null,
        totalRecommendedMaxLbs: null,
        totalRecommendedMinKg: null,
        totalRecommendedMaxKg: null,
        currentWeekMinLbs: null,
        currentWeekMaxLbs: null,
        currentWeekMinKg: null,
        currentWeekMaxKg: null,
        actualGainLbs,
        actualGainKg,
        statusLabel: "Individualized clinical guidance",
        formulaSummary: `Pre-pregnancy BMI = ${prePregnancyBmi.toFixed(1)} kg/m² (${guideline.categoryLabel}); IOM 2009 lists insufficient data for underweight twin targets`,
      },
    };
  }

  const [weekMinLbs, weekMaxLbs] = interpolateWeekGainLbs(
    currentWeek,
    totalRangeLbs[0],
    totalRangeLbs[1]
  );
  const weekMinKg = weekMinLbs * LB_TO_KG;
  const weekMaxKg = weekMaxLbs * LB_TO_KG;

  let statusLabel: PregnancyWeightGainResult["statusLabel"] = "Within recommended range";
  if (actualGainLbs < weekMinLbs - 0.05) {
    statusLabel = "Below recommended range";
  } else if (actualGainLbs > weekMaxLbs + 0.05) {
    statusLabel = "Above recommended range";
  }

  return {
    ok: true,
    result: {
      unitSystem: input.unitSystem,
      pregnancyType: input.pregnancyType,
      currentWeek,
      prePregnancyBmi,
      bmiCategoryId: guideline.categoryId,
      bmiCategoryLabel: guideline.categoryLabel,
      hasOfficialGuideline: true,
      totalRecommendedMinLbs: totalRangeLbs[0],
      totalRecommendedMaxLbs: totalRangeLbs[1],
      totalRecommendedMinKg: totalRangeKg[0],
      totalRecommendedMaxKg: totalRangeKg[1],
      currentWeekMinLbs: weekMinLbs,
      currentWeekMaxLbs: weekMaxLbs,
      currentWeekMinKg: weekMinKg,
      currentWeekMaxKg: weekMaxKg,
      actualGainLbs,
      actualGainKg,
      statusLabel,
      formulaSummary: `Pre-pregnancy BMI = ${prePregnancyBmi.toFixed(1)} kg/m² (${guideline.categoryLabel}) · IOM 2009 ${input.pregnancyType} target at Week ${currentWeek}`,
    },
  };
}
