export type CircleKnownParam = "radius" | "diameter" | "circumference" | "area";

export type CircleField = "value";

export interface CircleInput {
  knownParam: CircleKnownParam;
  value: string;
}

export interface CircleResult {
  knownParam: CircleKnownParam;
  radius: number;
  diameter: number;
  circumference: number;
  area: number;
  formulaNote: string;
}

export type CircleCalculationResult =
  | { ok: true; result: CircleResult }
  | { ok: false; field: CircleField; error: string };

const MAX_INPUT_LENGTH = 32;
const MAX_VALUE = 1e12;

function parsePositiveNumber(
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

const PARAM_LABELS: Record<CircleKnownParam, string> = {
  radius: "Radius (r)",
  diameter: "Diameter (D)",
  circumference: "Circumference (C)",
  area: "Area (A)",
};

export function calculateCircle(input: CircleInput): CircleCalculationResult {
  const parsed = parsePositiveNumber(input.value, PARAM_LABELS[input.knownParam]);
  if (!parsed.ok) {
    return { ok: false, field: "value", error: parsed.error };
  }

  const v = parsed.value;
  let radius: number;
  let formulaNote: string;

  switch (input.knownParam) {
    case "radius":
      radius = v;
      formulaNote = "D = 2r, C = 2πr, A = πr²";
      break;
    case "diameter":
      radius = v / 2;
      formulaNote = "r = D ÷ 2, C = πD, A = π(D ÷ 2)²";
      break;
    case "circumference":
      radius = v / (2 * Math.PI);
      formulaNote = "r = C ÷ (2π), D = C ÷ π, A = C² ÷ (4π)";
      break;
    case "area":
      radius = Math.sqrt(v / Math.PI);
      formulaNote = "r = √(A ÷ π), D = 2r, C = 2πr";
      break;
  }

  const diameter = 2 * radius;
  const circumference = 2 * Math.PI * radius;
  const area = Math.PI * radius * radius;

  if (
    !Number.isFinite(radius) ||
    !Number.isFinite(diameter) ||
    !Number.isFinite(circumference) ||
    !Number.isFinite(area)
  ) {
    return { ok: false, field: "value", error: "Input exceeds finite calculation bounds." };
  }

  return {
    ok: true,
    result: {
      knownParam: input.knownParam,
      radius,
      diameter,
      circumference,
      area,
      formulaNote,
    },
  };
}
