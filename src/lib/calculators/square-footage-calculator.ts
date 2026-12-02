export type AreaLengthUnit = "feet" | "inches" | "yards" | "meters";

export type SquareFootageMode = "rectangle" | "circle" | "triangle" | "multi-room";

export type SquareFootageField =
  | "rectLength"
  | "rectWidth"
  | "rectQuantity"
  | "circleDiameter"
  | "circleQuantity"
  | "triBase"
  | "triHeight"
  | "triQuantity"
  | "pricePerSqFt"
  | `room-${number}-length`
  | `room-${number}-width`
  | `room-${number}-quantity`;

export interface RoomAreaInput {
  id: string;
  name: string;
  length: string;
  lengthUnit: AreaLengthUnit;
  width: string;
  widthUnit: AreaLengthUnit;
  quantity: string;
}

export interface SquareFootageInput {
  mode: SquareFootageMode;
  // Rectangle
  rectLength: string;
  rectLengthUnit: AreaLengthUnit;
  rectWidth: string;
  rectWidthUnit: AreaLengthUnit;
  rectQuantity: string;
  // Circle
  circleDiameter: string;
  circleDiameterUnit: AreaLengthUnit;
  circleQuantity: string;
  // Triangle
  triBase: string;
  triBaseUnit: AreaLengthUnit;
  triHeight: string;
  triHeightUnit: AreaLengthUnit;
  triQuantity: string;
  // Multi-room
  rooms: RoomAreaInput[];
  // Optional price per sq ft
  pricePerSqFt: string;
}

export interface RoomBreakdownItem {
  id: string;
  name: string;
  quantity: number;
  areaSqFt: number;
  areaSqM: number;
  cost: number | null;
}

export interface SquareFootageResult {
  mode: SquareFootageMode;
  modeLabel: string;
  areaSqFt: number;
  areaSqYd: number;
  areaSqM: number;
  areaAcres: number;
  pricePerSqFt: number | null;
  totalCost: number | null;
  roomBreakdown: RoomBreakdownItem[];
  equationSummary: string;
}

export type SquareFootageCalculationResult =
  | { ok: true; result: SquareFootageResult }
  | { ok: false; field: SquareFootageField; error: string };

const MAX_INPUT_LENGTH = 32;
const FEET_PER_METER = 1 / 0.3048; // Exact NIST SP 811 international foot
const SQ_METERS_PER_SQ_FOOT = 0.3048 ** 2; // Exact: 0.09290304
const SQ_FEET_PER_ACRE = 43560; // Exact

export const AREA_UNIT_LABELS: Record<AreaLengthUnit, string> = {
  feet: "ft",
  inches: "in",
  yards: "yd",
  meters: "m",
};

export function lengthToFeet(value: number, unit: AreaLengthUnit): number {
  switch (unit) {
    case "feet":
      return value;
    case "inches":
      return value / 12;
    case "yards":
      return value * 3;
    case "meters":
      return value * FEET_PER_METER;
  }
}

function parseBoundedNumber(
  raw: string,
  label: string,
  opts: { min: number; max: number; allowZero?: boolean; integer?: boolean },
): { ok: true; value: number } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, error: `Enter a value for ${label}.` };
  }
  if (trimmed.length > MAX_INPUT_LENGTH) {
    return { ok: false, error: `${label} must be ${MAX_INPUT_LENGTH} characters or fewer.` };
  }
  const normalized = trimmed.replace(/,/g, "");
  if (!/^[+-]?(\d+(\.\d+)?|\.\d+)$/.test(normalized)) {
    return { ok: false, error: `Enter a valid number for ${label}.` };
  }
  const num = Number(normalized);
  if (!Number.isFinite(num)) {
    return { ok: false, error: `${label} must be a finite number.` };
  }
  if (opts.integer && !Number.isInteger(num)) {
    return { ok: false, error: `${label} must be a whole number.` };
  }
  if (opts.allowZero) {
    if (num < opts.min || num > opts.max) {
      return {
        ok: false,
        error: `${label} must be between ${opts.min} and ${opts.max.toLocaleString("en-US")}.`,
      };
    }
  } else {
    if (num <= 0 || num > opts.max) {
      return {
        ok: false,
        error: `${label} must be greater than 0 and at most ${opts.max.toLocaleString("en-US")}.`,
      };
    }
  }
  return { ok: true, value: num };
}

export function calculateSquareFootage(input: SquareFootageInput): SquareFootageCalculationResult {
  let pricePerSqFt: number | null = null;
  if (input.pricePerSqFt.trim() !== "") {
    const priceP = parseBoundedNumber(input.pricePerSqFt, "Price per sq ft", {
      min: 0,
      max: 100000,
      allowZero: true,
    });
    if (!priceP.ok) {
      return { ok: false, field: "pricePerSqFt", error: priceP.error };
    }
    pricePerSqFt = priceP.value;
  }

  let areaSqFt = 0;
  let modeLabel = "";
  let equationSummary = "";
  const roomBreakdown: RoomBreakdownItem[] = [];

  if (input.mode === "rectangle") {
    const lenP = parseBoundedNumber(input.rectLength, "Length", { min: 0, max: 1000000 });
    if (!lenP.ok) return { ok: false, field: "rectLength", error: lenP.error };

    const widP = parseBoundedNumber(input.rectWidth, "Width", { min: 0, max: 1000000 });
    if (!widP.ok) return { ok: false, field: "rectWidth", error: widP.error };

    const qtyP = parseBoundedNumber(input.rectQuantity, "Quantity", {
      min: 1,
      max: 1000,
      allowZero: true,
      integer: true,
    });
    if (!qtyP.ok) return { ok: false, field: "rectQuantity", error: qtyP.error };

    const lFt = lengthToFeet(lenP.value, input.rectLengthUnit);
    const wFt = lengthToFeet(widP.value, input.rectWidthUnit);

    areaSqFt = lFt * wFt * qtyP.value;
    modeLabel = "Rectangle";
    equationSummary = "Area = Length × Width × Quantity";
  } else if (input.mode === "circle") {
    const diamP = parseBoundedNumber(input.circleDiameter, "Diameter", { min: 0, max: 1000000 });
    if (!diamP.ok) return { ok: false, field: "circleDiameter", error: diamP.error };

    const qtyP = parseBoundedNumber(input.circleQuantity, "Quantity", {
      min: 1,
      max: 1000,
      allowZero: true,
      integer: true,
    });
    if (!qtyP.ok) return { ok: false, field: "circleQuantity", error: qtyP.error };

    const rFt = lengthToFeet(diamP.value, input.circleDiameterUnit) / 2;
    areaSqFt = Math.PI * rFt * rFt * qtyP.value;
    modeLabel = "Circle";
    equationSummary = "Area = π × (Diameter ÷ 2)² × Quantity";
  } else if (input.mode === "triangle") {
    const baseP = parseBoundedNumber(input.triBase, "Base", { min: 0, max: 1000000 });
    if (!baseP.ok) return { ok: false, field: "triBase", error: baseP.error };

    const heightP = parseBoundedNumber(input.triHeight, "Height", { min: 0, max: 1000000 });
    if (!heightP.ok) return { ok: false, field: "triHeight", error: heightP.error };

    const qtyP = parseBoundedNumber(input.triQuantity, "Quantity", {
      min: 1,
      max: 1000,
      allowZero: true,
      integer: true,
    });
    if (!qtyP.ok) return { ok: false, field: "triQuantity", error: qtyP.error };

    const bFt = lengthToFeet(baseP.value, input.triBaseUnit);
    const hFt = lengthToFeet(heightP.value, input.triHeightUnit);
    areaSqFt = 0.5 * bFt * hFt * qtyP.value;
    modeLabel = "Triangle";
    equationSummary = "Area = ½ × Base × Height × Quantity";
  } else {
    if (input.rooms.length === 0) {
      return { ok: false, field: "room-0-length", error: "Add at least one room or area." };
    }

    for (let i = 0; i < input.rooms.length; i += 1) {
      const room = input.rooms[i];
      const labelPrefix = room.name.trim() || `Area ${i + 1}`;

      const lenP = parseBoundedNumber(room.length, `${labelPrefix} length`, {
        min: 0,
        max: 1000000,
      });
      if (!lenP.ok) return { ok: false, field: `room-${i}-length`, error: lenP.error };

      const widP = parseBoundedNumber(room.width, `${labelPrefix} width`, {
        min: 0,
        max: 1000000,
      });
      if (!widP.ok) return { ok: false, field: `room-${i}-width`, error: widP.error };

      const qtyP = parseBoundedNumber(room.quantity, `${labelPrefix} quantity`, {
        min: 1,
        max: 1000,
        allowZero: true,
        integer: true,
      });
      if (!qtyP.ok) return { ok: false, field: `room-${i}-quantity`, error: qtyP.error };

      const roomSqFt =
        lengthToFeet(lenP.value, room.lengthUnit) *
        lengthToFeet(widP.value, room.widthUnit) *
        qtyP.value;
      areaSqFt += roomSqFt;
      roomBreakdown.push({
        id: room.id,
        name: labelPrefix,
        quantity: qtyP.value,
        areaSqFt: roomSqFt,
        areaSqM: roomSqFt * SQ_METERS_PER_SQ_FOOT,
        cost: pricePerSqFt !== null ? roomSqFt * pricePerSqFt : null,
      });
    }

    modeLabel = "Multi-Room / Area";
    equationSummary = "Total Area = Σ (Length_i × Width_i × Qty_i)";
  }

  const areaSqYd = areaSqFt / 9;
  const areaSqM = areaSqFt * SQ_METERS_PER_SQ_FOOT;
  const areaAcres = areaSqFt / SQ_FEET_PER_ACRE;
  const totalCost = pricePerSqFt !== null ? areaSqFt * pricePerSqFt : null;

  return {
    ok: true,
    result: {
      mode: input.mode,
      modeLabel,
      areaSqFt,
      areaSqYd,
      areaSqM,
      areaAcres,
      pricePerSqFt,
      totalCost,
      roomBreakdown,
      equationSummary,
    },
  };
}
