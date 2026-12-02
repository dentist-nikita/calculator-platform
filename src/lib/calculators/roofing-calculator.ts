export type RoofingMode = "area" | "material";
export type RoofingAreaUnit = "sqft" | "sqm" | "sqyd";
export type RoofingLengthUnit = "ft" | "in" | "m";
export type RoofingPriceUnit = "perSqFt" | "perSqM" | "perSquare";

export type RoofingField =
  | "houseArea"
  | "pitchRise"
  | "pitchAngle"
  | "eaves"
  | "roofArea"
  | "wastePct"
  | "bundlesPerSquare"
  | "unitPrice";

export interface RoofingInput {
  mode: RoofingMode;
  // Area mode
  houseArea: string;
  houseAreaUnit: RoofingAreaUnit;
  pitchMethod: "ratio" | "angle";
  pitchRise: string; // X in X/12
  pitchAngle: string; // degrees
  eaves: string;
  eavesUnit: RoofingLengthUnit;
  // Material mode
  roofArea: string;
  roofAreaUnit: RoofingAreaUnit;
  bundlesPerSquare: string;
  // Shared
  wastePct: string;
  unitPrice: string;
  priceUnit: RoofingPriceUnit;
}

export interface RoofingResult {
  mode: RoofingMode;
  pitchFactor: number;
  pitchAngleDeg: number;
  roofAreaSqFt: number;
  roofAreaSqM: number;
  roofAreaWithWasteSqFt: number;
  roofingSquares: number;
  shingleBundles: number;
  estimatedCost: number | null;
}

export type RoofingCalculationResult =
  | { ok: true; result: RoofingResult }
  | { ok: false; field: RoofingField; error: string };

const MAX_INPUT_LENGTH = 32;
const SQM_TO_SQFT = 10.763910416709722;
const SQYD_TO_SQFT = 9;
const M_TO_FT = 1 / 0.3048;

function toSqFt(value: number, unit: RoofingAreaUnit): number {
  if (unit === "sqft") return value;
  if (unit === "sqyd") return value * SQYD_TO_SQFT;
  return value * SQM_TO_SQFT;
}

function toFt(value: number, unit: RoofingLengthUnit): number {
  if (unit === "ft") return value;
  if (unit === "in") return value / 12;
  return value * M_TO_FT;
}

function parseNumber(
  raw: string,
  field: RoofingField,
  label: string,
  min: number,
  max: number,
  allowEmptyDefault?: number,
): { ok: true; value: number } | { ok: false; field: RoofingField; error: string } {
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

export function calculateRoofing(input: RoofingInput): RoofingCalculationResult {
  const wasteParsed = parseNumber(input.wastePct, "wastePct", "Waste factor", 0, 100, 10);
  if (!wasteParsed.ok) return wasteParsed;

  const bundlesParsed = parseNumber(
    input.bundlesPerSquare,
    "bundlesPerSquare",
    "Bundles per square",
    0.5,
    20,
    3,
  );
  if (!bundlesParsed.ok) return bundlesParsed;

  let unitPrice: number | null = null;
  if (input.unitPrice.trim() !== "") {
    const priceParsed = parseNumber(input.unitPrice, "unitPrice", "Unit price", 0, 1_000_000);
    if (!priceParsed.ok) return priceParsed;
    unitPrice = priceParsed.value;
  }

  let roofAreaSqFt = 0;
  let pitchFactor = 1;
  let pitchAngleDeg = 0;

  if (input.mode === "area") {
    const houseAreaParsed = parseNumber(
      input.houseArea,
      "houseArea",
      "House base area",
      0.01,
      10_000_000,
    );
    if (!houseAreaParsed.ok) return houseAreaParsed;

    const eavesParsed = parseNumber(input.eaves, "eaves", "Eaves overhang", 0, 100, 0);
    if (!eavesParsed.ok) return eavesParsed;

    if (input.pitchMethod === "ratio") {
      const riseParsed = parseNumber(input.pitchRise, "pitchRise", "Roof pitch rise", 0, 48);
      if (!riseParsed.ok) return riseParsed;
      const ratio = riseParsed.value / 12;
      pitchFactor = Math.sqrt(1 + ratio * ratio);
      pitchAngleDeg = (Math.atan(ratio) * 180) / Math.PI;
    } else {
      const angleParsed = parseNumber(input.pitchAngle, "pitchAngle", "Roof pitch angle", 0, 80);
      if (!angleParsed.ok) return angleParsed;
      pitchAngleDeg = angleParsed.value;
      pitchFactor = 1 / Math.cos((pitchAngleDeg * Math.PI) / 180);
    }

    const baseSqFt = toSqFt(houseAreaParsed.value, input.houseAreaUnit);
    const eavesFt = toFt(eavesParsed.value, input.eavesUnit);
    const effectiveBaseSqFt =
      eavesFt > 0 ? Math.pow(Math.sqrt(baseSqFt) + 2 * eavesFt, 2) : baseSqFt;

    roofAreaSqFt = effectiveBaseSqFt * pitchFactor;
  } else {
    const roofAreaParsed = parseNumber(
      input.roofArea,
      "roofArea",
      "Roof area",
      0.01,
      10_000_000,
    );
    if (!roofAreaParsed.ok) return roofAreaParsed;
    roofAreaSqFt = toSqFt(roofAreaParsed.value, input.roofAreaUnit);
  }

  const roofAreaSqM = roofAreaSqFt / SQM_TO_SQFT;
  const roofAreaWithWasteSqFt = roofAreaSqFt * (1 + wasteParsed.value / 100);
  const roofingSquares = roofAreaWithWasteSqFt / 100;
  const shingleBundles = Math.ceil(roofingSquares * bundlesParsed.value);

  let estimatedCost: number | null = null;
  if (unitPrice !== null) {
    if (input.priceUnit === "perSqFt") {
      estimatedCost = roofAreaWithWasteSqFt * unitPrice;
    } else if (input.priceUnit === "perSqM") {
      estimatedCost = (roofAreaWithWasteSqFt / SQM_TO_SQFT) * unitPrice;
    } else {
      estimatedCost = roofingSquares * unitPrice;
    }
  }

  return {
    ok: true,
    result: {
      mode: input.mode,
      pitchFactor,
      pitchAngleDeg,
      roofAreaSqFt,
      roofAreaSqM,
      roofAreaWithWasteSqFt,
      roofingSquares,
      shingleBundles,
      estimatedCost,
    },
  };
}
