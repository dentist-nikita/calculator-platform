export type HorsepowerMode = "torque-rpm" | "force-distance-time";
export type TorqueUnit = "lb-ft" | "nm";
export type ForceUnit = "N" | "kN" | "lbf" | "kgf";
export type DistanceUnit = "m" | "km" | "ft" | "yd" | "mi";
export type TimeUnit = "s" | "min" | "hr";

export type HorsepowerField = "torque" | "rpm" | "force" | "distance" | "time";

export interface HorsepowerInput {
  mode: HorsepowerMode;
  torque: string;
  torqueUnit: TorqueUnit;
  rpm: string;
  force: string;
  forceUnit: ForceUnit;
  distance: string;
  distanceUnit: DistanceUnit;
  time: string;
  timeUnit: TimeUnit;
}

export interface HorsepowerResult {
  mechanicalHp: number;
  metricHp: number;
  watts: number;
  kilowatts: number;
  boilerHp: number;
  btuPerHour: number;
  formulaSummary: string;
}

export type HorsepowerCalculation =
  | { ok: true; result: HorsepowerResult }
  | { ok: false; field: HorsepowerField; error: string };

const NUMBER_RE = /^[+-]?(?:\d+\.?\d*|\.\d+)$/;
const WATTS_PER_MECH_HP = 745.69987158227;
const WATTS_PER_METRIC_HP = 735.49875;
const WATTS_PER_BOILER_HP = 9809.5;
const BTU_PER_HOUR_PER_WATT = 3.412141633;
const LB_FT_TO_NM = 1.3558179483314;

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

function forceToNewtons(value: number, unit: ForceUnit): number {
  switch (unit) {
    case "N":
      return value;
    case "kN":
      return value * 1000;
    case "lbf":
      return value * 4.4482216152605;
    case "kgf":
      return value * 9.80665;
  }
}

function distanceToMeters(value: number, unit: DistanceUnit): number {
  switch (unit) {
    case "m":
      return value;
    case "km":
      return value * 1000;
    case "ft":
      return value * 0.3048;
    case "yd":
      return value * 0.9144;
    case "mi":
      return value * 1609.344;
  }
}

function timeToSeconds(value: number, unit: TimeUnit): number {
  switch (unit) {
    case "s":
      return value;
    case "min":
      return value * 60;
    case "hr":
      return value * 3600;
  }
}

export function calculateHorsepower(input: HorsepowerInput): HorsepowerCalculation {
  let watts: number;
  let formulaSummary: string;

  if (input.mode === "torque-rpm") {
    const torqueParsed = parseBoundedNumber(input.torque, 0, 1_000_000, "torque");
    if (!torqueParsed.ok) {
      return { ok: false, field: "torque", error: torqueParsed.error };
    }
    const rpmParsed = parseBoundedNumber(input.rpm, 0, 100_000, "RPM");
    if (!rpmParsed.ok) {
      return { ok: false, field: "rpm", error: rpmParsed.error };
    }
    const torqueNm =
      input.torqueUnit === "nm" ? torqueParsed.value : torqueParsed.value * LB_FT_TO_NM;
    // P (W) = Torque (N·m) * 2 * pi * RPM / 60
    watts = (torqueNm * 2 * Math.PI * rpmParsed.value) / 60;
    formulaSummary = "HP = (Torque [lb-ft] × RPM) ÷ 5,252.11";
  } else {
    const forceParsed = parseBoundedNumber(input.force, 0, 1e9, "force");
    if (!forceParsed.ok) {
      return { ok: false, field: "force", error: forceParsed.error };
    }
    const distParsed = parseBoundedNumber(input.distance, 0, 1e9, "distance");
    if (!distParsed.ok) {
      return { ok: false, field: "distance", error: distParsed.error };
    }
    const timeParsed = parseBoundedNumber(input.time, 0.0001, 1e9, "time");
    if (!timeParsed.ok) {
      return { ok: false, field: "time", error: timeParsed.error };
    }
    const newtons = forceToNewtons(forceParsed.value, input.forceUnit);
    const meters = distanceToMeters(distParsed.value, input.distanceUnit);
    const seconds = timeToSeconds(timeParsed.value, input.timeUnit);
    watts = (newtons * meters) / seconds;
    formulaSummary = "P = (Force × Distance) ÷ Time; 1 mechanical HP = 745.70 W";
  }

  return {
    ok: true,
    result: {
      mechanicalHp: watts / WATTS_PER_MECH_HP,
      metricHp: watts / WATTS_PER_METRIC_HP,
      watts,
      kilowatts: watts / 1000,
      boilerHp: watts / WATTS_PER_BOILER_HP,
      btuPerHour: watts * BTU_PER_HOUR_PER_WATT,
      formulaSummary,
    },
  };
}
