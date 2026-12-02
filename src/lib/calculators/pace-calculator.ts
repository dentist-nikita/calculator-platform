export type PaceMode = "pace" | "time" | "distance";
export type DistanceUnit = "mi" | "km" | "m" | "yd";
export type PaceUnit = "per-mile" | "per-km";

export const METERS_PER_MILE = 1609.344;
export const METERS_PER_KM = 1000;
export const METERS_PER_YARD = 0.9144;

export interface RacePreset {
  id: string;
  label: string;
  distance: string;
  unit: DistanceUnit;
  meters: number;
}

export const RACE_PRESETS: readonly RacePreset[] = [
  { id: "5k", label: "5K", distance: "5", unit: "km", meters: 5000 },
  { id: "10k", label: "10K", distance: "10", unit: "km", meters: 10000 },
  { id: "half", label: "Half Marathon", distance: "13.1094", unit: "mi", meters: 21097.5 },
  { id: "marathon", label: "Marathon", distance: "26.2188", unit: "mi", meters: 42195 },
  { id: "1mi", label: "1 Mile", distance: "1", unit: "mi", meters: METERS_PER_MILE },
  { id: "10mi", label: "10 Miles", distance: "10", unit: "mi", meters: 10 * METERS_PER_MILE },
] as const;

export type PaceField = "time" | "distance" | "pace";

export interface PaceInput {
  mode: PaceMode;
  time: string;
  distance: string;
  distanceUnit: DistanceUnit;
  pace: string;
  paceUnit: PaceUnit;
}

export interface RaceSplitRow {
  id: string;
  label: string;
  distanceLabel: string;
  formattedTime: string;
  totalSeconds: number;
}

export interface PaceResult {
  mode: PaceMode;
  totalSeconds: number;
  formattedTime: string;
  distanceMeters: number;
  distanceInSelectedUnit: number;
  distanceUnit: DistanceUnit;
  distanceMiles: number;
  distanceKm: number;
  paceSecPerMile: number;
  paceSecPerKm: number;
  formattedPacePerMile: string;
  formattedPacePerKm: string;
  paceUnit: PaceUnit;
  speedMph: number;
  speedKph: number;
  raceSplits: RaceSplitRow[];
}

export type PaceCalculation =
  | { ok: true; result: PaceResult }
  | { ok: false; field: PaceField; error: string };

export function distanceToMeters(value: number, unit: DistanceUnit): number {
  switch (unit) {
    case "mi":
      return value * METERS_PER_MILE;
    case "km":
      return value * METERS_PER_KM;
    case "m":
      return value;
    case "yd":
      return value * METERS_PER_YARD;
  }
}

export function metersToDistance(meters: number, unit: DistanceUnit): number {
  switch (unit) {
    case "mi":
      return meters / METERS_PER_MILE;
    case "km":
      return meters / METERS_PER_KM;
    case "m":
      return meters;
    case "yd":
      return meters / METERS_PER_YARD;
  }
}

export function formatDuration(totalSeconds: number): string {
  const rounded = Math.round(totalSeconds);
  const hours = Math.floor(rounded / 3600);
  const minutes = Math.floor((rounded % 3600) / 60);
  const seconds = rounded % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  if (hours > 0) {
    return `${hours}:${pad(minutes)}:${pad(seconds)}`;
  }
  return `${pad(minutes)}:${pad(seconds)}`;
}

export function parseDurationInput(
  raw: string,
  field: PaceField,
  label: string,
  maxSeconds: number
): { ok: true; seconds: number } | { ok: false; field: PaceField; error: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, field, error: `Enter a value for ${label}.` };
  }
  if (trimmed.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }

  const parts = trimmed.split(":");
  if (parts.length < 2 || parts.length > 3) {
    return {
      ok: false,
      field,
      error: `Enter ${label} in mm:ss or hh:mm:ss format (e.g., 08:30 or 01:45:00).`,
    };
  }

  let hours = 0;
  let minutes = 0;
  let seconds = 0;

  if (parts.length === 2) {
    if (!/^\d+$/.test(parts[0]) || !/^\d+(\.\d+)?$/.test(parts[1])) {
      return { ok: false, field, error: `Enter valid numbers for ${label} (mm:ss).` };
    }
    minutes = Number(parts[0]);
    seconds = Number(parts[1]);
    if (minutes > 5999 || seconds >= 60) {
      return {
        ok: false,
        field,
        error: `Seconds must be under 60 in ${label} (use hh:mm:ss for hours).`,
      };
    }
  } else {
    if (
      !/^\d+$/.test(parts[0]) ||
      !/^\d+$/.test(parts[1]) ||
      !/^\d+(\.\d+)?$/.test(parts[2])
    ) {
      return { ok: false, field, error: `Enter valid numbers for ${label} (hh:mm:ss).` };
    }
    hours = Number(parts[0]);
    minutes = Number(parts[1]);
    seconds = Number(parts[2]);
    if (minutes >= 60 || seconds >= 60) {
      return {
        ok: false,
        field,
        error: `Minutes and seconds must be under 60 in ${label}.`,
      };
    }
  }

  const totalSeconds = hours * 3600 + minutes * 60 + seconds;
  if (!Number.isFinite(totalSeconds) || totalSeconds <= 0 || totalSeconds > maxSeconds) {
    return {
      ok: false,
      field,
      error: `${label} must be greater than 00:00 and within ${formatDuration(maxSeconds)}.`,
    };
  }

  return { ok: true, seconds: totalSeconds };
}

function parsePositiveDistance(
  raw: string
): { ok: true; value: number } | { ok: false; field: PaceField; error: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, field: "distance", error: "Enter a distance." };
  }
  if (trimmed.length > 32) {
    return { ok: false, field: "distance", error: "Distance must be 32 characters or fewer." };
  }
  const normalized = trimmed.replaceAll(",", "");
  if (!/^\d+(\.\d+)?$|^\.\d+$/.test(normalized)) {
    return { ok: false, field: "distance", error: "Enter a valid positive number for distance." };
  }
  const value = Number(normalized);
  if (!Number.isFinite(value) || value <= 0 || value > 100000) {
    return {
      ok: false,
      field: "distance",
      error: "Distance must be greater than 0 and at most 100,000.",
    };
  }
  return { ok: true, value };
}

export function calculatePace(input: PaceInput): PaceCalculation {
  let totalSeconds: number;
  let distanceMeters: number;

  if (input.mode === "pace") {
    const timeParsed = parseDurationInput(input.time, "time", "Time", 360000);
    if (!timeParsed.ok) return timeParsed;

    const distParsed = parsePositiveDistance(input.distance);
    if (!distParsed.ok) return distParsed;

    totalSeconds = timeParsed.seconds;
    distanceMeters = distanceToMeters(distParsed.value, input.distanceUnit);
  } else if (input.mode === "time") {
    const distParsed = parsePositiveDistance(input.distance);
    if (!distParsed.ok) return distParsed;

    const paceParsed = parseDurationInput(input.pace, "pace", "Pace", 36000);
    if (!paceParsed.ok) return paceParsed;

    distanceMeters = distanceToMeters(distParsed.value, input.distanceUnit);
    const unitMeters = input.paceUnit === "per-mile" ? METERS_PER_MILE : METERS_PER_KM;
    totalSeconds = paceParsed.seconds * (distanceMeters / unitMeters);
  } else {
    const timeParsed = parseDurationInput(input.time, "time", "Time", 360000);
    if (!timeParsed.ok) return timeParsed;

    const paceParsed = parseDurationInput(input.pace, "pace", "Pace", 36000);
    if (!paceParsed.ok) return paceParsed;

    totalSeconds = timeParsed.seconds;
    const unitMeters = input.paceUnit === "per-mile" ? METERS_PER_MILE : METERS_PER_KM;
    distanceMeters = (totalSeconds / paceParsed.seconds) * unitMeters;
  }

  if (!Number.isFinite(totalSeconds) || !Number.isFinite(distanceMeters) || distanceMeters <= 0) {
    return { ok: false, field: "distance", error: "Distance and time must be positive." };
  }

  const paceSecPerMeter = totalSeconds / distanceMeters;
  const paceSecPerMile = paceSecPerMeter * METERS_PER_MILE;
  const paceSecPerKm = paceSecPerMeter * METERS_PER_KM;

  const distanceMiles = distanceMeters / METERS_PER_MILE;
  const distanceKm = distanceMeters / METERS_PER_KM;
  const distanceInSelectedUnit = metersToDistance(distanceMeters, input.distanceUnit);

  const hours = totalSeconds / 3600;
  const speedMph = distanceMiles / hours;
  const speedKph = distanceKm / hours;

  const splitTargets: Array<{ id: string; label: string; distanceLabel: string; meters: number }> = [
    { id: "1mi", label: "1 Mile", distanceLabel: "1.00 mi", meters: METERS_PER_MILE },
    { id: "5k", label: "5K", distanceLabel: "5.00 km (3.11 mi)", meters: 5000 },
    { id: "10k", label: "10K", distanceLabel: "10.00 km (6.21 mi)", meters: 10000 },
    { id: "10mi", label: "10 Miles", distanceLabel: "10.00 mi", meters: 10 * METERS_PER_MILE },
    { id: "half", label: "Half Marathon", distanceLabel: "13.11 mi (21.10 km)", meters: 21097.5 },
    { id: "marathon", label: "Marathon", distanceLabel: "26.22 mi (42.20 km)", meters: 42195 },
  ];

  const raceSplits: RaceSplitRow[] = splitTargets.map((target) => {
    const splitSec = paceSecPerMeter * target.meters;
    return {
      id: target.id,
      label: target.label,
      distanceLabel: target.distanceLabel,
      totalSeconds: splitSec,
      formattedTime: formatDuration(splitSec),
    };
  });

  return {
    ok: true,
    result: {
      mode: input.mode,
      totalSeconds,
      formattedTime: formatDuration(totalSeconds),
      distanceMeters,
      distanceInSelectedUnit,
      distanceUnit: input.distanceUnit,
      distanceMiles,
      distanceKm,
      paceSecPerMile,
      paceSecPerKm,
      formattedPacePerMile: formatDuration(paceSecPerMile),
      formattedPacePerKm: formatDuration(paceSecPerKm),
      paceUnit: input.paceUnit,
      speedMph,
      speedKph,
      raceSplits,
    },
  };
}
