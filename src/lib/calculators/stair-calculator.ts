export type StairLengthUnit = "inches" | "feet" | "centimeters" | "meters";

export type StairStepMode = "auto" | "manual";

export type StairField = "totalRise" | "treadDepth" | "targetRiser" | "numberOfSteps";

export interface StairInput {
  stepMode: StairStepMode;
  totalRise: string;
  totalRiseUnit: StairLengthUnit;
  treadDepth: string;
  treadDepthUnit: StairLengthUnit;
  targetRiser: string;
  targetRiserUnit: StairLengthUnit;
  numberOfSteps: string;
  includeTopTread: boolean;
}

export interface StairStepRow {
  stepNumber: number;
  cumulativeRiseIn: number;
  cumulativeRunIn: number;
  hasTread: boolean;
}

export interface StairResult {
  numberOfRisers: number;
  numberOfTreads: number;
  totalRiseIn: number;
  totalRiseFt: number;
  totalRiseCm: number;
  riserHeightIn: number;
  riserHeightCm: number;
  riserFractionLabel: string;
  treadDepthIn: number;
  treadDepthCm: number;
  treadFractionLabel: string;
  totalRunIn: number;
  totalRunFt: number;
  totalRunCm: number;
  stringerLengthIn: number;
  stringerLengthFt: number;
  stringerLengthCm: number;
  stairAngleDeg: number;
  blondelSumIn: number;
  ircRiserOk: boolean;
  ircTreadOk: boolean;
  ircCompliant: boolean;
  ircNotes: string[];
  steps: StairStepRow[];
}

export type StairCalculationResult =
  | { ok: true; result: StairResult }
  | { ok: false; field: StairField; error: string };

const MAX_INPUT_LENGTH = 32;
// Exact NIST SP 811 international inch = 25.4 mm = 2.54 cm
const INCHES_PER_UNIT: Record<StairLengthUnit, number> = {
  inches: 1,
  feet: 12,
  centimeters: 1 / 2.54,
  meters: 100 / 2.54,
};

export const STAIR_UNIT_LABELS: Record<StairLengthUnit, string> = {
  inches: "in",
  feet: "ft",
  centimeters: "cm",
  meters: "m",
};

// IRC R311.7.5 residential stairway thresholds (inches)
export const IRC_MAX_RISER_IN = 7.75;
export const IRC_MIN_TREAD_IN = 10;

function parsePositiveNumber(
  raw: string,
  field: StairField,
  label: string,
  maxValue: number,
): { ok: true; value: number } | { ok: false; field: StairField; error: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, field, error: `Enter ${label}.` };
  }
  if (trimmed.length > MAX_INPUT_LENGTH) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(trimmed)) {
    return { ok: false, field, error: `Enter a valid number for ${label}.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value) || value <= 0) {
    return { ok: false, field, error: `${label} must be greater than 0.` };
  }
  if (value > maxValue) {
    return { ok: false, field, error: `${label} is above the supported maximum.` };
  }
  return { ok: true, value };
}

function parseIntegerSteps(
  raw: string,
): { ok: true; value: number } | { ok: false; field: StairField; error: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, field: "numberOfSteps", error: "Enter the number of steps (risers)." };
  }
  if (trimmed.length > MAX_INPUT_LENGTH || !/^\d+$/.test(trimmed)) {
    return {
      ok: false,
      field: "numberOfSteps",
      error: "Number of steps must be a whole number between 1 and 100.",
    };
  }
  const value = Number(trimmed);
  if (!Number.isInteger(value) || value < 1 || value > 100) {
    return {
      ok: false,
      field: "numberOfSteps",
      error: "Number of steps must be between 1 and 100.",
    };
  }
  return { ok: true, value };
}

function gcd(a: number, b: number): number {
  let x = a;
  let y = b;
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x;
}

/**
 * Formats an inch measurement to the nearest 1/16" architectural fraction.
 */
export function formatInchesToSixteenth(inches: number): string {
  const roundedSixteenths = Math.round(inches * 16);
  const whole = Math.floor(roundedSixteenths / 16);
  const rem = roundedSixteenths % 16;
  if (rem === 0) {
    return `${whole}"`;
  }
  const divisor = gcd(rem, 16);
  return `${whole} ${rem / divisor}/${16 / divisor}"`;
}

/**
 * Computes stair geometry, stringer length, slope angle, and IRC R311.7.5 guideline checks.
 */
export function calculateStairs(input: StairInput): StairCalculationResult {
  const riseParsed = parsePositiveNumber(input.totalRise, "totalRise", "total rise", 10_000);
  if (!riseParsed.ok) return riseParsed;

  const totalRiseIn = riseParsed.value * INCHES_PER_UNIT[input.totalRiseUnit];
  if (totalRiseIn > 1200) {
    return {
      ok: false,
      field: "totalRise",
      error: "Total rise cannot exceed 1,200 inches (100 ft).",
    };
  }

  const treadParsed = parsePositiveNumber(input.treadDepth, "treadDepth", "tread depth", 10_000);
  if (!treadParsed.ok) return treadParsed;

  const treadDepthIn = treadParsed.value * INCHES_PER_UNIT[input.treadDepthUnit];
  if (treadDepthIn > 120) {
    return {
      ok: false,
      field: "treadDepth",
      error: "Tread depth cannot exceed 120 inches (10 ft).",
    };
  }

  let numberOfRisers: number;
  if (input.stepMode === "auto") {
    const targetParsed = parsePositiveNumber(
      input.targetRiser,
      "targetRiser",
      "target riser height",
      1_000,
    );
    if (!targetParsed.ok) return targetParsed;

    const targetRiserIn = targetParsed.value * INCHES_PER_UNIT[input.targetRiserUnit];
    if (targetRiserIn > 36) {
      return {
        ok: false,
        field: "targetRiser",
        error: "Target riser height cannot exceed 36 inches.",
      };
    }

    numberOfRisers = Math.min(100, Math.max(1, Math.round(totalRiseIn / targetRiserIn)));
  } else {
    const stepsParsed = parseIntegerSteps(input.numberOfSteps);
    if (!stepsParsed.ok) return stepsParsed;
    numberOfRisers = stepsParsed.value;
  }

  const riserHeightIn = totalRiseIn / numberOfRisers;
  const numberOfTreads = input.includeTopTread
    ? numberOfRisers
    : Math.max(0, numberOfRisers - 1);
  const totalRunIn = numberOfTreads * treadDepthIn;
  const stringerLengthIn = Math.hypot(totalRiseIn, totalRunIn);
  const stairAngleDeg = Math.atan2(riserHeightIn, treadDepthIn) * (180 / Math.PI);
  const blondelSumIn = 2 * riserHeightIn + treadDepthIn;

  const ircRiserOk = riserHeightIn <= IRC_MAX_RISER_IN;
  const ircTreadOk = treadDepthIn >= IRC_MIN_TREAD_IN;
  const ircCompliant = ircRiserOk && ircTreadOk;

  const ircNotes: string[] = [];
  if (ircRiserOk) {
    ircNotes.push(
      `Riser height (${riserHeightIn.toFixed(2)} in) is within the IRC R311.7.5 maximum of 7.75 in.`,
    );
  } else {
    ircNotes.push(
      `Riser height (${riserHeightIn.toFixed(2)} in) exceeds the IRC R311.7.5 maximum of 7.75 in — consider adding a step.`,
    );
  }
  if (ircTreadOk) {
    ircNotes.push(
      `Tread depth (${treadDepthIn.toFixed(2)} in) meets the IRC R311.7.5 minimum of 10.00 in.`,
    );
  } else {
    ircNotes.push(
      `Tread depth (${treadDepthIn.toFixed(2)} in) is below the IRC R311.7.5 minimum of 10.00 in.`,
    );
  }

  const steps: StairStepRow[] = [];
  for (let i = 1; i <= numberOfRisers; i++) {
    const hasTread = i <= numberOfTreads;
    steps.push({
      stepNumber: i,
      cumulativeRiseIn: i * riserHeightIn,
      cumulativeRunIn: Math.min(i, numberOfTreads) * treadDepthIn,
      hasTread,
    });
  }

  return {
    ok: true,
    result: {
      numberOfRisers,
      numberOfTreads,
      totalRiseIn,
      totalRiseFt: totalRiseIn / 12,
      totalRiseCm: totalRiseIn * 2.54,
      riserHeightIn,
      riserHeightCm: riserHeightIn * 2.54,
      riserFractionLabel: formatInchesToSixteenth(riserHeightIn),
      treadDepthIn,
      treadDepthCm: treadDepthIn * 2.54,
      treadFractionLabel: formatInchesToSixteenth(treadDepthIn),
      totalRunIn,
      totalRunFt: totalRunIn / 12,
      totalRunCm: totalRunIn * 2.54,
      stringerLengthIn,
      stringerLengthFt: stringerLengthIn / 12,
      stringerLengthCm: stringerLengthIn * 2.54,
      stairAngleDeg,
      blondelSumIn,
      ircRiserOk,
      ircTreadOk,
      ircCompliant,
      ircNotes,
      steps,
    },
  };
}
