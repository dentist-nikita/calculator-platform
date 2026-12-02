export type SpeedSolveFor = "speed" | "distance" | "time";
export type SpeedUnit = "mph" | "km/h" | "m/s" | "knots" | "ft/s";
export type DistanceUnit = "mi" | "km" | "m" | "ft" | "yd" | "nmi";

export type SpeedField = "speed" | "distance" | "hours" | "minutes" | "seconds";

export interface SpeedInput {
  solveFor: SpeedSolveFor;
  speed: string;
  speedUnit: SpeedUnit;
  distance: string;
  distanceUnit: DistanceUnit;
  hours: string;
  minutes: string;
  seconds: string;
}

export interface SpeedResult {
  solveFor: SpeedSolveFor;
  primaryText: string;
  speedMps: number;
  speedMph: number;
  speedKmh: number;
  speedKnots: number;
  distanceMeters: number;
  distanceMiles: number;
  distanceKm: number;
  totalSeconds: number;
  hoursPart: number;
  minutesPart: number;
  secondsPart: number;
}

export type SpeedEvaluation =
  | { ok: true; result: SpeedResult }
  | { ok: false; field: SpeedField; error: string };

const MAX_INPUT_LENGTH = 32;
const MAX_VALUE = 1e12;

export const DISTANCE_TO_METERS: Record<DistanceUnit, number> = {
  m: 1,
  km: 1000,
  mi: 1609.344, // Exact
  ft: 0.3048, // Exact
  yd: 0.9144, // Exact
  nmi: 1852, // Exact BIPM
};

export const SPEED_TO_MPS: Record<SpeedUnit, number> = {
  "m/s": 1,
  "km/h": 1000 / 3600,
  mph: 1609.344 / 3600,
  knots: 1852 / 3600,
  "ft/s": 0.3048,
};

function parseNumber(
  raw: string,
  field: SpeedField,
  label: string,
  allowZero: boolean,
): { ok: true; value: number } | { ok: false; field: SpeedField; error: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    if (allowZero) return { ok: true, value: 0 };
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
  if (!Number.isFinite(value) || value > MAX_VALUE || (allowZero ? value < 0 : value <= 0)) {
    return {
      ok: false,
      field,
      error: allowZero
        ? `${label} must be 0 or greater.`
        : `${label} must be greater than 0.`,
    };
  }
  return { ok: true, value };
}

export function splitDuration(totalSeconds: number): {
  hoursPart: number;
  minutesPart: number;
  secondsPart: number;
} {
  const roundedMs = Math.round(totalSeconds * 1000) / 1000;
  const hoursPart = Math.floor(roundedMs / 3600);
  const remAfterHours = roundedMs - hoursPart * 3600;
  const minutesPart = Math.floor(remAfterHours / 60);
  const secondsPart = Math.max(0, remAfterHours - minutesPart * 60);
  return { hoursPart, minutesPart, secondsPart };
}

export function calculateSpeed(input: SpeedInput): SpeedEvaluation {
  let speedMps: number;
  let distanceMeters: number;
  let totalSeconds: number;
  let primaryText: string;

  if (input.solveFor === "speed" || input.solveFor === "distance") {
    const h = parseNumber(input.hours, "hours", "Hours", true);
    if (!h.ok) return h;
    const m = parseNumber(input.minutes, "minutes", "Minutes", true);
    if (!m.ok) return m;
    const s = parseNumber(input.seconds, "seconds", "Seconds", true);
    if (!s.ok) return s;

    totalSeconds = h.value * 3600 + m.value * 60 + s.value;
    if (totalSeconds <= 0) {
      return { ok: false, field: "hours", error: "Total travel time must be greater than 0." };
    }

    if (input.solveFor === "speed") {
      const d = parseNumber(input.distance, "distance", "Distance", false);
      if (!d.ok) return d;
      distanceMeters = d.value * DISTANCE_TO_METERS[input.distanceUnit];
      speedMps = distanceMeters / totalSeconds;
      const outSpeed = speedMps / SPEED_TO_MPS[input.speedUnit];
      primaryText = `${outSpeed.toLocaleString("en-US", { maximumFractionDigits: 4 })} ${input.speedUnit}`;
    } else {
      const v = parseNumber(input.speed, "speed", "Speed", false);
      if (!v.ok) return v;
      speedMps = v.value * SPEED_TO_MPS[input.speedUnit];
      distanceMeters = speedMps * totalSeconds;
      const outDist = distanceMeters / DISTANCE_TO_METERS[input.distanceUnit];
      primaryText = `${outDist.toLocaleString("en-US", { maximumFractionDigits: 4 })} ${input.distanceUnit}`;
    }
  } else {
    const v = parseNumber(input.speed, "speed", "Speed", false);
    if (!v.ok) return v;
    const d = parseNumber(input.distance, "distance", "Distance", false);
    if (!d.ok) return d;

    speedMps = v.value * SPEED_TO_MPS[input.speedUnit];
    distanceMeters = d.value * DISTANCE_TO_METERS[input.distanceUnit];
    totalSeconds = distanceMeters / speedMps;
    const parts = splitDuration(totalSeconds);
    primaryText = `${parts.hoursPart}h ${parts.minutesPart}m ${parts.secondsPart.toFixed(1)}s`;
  }

  const parts = splitDuration(totalSeconds);

  return {
    ok: true,
    result: {
      solveFor: input.solveFor,
      primaryText,
      speedMps,
      speedMph: speedMps / SPEED_TO_MPS.mph,
      speedKmh: speedMps / SPEED_TO_MPS["km/h"],
      speedKnots: speedMps / SPEED_TO_MPS.knots,
      distanceMeters,
      distanceMiles: distanceMeters / DISTANCE_TO_METERS.mi,
      distanceKm: distanceMeters / DISTANCE_TO_METERS.km,
      totalSeconds,
      ...parts,
    },
  };
}
