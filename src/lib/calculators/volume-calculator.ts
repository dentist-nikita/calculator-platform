export type VolumeShape =
  | "sphere"
  | "cone"
  | "cube"
  | "cylinder"
  | "rectangular-tank"
  | "capsule";

export type VolumeLengthUnit = "meters" | "centimeters" | "feet" | "inches" | "yards";

export type VolumeField = "radius" | "edge" | "length" | "width" | "height";

export interface VolumeInput {
  shape: VolumeShape;
  unit: VolumeLengthUnit;
  radius: string;
  edge: string;
  length: string;
  width: string;
  height: string;
}

export interface VolumeResult {
  shape: VolumeShape;
  unit: VolumeLengthUnit;
  volumeInSelectedUnit: number;
  volumeCubicMeters: number;
  volumeCubicFeet: number;
  volumeCubicInches: number;
  volumeCubicCm: number;
  volumeLiters: number;
  volumeUsGallons: number;
  formulaNote: string;
}

export type VolumeCalculationResult =
  | { ok: true; result: VolumeResult }
  | { ok: false; field: VolumeField; error: string };

const MAX_INPUT_LENGTH = 32;
const MAX_VALUE = 1e9;

export const VOLUME_UNIT_TO_METERS: Record<VolumeLengthUnit, number> = {
  meters: 1,
  centimeters: 0.01,
  feet: 0.3048,
  inches: 0.0254,
  yards: 0.9144,
};

export const VOLUME_UNIT_SHORT: Record<VolumeLengthUnit, string> = {
  meters: "m",
  centimeters: "cm",
  feet: "ft",
  inches: "in",
  yards: "yd",
};

const LITERS_PER_US_GALLON = 3.785411784; // Exact NIST SP 811 US liquid gallon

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

export function calculateVolume(input: VolumeInput): VolumeCalculationResult {
  let volumeInSelectedUnit = 0;
  let formulaNote = "";

  switch (input.shape) {
    case "sphere": {
      const pr = parsePositive(input.radius, "Radius");
      if (!pr.ok) return { ok: false, field: "radius", error: pr.error };
      volumeInSelectedUnit = (4 / 3) * Math.PI * Math.pow(pr.value, 3);
      formulaNote = "V = (4/3) × π × r³";
      break;
    }
    case "cone": {
      const pr = parsePositive(input.radius, "Base Radius");
      if (!pr.ok) return { ok: false, field: "radius", error: pr.error };
      const ph = parsePositive(input.height, "Height");
      if (!ph.ok) return { ok: false, field: "height", error: ph.error };
      volumeInSelectedUnit = (1 / 3) * Math.PI * pr.value * pr.value * ph.value;
      formulaNote = "V = (1/3) × π × r² × h";
      break;
    }
    case "cube": {
      const pa = parsePositive(input.edge, "Edge Length");
      if (!pa.ok) return { ok: false, field: "edge", error: pa.error };
      volumeInSelectedUnit = Math.pow(pa.value, 3);
      formulaNote = "V = a³";
      break;
    }
    case "cylinder": {
      const pr = parsePositive(input.radius, "Radius");
      if (!pr.ok) return { ok: false, field: "radius", error: pr.error };
      const ph = parsePositive(input.height, "Height");
      if (!ph.ok) return { ok: false, field: "height", error: ph.error };
      volumeInSelectedUnit = Math.PI * pr.value * pr.value * ph.value;
      formulaNote = "V = π × r² × h";
      break;
    }
    case "rectangular-tank": {
      const pl = parsePositive(input.length, "Length");
      if (!pl.ok) return { ok: false, field: "length", error: pl.error };
      const pw = parsePositive(input.width, "Width");
      if (!pw.ok) return { ok: false, field: "width", error: pw.error };
      const ph = parsePositive(input.height, "Height");
      if (!ph.ok) return { ok: false, field: "height", error: ph.error };
      volumeInSelectedUnit = pl.value * pw.value * ph.value;
      formulaNote = "V = l × w × h";
      break;
    }
    case "capsule": {
      const pr = parsePositive(input.radius, "Radius");
      if (!pr.ok) return { ok: false, field: "radius", error: pr.error };
      const ph = parsePositive(input.height, "Cylinder Height");
      if (!ph.ok) return { ok: false, field: "height", error: ph.error };
      volumeInSelectedUnit =
        Math.PI * pr.value * pr.value * ph.value + (4 / 3) * Math.PI * Math.pow(pr.value, 3);
      formulaNote = "V = π × r² × h + (4/3) × π × r³";
      break;
    }
  }

  if (!Number.isFinite(volumeInSelectedUnit)) {
    return { ok: false, field: "radius", error: "Volume exceeds finite numeric bounds." };
  }

  const mPerUnit = VOLUME_UNIT_TO_METERS[input.unit];
  const volumeCubicMeters = volumeInSelectedUnit * Math.pow(mPerUnit, 3);
  const volumeLiters = volumeCubicMeters * 1000;

  return {
    ok: true,
    result: {
      shape: input.shape,
      unit: input.unit,
      volumeInSelectedUnit,
      volumeCubicMeters,
      volumeCubicFeet: volumeCubicMeters / Math.pow(0.3048, 3),
      volumeCubicInches: volumeCubicMeters / Math.pow(0.0254, 3),
      volumeCubicCm: volumeCubicMeters * 1e6,
      volumeLiters,
      volumeUsGallons: volumeLiters / LITERS_PER_US_GALLON,
      formulaNote,
    },
  };
}
