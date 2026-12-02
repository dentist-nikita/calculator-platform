export type TileAreaMode = "dimensions" | "area";
export type TileLengthUnit = "in" | "ft" | "cm" | "mm" | "m" | "yd";
export type TileAreaUnit = "sqft" | "sqm" | "sqyd" | "sqin";
export type TilePriceUnit = "perTile" | "perBox" | "perSqFt" | "perSqM";

export type TileField =
  | "tileLength"
  | "tileWidth"
  | "totalLength"
  | "totalWidth"
  | "totalArea"
  | "groutGap"
  | "wastePct"
  | "tilesPerBox"
  | "unitPrice";

export interface TileInput {
  mode: TileAreaMode;
  tileLength: string;
  tileLengthUnit: TileLengthUnit;
  tileWidth: string;
  tileWidthUnit: TileLengthUnit;
  totalLength: string;
  totalLengthUnit: TileLengthUnit;
  totalWidth: string;
  totalWidthUnit: TileLengthUnit;
  totalArea: string;
  totalAreaUnit: TileAreaUnit;
  groutGap: string;
  groutGapUnit: TileLengthUnit;
  wastePct: string;
  tilesPerBox: string;
  unitPrice: string;
  priceUnit: TilePriceUnit;
}

export interface TileResult {
  areaSqFt: number;
  areaSqM: number;
  areaSqIn: number;
  netTiles: number;
  tilesWithWaste: number;
  boxesNeeded: number | null;
  estimatedCost: number | null;
}

export type TileCalculationResult =
  | { ok: true; result: TileResult }
  | { ok: false; field: TileField; error: string };

const MAX_INPUT_LENGTH = 32;
const SQFT_TO_SQIN = 144;
const SQM_TO_SQIN = 1550.0031000062002;
const SQYD_TO_SQIN = 1296;

function toInches(value: number, unit: TileLengthUnit): number {
  switch (unit) {
    case "in":
      return value;
    case "ft":
      return value * 12;
    case "yd":
      return value * 36;
    case "cm":
      return value / 2.54;
    case "mm":
      return value / 25.4;
    case "m":
      return value / 0.0254;
  }
}

function areaToSqIn(value: number, unit: TileAreaUnit): number {
  switch (unit) {
    case "sqin":
      return value;
    case "sqft":
      return value * SQFT_TO_SQIN;
    case "sqyd":
      return value * SQYD_TO_SQIN;
    case "sqm":
      return value * SQM_TO_SQIN;
  }
}

function parseNumber(
  raw: string,
  field: TileField,
  label: string,
  min: number,
  max: number,
  allowEmptyDefault?: number,
): { ok: true; value: number } | { ok: false; field: TileField; error: string } {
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

export function calculateTile(input: TileInput): TileCalculationResult {
  const tileLParsed = parseNumber(input.tileLength, "tileLength", "Tile length", 0.01, 10_000);
  if (!tileLParsed.ok) return tileLParsed;
  const tileWParsed = parseNumber(input.tileWidth, "tileWidth", "Tile width", 0.01, 10_000);
  if (!tileWParsed.ok) return tileWParsed;

  const gapParsed = parseNumber(input.groutGap, "groutGap", "Grout gap", 0, 100, 0);
  if (!gapParsed.ok) return gapParsed;

  const wasteParsed = parseNumber(input.wastePct, "wastePct", "Waste factor", 0, 100, 10);
  if (!wasteParsed.ok) return wasteParsed;

  let tilesPerBox: number | null = null;
  if (input.tilesPerBox.trim() !== "") {
    const boxParsed = parseNumber(input.tilesPerBox, "tilesPerBox", "Tiles per box", 1, 10_000);
    if (!boxParsed.ok) return boxParsed;
    if (!Number.isInteger(boxParsed.value)) {
      return {
        ok: false,
        field: "tilesPerBox",
        error: "Tiles per box must be a whole number.",
      };
    }
    tilesPerBox = boxParsed.value;
  }

  let unitPrice: number | null = null;
  if (input.unitPrice.trim() !== "") {
    const priceParsed = parseNumber(input.unitPrice, "unitPrice", "Price", 0, 1_000_000);
    if (!priceParsed.ok) return priceParsed;
    unitPrice = priceParsed.value;
  }

  if (unitPrice !== null && input.priceUnit === "perBox" && tilesPerBox === null) {
    return {
      ok: false,
      field: "tilesPerBox",
      error: "Enter tiles per box to calculate cost per box.",
    };
  }

  let areaSqIn = 0;
  if (input.mode === "dimensions") {
    const totLParsed = parseNumber(
      input.totalLength,
      "totalLength",
      "Area length",
      0.01,
      1_000_000,
    );
    if (!totLParsed.ok) return totLParsed;
    const totWParsed = parseNumber(
      input.totalWidth,
      "totalWidth",
      "Area width",
      0.01,
      1_000_000,
    );
    if (!totWParsed.ok) return totWParsed;
    areaSqIn =
      toInches(totLParsed.value, input.totalLengthUnit) *
      toInches(totWParsed.value, input.totalWidthUnit);
  } else {
    const totAParsed = parseNumber(input.totalArea, "totalArea", "Total area", 0.01, 10_000_000);
    if (!totAParsed.ok) return totAParsed;
    areaSqIn = areaToSqIn(totAParsed.value, input.totalAreaUnit);
  }

  const tileLIn = toInches(tileLParsed.value, input.tileLengthUnit);
  const tileWIn = toInches(tileWParsed.value, input.tileWidthUnit);
  const gapIn = toInches(gapParsed.value, input.groutGapUnit);

  const effectiveTileAreaSqIn = (tileLIn + gapIn) * (tileWIn + gapIn);
  const exactTiles = areaSqIn / effectiveTileAreaSqIn;
  const netTiles = Math.ceil(exactTiles);
  const tilesWithWaste = Math.ceil(exactTiles * (1 + wasteParsed.value / 100));
  const boxesNeeded = tilesPerBox !== null ? Math.ceil(tilesWithWaste / tilesPerBox) : null;

  const areaSqFt = areaSqIn / SQFT_TO_SQIN;
  const areaSqM = areaSqIn / SQM_TO_SQIN;

  let estimatedCost: number | null = null;
  if (unitPrice !== null) {
    if (input.priceUnit === "perTile") {
      estimatedCost = tilesWithWaste * unitPrice;
    } else if (input.priceUnit === "perBox" && boxesNeeded !== null) {
      estimatedCost = boxesNeeded * unitPrice;
    } else if (input.priceUnit === "perSqFt") {
      estimatedCost = areaSqFt * (1 + wasteParsed.value / 100) * unitPrice;
    } else if (input.priceUnit === "perSqM") {
      estimatedCost = areaSqM * (1 + wasteParsed.value / 100) * unitPrice;
    }
  }

  return {
    ok: true,
    result: {
      areaSqFt,
      areaSqM,
      areaSqIn,
      netTiles,
      tilesWithWaste,
      boxesNeeded,
      estimatedCost,
    },
  };
}
