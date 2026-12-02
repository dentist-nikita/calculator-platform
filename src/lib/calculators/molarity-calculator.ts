export type MolaritySolveFor = "concentration" | "mass" | "volume" | "molarMass";
export type MolarityMassUnit = "g" | "kg" | "mg" | "ug";
export type MolarMassUnit = "g/mol" | "kg/mol";
export type MolarityVolumeUnit = "L" | "mL" | "uL" | "m3" | "gal";
export type ConcentrationUnit = "M" | "mM" | "uM" | "nM" | "mol/m3";

export type MolarityField = "mass" | "molarMass" | "volume" | "concentration";

export interface MolarityInput {
  solveFor: MolaritySolveFor;
  mass: string;
  massUnit: MolarityMassUnit;
  molarMass: string;
  molarMassUnit: MolarMassUnit;
  volume: string;
  volumeUnit: MolarityVolumeUnit;
  concentration: string;
  concentrationUnit: ConcentrationUnit;
}

export interface MolarityResult {
  solveFor: MolaritySolveFor;
  primaryValue: number;
  primaryUnitLabel: string;
  moles: number;
  concentrationM: number;
  concentrationMM: number;
  massGrams: number;
  volumeLiters: number;
  molarMassGPerMol: number;
}

export type MolarityEvaluation =
  | { ok: true; result: MolarityResult }
  | { ok: false; field: MolarityField; error: string };

const MAX_INPUT_LENGTH = 32;
const MAX_VALUE = 1e15;

export const MOLARITY_MASS_TO_G: Record<MolarityMassUnit, number> = {
  g: 1,
  kg: 1000,
  mg: 1e-3,
  ug: 1e-6,
};

export const MOLAR_MASS_TO_G_MOL: Record<MolarMassUnit, number> = {
  "g/mol": 1,
  "kg/mol": 1000,
};

export const MOLARITY_VOLUME_TO_L: Record<MolarityVolumeUnit, number> = {
  L: 1,
  mL: 1e-3,
  uL: 1e-6,
  m3: 1000,
  gal: 3.785411784, // Exact US gallon in liters
};

export const CONCENTRATION_TO_M: Record<ConcentrationUnit, number> = {
  M: 1,
  mM: 1e-3,
  uM: 1e-6,
  nM: 1e-9,
  "mol/m3": 1e-3,
};

const UNIT_DISPLAY: Record<string, string> = {
  ug: "μg",
  uL: "μL",
  uM: "μM",
  "mol/m3": "mol/m³",
  m3: "m³",
};

function displayUnit(u: string): string {
  return UNIT_DISPLAY[u] ?? u;
}

function parsePositive(
  raw: string,
  field: MolarityField,
  label: string,
): { ok: true; value: number } | { ok: false; field: MolarityField; error: string } {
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

export function calculateMolarity(input: MolarityInput): MolarityEvaluation {
  let massGrams: number;
  let molarMassGPerMol: number;
  let volumeLiters: number;
  let concentrationM: number;
  let primaryValue: number;
  let primaryUnitLabel: string;

  if (input.solveFor === "concentration") {
    const m = parsePositive(input.mass, "mass", "Solute mass");
    if (!m.ok) return m;
    const mw = parsePositive(input.molarMass, "molarMass", "Molar mass");
    if (!mw.ok) return mw;
    const v = parsePositive(input.volume, "volume", "Solution volume");
    if (!v.ok) return v;

    massGrams = m.value * MOLARITY_MASS_TO_G[input.massUnit];
    molarMassGPerMol = mw.value * MOLAR_MASS_TO_G_MOL[input.molarMassUnit];
    volumeLiters = v.value * MOLARITY_VOLUME_TO_L[input.volumeUnit];
    concentrationM = massGrams / (molarMassGPerMol * volumeLiters);
    primaryValue = concentrationM / CONCENTRATION_TO_M[input.concentrationUnit];
    primaryUnitLabel = displayUnit(input.concentrationUnit);
  } else if (input.solveFor === "mass") {
    const c = parsePositive(input.concentration, "concentration", "Concentration");
    if (!c.ok) return c;
    const mw = parsePositive(input.molarMass, "molarMass", "Molar mass");
    if (!mw.ok) return mw;
    const v = parsePositive(input.volume, "volume", "Solution volume");
    if (!v.ok) return v;

    concentrationM = c.value * CONCENTRATION_TO_M[input.concentrationUnit];
    molarMassGPerMol = mw.value * MOLAR_MASS_TO_G_MOL[input.molarMassUnit];
    volumeLiters = v.value * MOLARITY_VOLUME_TO_L[input.volumeUnit];
    massGrams = concentrationM * volumeLiters * molarMassGPerMol;
    primaryValue = massGrams / MOLARITY_MASS_TO_G[input.massUnit];
    primaryUnitLabel = displayUnit(input.massUnit);
  } else if (input.solveFor === "volume") {
    const m = parsePositive(input.mass, "mass", "Solute mass");
    if (!m.ok) return m;
    const mw = parsePositive(input.molarMass, "molarMass", "Molar mass");
    if (!mw.ok) return mw;
    const c = parsePositive(input.concentration, "concentration", "Concentration");
    if (!c.ok) return c;

    massGrams = m.value * MOLARITY_MASS_TO_G[input.massUnit];
    molarMassGPerMol = mw.value * MOLAR_MASS_TO_G_MOL[input.molarMassUnit];
    concentrationM = c.value * CONCENTRATION_TO_M[input.concentrationUnit];
    volumeLiters = massGrams / (molarMassGPerMol * concentrationM);
    primaryValue = volumeLiters / MOLARITY_VOLUME_TO_L[input.volumeUnit];
    primaryUnitLabel = displayUnit(input.volumeUnit);
  } else {
    const m = parsePositive(input.mass, "mass", "Solute mass");
    if (!m.ok) return m;
    const v = parsePositive(input.volume, "volume", "Solution volume");
    if (!v.ok) return v;
    const c = parsePositive(input.concentration, "concentration", "Concentration");
    if (!c.ok) return c;

    massGrams = m.value * MOLARITY_MASS_TO_G[input.massUnit];
    volumeLiters = v.value * MOLARITY_VOLUME_TO_L[input.volumeUnit];
    concentrationM = c.value * CONCENTRATION_TO_M[input.concentrationUnit];
    molarMassGPerMol = massGrams / (concentrationM * volumeLiters);
    primaryValue = molarMassGPerMol / MOLAR_MASS_TO_G_MOL[input.molarMassUnit];
    primaryUnitLabel = input.molarMassUnit;
  }

  const moles = massGrams / molarMassGPerMol;

  if (!Number.isFinite(primaryValue) || primaryValue <= 0 || !Number.isFinite(moles)) {
    return {
      ok: false,
      field: input.solveFor === "concentration" ? "mass" : "concentration",
      error: "Result is outside valid finite bounds.",
    };
  }

  return {
    ok: true,
    result: {
      solveFor: input.solveFor,
      primaryValue,
      primaryUnitLabel,
      moles,
      concentrationM,
      concentrationMM: concentrationM * 1000,
      massGrams,
      volumeLiters,
      molarMassGPerMol,
    },
  };
}
