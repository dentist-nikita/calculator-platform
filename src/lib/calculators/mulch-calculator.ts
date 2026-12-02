export type MulchAreaMode = "area" | "dimensions";
export type MulchAreaUnit = "sqft" | "sqm" | "sqyd" | "acres";
export type MulchLengthUnit = "ft" | "yd" | "in" | "m" | "cm";
export type MulchDepthUnit = "in" | "cm" | "ft" | "m";
export type MulchPriceUnit = "perCuYd" | "perBag";

export type MulchField =
  | "totalArea"
  | "length"
  | "width"
  | "depth"
  | "bagSizeCuFt"
  | "unitPrice";

export interface MulchInput {
  mode: MulchAreaMode;
  totalArea: string;
  totalAreaUnit: MulchAreaUnit;
  length: string;
  lengthUnit: MulchLengthUnit;
  width: string;
  widthUnit: MulchLengthUnit;
  depth: string;
  depthUnit: MulchDepthUnit;
  bagSizeCuFt: string;
  unitPrice: string;
  priceUnit: MulchPriceUnit;
}

export interface MulchResult {
  areaSqFt: number;
  depthInches: number;
  volumeCuYd: number;
  volumeCuFt: number;
  volumeCuM: number;
  volumeLiters: number;
  bagsNeeded: number;
  estimatedCost: number | null;
}

export type MulchCalculationResult =
  | { ok: true; result: MulchResult }
  | { ok: false; field: MulchField; error: string };

const MAX_INPUT_LENGTH = 32;
const SQM_TO_SQFT = 10.763910416709722;
const ACRES_TO_SQFT = 43560;
const M_TO_FT = 1 / 0.3048;
const CUFT_TO_CUM = 0.028316846592;

function areaToSqFt(value: number, unit: MulchAreaUnit): number {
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

function lengthToFt(value: number, unit: MulchLengthUnit | MulchDepthUnit): number {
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
  field: MulchField,
  label: string,
  min: number,
  max: number,
  allowEmptyDefault?: number,
): { ok: true; value: number } | { ok: false; field: MulchField; error: string } {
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

export function calculateMulch(input: MulchInput): MulchCalculationResult {
  let areaSqFt = 0;
  if (input.mode === "area") {
    const areaParsed = parsePositive(input.totalArea, "totalArea", "Area to cover", 0.01, 10_000_000);
    if (!areaParsed.ok) return areaParsed;
    areaSqFt = areaToSqFt(areaParsed.value, input.totalAreaUnit);
  } else {
    const lParsed = parsePositive(input.length, "length", "Length", 0.01, 1_000_000);
    if (!lParsed.ok) return lParsed;
    const wParsed = parsePositive(input.width, "width", "Width", 0.01, 1_000_000);
    if (!wParsed.ok) return wParsed;
    areaSqFt = lengthToFt(lParsed.value, input.lengthUnit) * lengthToFt(wParsed.value, input.widthUnit);
  }

  const depthParsed = parsePositive(input.depth, "depth", "Mulch depth", 0.01, 120);
  if (!depthParsed.ok) return depthParsed;

  const bagParsed = parsePositive(input.bagSizeCuFt, "bagSizeCuFt", "Bag size", 0.1, 100, 2);
  if (!bagParsed.ok) return bagParsed;

  let unitPrice: number | null = null;
  if (input.unitPrice.trim() !== "") {
    const priceParsed = parsePositive(input.unitPrice, "unitPrice", "Price", 0, 1_000_000);
    if (!priceParsed.ok) return priceParsed;
    unitPrice = priceParsed.value;
  }

  const depthFt = lengthToFt(depthParsed.value, input.depthUnit);
  const volumeCuFt = areaSqFt * depthFt;
  const volumeCuYd = volumeCuFt / 27;
  const volumeCuM = volumeCuFt * CUFT_TO_CUM;
  const volumeLiters = volumeCuM * 1000;
  const bagsNeeded = Math.ceil(volumeCuFt / bagParsed.value);

  let estimatedCost: number | null = null;
  if (unitPrice !== null) {
    estimatedCost =
      input.priceUnit === "perCuYd" ? volumeCuYd * unitPrice : bagsNeeded * unitPrice;
  }

  return {
    ok: true,
    result: {
      areaSqFt,
      depthInches: depthFt * 12,
      volumeCuYd,
      volumeCuFt,
      volumeCuM,
      volumeLiters,
      bagsNeeded,
      estimatedCost,
    },
  };
}
