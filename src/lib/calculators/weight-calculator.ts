import { MASS_TO_KG, type MassUnit } from "./density-calculator";
import { FORCE_TO_NEWTONS, GRAVITY_PRESETS_MS2, type GravityPreset } from "./mass-calculator";

export type WeightMode = "weightForce" | "unitConvert";
export type WeightBodyPreset = GravityPreset | "jupiter";
export type WeightField = "mass" | "customGravity";

export interface WeightInput {
  mode: WeightMode;
  mass: string;
  massUnit: MassUnit;
  body: WeightBodyPreset;
  customGravity: string;
  targetMassUnit: MassUnit;
}

export interface WeightForceResult {
  mode: "weightForce";
  massKg: number;
  gravityMs2: number;
  weightNewtons: number;
  weightKilonewtons: number;
  weightPoundsForce: number;
  weightKilogramForce: number;
  earthNewtons: number;
  moonNewtons: number;
  marsNewtons: number;
}

export interface WeightConvertResult {
  mode: "unitConvert";
  inputMass: number;
  fromUnit: MassUnit;
  toUnit: MassUnit;
  convertedMass: number;
  massKg: number;
  massPounds: number;
  massGrams: number;
  massOunces: number;
}

export type WeightResult = WeightForceResult | WeightConvertResult;

export type WeightEvaluation =
  | { ok: true; result: WeightResult }
  | { ok: false; field: WeightField; error: string };

const MAX_INPUT_LENGTH = 32;
const MAX_VALUE = 1e15;

export const BODY_GRAVITY_MS2: Record<Exclude<WeightBodyPreset, "custom">, number> = {
  ...GRAVITY_PRESETS_MS2,
  jupiter: 24.79,
};

function parsePositiveOrZero(
  raw: string,
  field: WeightField,
  label: string,
  allowZero: boolean,
): { ok: true; value: number } | { ok: false; field: WeightField; error: string } {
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
  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a valid number.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value) || value > MAX_VALUE || (allowZero ? value < 0 : value <= 0)) {
    return {
      ok: false,
      field,
      error: allowZero
        ? `${label} must be 0 or greater (up to 1e15).`
        : `${label} must be a positive number up to 1e15.`,
    };
  }
  return { ok: true, value };
}

export function calculateWeight(input: WeightInput): WeightEvaluation {
  const m = parsePositiveOrZero(input.mass, "mass", "Mass", true);
  if (!m.ok) return m;

  const massKg = m.value * MASS_TO_KG[input.massUnit];

  if (input.mode === "unitConvert") {
    const convertedMass = massKg / MASS_TO_KG[input.targetMassUnit];
    return {
      ok: true,
      result: {
        mode: "unitConvert",
        inputMass: m.value,
        fromUnit: input.massUnit,
        toUnit: input.targetMassUnit,
        convertedMass,
        massKg,
        massPounds: massKg / MASS_TO_KG.lb,
        massGrams: massKg / MASS_TO_KG.g,
        massOunces: massKg / MASS_TO_KG.oz,
      },
    };
  }

  let gravityMs2: number;
  if (input.body === "custom") {
    const g = parsePositiveOrZero(input.customGravity, "customGravity", "Gravity (m/s²)", true);
    if (!g.ok) return g;
    gravityMs2 = g.value;
  } else {
    gravityMs2 = BODY_GRAVITY_MS2[input.body];
  }

  const weightNewtons = massKg * gravityMs2;

  return {
    ok: true,
    result: {
      mode: "weightForce",
      massKg,
      gravityMs2,
      weightNewtons,
      weightKilonewtons: weightNewtons / 1000,
      weightPoundsForce: weightNewtons / FORCE_TO_NEWTONS.lbf,
      weightKilogramForce: weightNewtons / FORCE_TO_NEWTONS.kgf,
      earthNewtons: massKg * BODY_GRAVITY_MS2.earth,
      moonNewtons: massKg * BODY_GRAVITY_MS2.moon,
      marsNewtons: massKg * BODY_GRAVITY_MS2.mars,
    },
  };
}
