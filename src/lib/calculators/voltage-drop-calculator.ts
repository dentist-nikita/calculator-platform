export type CircuitPhase = "dc" | "single-phase" | "three-phase";
export type ConductorMaterial = "copper" | "aluminum";
export type DistanceUnit = "feet" | "meters";
export type AwgSize =
  | "14"
  | "12"
  | "10"
  | "8"
  | "6"
  | "4"
  | "3"
  | "2"
  | "1"
  | "1/0"
  | "2/0"
  | "3/0"
  | "4/0";

export type VoltageDropField = "voltage" | "current" | "distance";

export interface VoltageDropInput {
  phase: CircuitPhase;
  material: ConductorMaterial;
  wireSize: AwgSize;
  voltage: string;
  current: string;
  distance: string;
  distanceUnit: DistanceUnit;
}

export type NecStatus = "pass-branch" | "pass-total" | "exceeds-total";

export interface WireSizeComparisonRow {
  wireSize: AwgSize;
  resistancePer1000Ft: number;
  voltageDropV: number;
  voltageDropPct: number;
  voltageAtLoadV: number;
  meetsBranchLimit: boolean;
  isSelected: boolean;
}

export interface VoltageDropResult {
  phase: CircuitPhase;
  phaseLabel: string;
  material: ConductorMaterial;
  wireSize: AwgSize;
  sourceVoltageV: number;
  currentA: number;
  distanceFt: number;
  distanceM: number;
  resistancePer1000Ft: number;
  voltageDropV: number;
  voltageDropPct: number;
  voltageAtLoadV: number;
  necStatus: NecStatus;
  necGuidance: string;
  recommendedMinAwg: AwgSize | null;
  comparisonRows: WireSizeComparisonRow[];
}

export type VoltageDropCalculationResult =
  | { ok: true; result: VoltageDropResult }
  | { ok: false; field: VoltageDropField; error: string };

const MAX_INPUT_LENGTH = 32;
// Exact NIST SP 811 international foot = 0.3048 m
const METERS_PER_FOOT = 0.3048;

export const AWG_SIZES: AwgSize[] = [
  "14",
  "12",
  "10",
  "8",
  "6",
  "4",
  "3",
  "2",
  "1",
  "1/0",
  "2/0",
  "3/0",
  "4/0",
];

/**
 * NEC Chapter 9, Table 8 uncoated DC resistance at 75°C (Ohms per 1,000 ft).
 */
export const NEC_RESISTANCE_OHM_PER_1000FT: Record<
  ConductorMaterial,
  Record<AwgSize, number>
> = {
  copper: {
    "14": 3.07,
    "12": 1.93,
    "10": 1.21,
    "8": 0.764,
    "6": 0.491,
    "4": 0.308,
    "3": 0.245,
    "2": 0.194,
    "1": 0.154,
    "1/0": 0.122,
    "2/0": 0.0967,
    "3/0": 0.0766,
    "4/0": 0.0608,
  },
  aluminum: {
    "14": 5.06,
    "12": 3.18,
    "10": 2.0,
    "8": 1.26,
    "6": 0.808,
    "4": 0.508,
    "3": 0.403,
    "2": 0.319,
    "1": 0.253,
    "1/0": 0.201,
    "2/0": 0.159,
    "3/0": 0.126,
    "4/0": 0.1,
  },
};

export const PHASE_LABELS: Record<CircuitPhase, string> = {
  dc: "DC (Direct Current)",
  "single-phase": "Single-Phase AC",
  "three-phase": "Three-Phase AC",
};

function parsePositiveNumber(
  raw: string,
  field: VoltageDropField,
  label: string,
  maxValue: number,
): { ok: true; value: number } | { ok: false; field: VoltageDropField; error: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, field, error: `Enter ${label}.` };
  }
  if (trimmed.length > MAX_INPUT_LENGTH) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(trimmed)) {
    return { ok: false, field, error: `Enter a valid number for ${label}.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value) || value <= 0) {
    return { ok: false, field, error: `${label} must be greater than 0.` };
  }
  if (value > maxValue) {
    return { ok: false, field, error: `${label} is above the supported maximum.` };
  }
  return { ok: true, value };
}

function computeDropV(
  phase: CircuitPhase,
  distanceFt: number,
  currentA: number,
  resistancePer1000Ft: number,
): number {
  const multiplier = phase === "three-phase" ? Math.sqrt(3) : 2;
  return (multiplier * distanceFt * currentA * resistancePer1000Ft) / 1000;
}

/**
 * Calculates circuit voltage drop using NEC Chapter 9 Table 8 conductor resistance at 75°C.
 */
export function calculateVoltageDrop(input: VoltageDropInput): VoltageDropCalculationResult {
  const voltageParsed = parsePositiveNumber(input.voltage, "voltage", "voltage", 100_000);
  if (!voltageParsed.ok) return voltageParsed;

  const currentParsed = parsePositiveNumber(input.current, "current", "load current", 10_000);
  if (!currentParsed.ok) return currentParsed;

  const distanceParsed = parsePositiveNumber(
    input.distance,
    "distance",
    "one-way wire length",
    100_000,
  );
  if (!distanceParsed.ok) return distanceParsed;

  const sourceVoltageV = voltageParsed.value;
  const currentA = currentParsed.value;
  const distanceFt =
    input.distanceUnit === "feet"
      ? distanceParsed.value
      : distanceParsed.value / METERS_PER_FOOT;
  const distanceM = distanceFt * METERS_PER_FOOT;

  const resistanceTable = NEC_RESISTANCE_OHM_PER_1000FT[input.material];
  const resistancePer1000Ft = resistanceTable[input.wireSize];

  const voltageDropV = computeDropV(input.phase, distanceFt, currentA, resistancePer1000Ft);
  const voltageDropPct = (voltageDropV / sourceVoltageV) * 100;
  const voltageAtLoadV = sourceVoltageV - voltageDropV;

  let necStatus: NecStatus;
  let necGuidance: string;
  if (voltageDropPct <= 3) {
    necStatus = "pass-branch";
    necGuidance = "Within NEC 3% branch-circuit voltage drop recommendation.";
  } else if (voltageDropPct <= 5) {
    necStatus = "pass-total";
    necGuidance =
      "Exceeds NEC 3% branch-circuit recommendation, but within the 5% total feeder + branch limit.";
  } else {
    necStatus = "exceeds-total";
    necGuidance =
      "Exceeds NEC 5% total voltage drop recommendation — consider upsizing conductor or shortening run.";
  }

  let recommendedMinAwg: AwgSize | null = null;
  const comparisonRows: WireSizeComparisonRow[] = AWG_SIZES.map((size) => {
    const r = resistanceTable[size];
    const dropV = computeDropV(input.phase, distanceFt, currentA, r);
    const dropPct = (dropV / sourceVoltageV) * 100;
    const meetsBranchLimit = dropPct <= 3;
    if (meetsBranchLimit && recommendedMinAwg === null) {
      recommendedMinAwg = size;
    }
    return {
      wireSize: size,
      resistancePer1000Ft: r,
      voltageDropV: dropV,
      voltageDropPct: dropPct,
      voltageAtLoadV: sourceVoltageV - dropV,
      meetsBranchLimit,
      isSelected: size === input.wireSize,
    };
  });

  return {
    ok: true,
    result: {
      phase: input.phase,
      phaseLabel: PHASE_LABELS[input.phase],
      material: input.material,
      wireSize: input.wireSize,
      sourceVoltageV,
      currentA,
      distanceFt,
      distanceM,
      resistancePer1000Ft,
      voltageDropV,
      voltageDropPct,
      voltageAtLoadV,
      necStatus,
      necGuidance,
      recommendedMinAwg,
      comparisonRows,
    },
  };
}
