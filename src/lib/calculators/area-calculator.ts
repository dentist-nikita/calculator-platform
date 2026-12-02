export type AreaShape =
  | "rectangle"
  | "triangle"
  | "trapezoid"
  | "circle"
  | "sector"
  | "ellipse"
  | "parallelogram";

export type AreaLengthUnit = "meters" | "centimeters" | "feet" | "inches" | "yards";
export type SectorAngleUnit = "degrees" | "radians";

export type AreaField =
  | "length"
  | "width"
  | "base"
  | "base2"
  | "height"
  | "radius"
  | "angle"
  | "semiMajor"
  | "semiMinor";

export interface AreaInput {
  shape: AreaShape;
  unit: AreaLengthUnit;
  angleUnit: SectorAngleUnit;
  length: string;
  width: string;
  base: string;
  base2: string;
  height: string;
  radius: string;
  angle: string;
  semiMajor: string;
  semiMinor: string;
}

export interface AreaResult {
  shape: AreaShape;
  unit: AreaLengthUnit;
  areaInSelectedUnit: number;
  areaSqMeters: number;
  areaSqFeet: number;
  areaSqInches: number;
  areaSqYards: number;
  areaSqCm: number;
  areaAcres: number;
  formulaNote: string;
  extraLabel?: string;
  extraValue?: number;
}

export type AreaCalculationResult =
  | { ok: true; result: AreaResult }
  | { ok: false; field: AreaField; error: string };

const MAX_INPUT_LENGTH = 32;
const MAX_VALUE = 1e12;

export const LENGTH_UNIT_TO_METERS: Record<AreaLengthUnit, number> = {
  meters: 1,
  centimeters: 0.01,
  feet: 0.3048,
  inches: 0.0254,
  yards: 0.9144,
};

export const AREA_UNIT_SHORT: Record<AreaLengthUnit, string> = {
  meters: "m",
  centimeters: "cm",
  feet: "ft",
  inches: "in",
  yards: "yd",
};

const SQ_METERS_PER_ACRE = 4046.8564224; // Exact: 43560 * 0.3048^2

function parsePositive(
  raw: string,
  label: string,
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
  if (num <= 0) {
    return { ok: false, error: `${label} must be greater than 0.` };
  }
  if (num > MAX_VALUE) {
    return { ok: false, error: `${label} must be ${MAX_VALUE.toLocaleString("en-US")} or less.` };
  }
  return { ok: true, value: num };
}

export function calculateArea(input: AreaInput): AreaCalculationResult {
  let areaInSelectedUnit = 0;
  let formulaNote = "";
  let extraLabel: string | undefined;
  let extraValue: number | undefined;

  switch (input.shape) {
    case "rectangle": {
      const pl = parsePositive(input.length, "Length");
      if (!pl.ok) return { ok: false, field: "length", error: pl.error };
      const pw = parsePositive(input.width, "Width");
      if (!pw.ok) return { ok: false, field: "width", error: pw.error };
      areaInSelectedUnit = pl.value * pw.value;
      formulaNote = "A = l × w";
      extraLabel = "Perimeter";
      extraValue = 2 * (pl.value + pw.value);
      break;
    }
    case "triangle": {
      const pb = parsePositive(input.base, "Base");
      if (!pb.ok) return { ok: false, field: "base", error: pb.error };
      const ph = parsePositive(input.height, "Height");
      if (!ph.ok) return { ok: false, field: "height", error: ph.error };
      areaInSelectedUnit = 0.5 * pb.value * ph.value;
      formulaNote = "A = ½ × b × h";
      break;
    }
    case "trapezoid": {
      const pb1 = parsePositive(input.base, "Base 1");
      if (!pb1.ok) return { ok: false, field: "base", error: pb1.error };
      const pb2 = parsePositive(input.base2, "Base 2");
      if (!pb2.ok) return { ok: false, field: "base2", error: pb2.error };
      const ph = parsePositive(input.height, "Height");
      if (!ph.ok) return { ok: false, field: "height", error: ph.error };
      areaInSelectedUnit = 0.5 * (pb1.value + pb2.value) * ph.value;
      formulaNote = "A = ½ × (b₁ + b₂) × h";
      break;
    }
    case "circle": {
      const pr = parsePositive(input.radius, "Radius");
      if (!pr.ok) return { ok: false, field: "radius", error: pr.error };
      areaInSelectedUnit = Math.PI * pr.value * pr.value;
      formulaNote = "A = π × r²";
      extraLabel = "Circumference";
      extraValue = 2 * Math.PI * pr.value;
      break;
    }
    case "sector": {
      const pr = parsePositive(input.radius, "Radius");
      if (!pr.ok) return { ok: false, field: "radius", error: pr.error };
      const pa = parsePositive(input.angle, "Central Angle");
      if (!pa.ok) return { ok: false, field: "angle", error: pa.error };
      const angleRad =
        input.angleUnit === "degrees" ? (pa.value * Math.PI) / 180 : pa.value;
      if (angleRad > 2 * Math.PI + 1e-9) {
        return {
          ok: false,
          field: "angle",
          error:
            input.angleUnit === "degrees"
              ? "Central angle must be 360° or less."
              : "Central angle must be 2π radians or less.",
        };
      }
      areaInSelectedUnit = 0.5 * pr.value * pr.value * angleRad;
      formulaNote = "A = ½ × r² × θ (rad)";
      extraLabel = "Arc Length";
      extraValue = pr.value * angleRad;
      break;
    }
    case "ellipse": {
      const pa = parsePositive(input.semiMajor, "Semi-major axis (a)");
      if (!pa.ok) return { ok: false, field: "semiMajor", error: pa.error };
      const pb = parsePositive(input.semiMinor, "Semi-minor axis (b)");
      if (!pb.ok) return { ok: false, field: "semiMinor", error: pb.error };
      areaInSelectedUnit = Math.PI * pa.value * pb.value;
      formulaNote = "A = π × a × b";
      break;
    }
    case "parallelogram": {
      const pb = parsePositive(input.base, "Base");
      if (!pb.ok) return { ok: false, field: "base", error: pb.error };
      const ph = parsePositive(input.height, "Height");
      if (!ph.ok) return { ok: false, field: "height", error: ph.error };
      areaInSelectedUnit = pb.value * ph.value;
      formulaNote = "A = b × h";
      break;
    }
  }

  if (!Number.isFinite(areaInSelectedUnit)) {
    return { ok: false, field: "base", error: "Area exceeds finite numeric bounds." };
  }

  const mPerUnit = LENGTH_UNIT_TO_METERS[input.unit];
  const areaSqMeters = areaInSelectedUnit * mPerUnit * mPerUnit;

  return {
    ok: true,
    result: {
      shape: input.shape,
      unit: input.unit,
      areaInSelectedUnit,
      areaSqMeters,
      areaSqFeet: areaSqMeters / (0.3048 * 0.3048),
      areaSqInches: areaSqMeters / (0.0254 * 0.0254),
      areaSqYards: areaSqMeters / (0.9144 * 0.9144),
      areaSqCm: areaSqMeters * 10000,
      areaAcres: areaSqMeters / SQ_METERS_PER_ACRE,
      formulaNote,
      extraLabel,
      extraValue,
    },
  };
}
