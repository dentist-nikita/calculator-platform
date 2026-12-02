export type TireSizeField =
  | "tire1Width"
  | "tire1Aspect"
  | "tire1Rim"
  | "tire2Width"
  | "tire2Aspect"
  | "tire2Rim";

export interface TireSizeInput {
  tire1Width: string;
  tire1Aspect: string;
  tire1Rim: string;
  tire2Width: string;
  tire2Aspect: string;
  tire2Rim: string;
}

export interface TireMetrics {
  code: string;
  widthMm: number;
  widthIn: number;
  aspectRatio: number;
  rimDiameterIn: number;
  sidewallIn: number;
  sidewallMm: number;
  diameterIn: number;
  diameterMm: number;
  circumferenceIn: number;
  circumferenceMm: number;
  revsPerMile: number;
  revsPerKm: number;
}

export interface TireSizeResult {
  tire1: TireMetrics;
  tire2: TireMetrics;
  diameterDiffIn: number;
  diameterDiffPercent: number;
  sidewallDiffIn: number;
  sidewallDiffPercent: number;
  circumferenceDiffIn: number;
  revsPerMileDiff: number;
  speedAt60Mph: number;
  speedAt65Mph: number;
  speedAt70Mph: number;
  withinThreePercentRule: boolean;
  formulaSummary: string;
}

export type TireSizeCalculation =
  | { ok: true; result: TireSizeResult }
  | { ok: false; field: TireSizeField; error: string };

const NUMBER_RE = /^[+-]?(?:\d+\.?\d*|\.\d+)$/;
const MM_PER_INCH = 25.4;
const INCHES_PER_MILE = 63360;
const MM_PER_KM = 1_000_000;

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

function computeTireMetrics(widthMm: number, aspectRatio: number, rimDiameterIn: number): TireMetrics {
  const widthIn = widthMm / MM_PER_INCH;
  const sidewallMm = widthMm * (aspectRatio / 100);
  const sidewallIn = sidewallMm / MM_PER_INCH;
  const diameterIn = rimDiameterIn + 2 * sidewallIn;
  const diameterMm = diameterIn * MM_PER_INCH;
  const circumferenceIn = Math.PI * diameterIn;
  const circumferenceMm = Math.PI * diameterMm;
  const revsPerMile = INCHES_PER_MILE / circumferenceIn;
  const revsPerKm = MM_PER_KM / circumferenceMm;

  return {
    code: `${widthMm}/${aspectRatio}R${rimDiameterIn}`,
    widthMm,
    widthIn,
    aspectRatio,
    rimDiameterIn,
    sidewallIn,
    sidewallMm,
    diameterIn,
    diameterMm,
    circumferenceIn,
    circumferenceMm,
    revsPerMile,
    revsPerKm,
  };
}

export function calculateTireSize(input: TireSizeInput): TireSizeCalculation {
  const w1 = parseBoundedNumber(input.tire1Width, 100, 500, "Tire 1 width (mm)");
  if (!w1.ok) return { ok: false, field: "tire1Width", error: w1.error };

  const a1 = parseBoundedNumber(input.tire1Aspect, 20, 100, "Tire 1 aspect ratio");
  if (!a1.ok) return { ok: false, field: "tire1Aspect", error: a1.error };

  const r1 = parseBoundedNumber(input.tire1Rim, 10, 30, "Tire 1 wheel diameter (in)");
  if (!r1.ok) return { ok: false, field: "tire1Rim", error: r1.error };

  const w2 = parseBoundedNumber(input.tire2Width, 100, 500, "Tire 2 width (mm)");
  if (!w2.ok) return { ok: false, field: "tire2Width", error: w2.error };

  const a2 = parseBoundedNumber(input.tire2Aspect, 20, 100, "Tire 2 aspect ratio");
  if (!a2.ok) return { ok: false, field: "tire2Aspect", error: a2.error };

  const r2 = parseBoundedNumber(input.tire2Rim, 10, 30, "Tire 2 wheel diameter (in)");
  if (!r2.ok) return { ok: false, field: "tire2Rim", error: r2.error };

  const tire1 = computeTireMetrics(w1.value, a1.value, r1.value);
  const tire2 = computeTireMetrics(w2.value, a2.value, r2.value);

  const diameterDiffIn = tire2.diameterIn - tire1.diameterIn;
  const diameterDiffPercent = (diameterDiffIn / tire1.diameterIn) * 100;
  const sidewallDiffIn = tire2.sidewallIn - tire1.sidewallIn;
  const sidewallDiffPercent = (sidewallDiffIn / tire1.sidewallIn) * 100;
  const circumferenceDiffIn = tire2.circumferenceIn - tire1.circumferenceIn;
  const revsPerMileDiff = tire2.revsPerMile - tire1.revsPerMile;

  const ratio = tire2.diameterIn / tire1.diameterIn;

  return {
    ok: true,
    result: {
      tire1,
      tire2,
      diameterDiffIn,
      diameterDiffPercent,
      sidewallDiffIn,
      sidewallDiffPercent,
      circumferenceDiffIn,
      revsPerMileDiff,
      speedAt60Mph: 60 * ratio,
      speedAt65Mph: 65 * ratio,
      speedAt70Mph: 70 * ratio,
      withinThreePercentRule: Math.abs(diameterDiffPercent) <= 3,
      formulaSummary: "Diameter (in) = Rim + 2 × (Width [mm] × Aspect% ÷ 25.4)",
    },
  };
}
