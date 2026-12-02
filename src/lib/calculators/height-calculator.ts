export type HeightMode = "converter" | "childPredictor";
export type HeightConvertDirection = "usToMetric" | "metricToUs";
export type ChildSex = "boy" | "girl";
export type HeightUnitSystem = "us" | "metric";

export type HeightField =
  | "feet"
  | "inches"
  | "centimeters"
  | "motherFeet"
  | "motherInches"
  | "fatherFeet"
  | "fatherInches"
  | "motherCm"
  | "fatherCm";

export interface HeightInput {
  mode: HeightMode;
  direction: HeightConvertDirection;
  feet: string;
  inches: string;
  centimeters: string;
  childSex: ChildSex;
  unitSystem: HeightUnitSystem;
  motherFeet: string;
  motherInches: string;
  fatherFeet: string;
  fatherInches: string;
  motherCm: string;
  fatherCm: string;
}

export interface HeightConverterResult {
  mode: "converter";
  direction: HeightConvertDirection;
  centimeters: number;
  meters: number;
  totalInches: number;
  feetPart: number;
  inchesPart: number;
}

export interface ChildPredictorResult {
  mode: "childPredictor";
  childSex: ChildSex;
  predictedCm: number;
  predictedFeetPart: number;
  predictedInchesPart: number;
  rangeLowCm: number;
  rangeHighCm: number;
  rangeLowFeetPart: number;
  rangeLowInchesPart: number;
  rangeHighFeetPart: number;
  rangeHighInchesPart: number;
  motherCm: number;
  fatherCm: number;
}

export type HeightResult = HeightConverterResult | ChildPredictorResult;

export type HeightEvaluation =
  | { ok: true; result: HeightResult }
  | { ok: false; field: HeightField; error: string };

const MAX_INPUT_LENGTH = 32;
const CM_PER_INCH = 2.54; // Exact NIST/BIPM definition
const INCHES_PER_FOOT = 12;
const TANNER_OFFSET_CM = 13; // Tanner (1970) mid-parental height offset
const TANNER_RANGE_CM = 8.5; // Typical ±8.5 cm (~±3.3 in) target range

function parseBounded(
  raw: string,
  field: HeightField,
  label: string,
  min: number,
  max: number,
): { ok: true; value: number } | { ok: false; field: HeightField; error: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, field, error: `Enter ${label}.` };
  }
  if (trimmed.length > MAX_INPUT_LENGTH) {
    return {
      ok: false,
      field,
      error: `${label} must be at most ${MAX_INPUT_LENGTH} characters.`,
    };
  }
  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a valid number.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value) || value < min || value > max) {
    return {
      ok: false,
      field,
      error: `${label} must be between ${min} and ${max}.`,
    };
  }
  return { ok: true, value };
}

export function cmToFeetAndInches(cm: number): { feet: number; inches: number; totalInches: number } {
  const totalInches = cm / CM_PER_INCH;
  let feet = Math.floor(totalInches / INCHES_PER_FOOT);
  let inches = totalInches - feet * INCHES_PER_FOOT;
  // Prevent displaying 5 ft 12.0 in after rounding to 1 decimal place
  if (Math.round(inches * 10) >= 120) {
    feet += 1;
    inches = 0;
  }
  return { feet, inches, totalInches };
}

function parseUsHeight(
  feetRaw: string,
  inchesRaw: string,
  feetField: HeightField,
  inchesField: HeightField,
  prefix: string,
): { ok: true; cm: number } | { ok: false; field: HeightField; error: string } {
  const f = parseBounded(feetRaw, feetField, `${prefix} feet`, 0, 9);
  if (!f.ok) return f;
  const inc = parseBounded(inchesRaw, inchesField, `${prefix} inches`, 0, 11.99);
  if (!inc.ok) return inc;
  const totalInches = f.value * INCHES_PER_FOOT + inc.value;
  if (totalInches <= 0) {
    return { ok: false, field: feetField, error: `${prefix} height must be greater than 0.` };
  }
  return { ok: true, cm: totalInches * CM_PER_INCH };
}

export function calculateHeight(input: HeightInput): HeightEvaluation {
  if (input.mode === "converter") {
    if (input.direction === "usToMetric") {
      const parsed = parseUsHeight(input.feet, input.inches, "feet", "inches", "Height");
      if (!parsed.ok) return parsed;
      const cm = parsed.cm;
      const us = cmToFeetAndInches(cm);
      return {
        ok: true,
        result: {
          mode: "converter",
          direction: "usToMetric",
          centimeters: cm,
          meters: cm / 100,
          totalInches: us.totalInches,
          feetPart: us.feet,
          inchesPart: us.inches,
        },
      };
    }

    const cmParsed = parseBounded(input.centimeters, "centimeters", "Height (cm)", 0.1, 300);
    if (!cmParsed.ok) return cmParsed;
    const cm = cmParsed.value;
    const us = cmToFeetAndInches(cm);
    return {
      ok: true,
      result: {
        mode: "converter",
        direction: "metricToUs",
        centimeters: cm,
        meters: cm / 100,
        totalInches: us.totalInches,
        feetPart: us.feet,
        inchesPart: us.inches,
      },
    };
  }

  let motherCm: number;
  let fatherCm: number;

  if (input.unitSystem === "us") {
    const m = parseUsHeight(
      input.motherFeet,
      input.motherInches,
      "motherFeet",
      "motherInches",
      "Mother's height",
    );
    if (!m.ok) return m;
    const f = parseUsHeight(
      input.fatherFeet,
      input.fatherInches,
      "fatherFeet",
      "fatherInches",
      "Father's height",
    );
    if (!f.ok) return f;
    motherCm = m.cm;
    fatherCm = f.cm;
  } else {
    const m = parseBounded(input.motherCm, "motherCm", "Mother's height (cm)", 50, 260);
    if (!m.ok) return m;
    const f = parseBounded(input.fatherCm, "fatherCm", "Father's height (cm)", 50, 260);
    if (!f.ok) return f;
    motherCm = m.value;
    fatherCm = f.value;
  }

  const offset = input.childSex === "boy" ? TANNER_OFFSET_CM : -TANNER_OFFSET_CM;
  const predictedCm = (motherCm + fatherCm + offset) / 2;
  const rangeLowCm = Math.max(0, predictedCm - TANNER_RANGE_CM);
  const rangeHighCm = predictedCm + TANNER_RANGE_CM;

  const predUs = cmToFeetAndInches(predictedCm);
  const lowUs = cmToFeetAndInches(rangeLowCm);
  const highUs = cmToFeetAndInches(rangeHighCm);

  return {
    ok: true,
    result: {
      mode: "childPredictor",
      childSex: input.childSex,
      predictedCm,
      predictedFeetPart: predUs.feet,
      predictedInchesPart: predUs.inches,
      rangeLowCm,
      rangeHighCm,
      rangeLowFeetPart: lowUs.feet,
      rangeLowInchesPart: lowUs.inches,
      rangeHighFeetPart: highUs.feet,
      rangeHighInchesPart: highUs.inches,
      motherCm,
      fatherCm,
    },
  };
}
