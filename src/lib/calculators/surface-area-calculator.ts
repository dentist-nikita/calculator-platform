export type SurfaceAreaShape =
  | "sphere"
  | "cone"
  | "cube"
  | "cylinder"
  | "rectangular-prism";

export type SurfaceAreaUnit = "meters" | "centimeters" | "feet" | "inches" | "yards";

export type SurfaceAreaField = "radius" | "edge" | "length" | "width" | "height";

export interface SurfaceAreaInput {
  shape: SurfaceAreaShape;
  unit: SurfaceAreaUnit;
  radius: string;
  edge: string;
  length: string;
  width: string;
  height: string;
}

export interface SurfaceAreaResult {
  shape: SurfaceAreaShape;
  unit: SurfaceAreaUnit;
  totalInSelectedUnit: number;
  lateralInSelectedUnit: number | null;
  baseInSelectedUnit: number | null;
  totalSqMeters: number;
  totalSqFeet: number;
  totalSqInches: number;
  totalSqCm: number;
  formulaNote: string;
}

export type SurfaceAreaCalculationResult =
  | { ok: true; result: SurfaceAreaResult }
  | { ok: false; field: SurfaceAreaField; error: string };

const MAX_INPUT_LENGTH = 32;
const MAX_VALUE = 1e12;

export const SA_UNIT_TO_METERS: Record<SurfaceAreaUnit, number> = {
  meters: 1,
  centimeters: 0.01,
  feet: 0.3048,
  inches: 0.0254,
  yards: 0.9144,
};

export const SA_UNIT_SHORT: Record<SurfaceAreaUnit, string> = {
  meters: "m",
  centimeters: "cm",
  feet: "ft",
  inches: "in",
  yards: "yd",
};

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

export function calculateSurfaceArea(input: SurfaceAreaInput): SurfaceAreaCalculationResult {
  let totalInSelectedUnit = 0;
  let lateralInSelectedUnit: number | null = null;
  let baseInSelectedUnit: number | null = null;
  let formulaNote = "";

  switch (input.shape) {
    case "sphere": {
      const pr = parsePositive(input.radius, "Radius");
      if (!pr.ok) return { ok: false, field: "radius", error: pr.error };
      totalInSelectedUnit = 4 * Math.PI * pr.value * pr.value;
      formulaNote = "SA = 4 × π × r²";
      break;
    }
    case "cone": {
      const pr = parsePositive(input.radius, "Base Radius");
      if (!pr.ok) return { ok: false, field: "radius", error: pr.error };
      const ph = parsePositive(input.height, "Height");
      if (!ph.ok) return { ok: false, field: "height", error: ph.error };
      const slant = Math.hypot(pr.value, ph.value);
      baseInSelectedUnit = Math.PI * pr.value * pr.value;
      lateralInSelectedUnit = Math.PI * pr.value * slant;
      totalInSelectedUnit = baseInSelectedUnit + lateralInSelectedUnit;
      formulaNote = "SA = πr² + πr√(r² + h²)";
      break;
    }
    case "cube": {
      const pa = parsePositive(input.edge, "Edge Length");
      if (!pa.ok) return { ok: false, field: "edge", error: pa.error };
      totalInSelectedUnit = 6 * pa.value * pa.value;
      formulaNote = "SA = 6 × a²";
      break;
    }
    case "cylinder": {
      const pr = parsePositive(input.radius, "Radius");
      if (!pr.ok) return { ok: false, field: "radius", error: pr.error };
      const ph = parsePositive(input.height, "Height");
      if (!ph.ok) return { ok: false, field: "height", error: ph.error };
      baseInSelectedUnit = 2 * Math.PI * pr.value * pr.value;
      lateralInSelectedUnit = 2 * Math.PI * pr.value * ph.value;
      totalInSelectedUnit = baseInSelectedUnit + lateralInSelectedUnit;
      formulaNote = "SA = 2πr² + 2πrh";
      break;
    }
    case "rectangular-prism": {
      const pl = parsePositive(input.length, "Length");
      if (!pl.ok) return { ok: false, field: "length", error: pl.error };
      const pw = parsePositive(input.width, "Width");
      if (!pw.ok) return { ok: false, field: "width", error: pw.error };
      const ph = parsePositive(input.height, "Height");
      if (!ph.ok) return { ok: false, field: "height", error: ph.error };
      totalInSelectedUnit = 2 * (pl.value * pw.value + pl.value * ph.value + pw.value * ph.value);
      formulaNote = "SA = 2(lw + lh + wh)";
      break;
    }
  }

  if (!Number.isFinite(totalInSelectedUnit)) {
    return { ok: false, field: "radius", error: "Surface area exceeds finite numeric bounds." };
  }

  const mPerUnit = SA_UNIT_TO_METERS[input.unit];
  const totalSqMeters = totalInSelectedUnit * mPerUnit * mPerUnit;

  return {
    ok: true,
    result: {
      shape: input.shape,
      unit: input.unit,
      totalInSelectedUnit,
      lateralInSelectedUnit,
      baseInSelectedUnit,
      totalSqMeters,
      totalSqFeet: totalSqMeters / (0.3048 * 0.3048),
      totalSqInches: totalSqMeters / (0.0254 * 0.0254),
      totalSqCm: totalSqMeters * 10000,
      formulaNote,
    },
  };
}
