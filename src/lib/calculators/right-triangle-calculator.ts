export type RightTriangleMode =
  | "legs"
  | "leg-a-hyp"
  | "leg-b-hyp"
  | "leg-a-alpha"
  | "leg-a-beta"
  | "hyp-alpha";

export type RightTriangleAngleUnit = "degrees" | "radians";
export type RightTriangleField = "a" | "b" | "c" | "alpha" | "beta";

export interface RightTriangleInput {
  mode: RightTriangleMode;
  angleUnit: RightTriangleAngleUnit;
  a: string;
  b: string;
  c: string;
  alpha: string;
  beta: string;
}

export interface RightTriangleResult {
  mode: RightTriangleMode;
  angleUnit: RightTriangleAngleUnit;
  a: number;
  b: number;
  c: number;
  alphaDeg: number;
  betaDeg: number;
  alphaRad: number;
  betaRad: number;
  area: number;
  perimeter: number;
  altitude: number;
  inradius: number;
  circumradius: number;
}

export type RightTriangleCalculationResult =
  | { ok: true; result: RightTriangleResult }
  | { ok: false; field: RightTriangleField; error: string };

const MAX_INPUT_LENGTH = 32;
const MAX_VALUE = 1e12;
const EPS = 1e-9;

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

function toRad(val: number, unit: RightTriangleAngleUnit): number {
  return unit === "degrees" ? (val * Math.PI) / 180 : val;
}

export function calculateRightTriangle(input: RightTriangleInput): RightTriangleCalculationResult {
  let a = 0;
  let b = 0;
  let c = 0;
  let alphaRad = 0;
  let betaRad = 0;

  const angleRangeMsg =
    input.angleUnit === "degrees"
      ? "Acute angle must be strictly between 0° and 90°."
      : "Acute angle must be strictly between 0 and π/2 radians.";

  switch (input.mode) {
    case "legs": {
      const pa = parsePositive(input.a, "Leg a");
      if (!pa.ok) return { ok: false, field: "a", error: pa.error };
      const pb = parsePositive(input.b, "Leg b");
      if (!pb.ok) return { ok: false, field: "b", error: pb.error };
      a = pa.value;
      b = pb.value;
      c = Math.hypot(a, b);
      alphaRad = Math.atan2(a, b);
      betaRad = Math.PI / 2 - alphaRad;
      break;
    }
    case "leg-a-hyp": {
      const pa = parsePositive(input.a, "Leg a");
      if (!pa.ok) return { ok: false, field: "a", error: pa.error };
      const pc = parsePositive(input.c, "Hypotenuse c");
      if (!pc.ok) return { ok: false, field: "c", error: pc.error };
      a = pa.value;
      c = pc.value;
      if (c <= a) {
        return { ok: false, field: "c", error: "Hypotenuse c must be greater than leg a." };
      }
      b = Math.sqrt(c * c - a * a);
      alphaRad = Math.asin(a / c);
      betaRad = Math.PI / 2 - alphaRad;
      break;
    }
    case "leg-b-hyp": {
      const pb = parsePositive(input.b, "Leg b");
      if (!pb.ok) return { ok: false, field: "b", error: pb.error };
      const pc = parsePositive(input.c, "Hypotenuse c");
      if (!pc.ok) return { ok: false, field: "c", error: pc.error };
      b = pb.value;
      c = pc.value;
      if (c <= b) {
        return { ok: false, field: "c", error: "Hypotenuse c must be greater than leg b." };
      }
      a = Math.sqrt(c * c - b * b);
      alphaRad = Math.acos(b / c);
      betaRad = Math.PI / 2 - alphaRad;
      break;
    }
    case "leg-a-alpha": {
      const pa = parsePositive(input.a, "Leg a");
      if (!pa.ok) return { ok: false, field: "a", error: pa.error };
      const pAlpha = parsePositive(input.alpha, "Angle α");
      if (!pAlpha.ok) return { ok: false, field: "alpha", error: pAlpha.error };
      a = pa.value;
      alphaRad = toRad(pAlpha.value, input.angleUnit);
      if (alphaRad <= EPS || alphaRad >= Math.PI / 2 - EPS) {
        return { ok: false, field: "alpha", error: angleRangeMsg };
      }
      betaRad = Math.PI / 2 - alphaRad;
      b = a / Math.tan(alphaRad);
      c = a / Math.sin(alphaRad);
      break;
    }
    case "leg-a-beta": {
      const pa = parsePositive(input.a, "Leg a");
      if (!pa.ok) return { ok: false, field: "a", error: pa.error };
      const pBeta = parsePositive(input.beta, "Angle β");
      if (!pBeta.ok) return { ok: false, field: "beta", error: pBeta.error };
      a = pa.value;
      betaRad = toRad(pBeta.value, input.angleUnit);
      if (betaRad <= EPS || betaRad >= Math.PI / 2 - EPS) {
        return { ok: false, field: "beta", error: angleRangeMsg };
      }
      alphaRad = Math.PI / 2 - betaRad;
      b = a * Math.tan(betaRad);
      c = a / Math.cos(betaRad);
      break;
    }
    case "hyp-alpha": {
      const pc = parsePositive(input.c, "Hypotenuse c");
      if (!pc.ok) return { ok: false, field: "c", error: pc.error };
      const pAlpha = parsePositive(input.alpha, "Angle α");
      if (!pAlpha.ok) return { ok: false, field: "alpha", error: pAlpha.error };
      c = pc.value;
      alphaRad = toRad(pAlpha.value, input.angleUnit);
      if (alphaRad <= EPS || alphaRad >= Math.PI / 2 - EPS) {
        return { ok: false, field: "alpha", error: angleRangeMsg };
      }
      betaRad = Math.PI / 2 - alphaRad;
      a = c * Math.sin(alphaRad);
      b = c * Math.cos(alphaRad);
      break;
    }
  }

  if (!Number.isFinite(a) || !Number.isFinite(b) || !Number.isFinite(c)) {
    return { ok: false, field: "a", error: "Result exceeds finite numeric bounds." };
  }

  const area = 0.5 * a * b;
  const perimeter = a + b + c;
  const altitude = (a * b) / c;
  const inradius = (a + b - c) / 2;
  const circumradius = c / 2;

  return {
    ok: true,
    result: {
      mode: input.mode,
      angleUnit: input.angleUnit,
      a,
      b,
      c,
      alphaDeg: (alphaRad * 180) / Math.PI,
      betaDeg: (betaRad * 180) / Math.PI,
      alphaRad,
      betaRad,
      area,
      perimeter,
      altitude,
      inradius,
      circumradius,
    },
  };
}
