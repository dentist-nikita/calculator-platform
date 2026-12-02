import {
  DENSITY_TO_KG_M3,
  MASS_TO_KG,
  VOLUME_TO_M3,
  type DensityUnit,
  type MassUnit,
  type VolumeUnit,
} from "./density-calculator";

export type MassSolveMode = "densityVolume" | "forceGravity";
export type ForceUnit = "N" | "kN" | "lbf" | "kgf" | "dyn";
export type GravityPreset = "earth" | "moon" | "mars" | "custom";

export type MassField = "density" | "volume" | "force" | "customGravity";

export interface MassInput {
  mode: MassSolveMode;
  density: string;
  densityUnit: DensityUnit;
  volume: string;
  volumeUnit: VolumeUnit;
  force: string;
  forceUnit: ForceUnit;
  gravityPreset: GravityPreset;
  customGravity: string;
}

export interface MassResult {
  mode: MassSolveMode;
  massKg: number;
  massGrams: number;
  massPounds: number;
  massOunces: number;
  massMetricTons: number;
  gravityMs2?: number;
  formulaNote: string;
}

export type MassEvaluation =
  | { ok: true; result: MassResult }
  | { ok: false; field: MassField; error: string };

const MAX_INPUT_LENGTH = 32;
const MAX_VALUE = 1e15;
const STANDARD_GRAVITY = 9.80665; // Exact CGPM standard gravity (m/s²)

export const FORCE_TO_NEWTONS: Record<ForceUnit, number> = {
  N: 1,
  kN: 1000,
  lbf: 0.45359237 * STANDARD_GRAVITY, // Exact: 4.4482216152605 N
  kgf: STANDARD_GRAVITY,
  dyn: 1e-5,
};

export const GRAVITY_PRESETS_MS2: Record<Exclude<GravityPreset, "custom">, number> = {
  earth: 9.80665,
  moon: 1.62,
  mars: 3.72076,
};

function parsePositive(
  raw: string,
  field: MassField,
  label: string,
): { ok: true; value: number } | { ok: false; field: MassField; error: string } {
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
  if (!Number.isFinite(value) || value <= 0 || value > MAX_VALUE) {
    return { ok: false, field, error: `${label} must be a positive number up to 1e15.` };
  }
  return { ok: true, value };
}

export function calculateMass(input: MassInput): MassEvaluation {
  let massKg: number;
  let gravityMs2: number | undefined;
  let formulaNote: string;

  if (input.mode === "densityVolume") {
    const d = parsePositive(input.density, "density", "Density");
    if (!d.ok) return d;
    const v = parsePositive(input.volume, "volume", "Volume");
    if (!v.ok) return v;

    const densityKgM3 = d.value * DENSITY_TO_KG_M3[input.densityUnit];
    const volumeM3 = v.value * VOLUME_TO_M3[input.volumeUnit];
    massKg = densityKgM3 * volumeM3;
    formulaNote = `m = ρ × V = ${d.value} ${input.densityUnit} × ${v.value} ${input.volumeUnit}`;
  } else {
    const f = parsePositive(input.force, "force", "Weight / Force");
    if (!f.ok) return f;

    if (input.gravityPreset === "custom") {
      const g = parsePositive(input.customGravity, "customGravity", "Gravity (m/s²)");
      if (!g.ok) return g;
      gravityMs2 = g.value;
    } else {
      gravityMs2 = GRAVITY_PRESETS_MS2[input.gravityPreset];
    }

    const forceN = f.value * FORCE_TO_NEWTONS[input.forceUnit];
    massKg = forceN / gravityMs2;
    formulaNote = `m = F ÷ g = ${forceN.toPrecision(6)} N ÷ ${gravityMs2} m/s²`;
  }

  if (!Number.isFinite(massKg) || massKg <= 0) {
    return {
      ok: false,
      field: input.mode === "densityVolume" ? "density" : "force",
      error: "Result is outside valid finite bounds.",
    };
  }

  return {
    ok: true,
    result: {
      mode: input.mode,
      massKg,
      massGrams: massKg / MASS_TO_KG.g,
      massPounds: massKg / MASS_TO_KG.lb,
      massOunces: massKg / MASS_TO_KG.oz,
      massMetricTons: massKg / MASS_TO_KG.t,
      gravityMs2,
      formulaNote,
    },
  };
}
