import { inverseNormalCdf, parseBoundedNumber } from "./stats-helpers";

export type SampleSizeMode = "sampleSize" | "marginOfError";
export type SampleSizeField =
  | "mode"
  | "confidenceLevel"
  | "marginOfError"
  | "proportion"
  | "populationSize"
  | "sampleSize";

export interface SampleSizeInput {
  mode: SampleSizeMode;
  confidenceLevel: string;
  marginOfError: string;
  proportion: string;
  populationSize: string;
  sampleSize: string;
}

export interface SampleSizeComparisonRow {
  confidenceLevel: string;
  zScore: number;
  requiredSampleSize: number | null;
  marginOfErrorPct: number | null;
  isSelected: boolean;
}

export interface SampleSizeResult {
  mode: SampleSizeMode;
  confidenceLevelPct: number;
  zScore: number;
  proportionPct: number;
  populationSize: number | null;
  requiredSampleSize: number;
  unroundedSampleSize: number;
  marginOfErrorPct: number;
  comparisonRows: SampleSizeComparisonRow[];
}

export type SampleSizeEvaluation =
  | { ok: true; result: SampleSizeResult }
  | { ok: false; field: SampleSizeField; error: string };

const PRESET_LEVELS = [80, 85, 90, 95, 98, 99];

function zForConfidencePct(pct: number): number {
  const alpha = 1 - pct / 100;
  return inverseNormalCdf(1 - alpha / 2);
}

function computeRequiredN(
  z: number,
  p: number,
  e: number,
  popSize: number | null
): { rounded: number; unrounded: number } {
  const n0 = (z * z * p * (1 - p)) / (e * e);
  if (popSize === null) {
    return {
      rounded: Math.max(1, Math.ceil(n0)),
      unrounded: n0,
    };
  }
  const fpc = n0 / (1 + (n0 - 1) / popSize);
  return {
    rounded: Math.min(popSize, Math.max(1, Math.ceil(fpc))),
    unrounded: fpc,
  };
}

function computeMarginOfErrorPct(
  z: number,
  p: number,
  n: number,
  popSize: number | null
): number {
  const baseVar = (p * (1 - p)) / n;
  if (popSize === null) {
    return z * Math.sqrt(baseVar) * 100;
  }
  if (popSize === 1 && n === 1) {
    return 0;
  }
  const fpcFactor = (popSize - n) / (popSize - 1);
  return z * Math.sqrt(baseVar * Math.max(0, fpcFactor)) * 100;
}

export function calculateSampleSize(input: SampleSizeInput): SampleSizeEvaluation {
  const clParsed = parseBoundedNumber(input.confidenceLevel, "confidence level (%)", {
    minExclusive: 0,
    maxExclusive: 100,
  });
  if (!clParsed.ok) return { ok: false, field: "confidenceLevel", error: clParsed.error };

  const propParsed = parseBoundedNumber(input.proportion, "population proportion (%)", {
    minExclusive: 0,
    maxExclusive: 100,
  });
  if (!propParsed.ok) return { ok: false, field: "proportion", error: propParsed.error };

  let popSize: number | null = null;
  if (input.populationSize.trim().length > 0) {
    const popParsed = parseBoundedNumber(input.populationSize, "population size (N)", {
      min: 1,
      max: 1e12,
      integer: true,
    });
    if (!popParsed.ok) return { ok: false, field: "populationSize", error: popParsed.error };
    popSize = popParsed.value;
  }

  const clPct = clParsed.value;
  const p = propParsed.value / 100;
  const z = zForConfidencePct(clPct);

  if (input.mode === "sampleSize") {
    const meParsed = parseBoundedNumber(input.marginOfError, "margin of error (%)", {
      minExclusive: 0,
      max: 50,
    });
    if (!meParsed.ok) return { ok: false, field: "marginOfError", error: meParsed.error };

    const e = meParsed.value / 100;
    const { rounded, unrounded } = computeRequiredN(z, p, e, popSize);

    const levels = Array.from(new Set([...PRESET_LEVELS, clPct])).sort((a, b) => a - b);
    const comparisonRows: SampleSizeComparisonRow[] = levels.map((lvl) => {
      const lvlZ = zForConfidencePct(lvl);
      const calc = computeRequiredN(lvlZ, p, e, popSize);
      return {
        confidenceLevel: `${lvl}%`,
        zScore: lvlZ,
        requiredSampleSize: calc.rounded,
        marginOfErrorPct: null,
        isSelected: Math.abs(lvl - clPct) < 1e-9,
      };
    });

    return {
      ok: true,
      result: {
        mode: "sampleSize",
        confidenceLevelPct: clPct,
        zScore: z,
        proportionPct: propParsed.value,
        populationSize: popSize,
        requiredSampleSize: rounded,
        unroundedSampleSize: unrounded,
        marginOfErrorPct: meParsed.value,
        comparisonRows,
      },
    };
  }

  // marginOfError mode
  const nParsed = parseBoundedNumber(input.sampleSize, "sample size (n)", {
    min: 1,
    max: 1e12,
    integer: true,
  });
  if (!nParsed.ok) return { ok: false, field: "sampleSize", error: nParsed.error };

  const n = nParsed.value;
  if (popSize !== null && n > popSize) {
    return {
      ok: false,
      field: "sampleSize",
      error: "Sample size (n) cannot exceed finite population size (N).",
    };
  }

  const mePct = computeMarginOfErrorPct(z, p, n, popSize);
  const levels = Array.from(new Set([...PRESET_LEVELS, clPct])).sort((a, b) => a - b);
  const comparisonRows: SampleSizeComparisonRow[] = levels.map((lvl) => {
    const lvlZ = zForConfidencePct(lvl);
    return {
      confidenceLevel: `${lvl}%`,
      zScore: lvlZ,
      requiredSampleSize: null,
      marginOfErrorPct: computeMarginOfErrorPct(lvlZ, p, n, popSize),
      isSelected: Math.abs(lvl - clPct) < 1e-9,
    };
  });

  return {
    ok: true,
    result: {
      mode: "marginOfError",
      confidenceLevelPct: clPct,
      zScore: z,
      proportionPct: propParsed.value,
      populationSize: popSize,
      requiredSampleSize: n,
      unroundedSampleSize: n,
      marginOfErrorPct: mePct,
      comparisonRows,
    },
  };
}
