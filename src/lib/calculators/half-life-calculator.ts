export type HalfLifeSolveFor = "nt" | "n0" | "t" | "tHalf";
export type HalfLifeField = "n0" | "nt" | "t" | "tHalf";

export interface HalfLifeInput {
  solveFor: HalfLifeSolveFor;
  n0: string;
  nt: string;
  t: string;
  tHalf: string;
}

export interface HalfLifeResult {
  solveFor: HalfLifeSolveFor;
  primaryValue: number;
  n0: number;
  nt: number;
  t: number;
  tHalf: number;
  decayConstant: number;
  meanLifetime: number;
  halfLivesElapsed: number;
  percentRemaining: number;
}

export type HalfLifeEvaluation =
  | { ok: true; result: HalfLifeResult }
  | { ok: false; field: HalfLifeField; error: string };

const NUMBER_PATTERN = /^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/;
const MAX_ABS = 1e15;

function parseFiniteInput(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 32) return null;
  if (!NUMBER_PATTERN.test(trimmed)) return null;
  const num = Number(trimmed);
  if (!Number.isFinite(num) || Math.abs(num) > MAX_ABS) return null;
  return Object.is(num, -0) ? 0 : num;
}

export function formatHalfLifeNumber(value: number, maxFractionDigits = 6): string {
  if (!Number.isFinite(value)) return "—";
  const normalized = Object.is(value, -0) ? 0 : value;
  const abs = Math.abs(normalized);
  if (abs !== 0 && (abs >= 1e12 || abs < 1e-6)) {
    return normalized.toExponential(6);
  }
  return normalized.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxFractionDigits,
  });
}

export function calculateHalfLife(input: HalfLifeInput): HalfLifeEvaluation {
  let n0 = 0;
  let nt = 0;
  let t = 0;
  let tHalf = 0;

  if (input.solveFor !== "n0") {
    const parsed = parseFiniteInput(input.n0);
    if (parsed === null || parsed <= 0) {
      return { ok: false, field: "n0", error: "Initial quantity (N₀) must be greater than 0." };
    }
    n0 = parsed;
  }

  if (input.solveFor !== "nt") {
    const parsed = parseFiniteInput(input.nt);
    if (parsed === null || parsed <= 0) {
      return { ok: false, field: "nt", error: "Remaining quantity N(t) must be greater than 0." };
    }
    nt = parsed;
  }

  if (input.solveFor !== "t") {
    const parsed = parseFiniteInput(input.t);
    if (parsed === null || parsed < 0) {
      return { ok: false, field: "t", error: "Elapsed time (t) must be 0 or greater." };
    }
    t = parsed;
  }

  if (input.solveFor !== "tHalf") {
    const parsed = parseFiniteInput(input.tHalf);
    if (parsed === null || parsed <= 0) {
      return { ok: false, field: "tHalf", error: "Half-life (t₁/₂) must be greater than 0." };
    }
    tHalf = parsed;
  }

  let primaryValue = 0;

  switch (input.solveFor) {
    case "nt": {
      nt = n0 * Math.pow(0.5, t / tHalf);
      primaryValue = nt;
      break;
    }
    case "n0": {
      n0 = nt * Math.pow(2, t / tHalf);
      if (!Number.isFinite(n0)) {
        return {
          ok: false,
          field: "t",
          error: "Elapsed time is too large relative to half-life for double-precision math.",
        };
      }
      primaryValue = n0;
      break;
    }
    case "t": {
      if (nt > n0) {
        return {
          ok: false,
          field: "nt",
          error: "Remaining quantity N(t) cannot exceed initial quantity N₀ for positive elapsed decay time.",
        };
      }
      t = tHalf * (Math.log(n0 / nt) / Math.LN2);
      primaryValue = t;
      break;
    }
    case "tHalf": {
      if (t === 0) {
        return {
          ok: false,
          field: "t",
          error: "Elapsed time (t) must be greater than 0 to solve for half-life.",
        };
      }
      if (nt >= n0) {
        return {
          ok: false,
          field: "nt",
          error: "Remaining quantity N(t) must be strictly less than initial quantity N₀ when t > 0.",
        };
      }
      tHalf = (t * Math.LN2) / Math.log(n0 / nt);
      primaryValue = tHalf;
      break;
    }
  }

  const decayConstant = Math.LN2 / tHalf;
  const meanLifetime = 1 / decayConstant;
  const halfLivesElapsed = t / tHalf;
  const percentRemaining = (nt / n0) * 100;

  return {
    ok: true,
    result: {
      solveFor: input.solveFor,
      primaryValue,
      n0,
      nt,
      t,
      tHalf,
      decayConstant,
      meanLifetime,
      halfLivesElapsed,
      percentRemaining,
    },
  };
}
