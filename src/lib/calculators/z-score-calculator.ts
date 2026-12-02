import { normalCdf, parseBoundedNumber } from "./stats-helpers";

export type ZScoreMode = "rawToZ" | "twoZ";
export type ZScoreField = "mode" | "rawScore" | "mean" | "stdDev" | "z1" | "z2";

export interface ZScoreInput {
  mode: ZScoreMode;
  rawScore: string;
  mean: string;
  stdDev: string;
  z1: string;
  z2: string;
}

export interface ZScoreRawResult {
  mode: "rawToZ";
  rawScore: number;
  mean: number;
  stdDev: number;
  zScore: number;
  pLeft: number;
  pRight: number;
  pTwoTailed: number;
  pFromZero: number;
  pWithinSymmetric: number;
}

export interface ZScoreBetweenResult {
  mode: "twoZ";
  z1: number;
  z2: number;
  pBetween: number;
  pOutside: number;
  pBelowZ1: number;
  pBelowZ2: number;
}

export type ZScoreResult = ZScoreRawResult | ZScoreBetweenResult;

export type ZScoreEvaluation =
  | { ok: true; result: ZScoreResult }
  | { ok: false; field: ZScoreField; error: string };

export function calculateZScore(input: ZScoreInput): ZScoreEvaluation {
  if (input.mode === "rawToZ") {
    const rawParsed = parseBoundedNumber(input.rawScore, "raw score (x)", { min: -1e9, max: 1e9 });
    if (!rawParsed.ok) return { ok: false, field: "rawScore", error: rawParsed.error };

    const meanParsed = parseBoundedNumber(input.mean, "population mean (μ)", {
      min: -1e9,
      max: 1e9,
    });
    if (!meanParsed.ok) return { ok: false, field: "mean", error: meanParsed.error };

    const sdParsed = parseBoundedNumber(input.stdDev, "standard deviation (σ)", {
      minExclusive: 0,
      max: 1e9,
    });
    if (!sdParsed.ok) return { ok: false, field: "stdDev", error: sdParsed.error };

    const zScore = (rawParsed.value - meanParsed.value) / sdParsed.value;
    const pLeft = normalCdf(zScore);
    const pRight = Math.max(0, 1 - pLeft);
    const absCdf = normalCdf(Math.abs(zScore));
    const pTwoTailed = Math.max(0, 2 * (1 - absCdf));
    const pFromZero = Math.abs(pLeft - 0.5);
    const pWithinSymmetric = Math.max(0, 2 * absCdf - 1);

    return {
      ok: true,
      result: {
        mode: "rawToZ",
        rawScore: rawParsed.value,
        mean: meanParsed.value,
        stdDev: sdParsed.value,
        zScore,
        pLeft,
        pRight,
        pTwoTailed,
        pFromZero,
        pWithinSymmetric,
      },
    };
  }

  const z1Parsed = parseBoundedNumber(input.z1, "left z-score (Z₁)", { min: -100, max: 100 });
  if (!z1Parsed.ok) return { ok: false, field: "z1", error: z1Parsed.error };

  const z2Parsed = parseBoundedNumber(input.z2, "right z-score (Z₂)", { min: -100, max: 100 });
  if (!z2Parsed.ok) return { ok: false, field: "z2", error: z2Parsed.error };

  const low = Math.min(z1Parsed.value, z2Parsed.value);
  const high = Math.max(z1Parsed.value, z2Parsed.value);
  const pBelowZ1 = normalCdf(low);
  const pBelowZ2 = normalCdf(high);
  const pBetween = Math.max(0, pBelowZ2 - pBelowZ1);

  return {
    ok: true,
    result: {
      mode: "twoZ",
      z1: low,
      z2: high,
      pBetween,
      pOutside: Math.max(0, 1 - pBetween),
      pBelowZ1,
      pBelowZ2,
    },
  };
}
