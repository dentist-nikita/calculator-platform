export type ConcreteLengthUnit = "feet" | "inches" | "yards" | "meters" | "centimeters";

export type ConcreteMode = "slab" | "column" | "curb" | "stairs";

export type ConcreteField =
  | "slabLength"
  | "slabWidth"
  | "slabThickness"
  | "slabQuantity"
  | "columnDiameter"
  | "columnDepth"
  | "columnQuantity"
  | "curbDepth"
  | "gutterWidth"
  | "curbHeight"
  | "flagThickness"
  | "curbLength"
  | "curbQuantity"
  | "stairRun"
  | "stairRise"
  | "stairWidth"
  | "stairPlatformDepth"
  | "stairSteps"
  | "stairQuantity"
  | "wastePct";

export interface ConcreteInput {
  mode: ConcreteMode;
  // Slab / Wall / Footing
  slabLength: string;
  slabLengthUnit: ConcreteLengthUnit;
  slabWidth: string;
  slabWidthUnit: ConcreteLengthUnit;
  slabThickness: string;
  slabThicknessUnit: ConcreteLengthUnit;
  slabQuantity: string;
  // Column / Hole / Round Footing
  columnDiameter: string;
  columnDiameterUnit: ConcreteLengthUnit;
  columnDepth: string;
  columnDepthUnit: ConcreteLengthUnit;
  columnQuantity: string;
  // Curb & Gutter
  curbDepth: string;
  curbDepthUnit: ConcreteLengthUnit;
  gutterWidth: string;
  gutterWidthUnit: ConcreteLengthUnit;
  curbHeight: string;
  curbHeightUnit: ConcreteLengthUnit;
  flagThickness: string;
  flagThicknessUnit: ConcreteLengthUnit;
  curbLength: string;
  curbLengthUnit: ConcreteLengthUnit;
  curbQuantity: string;
  // Stairs
  stairRun: string;
  stairRunUnit: ConcreteLengthUnit;
  stairRise: string;
  stairRiseUnit: ConcreteLengthUnit;
  stairWidth: string;
  stairWidthUnit: ConcreteLengthUnit;
  stairPlatformDepth: string;
  stairPlatformDepthUnit: ConcreteLengthUnit;
  stairSteps: string;
  stairQuantity: string;
  // Optional waste factor (%)
  wastePct: string;
}

export interface BagEstimate {
  weightLbs: 40 | 60 | 80;
  yieldFt3PerBag: number;
  bagsNeeded: number;
  totalWeightLbs: number;
}

export interface ConcreteResult {
  mode: ConcreteMode;
  modeLabel: string;
  baseVolumeFt3: number;
  wasteVolumeFt3: number;
  wastePct: number;
  totalVolumeFt3: number;
  totalVolumeYd3: number;
  totalVolumeM3: number;
  bags: BagEstimate[];
  equationSummary: string;
}

export type ConcreteCalculationResult =
  | { ok: true; result: ConcreteResult }
  | { ok: false; field: ConcreteField; error: string };

const MAX_INPUT_LENGTH = 32;
const FEET_PER_METER = 1 / 0.3048; // Exact NIST SP 811 international foot
const CUBIC_METERS_PER_CUBIC_FOOT = 0.3048 ** 3; // Exact: 0.028316846592

export const CONCRETE_UNIT_LABELS: Record<ConcreteLengthUnit, string> = {
  feet: "ft",
  inches: "in",
  yards: "yd",
  meters: "m",
  centimeters: "cm",
};

const BAG_SPECS: ReadonlyArray<{ weightLbs: 40 | 60 | 80; yieldFt3PerBag: number }> = [
  { weightLbs: 80, yieldFt3PerBag: 0.6 },
  { weightLbs: 60, yieldFt3PerBag: 0.45 },
  { weightLbs: 40, yieldFt3PerBag: 0.3 },
];

export function toFeet(value: number, unit: ConcreteLengthUnit): number {
  switch (unit) {
    case "feet":
      return value;
    case "inches":
      return value / 12;
    case "yards":
      return value * 3;
    case "meters":
      return value * FEET_PER_METER;
    case "centimeters":
      return (value / 100) * FEET_PER_METER;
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
      return { ok: false, error: `${label} must be between ${opts.min} and ${opts.max.toLocaleString("en-US")}.` };
    }
  } else {
    if (num <= 0 || num > opts.max) {
      return { ok: false, error: `${label} must be greater than 0 and at most ${opts.max.toLocaleString("en-US")}.` };
    }
  }
  return { ok: true, value: num };
}

export function calculateConcrete(input: ConcreteInput): ConcreteCalculationResult {
  const wasteParsed = parseBoundedNumber(input.wastePct, "Waste factor", {
    min: 0,
    max: 50,
    allowZero: true,
  });
  if (!wasteParsed.ok) {
    return { ok: false, field: "wastePct", error: wasteParsed.error };
  }
  const wastePct = wasteParsed.value;

  let baseVolumeFt3 = 0;
  let modeLabel = "";
  let equationSummary = "";

  if (input.mode === "slab") {
    const lengthP = parseBoundedNumber(input.slabLength, "Length", { min: 0, max: 100000 });
    if (!lengthP.ok) return { ok: false, field: "slabLength", error: lengthP.error };

    const widthP = parseBoundedNumber(input.slabWidth, "Width", { min: 0, max: 100000 });
    if (!widthP.ok) return { ok: false, field: "slabWidth", error: widthP.error };

    const thickP = parseBoundedNumber(input.slabThickness, "Thickness or height", { min: 0, max: 10000 });
    if (!thickP.ok) return { ok: false, field: "slabThickness", error: thickP.error };

    const qtyP = parseBoundedNumber(input.slabQuantity, "Quantity", {
      min: 1,
      max: 1000,
      allowZero: true,
      integer: true,
    });
    if (!qtyP.ok) return { ok: false, field: "slabQuantity", error: qtyP.error };

    const lFt = toFeet(lengthP.value, input.slabLengthUnit);
    const wFt = toFeet(widthP.value, input.slabWidthUnit);
    const tFt = toFeet(thickP.value, input.slabThicknessUnit);

    baseVolumeFt3 = lFt * wFt * tFt * qtyP.value;
    modeLabel = "Slabs, Footings, or Walls";
    equationSummary = "V = L × W × T × Qty × (1 + waste)";
  } else if (input.mode === "column") {
    const diamP = parseBoundedNumber(input.columnDiameter, "Diameter", { min: 0, max: 10000 });
    if (!diamP.ok) return { ok: false, field: "columnDiameter", error: diamP.error };

    const depthP = parseBoundedNumber(input.columnDepth, "Depth or height", { min: 0, max: 10000 });
    if (!depthP.ok) return { ok: false, field: "columnDepth", error: depthP.error };

    const qtyP = parseBoundedNumber(input.columnQuantity, "Quantity", {
      min: 1,
      max: 1000,
      allowZero: true,
      integer: true,
    });
    if (!qtyP.ok) return { ok: false, field: "columnQuantity", error: qtyP.error };

    const rFt = toFeet(diamP.value, input.columnDiameterUnit) / 2;
    const hFt = toFeet(depthP.value, input.columnDepthUnit);

    baseVolumeFt3 = Math.PI * rFt * rFt * hFt * qtyP.value;
    modeLabel = "Holes, Columns, or Round Footings";
    equationSummary = "V = π × (d ÷ 2)² × h × Qty × (1 + waste)";
  } else if (input.mode === "curb") {
    const curbDepthP = parseBoundedNumber(input.curbDepth, "Curb depth", { min: 0, max: 10000 });
    if (!curbDepthP.ok) return { ok: false, field: "curbDepth", error: curbDepthP.error };

    const gutterWidthP = parseBoundedNumber(input.gutterWidth, "Gutter width", {
      min: 0,
      max: 10000,
      allowZero: true,
    });
    if (!gutterWidthP.ok) return { ok: false, field: "gutterWidth", error: gutterWidthP.error };

    const curbHeightP = parseBoundedNumber(input.curbHeight, "Curb height", { min: 0, max: 10000 });
    if (!curbHeightP.ok) return { ok: false, field: "curbHeight", error: curbHeightP.error };

    const flagThickP = parseBoundedNumber(input.flagThickness, "Flag thickness", { min: 0, max: 10000 });
    if (!flagThickP.ok) return { ok: false, field: "flagThickness", error: flagThickP.error };

    const curbLengthP = parseBoundedNumber(input.curbLength, "Curb length", { min: 0, max: 100000 });
    if (!curbLengthP.ok) return { ok: false, field: "curbLength", error: curbLengthP.error };

    const qtyP = parseBoundedNumber(input.curbQuantity, "Quantity", {
      min: 1,
      max: 1000,
      allowZero: true,
      integer: true,
    });
    if (!qtyP.ok) return { ok: false, field: "curbQuantity", error: qtyP.error };

    const cdFt = toFeet(curbDepthP.value, input.curbDepthUnit);
    const gwFt = toFeet(gutterWidthP.value, input.gutterWidthUnit);
    const chFt = toFeet(curbHeightP.value, input.curbHeightUnit);
    const ftFt = toFeet(flagThickP.value, input.flagThicknessUnit);
    const lenFt = toFeet(curbLengthP.value, input.curbLengthUnit);

    const crossSectionFt2 = cdFt * (chFt + ftFt) + gwFt * ftFt;
    baseVolumeFt3 = crossSectionFt2 * lenFt * qtyP.value;
    modeLabel = "Curb & Gutter Barrier";
    equationSummary = "V = [d_curb × (h_curb + t_flag) + w_gutter × t_flag] × L × Qty × (1 + waste)";
  } else {
    const runP = parseBoundedNumber(input.stairRun, "Run (tread depth)", { min: 0, max: 1000 });
    if (!runP.ok) return { ok: false, field: "stairRun", error: runP.error };

    const riseP = parseBoundedNumber(input.stairRise, "Rise (step height)", { min: 0, max: 1000 });
    if (!riseP.ok) return { ok: false, field: "stairRise", error: riseP.error };

    const widthP = parseBoundedNumber(input.stairWidth, "Stair width", { min: 0, max: 10000 });
    if (!widthP.ok) return { ok: false, field: "stairWidth", error: widthP.error };

    const platformP = parseBoundedNumber(input.stairPlatformDepth, "Top platform depth", {
      min: 0,
      max: 10000,
      allowZero: true,
    });
    if (!platformP.ok) return { ok: false, field: "stairPlatformDepth", error: platformP.error };

    const stepsP = parseBoundedNumber(input.stairSteps, "Number of steps", {
      min: 1,
      max: 100,
      allowZero: true,
      integer: true,
    });
    if (!stepsP.ok) return { ok: false, field: "stairSteps", error: stepsP.error };

    const qtyP = parseBoundedNumber(input.stairQuantity, "Quantity", {
      min: 1,
      max: 100,
      allowZero: true,
      integer: true,
    });
    if (!qtyP.ok) return { ok: false, field: "stairQuantity", error: qtyP.error };

    const runFt = toFeet(runP.value, input.stairRunUnit);
    const riseFt = toFeet(riseP.value, input.stairRiseUnit);
    const widthFt = toFeet(widthP.value, input.stairWidthUnit);
    const platformFt = toFeet(platformP.value, input.stairPlatformDepthUnit);
    const n = stepsP.value;

    const stepsAreaFt2 = runFt * riseFt * ((n * (n + 1)) / 2);
    const platformAreaFt2 = platformFt * (n * riseFt);

    baseVolumeFt3 = widthFt * (stepsAreaFt2 + platformAreaFt2) * qtyP.value;
    modeLabel = "Stairs";
    equationSummary = "V = W × [Run × Rise × n(n+1)/2 + Platform × n × Rise] × Qty × (1 + waste)";
  }

  const wasteVolumeFt3 = baseVolumeFt3 * (wastePct / 100);
  const totalVolumeFt3 = baseVolumeFt3 + wasteVolumeFt3;
  const totalVolumeYd3 = totalVolumeFt3 / 27;
  const totalVolumeM3 = totalVolumeFt3 * CUBIC_METERS_PER_CUBIC_FOOT;

  const bags: BagEstimate[] = BAG_SPECS.map((spec) => {
    const bagsNeeded = Math.ceil(totalVolumeFt3 / spec.yieldFt3PerBag);
    return {
      weightLbs: spec.weightLbs,
      yieldFt3PerBag: spec.yieldFt3PerBag,
      bagsNeeded,
      totalWeightLbs: bagsNeeded * spec.weightLbs,
    };
  });

  return {
    ok: true,
    result: {
      mode: input.mode,
      modeLabel,
      baseVolumeFt3,
      wasteVolumeFt3,
      wastePct,
      totalVolumeFt3,
      totalVolumeYd3,
      totalVolumeM3,
      bags,
      equationSummary,
    },
  };
}
