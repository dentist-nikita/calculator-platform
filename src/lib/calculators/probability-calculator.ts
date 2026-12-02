import { formatStatNumber, normalCdf, parseBoundedNumber } from "./stats-helpers";

export type ProbabilityMode = "twoEvents" | "normal";
export type ProbabilityField = "mode" | "pA" | "pB" | "mean" | "stdDev" | "lowerBound" | "upperBound";

export interface ProbabilityInput {
  mode: ProbabilityMode;
  pA: string;
  pB: string;
  mean: string;
  stdDev: string;
  lowerBound: string;
  upperBound: string;
}

export interface TwoEventsResult {
  mode: "twoEvents";
  pA: number;
  pB: number;
  pBoth: number;
  pEither: number;
  pXor: number;
  pNeither: number;
  pANotB: number;
  pBNotA: number;
  pNotA: number;
  pNotB: number;
}

export interface NormalRangeResult {
  mode: "normal";
  mean: number;
  stdDev: number;
  lowerBound: number;
  upperBound: number;
  zLower: number;
  zUpper: number;
  pBetween: number;
  pBelowLower: number;
  pAboveUpper: number;
  pOutside: number;
}

export type ProbabilityResult = TwoEventsResult | NormalRangeResult;

export type ProbabilityEvaluation =
  | { ok: true; result: ProbabilityResult }
  | { ok: false; field: ProbabilityField; error: string };

export function calculateProbability(input: ProbabilityInput): ProbabilityEvaluation {
  if (input.mode === "twoEvents") {
    const aParsed = parseBoundedNumber(input.pA, "P(A)", { min: 0, max: 1 });
    if (!aParsed.ok) return { ok: false, field: "pA", error: aParsed.error };

    const bParsed = parseBoundedNumber(input.pB, "P(B)", { min: 0, max: 1 });
    if (!bParsed.ok) return { ok: false, field: "pB", error: bParsed.error };

    const pA = aParsed.value;
    const pB = bParsed.value;
    const pBoth = pA * pB;
    const pEither = pA + pB - pBoth;
    const pXor = pA + pB - 2 * pBoth;
    const pNeither = 1 - pEither;
    const pANotB = pA * (1 - pB);
    const pBNotA = (1 - pA) * pB;

    return {
      ok: true,
      result: {
        mode: "twoEvents",
        pA,
        pB,
        pBoth,
        pEither,
        pXor,
        pNeither: Math.max(0, pNeither),
        pANotB,
        pBNotA,
        pNotA: 1 - pA,
        pNotB: 1 - pB,
      },
    };
  }

  // Normal distribution range
  const meanParsed = parseBoundedNumber(input.mean, "mean (μ)", { min: -1e9, max: 1e9 });
  if (!meanParsed.ok) return { ok: false, field: "mean", error: meanParsed.error };

  const sdParsed = parseBoundedNumber(input.stdDev, "standard deviation (σ)", {
    minExclusive: 0,
    max: 1e9,
  });
  if (!sdParsed.ok) return { ok: false, field: "stdDev", error: sdParsed.error };

  const lowParsed = parseBoundedNumber(input.lowerBound, "lower bound (a)", {
    min: -1e9,
    max: 1e9,
  });
  if (!lowParsed.ok) return { ok: false, field: "lowerBound", error: lowParsed.error };

  const highParsed = parseBoundedNumber(input.upperBound, "upper bound (b)", {
    min: -1e9,
    max: 1e9,
  });
  if (!highParsed.ok) return { ok: false, field: "upperBound", error: highParsed.error };

  if (lowParsed.value > highParsed.value) {
    return {
      ok: false,
      field: "upperBound",
      error: "Upper bound (b) must be greater than or equal to lower bound (a).",
    };
  }

  const mean = meanParsed.value;
  const stdDev = sdParsed.value;
  const zLower = (lowParsed.value - mean) / stdDev;
  const zUpper = (highParsed.value - mean) / stdDev;
  const pBelowLower = normalCdf(zLower);
  const pUpToUpper = normalCdf(zUpper);
  const pBetween = Math.max(0, pUpToUpper - pBelowLower);
  const pAboveUpper = Math.max(0, 1 - pUpToUpper);

  return {
    ok: true,
    result: {
      mode: "normal",
      mean,
      stdDev,
      lowerBound: lowParsed.value,
      upperBound: highParsed.value,
      zLower,
      zUpper,
      pBetween,
      pBelowLower,
      pAboveUpper,
      pOutside: Math.max(0, 1 - pBetween),
    },
  };
}

export function formatProb(value: number): string {
  return formatStatNumber(value, 6);
}
