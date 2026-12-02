export type RatioMode = "proportion" | "simplify-scale";
export type ProportionTarget = "a" | "b" | "c" | "d";
export type ScaleDirection = "enlarge" | "shrink";
export type RatioField = "a" | "b" | "c" | "d" | "scaleA" | "scaleB" | "scaleFactor";

export interface RatioInput {
  mode: RatioMode;
  solveFor: ProportionTarget;
  a: string;
  b: string;
  c: string;
  d: string;
  scaleA: string;
  scaleB: string;
  scaleDirection: ScaleDirection;
  scaleFactor: string;
}

export interface RatioResult {
  mode: RatioMode;
  primaryLabel: string;
  primaryValueText: string;
  a: number;
  b: number;
  c?: number;
  d?: number;
  solveFor?: ProportionTarget;
  solvedValue?: number;
  decimalRatio: number | null;
  unitRatioOneToX: number | null;
  unitRatioXToOne: number | null;
  simplifiedA: number | null;
  simplifiedB: number | null;
  scaledA?: number;
  scaledB?: number;
  scaleFactorApplied?: number;
  percentA?: number | null;
  percentB?: number | null;
}

export type RatioEvaluation =
  | { ok: true; result: RatioResult }
  | { ok: false; field: RatioField; error: string };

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

function gcd(x: number, y: number): number {
  let a = Math.abs(Math.round(x));
  let b = Math.abs(Math.round(y));
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a || 1;
}

function simplifyPair(a: number, b: number): { sa: number; sb: number } | null {
  if (!Number.isInteger(a) || !Number.isInteger(b)) return null;
  if (a === 0 && b === 0) return { sa: 0, sb: 0 };
  const divisor = gcd(a, b);
  return { sa: a / divisor, sb: b / divisor };
}

export function formatRatioNumber(value: number, maxFractionDigits = 6): string {
  if (!Number.isFinite(value)) return "—";
  const normalized = Object.is(value, -0) ? 0 : value;
  return normalized.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxFractionDigits,
  });
}

export function calculateRatio(input: RatioInput): RatioEvaluation {
  if (input.mode === "proportion") {
    const a = input.solveFor === "a" ? 0 : parseFiniteInput(input.a);
    if (input.solveFor !== "a" && a === null) {
      return { ok: false, field: "a", error: "Enter a valid finite number for A." };
    }
    const b = input.solveFor === "b" ? 0 : parseFiniteInput(input.b);
    if (input.solveFor !== "b" && b === null) {
      return { ok: false, field: "b", error: "Enter a valid finite number for B." };
    }
    const c = input.solveFor === "c" ? 0 : parseFiniteInput(input.c);
    if (input.solveFor !== "c" && c === null) {
      return { ok: false, field: "c", error: "Enter a valid finite number for C." };
    }
    const d = input.solveFor === "d" ? 0 : parseFiniteInput(input.d);
    if (input.solveFor !== "d" && d === null) {
      return { ok: false, field: "d", error: "Enter a valid finite number for D." };
    }

    let resolvedA = a ?? 0;
    let resolvedB = b ?? 0;
    let resolvedC = c ?? 0;
    let resolvedD = d ?? 0;
    let solvedValue = 0;

    switch (input.solveFor) {
      case "d":
        if (resolvedA === 0) {
          return { ok: false, field: "a", error: "A cannot be 0 when solving for D (D = B × C ÷ A)." };
        }
        solvedValue = (resolvedB * resolvedC) / resolvedA;
        resolvedD = solvedValue;
        break;
      case "c":
        if (resolvedB === 0) {
          return { ok: false, field: "b", error: "B cannot be 0 when solving for C (C = A × D ÷ B)." };
        }
        solvedValue = (resolvedA * resolvedD) / resolvedB;
        resolvedC = solvedValue;
        break;
      case "b":
        if (resolvedC === 0) {
          return { ok: false, field: "c", error: "C cannot be 0 when solving for B (B = A × D ÷ C)." };
        }
        solvedValue = (resolvedA * resolvedD) / resolvedC;
        resolvedB = solvedValue;
        break;
      case "a":
        if (resolvedD === 0) {
          return { ok: false, field: "d", error: "D cannot be 0 when solving for A (A = B × C ÷ D)." };
        }
        solvedValue = (resolvedB * resolvedC) / resolvedD;
        resolvedA = solvedValue;
        break;
    }

    const simplified = simplifyPair(resolvedA, resolvedB);

    return {
      ok: true,
      result: {
        mode: "proportion",
        primaryLabel: `SOLVED VALUE (${input.solveFor.toUpperCase()})`,
        primaryValueText: formatRatioNumber(solvedValue),
        a: resolvedA,
        b: resolvedB,
        c: resolvedC,
        d: resolvedD,
        solveFor: input.solveFor,
        solvedValue,
        decimalRatio: resolvedB !== 0 ? resolvedA / resolvedB : null,
        unitRatioOneToX: resolvedA !== 0 ? resolvedB / resolvedA : null,
        unitRatioXToOne: resolvedB !== 0 ? resolvedA / resolvedB : null,
        simplifiedA: simplified ? simplified.sa : null,
        simplifiedB: simplified ? simplified.sb : null,
      },
    };
  }

  const scaleA = parseFiniteInput(input.scaleA);
  if (scaleA === null || scaleA <= 0) {
    return { ok: false, field: "scaleA", error: "Enter a positive number greater than 0 for A." };
  }
  const scaleB = parseFiniteInput(input.scaleB);
  if (scaleB === null || scaleB <= 0) {
    return { ok: false, field: "scaleB", error: "Enter a positive number greater than 0 for B." };
  }
  const scaleFactor = parseFiniteInput(input.scaleFactor);
  if (scaleFactor === null || scaleFactor <= 0) {
    return {
      ok: false,
      field: "scaleFactor",
      error: "Scale factor must be a positive number greater than 0.",
    };
  }

  const multiplier = input.scaleDirection === "enlarge" ? scaleFactor : 1 / scaleFactor;
  const scaledA = scaleA * multiplier;
  const scaledB = scaleB * multiplier;
  const simplified = simplifyPair(scaleA, scaleB);
  const total = scaleA + scaleB;

  return {
    ok: true,
    result: {
      mode: "simplify-scale",
      primaryLabel:
        input.scaleDirection === "enlarge"
          ? `ENLARGED RATIO (×${formatRatioNumber(scaleFactor)})`
          : `SHRUNK RATIO (÷${formatRatioNumber(scaleFactor)})`,
      primaryValueText: `${formatRatioNumber(scaledA)} : ${formatRatioNumber(scaledB)}`,
      a: scaleA,
      b: scaleB,
      decimalRatio: scaleA / scaleB,
      unitRatioOneToX: scaleB / scaleA,
      unitRatioXToOne: scaleA / scaleB,
      simplifiedA: simplified ? simplified.sa : null,
      simplifiedB: simplified ? simplified.sb : null,
      scaledA,
      scaledB,
      scaleFactorApplied: multiplier,
      percentA: (scaleA / total) * 100,
      percentB: (scaleB / total) * 100,
    },
  };
}
