export type EngineHpMode = "et" | "trap-speed";
export type WeightUnit = "lb" | "kg" | "ton";
export type SpeedUnit = "mph" | "kmh" | "ms";

export type EngineHpField = "weight" | "etSeconds" | "trapSpeed";

export interface EngineHpInput {
  mode: EngineHpMode;
  weight: string;
  weightUnit: WeightUnit;
  etSeconds: string;
  trapSpeed: string;
  speedUnit: SpeedUnit;
}

export interface EngineHpResult {
  wheelHp: number;
  estimatedCrankHpManual: number;
  estimatedCrankHpAuto: number;
  weightLbs: number;
  weightKg: number;
  kilowattsWheel: number;
  formulaSummary: string;
}

export type EngineHpCalculation =
  | { ok: true; result: EngineHpResult }
  | { ok: false; field: EngineHpField; error: string };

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

function weightToLbs(value: number, unit: WeightUnit): number {
  if (unit === "lb") return value;
  if (unit === "kg") return value / 0.45359237;
  return value * 2000;
}

function speedToMph(value: number, unit: SpeedUnit): number {
  if (unit === "mph") return value;
  if (unit === "kmh") return value / 1.609344;
  return value * 2.2369362920544;
}

/**
 * Empirical quarter-mile horsepower estimation (Roger Huntington / NHRA).
 * ET method: WHP = W / (ET / 5.825)^3
 * Trap-speed method: WHP = W * (V / 234)^3
 */
export function calculateEngineHorsepower(input: EngineHpInput): EngineHpCalculation {
  const weightParsed = parseBoundedNumber(input.weight, 100, 100_000, "vehicle weight");
  if (!weightParsed.ok) {
    return { ok: false, field: "weight", error: weightParsed.error };
  }

  const weightLbs = weightToLbs(weightParsed.value, input.weightUnit);
  const weightKg = weightLbs * 0.45359237;

  let wheelHp: number;
  let formulaSummary: string;

  if (input.mode === "et") {
    const etParsed = parseBoundedNumber(input.etSeconds, 3, 60, "quarter-mile elapsed time");
    if (!etParsed.ok) {
      return { ok: false, field: "etSeconds", error: etParsed.error };
    }
    wheelHp = weightLbs / Math.pow(etParsed.value / 5.825, 3);
    formulaSummary = "WHP = Weight (lb) ÷ (ET [s] ÷ 5.825)³";
  } else {
    const speedParsed = parseBoundedNumber(input.trapSpeed, 20, 400, "quarter-mile trap speed");
    if (!speedParsed.ok) {
      return { ok: false, field: "trapSpeed", error: speedParsed.error };
    }
    const mph = speedToMph(speedParsed.value, input.speedUnit);
    wheelHp = weightLbs * Math.pow(mph / 234, 3);
    formulaSummary = "WHP = Weight (lb) × (Trap Speed [mph] ÷ 234)³";
  }

  return {
    ok: true,
    result: {
      wheelHp,
      estimatedCrankHpManual: wheelHp / 0.85,
      estimatedCrankHpAuto: wheelHp / 0.82,
      weightLbs,
      weightKg,
      kilowattsWheel: wheelHp * 0.74569987,
      formulaSummary,
    },
  };
}
