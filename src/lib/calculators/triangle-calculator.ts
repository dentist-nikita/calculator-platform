export type TriangleSolveMode = "sss" | "sas" | "asa" | "aas";
export type TriangleAngleUnit = "degrees" | "radians";
export type TriangleField = "a" | "b" | "c" | "angleA" | "angleB" | "angleC";

export interface TriangleInput {
  mode: TriangleSolveMode;
  angleUnit: TriangleAngleUnit;
  a: string;
  b: string;
  c: string;
  angleA: string;
  angleB: string;
  angleC: string;
}

export interface TriangleResult {
  mode: TriangleSolveMode;
  angleUnit: TriangleAngleUnit;
  a: number;
  b: number;
  c: number;
  angleADeg: number;
  angleBDeg: number;
  angleCDeg: number;
  angleARad: number;
  angleBRad: number;
  angleCRad: number;
  area: number;
  perimeter: number;
  semiperimeter: number;
  heightA: number;
  heightB: number;
  heightC: number;
  inradius: number;
  circumradius: number;
  sideType: "Equilateral" | "Isosceles" | "Scalene";
  angleType: "Acute" | "Right" | "Obtuse";
}

export type TriangleCalculationResult =
  | { ok: true; result: TriangleResult }
  | { ok: false; field: TriangleField; error: string };

const MAX_INPUT_LENGTH = 32;
const MAX_VALUE = 1e12;
const EPS = 1e-9;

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

function toRadians(val: number, unit: TriangleAngleUnit): number {
  return unit === "degrees" ? (val * Math.PI) / 180 : val;
}

function clampCos(x: number): number {
  return Math.max(-1, Math.min(1, x));
}

function approxEq(x: number, y: number): boolean {
  return Math.abs(x - y) <= 1e-7 * Math.max(1, Math.abs(x), Math.abs(y));
}

export function calculateTriangle(input: TriangleInput): TriangleCalculationResult {
  let a = 0;
  let b = 0;
  let c = 0;
  let angleARad = 0;
  let angleBRad = 0;
  let angleCRad = 0;

  if (input.mode === "sss") {
    const pa = parsePositiveNumber(input.a, "Side a");
    if (!pa.ok) return { ok: false, field: "a", error: pa.error };
    const pb = parsePositiveNumber(input.b, "Side b");
    if (!pb.ok) return { ok: false, field: "b", error: pb.error };
    const pc = parsePositiveNumber(input.c, "Side c");
    if (!pc.ok) return { ok: false, field: "c", error: pc.error };

    a = pa.value;
    b = pb.value;
    c = pc.value;

    if (a + b <= c) {
      return {
        ok: false,
        field: "c",
        error: "Triangle inequality violated: Side a + Side b must be greater than Side c.",
      };
    }
    if (a + c <= b) {
      return {
        ok: false,
        field: "b",
        error: "Triangle inequality violated: Side a + Side c must be greater than Side b.",
      };
    }
    if (b + c <= a) {
      return {
        ok: false,
        field: "a",
        error: "Triangle inequality violated: Side b + Side c must be greater than Side a.",
      };
    }

    angleARad = Math.acos(clampCos((b * b + c * c - a * a) / (2 * b * c)));
    angleBRad = Math.acos(clampCos((a * a + c * c - b * b) / (2 * a * c)));
    angleCRad = Math.PI - angleARad - angleBRad;
  } else if (input.mode === "sas") {
    const pa = parsePositiveNumber(input.a, "Side a");
    if (!pa.ok) return { ok: false, field: "a", error: pa.error };
    const pC = parsePositiveNumber(input.angleC, "Angle C");
    if (!pC.ok) return { ok: false, field: "angleC", error: pC.error };
    const pb = parsePositiveNumber(input.b, "Side b");
    if (!pb.ok) return { ok: false, field: "b", error: pb.error };

    a = pa.value;
    b = pb.value;
    angleCRad = toRadians(pC.value, input.angleUnit);
    if (angleCRad <= EPS || angleCRad >= Math.PI - EPS) {
      return {
        ok: false,
        field: "angleC",
        error:
          input.angleUnit === "degrees"
            ? "Angle C must be strictly between 0° and 180°."
            : "Angle C must be strictly between 0 and π radians.",
      };
    }

    c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(angleCRad));
    angleARad = Math.acos(clampCos((b * b + c * c - a * a) / (2 * b * c)));
    angleBRad = Math.PI - angleARad - angleCRad;
  } else if (input.mode === "asa") {
    const pA = parsePositiveNumber(input.angleA, "Angle A");
    if (!pA.ok) return { ok: false, field: "angleA", error: pA.error };
    const pc = parsePositiveNumber(input.c, "Side c");
    if (!pc.ok) return { ok: false, field: "c", error: pc.error };
    const pB = parsePositiveNumber(input.angleB, "Angle B");
    if (!pB.ok) return { ok: false, field: "angleB", error: pB.error };

    angleARad = toRadians(pA.value, input.angleUnit);
    angleBRad = toRadians(pB.value, input.angleUnit);
    c = pc.value;

    if (angleARad + angleBRad >= Math.PI - EPS) {
      return {
        ok: false,
        field: "angleB",
        error:
          input.angleUnit === "degrees"
            ? "Sum of Angle A and Angle B must be less than 180°."
            : "Sum of Angle A and Angle B must be less than π radians.",
      };
    }

    angleCRad = Math.PI - angleARad - angleBRad;
    a = (c * Math.sin(angleARad)) / Math.sin(angleCRad);
    b = (c * Math.sin(angleBRad)) / Math.sin(angleCRad);
  } else {
    const pA = parsePositiveNumber(input.angleA, "Angle A");
    if (!pA.ok) return { ok: false, field: "angleA", error: pA.error };
    const pB = parsePositiveNumber(input.angleB, "Angle B");
    if (!pB.ok) return { ok: false, field: "angleB", error: pB.error };
    const pa = parsePositiveNumber(input.a, "Side a");
    if (!pa.ok) return { ok: false, field: "a", error: pa.error };

    angleARad = toRadians(pA.value, input.angleUnit);
    angleBRad = toRadians(pB.value, input.angleUnit);
    a = pa.value;

    if (angleARad + angleBRad >= Math.PI - EPS) {
      return {
        ok: false,
        field: "angleB",
        error:
          input.angleUnit === "degrees"
            ? "Sum of Angle A and Angle B must be less than 180°."
            : "Sum of Angle A and Angle B must be less than π radians.",
      };
    }

    angleCRad = Math.PI - angleARad - angleBRad;
    b = (a * Math.sin(angleBRad)) / Math.sin(angleARad);
    c = (a * Math.sin(angleCRad)) / Math.sin(angleARad);
  }

  const perimeter = a + b + c;
  const semiperimeter = perimeter / 2;
  const radicand = Math.max(0, semiperimeter * (semiperimeter - a) * (semiperimeter - b) * (semiperimeter - c));
  const area = Math.sqrt(radicand);

  if (!Number.isFinite(area) || area <= 0) {
    return {
      ok: false,
      field: "a",
      error: "Triangle dimensions produce a degenerate or out-of-bounds triangle.",
    };
  }

  const angleADeg = (angleARad * 180) / Math.PI;
  const angleBDeg = (angleBRad * 180) / Math.PI;
  const angleCDeg = (angleCRad * 180) / Math.PI;

  const sideType: TriangleResult["sideType"] =
    approxEq(a, b) && approxEq(b, c)
      ? "Equilateral"
      : approxEq(a, b) || approxEq(b, c) || approxEq(a, c)
        ? "Isosceles"
        : "Scalene";

  const maxAngle = Math.max(angleADeg, angleBDeg, angleCDeg);
  const angleType: TriangleResult["angleType"] =
    Math.abs(maxAngle - 90) < 1e-6 ? "Right" : maxAngle > 90 ? "Obtuse" : "Acute";

  return {
    ok: true,
    result: {
      mode: input.mode,
      angleUnit: input.angleUnit,
      a,
      b,
      c,
      angleADeg,
      angleBDeg,
      angleCDeg,
      angleARad,
      angleBRad,
      angleCRad,
      area,
      perimeter,
      semiperimeter,
      heightA: (2 * area) / a,
      heightB: (2 * area) / b,
      heightC: (2 * area) / c,
      inradius: area / semiperimeter,
      circumradius: (a * b * c) / (4 * area),
      sideType,
      angleType,
    },
  };
}
