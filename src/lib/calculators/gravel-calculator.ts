export type GravelShapeMode = "rectangle" | "circle" | "area";
export type GravelAreaUnit = "sqft" | "sqm" | "sqyd" | "acres";
export type GravelLengthUnit = "ft" | "yd" | "in" | "m" | "cm";
export type GravelDepthUnit = "in" | "cm" | "ft" | "m";
export type GravelDensityUnit = "lb/ft3" | "kg/m3";
export type GravelMaterialPreset = "gravel" | "crushedStone" | "peaGravel" | "sand" | "custom";
export type GravelPriceUnit = "perTon" | "perCuYd" | "perBag";

export const GRAVEL_DENSITY_PRESETS: Record<Exclude<GravelMaterialPreset, "custom">, number> = {
  gravel: 100, // lb/ft^3 (~1,602 kg/m^3)
  crushedStone: 105, // lb/ft^3 (~1,682 kg/m^3)
  peaGravel: 98, // lb/ft^3 (~1,570 kg/m^3)
  sand: 100, // lb/ft^3 (~1,602 kg/m^3)
};

export type GravelField =
  | "length"
  | "width"
  | "diameter"
  | "totalArea"
  | "depth"
  | "density"
  | "wastePct"
  | "bagWeightLbs"
  | "unitPrice";

export interface GravelInput {
  mode: GravelShapeMode;
  length: string;
  lengthUnit: GravelLengthUnit;
  width: string;
  widthUnit: GravelLengthUnit;
  diameter: string;
  diameterUnit: GravelLengthUnit;
  totalArea: string;
  totalAreaUnit: GravelAreaUnit;
  depth: string;
  depthUnit: GravelDepthUnit;
  materialPreset: GravelMaterialPreset;
  density: string;
  densityUnit: GravelDensityUnit;
  wastePct: string;
  bagWeightLbs: string;
  unitPrice: string;
  priceUnit: GravelPriceUnit;
}

export interface GravelResult {
  areaSqFt: number;
  volumeCuYd: number;
  volumeCuFt: number;
  volumeCuM: number;
  weightLbs: number;
  weightShortTons: number;
  weightKg: number;
  weightMetricTonnes: number;
  bagsNeeded: number;
  estimatedCost: number | null;
}

export type GravelCalculationResult =
  | { ok: true; result: GravelResult }
  | { ok: false; field: GravelField; error: string };

const MAX_INPUT_LENGTH = 32;
const SQM_TO_SQFT = 10.763910416709722;
const ACRES_TO_SQFT = 43560;
const M_TO_FT = 1 / 0.3048;
const CUFT_TO_CUM = 0.028316846592;
const LB_TO_KG = 0.45359237;
const KGM3_TO_LBFT3 = 0.062427960576;

function areaToSqFt(value: number, unit: GravelAreaUnit): number {
  switch (unit) {
    case "sqft":
      return value;
    case "sqyd":
      return value * 9;
    case "sqm":
      return value * SQM_TO_SQFT;
    case "acres":
      return value * ACRES_TO_SQFT;
  }
}

function lengthToFt(value: number, unit: GravelLengthUnit | GravelDepthUnit): number {
  switch (unit) {
    case "ft":
      return value;
    case "yd":
      return value * 3;
    case "in":
      return value / 12;
    case "cm":
      return (value / 100) * M_TO_FT;
    case "m":
      return value * M_TO_FT;
  }
}

function parsePositive(
  raw: string,
  field: GravelField,
  label: string,
  min: number,
  max: number,
  allowEmptyDefault?: number,
): { ok: true; value: number } | { ok: false; field: GravelField; error: string } {
  const trimmed = raw.trim();
  if (trimmed === "") {
    if (allowEmptyDefault !== undefined) return { ok: true, value: allowEmptyDefault };
    return { ok: false, field, error: `Enter ${label.toLowerCase()}.` };
  }
  if (trimmed.length > MAX_INPUT_LENGTH) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const normalized = trimmed.replaceAll(",", "");
  if (!/^\d+(\.\d+)?$/.test(normalized)) {
    return { ok: false, field, error: `${label} must be a non-negative number.` };
  }
  const value = Number(normalized);
  if (!Number.isFinite(value) || value < min || value > max) {
    return {
      ok: false,
      field,
      error: `${label} must be between ${min} and ${max.toLocaleString("en-US")}.`,
    };
  }
  return { ok: true, value };
}

export function calculateGravel(input: GravelInput): GravelCalculationResult {
  let areaSqFt = 0;
  if (input.mode === "rectangle") {
    const lParsed = parsePositive(input.length, "length", "Length", 0.01, 1_000_000);
    if (!lParsed.ok) return lParsed;
    const wParsed = parsePositive(input.width, "width", "Width", 0.01, 1_000_000);
    if (!wParsed.ok) return wParsed;
    areaSqFt = lengthToFt(lParsed.value, input.lengthUnit) * lengthToFt(wParsed.value, input.widthUnit);
  } else if (input.mode === "circle") {
    const dParsed = parsePositive(input.diameter, "diameter", "Diameter", 0.01, 1_000_000);
    if (!dParsed.ok) return dParsed;
    const radiusFt = lengthToFt(dParsed.value, input.diameterUnit) / 2;
    areaSqFt = Math.PI * radiusFt * radiusFt;
  } else {
    const areaParsed = parsePositive(input.totalArea, "totalArea", "Area to cover", 0.01, 10_000_000);
    if (!areaParsed.ok) return areaParsed;
    areaSqFt = areaToSqFt(areaParsed.value, input.totalAreaUnit);
  }

  const depthParsed = parsePositive(input.depth, "depth", "Gravel depth", 0.01, 240);
  if (!depthParsed.ok) return depthParsed;

  const wasteParsed = parsePositive(input.wastePct, "wastePct", "Waste allowance", 0, 100, 5);
  if (!wasteParsed.ok) return wasteParsed;

  const bagParsed = parsePositive(input.bagWeightLbs, "bagWeightLbs", "Bag weight", 1, 5000, 50);
  if (!bagParsed.ok) return bagParsed;

  let densityLbPerCuFt = 100;
  if (input.materialPreset === "custom") {
    const dParsed = parsePositive(input.density, "density", "Material density", 1, 10_000);
    if (!dParsed.ok) return dParsed;
    densityLbPerCuFt =
      input.densityUnit === "lb/ft3" ? dParsed.value : dParsed.value * KGM3_TO_LBFT3;
  } else {
    densityLbPerCuFt = GRAVEL_DENSITY_PRESETS[input.materialPreset];
  }

  let unitPrice: number | null = null;
  if (input.unitPrice.trim() !== "") {
    const priceParsed = parsePositive(input.unitPrice, "unitPrice", "Price", 0, 1_000_000);
    if (!priceParsed.ok) return priceParsed;
    unitPrice = priceParsed.value;
  }

  const depthFt = lengthToFt(depthParsed.value, input.depthUnit);
  const volumeCuFt = areaSqFt * depthFt * (1 + wasteParsed.value / 100);
  const volumeCuYd = volumeCuFt / 27;
  const volumeCuM = volumeCuFt * CUFT_TO_CUM;

  const weightLbs = volumeCuFt * densityLbPerCuFt;
  const weightShortTons = weightLbs / 2000;
  const weightKg = weightLbs * LB_TO_KG;
  const weightMetricTonnes = weightKg / 1000;
  const bagsNeeded = Math.ceil(weightLbs / bagParsed.value);

  let estimatedCost: number | null = null;
  if (unitPrice !== null) {
    if (input.priceUnit === "perTon") {
      estimatedCost = weightShortTons * unitPrice;
    } else if (input.priceUnit === "perCuYd") {
      estimatedCost = volumeCuYd * unitPrice;
    } else {
      estimatedCost = bagsNeeded * unitPrice;
    }
  }

  return {
    ok: true,
    result: {
      areaSqFt,
      volumeCuYd,
      volumeCuFt,
      volumeCuM,
      weightLbs,
      weightShortTons,
      weightKg,
      weightMetricTonnes,
      bagsNeeded,
      estimatedCost,
    },
  };
}
