export type PythagoreanSolveFor = "c" | "a" | "b";

export type PythagoreanField = "a" | "b" | "c";

export interface PythagoreanInput {
  solveFor: PythagoreanSolveFor;
  a: string;
  b: string;
  c: string;
}

export interface PythagoreanResult {
  solveFor: PythagoreanSolveFor;
  a: number;
  b: number;
  c: number;
  area: number;
  perimeter: number;
  altitude: number;
  angleAlphaDeg: number;
  angleBetaDeg: number;
  equationSteps: string;
}

export type PythagoreanCalculationResult =
  | { ok: true; result: PythagoreanResult }
  | { ok: false; field: PythagoreanField; error: string };

const MAX_INPUT_LENGTH = 32;
const MAX_VALUE = 1e12;

function parsePositiveSide(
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

export function calculatePythagorean(input: PythagoreanInput): PythagoreanCalculationResult {
  let a = 0;
  let b = 0;
  let c = 0;
  let equationSteps = "";

  if (input.solveFor === "c") {
    const pa = parsePositiveSide(input.a, "Leg a");
    if (!pa.ok) return { ok: false, field: "a", error: pa.error };
    const pb = parsePositiveSide(input.b, "Leg b");
    if (!pb.ok) return { ok: false, field: "b", error: pb.error };

    a = pa.value;
    b = pb.value;
    c = Math.hypot(a, b);
    equationSteps = `c = √(${a}² + ${b}²) = √(${(a * a + b * b).toFixed(4)}) = ${c.toFixed(4)}`;
  } else if (input.solveFor === "a") {
    const pb = parsePositiveSide(input.b, "Leg b");
    if (!pb.ok) return { ok: false, field: "b", error: pb.error };
    const pc = parsePositiveSide(input.c, "Hypotenuse c");
    if (!pc.ok) return { ok: false, field: "c", error: pc.error };

    b = pb.value;
    c = pc.value;
    if (c <= b) {
      return { ok: false, field: "c", error: "Hypotenuse c must be greater than leg b." };
    }
    a = Math.sqrt(c * c - b * b);
    equationSteps = `a = √(${c}² − ${b}²) = √(${(c * c - b * b).toFixed(4)}) = ${a.toFixed(4)}`;
  } else {
    const pa = parsePositiveSide(input.a, "Leg a");
    if (!pa.ok) return { ok: false, field: "a", error: pa.error };
    const pc = parsePositiveSide(input.c, "Hypotenuse c");
    if (!pc.ok) return { ok: false, field: "c", error: pc.error };

    a = pa.value;
    c = pc.value;
    if (c <= a) {
      return { ok: false, field: "c", error: "Hypotenuse c must be greater than leg a." };
    }
    b = Math.sqrt(c * c - a * a);
    equationSteps = `b = √(${c}² − ${a}²) = √(${(c * c - a * a).toFixed(4)}) = ${b.toFixed(4)}`;
  }

  if (!Number.isFinite(a) || !Number.isFinite(b) || !Number.isFinite(c) || c <= 0) {
    return { ok: false, field: "c", error: "Triangle dimensions exceed finite numeric bounds." };
  }

  const area = 0.5 * a * b;
  const perimeter = a + b + c;
  const altitude = (a * b) / c;
  const angleAlphaDeg = (Math.atan2(a, b) * 180) / Math.PI;
  const angleBetaDeg = 90 - angleAlphaDeg;

  return {
    ok: true,
    result: {
      solveFor: input.solveFor,
      a,
      b,
      c,
      area,
      perimeter,
      altitude,
      angleAlphaDeg,
      angleBetaDeg,
      equationSteps,
    },
  };
}
