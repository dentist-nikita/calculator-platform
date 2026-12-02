import { INCH_TO_CM, parseBoundedNumber } from "./bmr-calculator";

export type BodyTypeUnit = "inches" | "cm";
export type BodyTypeField = "bust" | "waist" | "highHip" | "hip";

export type BodyShapeId =
  | "hourglass"
  | "bottom-hourglass"
  | "top-hourglass"
  | "spoon"
  | "triangle"
  | "inverted-triangle"
  | "rectangle";

export interface BodyTypeInput {
  unit: BodyTypeUnit;
  bust: string;
  waist: string;
  highHip: string;
  hip: string;
}

export interface BodyTypeResult {
  shapeId: BodyShapeId;
  shapeLabel: string;
  shapeSummary: string;
  waistToHipRatio: number;
  bustToWaistDiffIn: number;
  hipToWaistDiffIn: number;
  bustToHipDiffIn: number;
  bustInches: number;
  waistInches: number;
  highHipInches: number;
  hipInches: number;
}

export type BodyTypeCalculation =
  | { ok: true; result: BodyTypeResult }
  | { ok: false; field: BodyTypeField; error: string };

const SHAPE_META: Record<BodyShapeId, { label: string; summary: string }> = {
  hourglass: {
    label: "Hourglass",
    summary: "Balanced bust and hip circumferences with a well-defined narrower waist.",
  },
  "bottom-hourglass": {
    label: "Bottom Hourglass",
    summary: "Defined waist with fuller hips than bust and a smooth hip-to-waist curve.",
  },
  "top-hourglass": {
    label: "Top Hourglass",
    summary: "Defined waist with a fuller bust/upper torso relative to the hips.",
  },
  spoon: {
    label: "Spoon",
    summary: "Hips noticeably wider than bust with a defined high-hip shelf above the full hip.",
  },
  triangle: {
    label: "Triangle (Pear)",
    summary: "Hips significantly wider than bust with a gradual waist-to-hip slope.",
  },
  "inverted-triangle": {
    label: "Inverted Triangle",
    summary: "Bust/shoulders noticeably wider than hips with a straighter waist-to-hip line.",
  },
  rectangle: {
    label: "Rectangle (Straight)",
    summary: "Bust, waist, and hip measurements fall within a similar narrow range.",
  },
};

function classifyBodyShape(
  bust: number,
  waist: number,
  highHip: number,
  hip: number,
): BodyShapeId {
  const bustMinusHip = bust - hip;
  const hipMinusBust = hip - bust;
  const bustMinusWaist = bust - waist;
  const hipMinusWaist = hip - waist;
  const highHipToWaist = highHip / waist;

  // NCSU Female Figure Identification Technique (FFIT, Simmons et al. 2004)
  if (
    bustMinusHip <= 1 &&
    hipMinusBust < 3.6 &&
    (bustMinusWaist >= 9 || hipMinusWaist >= 10)
  ) {
    return "hourglass";
  }

  if (
    hipMinusBust >= 3.6 &&
    hipMinusBust < 10 &&
    hipMinusWaist >= 9 &&
    highHipToWaist < 1.193
  ) {
    return "bottom-hourglass";
  }

  if (bustMinusHip > 1 && bustMinusHip < 10 && bustMinusWaist >= 9) {
    return "top-hourglass";
  }

  if (hipMinusBust > 2 && hipMinusWaist >= 7 && highHipToWaist >= 1.193) {
    return "spoon";
  }

  if (hipMinusBust >= 3.6 && hipMinusWaist < 9) {
    return "triangle";
  }

  if (bustMinusHip >= 3.6 && bustMinusWaist < 9) {
    return "inverted-triangle";
  }

  if (
    hipMinusBust < 3.6 &&
    bustMinusHip < 3.6 &&
    bustMinusWaist < 9 &&
    hipMinusWaist < 10
  ) {
    return "rectangle";
  }

  // Fallback for extreme proportions outside strict FFIT bands
  if (hipMinusBust >= 3.6) return "triangle";
  if (bustMinusHip >= 3.6) return "inverted-triangle";
  return "rectangle";
}

/**
 * Classifies body shape using the NCSU FFIT anthropometric thresholds
 * (bust, waist, high hip, and full hip) and computes Waist-to-Hip Ratio (WHR).
 */
export function calculateBodyType(input: BodyTypeInput): BodyTypeCalculation {
  const minVal = input.unit === "inches" ? 15 : 38;
  const maxVal = input.unit === "inches" ? 90 : 230;
  const unitLabel = input.unit === "inches" ? "inches" : "cm";

  const bustParsed = parseBoundedNumber(
    input.bust,
    minVal,
    maxVal,
    `Bust size must be between ${minVal} and ${maxVal} ${unitLabel}.`,
  );
  if (!bustParsed.ok) {
    return { ok: false, field: "bust", error: bustParsed.error };
  }

  const waistParsed = parseBoundedNumber(
    input.waist,
    minVal,
    maxVal,
    `Waist size must be between ${minVal} and ${maxVal} ${unitLabel}.`,
  );
  if (!waistParsed.ok) {
    return { ok: false, field: "waist", error: waistParsed.error };
  }

  const highHipParsed = parseBoundedNumber(
    input.highHip,
    minVal,
    maxVal,
    `High hip size must be between ${minVal} and ${maxVal} ${unitLabel}.`,
  );
  if (!highHipParsed.ok) {
    return { ok: false, field: "highHip", error: highHipParsed.error };
  }

  const hipParsed = parseBoundedNumber(
    input.hip,
    minVal,
    maxVal,
    `Hip size must be between ${minVal} and ${maxVal} ${unitLabel}.`,
  );
  if (!hipParsed.ok) {
    return { ok: false, field: "hip", error: hipParsed.error };
  }

  const factor = input.unit === "inches" ? 1 : 1 / INCH_TO_CM;
  const bustInches = bustParsed.value * factor;
  const waistInches = waistParsed.value * factor;
  const highHipInches = highHipParsed.value * factor;
  const hipInches = hipParsed.value * factor;

  const shapeId = classifyBodyShape(bustInches, waistInches, highHipInches, hipInches);
  const meta = SHAPE_META[shapeId];

  return {
    ok: true,
    result: {
      shapeId,
      shapeLabel: meta.label,
      shapeSummary: meta.summary,
      waistToHipRatio: Number((waistInches / hipInches).toFixed(2)),
      bustToWaistDiffIn: Number((bustInches - waistInches).toFixed(1)),
      hipToWaistDiffIn: Number((hipInches - waistInches).toFixed(1)),
      bustToHipDiffIn: Number((bustInches - hipInches).toFixed(1)),
      bustInches: Number(bustInches.toFixed(1)),
      waistInches: Number(waistInches.toFixed(1)),
      highHipInches: Number(highHipInches.toFixed(1)),
      hipInches: Number(hipInches.toFixed(1)),
    },
  };
}
