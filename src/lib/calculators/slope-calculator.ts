export type SlopeField = "x1" | "y1" | "x2" | "y2";

export interface SlopeInput {
  x1: string;
  y1: string;
  x2: string;
  y2: string;
}

export interface SlopeResult {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  dx: number;
  dy: number;
  isVertical: boolean;
  slope: number | null;
  angleDeg: number;
  angleRad: number;
  distance: number;
  midpoint: { x: number; y: number };
  yIntercept: number | null;
  xIntercept: number | null;
  gradePercent: number | null;
  equation: string;
}

export type SlopeCalculationResult =
  | { ok: true; result: SlopeResult }
  | { ok: false; field: SlopeField; error: string };

const MAX_INPUT_LENGTH = 32;
const MAX_COORD = 1e12;

function parseCoord(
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
  if (Math.abs(num) > MAX_COORD) {
    return { ok: false, error: `${label} must be between -1e12 and 1e12.` };
  }
  return { ok: true, value: num };
}

function fmtCoeff(val: number): string {
  const rounded = Number(val.toFixed(6));
  return Object.is(rounded, -0) ? "0" : String(rounded);
}

function formatLineEquation(slope: number, yIntercept: number): string {
  const mRounded = Number(slope.toFixed(6));
  const bRounded = Number(yIntercept.toFixed(6));

  if (mRounded === 0) {
    return `y = ${fmtCoeff(bRounded)}`;
  }

  const mTerm = mRounded === 1 ? "x" : mRounded === -1 ? "-x" : `${fmtCoeff(mRounded)}x`;
  if (bRounded === 0) {
    return `y = ${mTerm}`;
  }
  if (bRounded > 0) {
    return `y = ${mTerm} + ${fmtCoeff(bRounded)}`;
  }
  return `y = ${mTerm} - ${fmtCoeff(Math.abs(bRounded))}`;
}

export function calculateSlope(input: SlopeInput): SlopeCalculationResult {
  const px1 = parseCoord(input.x1, "x₁");
  if (!px1.ok) return { ok: false, field: "x1", error: px1.error };
  const py1 = parseCoord(input.y1, "y₁");
  if (!py1.ok) return { ok: false, field: "y1", error: py1.error };
  const px2 = parseCoord(input.x2, "x₂");
  if (!px2.ok) return { ok: false, field: "x2", error: px2.error };
  const py2 = parseCoord(input.y2, "y₂");
  if (!py2.ok) return { ok: false, field: "y2", error: py2.error };

  const x1 = px1.value;
  const y1 = py1.value;
  const x2 = px2.value;
  const y2 = py2.value;

  const dx = x2 - x1;
  const dy = y2 - y1;

  if (dx === 0 && dy === 0) {
    return {
      ok: false,
      field: "x2",
      error: "Point 2 must differ from Point 1; two distinct points are required.",
    };
  }

  const distance = Math.hypot(dx, dy);
  const midpoint = { x: (x1 + x2) / 2, y: (y1 + y2) / 2 };

  if (dx === 0) {
    return {
      ok: true,
      result: {
        x1,
        y1,
        x2,
        y2,
        dx,
        dy,
        isVertical: true,
        slope: null,
        angleDeg: 90,
        angleRad: Math.PI / 2,
        distance,
        midpoint,
        yIntercept: null,
        xIntercept: x1,
        gradePercent: null,
        equation: `x = ${fmtCoeff(x1)}`,
      },
    };
  }

  const slope = dy / dx;
  const angleRad = Math.atan(slope);
  const angleDeg = (angleRad * 180) / Math.PI;
  const yIntercept = y1 - slope * x1;
  const xIntercept = slope !== 0 ? -yIntercept / slope : null;
  const gradePercent = slope * 100;
  const equation = formatLineEquation(slope, yIntercept);

  return {
    ok: true,
    result: {
      x1,
      y1,
      x2,
      y2,
      dx,
      dy,
      isVertical: false,
      slope,
      angleDeg,
      angleRad,
      distance,
      midpoint,
      yIntercept,
      xIntercept,
      gradePercent,
      equation,
    },
  };
}
