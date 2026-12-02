export type StdDevMode = "sample" | "population";
export type ConfidenceLevel = "90" | "95" | "99";
export type StdDevField = "dataset" | "mode" | "confidenceLevel";

export interface StdDevInput {
  dataset: string;
  mode: StdDevMode;
  confidenceLevel: ConfidenceLevel;
}

export interface ConfidenceMarginRow {
  level: string;
  zScore: number;
  marginOfError: number;
  lowerBound: number;
  upperBound: number;
  isSelected: boolean;
}

export interface StdDevResult {
  mode: StdDevMode;
  count: number;
  sum: number;
  mean: number;
  min: number;
  max: number;
  range: number;
  sumOfSquares: number;
  sampleVariance: number | null;
  sampleStdDev: number | null;
  populationVariance: number;
  populationStdDev: number;
  primaryVariance: number;
  primaryStdDev: number;
  standardError: number;
  confidenceLevel: ConfidenceLevel;
  zScore: number;
  marginOfError: number;
  confidenceRows: ConfidenceMarginRow[];
}

export type StdDevEvaluation =
  | { ok: true; result: StdDevResult }
  | { ok: false; field: StdDevField; error: string };

const MAX_DATASET_CHARS = 10_000;
const MAX_DATA_POINTS = 5_000;
const NUMBER_PATTERN = /^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/;

const Z_SCORES: ReadonlyArray<{ level: ConfidenceLevel; label: string; z: number }> = [
  { level: "90", label: "90%", z: 1.6448536269514722 },
  { level: "95", label: "95%", z: 1.959963984540054 },
  { level: "99", label: "99%", z: 2.5758293035489004 },
];

export function formatStatNumber(value: number, maxFractionDigits = 6): string {
  if (!Number.isFinite(value)) return "—";
  if (Object.is(value, -0)) return "0";
  return value.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxFractionDigits,
  });
}

/**
 * Computes sample (n - 1) and population (n) standard deviation, variance,
 * mean, sum, range, standard error, and normal-approximation margin of error
 * using Welford's numerically stable single-pass algorithm.
 */
export function calculateStandardDeviation(input: StdDevInput): StdDevEvaluation {
  if (input.dataset.length > MAX_DATASET_CHARS) {
    return {
      ok: false,
      field: "dataset",
      error: `Dataset input exceeds the ${MAX_DATASET_CHARS.toLocaleString("en-US")}-character limit.`,
    };
  }

  const tokens = input.dataset
    .trim()
    .split(/[\s,;]+/)
    .filter((token) => token.length > 0);

  if (tokens.length === 0) {
    return {
      ok: false,
      field: "dataset",
      error: "Enter at least one number separated by commas, spaces, or line breaks.",
    };
  }

  if (tokens.length > MAX_DATA_POINTS) {
    return {
      ok: false,
      field: "dataset",
      error: `Enter at most ${MAX_DATA_POINTS.toLocaleString("en-US")} numbers.`,
    };
  }

  const values: number[] = [];
  for (const token of tokens) {
    if (!NUMBER_PATTERN.test(token)) {
      const safeToken = token.length > 20 ? `${token.slice(0, 20)}…` : token;
      return {
        ok: false,
        field: "dataset",
        error: `Invalid number "${safeToken}". Enter finite numbers separated by commas, spaces, or line breaks.`,
      };
    }
    const num = Number(token);
    if (!Number.isFinite(num)) {
      return {
        ok: false,
        field: "dataset",
        error: "All numbers in the dataset must be finite.",
      };
    }
    values.push(num);
  }

  const n = values.length;
  if (input.mode === "sample" && n < 2) {
    return {
      ok: false,
      field: "dataset",
      error:
        "Sample standard deviation requires at least 2 numbers (n − 1 denominator). Switch to Population mode or add another value.",
    };
  }

  const selectedZ = Z_SCORES.find((item) => item.level === input.confidenceLevel);
  if (!selectedZ) {
    return {
      ok: false,
      field: "confidenceLevel",
      error: "Select a valid confidence level (90%, 95%, or 99%).",
    };
  }

  // Welford's online algorithm for mean and sum of squared deviations (M2)
  let count = 0;
  let mean = 0;
  let m2 = 0;
  let sum = 0;
  let min = values[0];
  let max = values[0];

  for (const x of values) {
    count += 1;
    sum += x;
    if (x < min) min = x;
    if (x > max) max = x;
    const delta = x - mean;
    mean += delta / count;
    const delta2 = x - mean;
    m2 += delta * delta2;
  }

  const finalMean = Number.isFinite(sum) ? sum / count : mean;
  const populationVariance = m2 / count;
  const populationStdDev = Math.sqrt(populationVariance);
  const sampleVariance = count >= 2 ? m2 / (count - 1) : null;
  const sampleStdDev = sampleVariance !== null ? Math.sqrt(sampleVariance) : null;

  const primaryVariance =
    input.mode === "sample" && sampleVariance !== null ? sampleVariance : populationVariance;
  const primaryStdDev =
    input.mode === "sample" && sampleStdDev !== null ? sampleStdDev : populationStdDev;

  const standardError = primaryStdDev / Math.sqrt(count);
  const marginOfError = selectedZ.z * standardError;

  const confidenceRows: ConfidenceMarginRow[] = Z_SCORES.map((entry) => {
    const me = entry.z * standardError;
    return {
      level: entry.label,
      zScore: entry.z,
      marginOfError: me,
      lowerBound: finalMean - me,
      upperBound: finalMean + me,
      isSelected: entry.level === input.confidenceLevel,
    };
  });

  return {
    ok: true,
    result: {
      mode: input.mode,
      count,
      sum,
      mean: finalMean,
      min,
      max,
      range: max - min,
      sumOfSquares: m2,
      sampleVariance,
      sampleStdDev,
      populationVariance,
      populationStdDev,
      primaryVariance,
      primaryStdDev,
      standardError,
      confidenceLevel: input.confidenceLevel,
      zScore: selectedZ.z,
      marginOfError,
      confidenceRows,
    },
  };
}
