export type QuadraticField = "a" | "b" | "c";
export type RootNature = "two-real" | "one-repeated-real" | "two-complex";

export interface QuadraticInput {
  a: string;
  b: string;
  c: string;
}

export interface QuadraticResult {
  a: number;
  b: number;
  c: number;
  discriminant: number;
  nature: RootNature;
  vertexX: number;
  vertexY: number;
  realRoot1: number | null;
  realRoot2: number | null;
  complexRealPart: number | null;
  complexImagPart: number | null;
  rootSum: number;
  rootProduct: number;
}

export type QuadraticEvaluation =
  | { ok: true; result: QuadraticResult }
  | { ok: false; field: QuadraticField; error: string };

const NUMBER_PATTERN = /^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/;
const MAX_ABS = 1e12;

function parseFiniteInput(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 32) return null;
  if (!NUMBER_PATTERN.test(trimmed)) return null;
  const num = Number(trimmed);
  if (!Number.isFinite(num) || Math.abs(num) > MAX_ABS) return null;
  return Object.is(num, -0) ? 0 : num;
}

export function formatQuadraticNumber(value: number, maxFractionDigits = 6): string {
  if (!Number.isFinite(value)) return "—";
  const normalized = Object.is(value, -0) ? 0 : value;
  return normalized.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxFractionDigits,
  });
}

export function calculateQuadratic(input: QuadraticInput): QuadraticEvaluation {
  const a = parseFiniteInput(input.a);
  if (a === null) {
    return { ok: false, field: "a", error: "Enter a valid finite number for coefficient a." };
  }
  if (a === 0) {
    return {
      ok: false,
      field: "a",
      error: "Coefficient a cannot be 0 in a quadratic equation (ax² + bx + c = 0).",
    };
  }

  const b = parseFiniteInput(input.b);
  if (b === null) {
    return { ok: false, field: "b", error: "Enter a valid finite number for coefficient b." };
  }

  const c = parseFiniteInput(input.c);
  if (c === null) {
    return { ok: false, field: "c", error: "Enter a valid finite number for constant c." };
  }

  const discriminant = b * b - 4 * a * c;
  const vertexX = -b / (2 * a);
  const vertexY = c - (b * b) / (4 * a);
  const rootSum = -b / a;
  const rootProduct = c / a;

  if (discriminant > 0) {
    const sqrtD = Math.sqrt(discriminant);
    let root1: number;
    let root2: number;
    if (b === 0) {
      root1 = sqrtD / (2 * a);
      root2 = -root1;
    } else {
      // Numerically stable Citardauq / Kahan formulation avoids cancellation
      const q = -0.5 * (b + Math.sign(b) * sqrtD);
      root1 = q / a;
      root2 = c / q;
    }
    const sorted = [root1, root2].sort((x, y) => y - x);
    return {
      ok: true,
      result: {
        a,
        b,
        c,
        discriminant,
        nature: "two-real",
        vertexX,
        vertexY,
        realRoot1: sorted[0],
        realRoot2: sorted[1],
        complexRealPart: null,
        complexImagPart: null,
        rootSum,
        rootProduct,
      },
    };
  }

  if (discriminant === 0) {
    const repeated = vertexX;
    return {
      ok: true,
      result: {
        a,
        b,
        c,
        discriminant: 0,
        nature: "one-repeated-real",
        vertexX,
        vertexY,
        realRoot1: repeated,
        realRoot2: repeated,
        complexRealPart: null,
        complexImagPart: null,
        rootSum,
        rootProduct,
      },
    };
  }

  const complexImagPart = Math.sqrt(-discriminant) / (2 * Math.abs(a));
  return {
    ok: true,
    result: {
      a,
      b,
      c,
      discriminant,
      nature: "two-complex",
      vertexX,
      vertexY,
      realRoot1: null,
      realRoot2: null,
      complexRealPart: vertexX,
      complexImagPart,
      rootSum,
      rootProduct,
    },
  };
}
