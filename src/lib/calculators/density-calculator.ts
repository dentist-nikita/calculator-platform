export type DensitySolveFor = "density" | "mass" | "volume";

export type DensityUnit = "kg/m3" | "g/cm3" | "kg/L" | "lb/ft3" | "lb/in3" | "lb/gal";
export type MassUnit = "kg" | "g" | "mg" | "t" | "lb" | "oz";
export type VolumeUnit = "m3" | "cm3" | "L" | "mL" | "ft3" | "in3" | "gal";

export type DensityField = "density" | "mass" | "volume";

export interface DensityInput {
  solveFor: DensitySolveFor;
  density: string;
  densityUnit: DensityUnit;
  mass: string;
  massUnit: MassUnit;
  volume: string;
  volumeUnit: VolumeUnit;
}

export interface DensityResult {
  solveFor: DensitySolveFor;
  primaryValue: number;
  primaryUnitLabel: string;
  densityKgM3: number;
  densityGCm3: number;
  densityLbFt3: number;
  massKg: number;
  massLb: number;
  volumeM3: number;
  volumeLiters: number;
}

export type DensityEvaluation =
  | { ok: true; result: DensityResult }
  | { ok: false; field: DensityField; error: string };

const MAX_INPUT_LENGTH = 32;
const MAX_VALUE = 1e15;

const LB_TO_KG = 0.45359237; // Exact NIST/BIPM
const FT3_TO_M3 = 0.3048 ** 3;
const IN3_TO_M3 = 0.0254 ** 3;
const GAL_US_TO_M3 = 231 * IN3_TO_M3; // Exact: 0.003785411784 m³

export const DENSITY_TO_KG_M3: Record<DensityUnit, number> = {
  "kg/m3": 1,
  "g/cm3": 1000,
  "kg/L": 1000,
  "lb/ft3": LB_TO_KG / FT3_TO_M3,
  "lb/in3": LB_TO_KG / IN3_TO_M3,
  "lb/gal": LB_TO_KG / GAL_US_TO_M3,
};

export const MASS_TO_KG: Record<MassUnit, number> = {
  kg: 1,
  g: 0.001,
  mg: 1e-6,
  t: 1000,
  lb: LB_TO_KG,
  oz: LB_TO_KG / 16,
};

export const VOLUME_TO_M3: Record<VolumeUnit, number> = {
  m3: 1,
  cm3: 1e-6,
  L: 0.001,
  mL: 1e-6,
  ft3: FT3_TO_M3,
  in3: IN3_TO_M3,
  gal: GAL_US_TO_M3,
};

export const DENSITY_UNIT_LABELS: Record<DensityUnit, string> = {
  "kg/m3": "kg/m³",
  "g/cm3": "g/cm³",
  "kg/L": "kg/L",
  "lb/ft3": "lb/ft³",
  "lb/in3": "lb/in³",
  "lb/gal": "lb/gal (US)",
};

export const MASS_UNIT_LABELS: Record<MassUnit, string> = {
  kg: "kg",
  g: "g",
  mg: "mg",
  t: "t",
  lb: "lb",
  oz: "oz",
};

export const VOLUME_UNIT_LABELS: Record<VolumeUnit, string> = {
  m3: "m³",
  cm3: "cm³",
  L: "L",
  mL: "mL",
  ft3: "ft³",
  in3: "in³",
  gal: "gal (US)",
};

function parsePositive(
  raw: string,
  field: DensityField,
  label: string,
): { ok: true; value: number } | { ok: false; field: DensityField; error: string } {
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
    return {
      ok: false,
      field,
      error: `${label} must be a positive number up to 1e15.`,
    };
  }
  return { ok: true, value };
}

export function calculateDensity(input: DensityInput): DensityEvaluation {
  let densityKgM3: number;
  let massKg: number;
  let volumeM3: number;
  let primaryValue: number;
  let primaryUnitLabel: string;

  if (input.solveFor === "density") {
    const m = parsePositive(input.mass, "mass", "Mass");
    if (!m.ok) return m;
    const v = parsePositive(input.volume, "volume", "Volume");
    if (!v.ok) return v;

    massKg = m.value * MASS_TO_KG[input.massUnit];
    volumeM3 = v.value * VOLUME_TO_M3[input.volumeUnit];
    densityKgM3 = massKg / volumeM3;
    primaryValue = densityKgM3 / DENSITY_TO_KG_M3[input.densityUnit];
    primaryUnitLabel = DENSITY_UNIT_LABELS[input.densityUnit];
  } else if (input.solveFor === "mass") {
    const d = parsePositive(input.density, "density", "Density");
    if (!d.ok) return d;
    const v = parsePositive(input.volume, "volume", "Volume");
    if (!v.ok) return v;

    densityKgM3 = d.value * DENSITY_TO_KG_M3[input.densityUnit];
    volumeM3 = v.value * VOLUME_TO_M3[input.volumeUnit];
    massKg = densityKgM3 * volumeM3;
    primaryValue = massKg / MASS_TO_KG[input.massUnit];
    primaryUnitLabel = MASS_UNIT_LABELS[input.massUnit];
  } else {
    const d = parsePositive(input.density, "density", "Density");
    if (!d.ok) return d;
    const m = parsePositive(input.mass, "mass", "Mass");
    if (!m.ok) return m;

    densityKgM3 = d.value * DENSITY_TO_KG_M3[input.densityUnit];
    massKg = m.value * MASS_TO_KG[input.massUnit];
    volumeM3 = massKg / densityKgM3;
    primaryValue = volumeM3 / VOLUME_TO_M3[input.volumeUnit];
    primaryUnitLabel = VOLUME_UNIT_LABELS[input.volumeUnit];
  }

  if (!Number.isFinite(primaryValue) || primaryValue <= 0) {
    return {
      ok: false,
      field: input.solveFor === "density" ? "mass" : "density",
      error: "Result is outside valid finite bounds.",
    };
  }

  return {
    ok: true,
    result: {
      solveFor: input.solveFor,
      primaryValue,
      primaryUnitLabel,
      densityKgM3,
      densityGCm3: densityKgM3 / 1000,
      densityLbFt3: densityKgM3 / DENSITY_TO_KG_M3["lb/ft3"],
      massKg,
      massLb: massKg / LB_TO_KG,
      volumeM3,
      volumeLiters: volumeM3 * 1000,
    },
  };
}
