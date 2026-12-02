export type BtuMode = "ac" | "general";
export type BtuAreaUnit = "sqft" | "sqm";
export type BtuLengthUnit = "ft" | "m";
export type BtuTempUnit = "F" | "C";
export type BtuRoomType = "bedroom" | "living" | "kitchen" | "house";
export type BtuInsulation = "good" | "average" | "poor";
export type BtuSunExposure = "shaded" | "average" | "sunny";
export type BtuClimate = "cold" | "average" | "hot";

export type BtuField =
  | "roomArea"
  | "ceilingHeight"
  | "people"
  | "roomWidth"
  | "roomLength"
  | "tempDelta";

export interface BtuInput {
  mode: BtuMode;
  // AC mode
  roomArea: string;
  areaUnit: BtuAreaUnit;
  ceilingHeight: string;
  heightUnit: BtuLengthUnit;
  people: string;
  roomType: BtuRoomType;
  insulation: BtuInsulation;
  sunExposure: BtuSunExposure;
  climate: BtuClimate;
  // General mode
  roomWidth: string;
  widthUnit: BtuLengthUnit;
  roomLength: string;
  lengthUnit: BtuLengthUnit;
  generalHeight: string;
  generalHeightUnit: BtuLengthUnit;
  generalInsulation: BtuInsulation;
  tempDelta: string;
  tempUnit: BtuTempUnit;
}

export interface BtuResult {
  mode: BtuMode;
  btuPerHour: number;
  coolingTons: number;
  watts: number;
  kilowatts: number;
  areaSqFt: number;
  volumeCuFt: number;
  baseBtu: number;
}

export type BtuCalculationResult =
  | { ok: true; result: BtuResult }
  | { ok: false; field: BtuField; error: string };

const MAX_INPUT_LENGTH = 32;
const SQM_TO_SQFT = 10.763910416709722;
const M_TO_FT = 1 / 0.3048;
const BTU_TO_WATTS = 0.29307107;

function parsePositiveDecimal(
  raw: string,
  field: BtuField,
  label: string,
  max: number,
): { ok: true; value: number } | { ok: false; field: BtuField; error: string } {
  const trimmed = raw.trim();
  if (trimmed.length === 0) {
    return { ok: false, field, error: `Enter ${label.toLowerCase()}.` };
  }
  if (trimmed.length > MAX_INPUT_LENGTH) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const normalized = trimmed.replaceAll(",", "");
  if (!/^\d+(\.\d+)?$/.test(normalized)) {
    return { ok: false, field, error: `${label} must be a positive number.` };
  }
  const value = Number(normalized);
  if (!Number.isFinite(value) || value <= 0 || value > max) {
    return {
      ok: false,
      field,
      error: `${label} must be greater than 0 and at most ${max.toLocaleString("en-US")}.`,
    };
  }
  return { ok: true, value };
}

function parseNonNegativeInt(
  raw: string,
  field: BtuField,
  label: string,
  max: number,
): { ok: true; value: number } | { ok: false; field: BtuField; error: string } {
  const trimmed = raw.trim();
  if (trimmed.length === 0) {
    return { ok: false, field, error: `Enter ${label.toLowerCase()}.` };
  }
  if (trimmed.length > MAX_INPUT_LENGTH) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  if (!/^\d+$/.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a non-negative whole number.` };
  }
  const value = Number(trimmed);
  if (!Number.isSafeInteger(value) || value > max) {
    return { ok: false, field, error: `${label} must be ${max.toLocaleString("en-US")} or less.` };
  }
  return { ok: true, value };
}

export function calculateBtu(input: BtuInput): BtuCalculationResult {
  if (input.mode === "ac") {
    const areaParsed = parsePositiveDecimal(input.roomArea, "roomArea", "Room area", 1_000_000);
    if (!areaParsed.ok) return areaParsed;
    const heightParsed = parsePositiveDecimal(
      input.ceilingHeight,
      "ceilingHeight",
      "Ceiling height",
      200,
    );
    if (!heightParsed.ok) return heightParsed;
    const peopleParsed = parseNonNegativeInt(input.people, "people", "Number of people", 1000);
    if (!peopleParsed.ok) return peopleParsed;

    const areaSqFt =
      input.areaUnit === "sqft" ? areaParsed.value : areaParsed.value * SQM_TO_SQFT;
    const heightFt =
      input.heightUnit === "ft" ? heightParsed.value : heightParsed.value * M_TO_FT;
    const volumeCuFt = areaSqFt * heightFt;

    // ENERGY STAR / ASHRAE room AC baseline (~20 BTU/sq ft, scaled for ceilings > 8 ft)
    const heightFactor = heightFt > 8 ? heightFt / 8 : 1;
    const baseBtu = areaSqFt * 20 * heightFactor;

    const sunFactor =
      input.sunExposure === "shaded" ? 0.9 : input.sunExposure === "sunny" ? 1.1 : 1.0;
    const insulationFactor =
      input.insulation === "good" ? 0.9 : input.insulation === "poor" ? 1.15 : 1.0;
    const climateFactor =
      input.climate === "cold" ? 0.9 : input.climate === "hot" ? 1.1 : 1.0;
    const roomTypeFactor = input.roomType === "house" ? 1.05 : 1.0;

    let btuPerHour = baseBtu * sunFactor * insulationFactor * climateFactor * roomTypeFactor;
    if (peopleParsed.value > 2) {
      btuPerHour += (peopleParsed.value - 2) * 600;
    }
    if (input.roomType === "kitchen") {
      btuPerHour += 4000;
    }

    const watts = btuPerHour * BTU_TO_WATTS;
    return {
      ok: true,
      result: {
        mode: "ac",
        btuPerHour,
        coolingTons: btuPerHour / 12000,
        watts,
        kilowatts: watts / 1000,
        areaSqFt,
        volumeCuFt,
        baseBtu,
      },
    };
  }

  // General mode
  const widthParsed = parsePositiveDecimal(input.roomWidth, "roomWidth", "Room width", 10_000);
  if (!widthParsed.ok) return widthParsed;
  const lengthParsed = parsePositiveDecimal(input.roomLength, "roomLength", "Room length", 10_000);
  if (!lengthParsed.ok) return lengthParsed;
  const heightParsed = parsePositiveDecimal(
    input.generalHeight,
    "ceilingHeight",
    "Ceiling height",
    200,
  );
  if (!heightParsed.ok) return heightParsed;
  const tempParsed = parsePositiveDecimal(
    input.tempDelta,
    "tempDelta",
    "Temperature change",
    200,
  );
  if (!tempParsed.ok) return tempParsed;

  const widthFt = input.widthUnit === "ft" ? widthParsed.value : widthParsed.value * M_TO_FT;
  const lengthFt = input.lengthUnit === "ft" ? lengthParsed.value : lengthParsed.value * M_TO_FT;
  const heightFt =
    input.generalHeightUnit === "ft" ? heightParsed.value : heightParsed.value * M_TO_FT;

  const areaSqFt = widthFt * lengthFt;
  const volumeCuFt = areaSqFt * heightFt;
  const deltaF = input.tempUnit === "F" ? tempParsed.value : tempParsed.value * 1.8;
  const kFactor =
    input.generalInsulation === "good"
      ? 0.1
      : input.generalInsulation === "poor"
        ? 0.18
        : 0.133;

  const btuPerHour = volumeCuFt * deltaF * kFactor;
  const watts = btuPerHour * BTU_TO_WATTS;

  return {
    ok: true,
    result: {
      mode: "general",
      btuPerHour,
      coolingTons: btuPerHour / 12000,
      watts,
      kilowatts: watts / 1000,
      areaSqFt,
      volumeCuFt,
      baseBtu: btuPerHour,
    },
  };
}
