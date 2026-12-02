export type VoltageUnit = "V" | "mV" | "kV";
export type CurrentUnit = "A" | "mA";
export type ResistanceUnit = "ohm" | "kohm" | "Mohm";
export type PowerUnit = "W" | "mW" | "kW";

export interface OhmsLawInput {
  voltage: string;
  voltageUnit: VoltageUnit;
  current: string;
  currentUnit: CurrentUnit;
  resistance: string;
  resistanceUnit: ResistanceUnit;
  power: string;
  powerUnit: PowerUnit;
}

export type OhmsLawField = "voltage" | "current" | "resistance" | "power" | "pair";

export interface OhmsLawResult {
  voltageV: number;
  currentA: number;
  resistanceOhm: number;
  powerW: number;
  voltageDisplay: string;
  currentDisplay: string;
  resistanceDisplay: string;
  powerDisplay: string;
  knownPair: string;
  formulaSummary: string;
}

export type OhmsLawResponse =
  | { ok: true; result: OhmsLawResult }
  | { ok: false; field: OhmsLawField; error: string };

const VOLTAGE_FACTOR: Record<VoltageUnit, number> = {
  mV: 1e-3,
  V: 1,
  kV: 1e3,
};

const CURRENT_FACTOR: Record<CurrentUnit, number> = {
  mA: 1e-3,
  A: 1,
};

const RESISTANCE_FACTOR: Record<ResistanceUnit, number> = {
  ohm: 1,
  kohm: 1e3,
  Mohm: 1e6,
};

const POWER_FACTOR: Record<PowerUnit, number> = {
  mW: 1e-3,
  W: 1,
  kW: 1e3,
};

const RESISTANCE_LABEL: Record<ResistanceUnit, string> = {
  ohm: "Ω",
  kohm: "kΩ",
  Mohm: "MΩ",
};

function parsePositiveField(
  raw: string,
  label: string
): { ok: true; value: number } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (trimmed.length > 32) {
    return { ok: false, error: `${label} is too long (max 32 characters).` };
  }
  if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(trimmed)) {
    return { ok: false, error: `Enter a valid positive number for ${label}.` };
  }
  const n = Number(trimmed);
  if (!Number.isFinite(n) || n <= 0 || n > 1e12) {
    return {
      ok: false,
      error: `${label} must be greater than 0 and at most 1e12.`,
    };
  }
  return { ok: true, value: n };
}

function formatEngineering(value: number, unit: string): string {
  if (!Number.isFinite(value)) return "—";
  const abs = Math.abs(value);
  let formatted: string;
  if (abs === 0) {
    formatted = "0";
  } else if (abs >= 1000) {
    formatted = value.toLocaleString("en-US", { maximumFractionDigits: 3 });
  } else if (abs >= 1) {
    formatted = Number(value.toFixed(4)).toString();
  } else if (abs >= 0.001) {
    formatted = Number(value.toFixed(6)).toString();
  } else {
    formatted = value.toExponential(3);
  }
  return `${formatted} ${unit}`;
}

export function calculateOhmsLaw(input: OhmsLawInput): OhmsLawResponse {
  const hasV = input.voltage.trim() !== "";
  const hasI = input.current.trim() !== "";
  const hasR = input.resistance.trim() !== "";
  const hasP = input.power.trim() !== "";

  const count = [hasV, hasI, hasR, hasP].filter(Boolean).length;
  if (count < 2) {
    return {
      ok: false,
      field: "pair",
      error: "Enter any 2 known values (e.g., Voltage and Current) and leave the other 2 blank.",
    };
  }
  if (count > 2) {
    return {
      ok: false,
      field: "pair",
      error: "Enter exactly 2 known values and leave the 2 unknown fields blank.",
    };
  }

  let V: number | null = null;
  let I: number | null = null;
  let R: number | null = null;
  let P: number | null = null;

  if (hasV) {
    const parsed = parsePositiveField(input.voltage, "Voltage (V)");
    if (!parsed.ok) return { ok: false, field: "voltage", error: parsed.error };
    V = parsed.value * VOLTAGE_FACTOR[input.voltageUnit];
  }
  if (hasI) {
    const parsed = parsePositiveField(input.current, "Current (I)");
    if (!parsed.ok) return { ok: false, field: "current", error: parsed.error };
    I = parsed.value * CURRENT_FACTOR[input.currentUnit];
  }
  if (hasR) {
    const parsed = parsePositiveField(input.resistance, "Resistance (R)");
    if (!parsed.ok) return { ok: false, field: "resistance", error: parsed.error };
    R = parsed.value * RESISTANCE_FACTOR[input.resistanceUnit];
  }
  if (hasP) {
    const parsed = parsePositiveField(input.power, "Power (P)");
    if (!parsed.ok) return { ok: false, field: "power", error: parsed.error };
    P = parsed.value * POWER_FACTOR[input.powerUnit];
  }

  let knownPair = "";
  let formulaSummary = "";

  if (V !== null && I !== null) {
    R = V / I;
    P = V * I;
    knownPair = "Voltage & Current";
    formulaSummary = "R = V ÷ I, P = V × I";
  } else if (V !== null && R !== null) {
    I = V / R;
    P = (V * V) / R;
    knownPair = "Voltage & Resistance";
    formulaSummary = "I = V ÷ R, P = V² ÷ R";
  } else if (V !== null && P !== null) {
    I = P / V;
    R = (V * V) / P;
    knownPair = "Voltage & Power";
    formulaSummary = "I = P ÷ V, R = V² ÷ P";
  } else if (I !== null && R !== null) {
    V = I * R;
    P = I * I * R;
    knownPair = "Current & Resistance";
    formulaSummary = "V = I × R, P = I² × R";
  } else if (I !== null && P !== null) {
    V = P / I;
    R = P / (I * I);
    knownPair = "Current & Power";
    formulaSummary = "V = P ÷ I, R = P ÷ I²";
  } else if (R !== null && P !== null) {
    V = Math.sqrt(P * R);
    I = Math.sqrt(P / R);
    knownPair = "Resistance & Power";
    formulaSummary = "V = √(P × R), I = √(P ÷ R)";
  }

  if (V === null || I === null || R === null || P === null) {
    return {
      ok: false,
      field: "pair",
      error: "Unable to solve from the provided combination.",
    };
  }

  const vOut = V / VOLTAGE_FACTOR[input.voltageUnit];
  const iOut = I / CURRENT_FACTOR[input.currentUnit];
  const rOut = R / RESISTANCE_FACTOR[input.resistanceUnit];
  const pOut = P / POWER_FACTOR[input.powerUnit];

  return {
    ok: true,
    result: {
      voltageV: V,
      currentA: I,
      resistanceOhm: R,
      powerW: P,
      voltageDisplay: formatEngineering(vOut, input.voltageUnit),
      currentDisplay: formatEngineering(iOut, input.currentUnit),
      resistanceDisplay: formatEngineering(rOut, RESISTANCE_LABEL[input.resistanceUnit]),
      powerDisplay: formatEngineering(pOut, input.powerUnit),
      knownPair,
      formulaSummary,
    },
  };
}
