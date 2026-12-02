export type MaxHrMethod = "fox" | "tanaka" | "custom";
export type IntensityMethod = "karvonen" | "percent-mhr";

export type TargetHeartRateField = "age" | "testedMaxHr" | "restingHr";

export interface TargetHeartRateInput {
  maxHrMethod: MaxHrMethod;
  intensityMethod: IntensityMethod;
  age: string;
  testedMaxHr: string;
  restingHr: string;
}

export interface HeartRateZoneRow {
  zone: number;
  name: string;
  intensityLabel: string;
  minPct: number;
  maxPct: number;
  karvonenMinBpm: number;
  karvonenMaxBpm: number;
  percentMhrMinBpm: number;
  percentMhrMaxBpm: number;
  activeMinBpm: number;
  activeMaxBpm: number;
}

export interface TargetHeartRateResult {
  maxHrMethod: MaxHrMethod;
  intensityMethod: IntensityMethod;
  maxHrBpm: number;
  restingHrBpm: number;
  heartRateReserveBpm: number;
  moderateMinBpm: number;
  moderateMaxBpm: number;
  vigorousMinBpm: number;
  vigorousMaxBpm: number;
  zones: HeartRateZoneRow[];
}

export type TargetHeartRateCalculation =
  | { ok: true; result: TargetHeartRateResult }
  | { ok: false; field: TargetHeartRateField; error: string };

const ZONE_DEFS = [
  { zone: 1, name: "Very Light (Warm-up / Recovery)", minPct: 0.5, maxPct: 0.6 },
  { zone: 2, name: "Light (Endurance / Fat Burn)", minPct: 0.6, maxPct: 0.7 },
  { zone: 3, name: "Moderate (Aerobic Fitness)", minPct: 0.7, maxPct: 0.8 },
  { zone: 4, name: "Hard (Anaerobic Threshold)", minPct: 0.8, maxPct: 0.9 },
  { zone: 5, name: "Maximum (Peak Effort)", minPct: 0.9, maxPct: 1.0 },
] as const;

function parseBoundedNumber(
  raw: string,
  field: TargetHeartRateField,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; field: TargetHeartRateField; error: string } {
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
 * Calculates target heart rate training zones using:
 * - Max HR: Haskell & Fox (220 - age), Tanaka (208 - 0.7 * age), or tested Max HR
 * - Intensity: Karvonen Heart Rate Reserve [RHR + (MHR - RHR) * %] or % of Max HR [MHR * %]
 */
export function calculateTargetHeartRate(
  input: TargetHeartRateInput
): TargetHeartRateCalculation {
  let maxHrBpm: number;

  if (input.maxHrMethod === "custom") {
    const mhrRes = parseBoundedNumber(
      input.testedMaxHr,
      "testedMaxHr",
      "Tested Max Heart Rate (bpm)",
      100,
      230
    );
    if (!mhrRes.ok) return mhrRes;
    maxHrBpm = mhrRes.value;
  } else {
    const ageRes = parseBoundedNumber(input.age, "age", "Age (years)", 10, 100);
    if (!ageRes.ok) return ageRes;
    maxHrBpm =
      input.maxHrMethod === "fox" ? 220 - ageRes.value : 208 - 0.7 * ageRes.value;
  }

  const rhrRes = parseBoundedNumber(
    input.restingHr,
    "restingHr",
    "Resting Heart Rate (bpm)",
    30,
    120
  );
  if (!rhrRes.ok) return rhrRes;
  const restingHrBpm = rhrRes.value;

  if (restingHrBpm >= maxHrBpm) {
    return {
      ok: false,
      field: "restingHr",
      error: "Resting Heart Rate must be lower than Maximum Heart Rate.",
    };
  }

  const heartRateReserveBpm = maxHrBpm - restingHrBpm;

  const karvonenAt = (pct: number) => restingHrBpm + heartRateReserveBpm * pct;
  const percentMhrAt = (pct: number) => maxHrBpm * pct;
  const activeAt = (pct: number) =>
    input.intensityMethod === "karvonen" ? karvonenAt(pct) : percentMhrAt(pct);

  const zones: HeartRateZoneRow[] = ZONE_DEFS.map((z) => ({
    zone: z.zone,
    name: z.name,
    intensityLabel: `${Math.round(z.minPct * 100)}–${Math.round(z.maxPct * 100)}%`,
    minPct: z.minPct,
    maxPct: z.maxPct,
    karvonenMinBpm: karvonenAt(z.minPct),
    karvonenMaxBpm: karvonenAt(z.maxPct),
    percentMhrMinBpm: percentMhrAt(z.minPct),
    percentMhrMaxBpm: percentMhrAt(z.maxPct),
    activeMinBpm: activeAt(z.minPct),
    activeMaxBpm: activeAt(z.maxPct),
  }));

  return {
    ok: true,
    result: {
      maxHrMethod: input.maxHrMethod,
      intensityMethod: input.intensityMethod,
      maxHrBpm,
      restingHrBpm,
      heartRateReserveBpm,
      moderateMinBpm: activeAt(0.5),
      moderateMaxBpm: activeAt(0.7),
      vigorousMinBpm: activeAt(0.7),
      vigorousMaxBpm: activeAt(0.85),
      zones,
    },
  };
}
