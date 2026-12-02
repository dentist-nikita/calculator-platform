import { inverseNormalCdf, parseBoundedNumber } from "./stats-helpers";

export type ConfidenceIntervalField =
  | "sampleMean"
  | "stdDev"
  | "sampleSize"
  | "confidenceLevel";

export interface ConfidenceIntervalInput {
  sampleMean: string;
  stdDev: string;
  sampleSize: string;
  confidenceLevel: string;
}

export interface ConfidenceIntervalRow {
  confidenceLevelPct: number;
  zScore: number;
  marginOfError: number;
  lowerBound: number;
  upperBound: number;
  isSelected: boolean;
}

export interface ConfidenceIntervalResult {
  sampleMean: number;
  stdDev: number;
  sampleSize: number;
  confidenceLevelPct: number;
  zScore: number;
  standardError: number;
  marginOfError: number;
  lowerBound: number;
  upperBound: number;
  comparisonRows: ConfidenceIntervalRow[];
}

export type ConfidenceIntervalEvaluation =
  | { ok: true; result: ConfidenceIntervalResult }
  | { ok: false; field: ConfidenceIntervalField; error: string };

const PRESET_LEVELS = [80, 85, 90, 95, 99, 99.9];

function zForConfidencePct(pct: number): number {
  const alpha = 1 - pct / 100;
  return inverseNormalCdf(1 - alpha / 2);
}

export function calculateConfidenceInterval(
  input: ConfidenceIntervalInput
): ConfidenceIntervalEvaluation {
  const meanParsed = parseBoundedNumber(input.sampleMean, "sample mean (x̄)", {
    min: -1e12,
    max: 1e12,
  });
  if (!meanParsed.ok) return { ok: false, field: "sampleMean", error: meanParsed.error };

  const sdParsed = parseBoundedNumber(input.stdDev, "standard deviation (s or σ)", {
    min: 0,
    max: 1e12,
  });
  if (!sdParsed.ok) return { ok: false, field: "stdDev", error: sdParsed.error };

  const nParsed = parseBoundedNumber(input.sampleSize, "sample size (n)", {
    min: 1,
    max: 1e12,
    integer: true,
  });
  if (!nParsed.ok) return { ok: false, field: "sampleSize", error: nParsed.error };

  const clParsed = parseBoundedNumber(input.confidenceLevel, "confidence level (%)", {
    minExclusive: 0,
    maxExclusive: 100,
  });
  if (!clParsed.ok) return { ok: false, field: "confidenceLevel", error: clParsed.error };

  const sampleMean = meanParsed.value;
  const stdDev = sdParsed.value;
  const sampleSize = nParsed.value;
  const confidenceLevelPct = clParsed.value;

  const standardError = stdDev / Math.sqrt(sampleSize);
  const zScore = zForConfidencePct(confidenceLevelPct);
  const marginOfError = zScore * standardError;

  const levels = Array.from(new Set([...PRESET_LEVELS, confidenceLevelPct])).sort((a, b) => a - b);
  const comparisonRows: ConfidenceIntervalRow[] = levels.map((lvl) => {
    const z = zForConfidencePct(lvl);
    const me = z * standardError;
    return {
      confidenceLevelPct: lvl,
      zScore: z,
      marginOfError: me,
      lowerBound: sampleMean - me,
      upperBound: sampleMean + me,
      isSelected: Math.abs(lvl - confidenceLevelPct) < 1e-9,
    };
  });

  return {
    ok: true,
    result: {
      sampleMean,
      stdDev,
      sampleSize,
      confidenceLevelPct,
      zScore,
      standardError,
      marginOfError,
      lowerBound: sampleMean - marginOfError,
      upperBound: sampleMean + marginOfError,
      comparisonRows,
    },
  };
}
