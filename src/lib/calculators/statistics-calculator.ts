import { parseDataset } from "./stats-helpers";

export type StatisticsField = "dataset";

export interface StatisticsInput {
  dataset: string;
}

export interface StatisticsResult {
  count: number;
  sum: number;
  mean: number;
  median: number;
  modes: number[];
  modeFrequency: number;
  hasMode: boolean;
  min: number;
  max: number;
  range: number;
  geometricMean: number | null;
  sampleVariance: number | null;
  sampleStdDev: number | null;
  populationVariance: number;
  populationStdDev: number;
  q1: number | null;
  q3: number | null;
  iqr: number | null;
  sortedPreview: number[];
}

export type StatisticsEvaluation =
  | { ok: true; result: StatisticsResult }
  | { ok: false; field: StatisticsField; error: string };

function computeMedian(sorted: number[]): number {
  const n = sorted.length;
  const mid = Math.floor(n / 2);
  if (n % 2 === 1) {
    return sorted[mid];
  }
  return (sorted[mid - 1] + sorted[mid]) / 2;
}

export function calculateStatistics(input: StatisticsInput): StatisticsEvaluation {
  const parsed = parseDataset(input.dataset, 1);
  if (!parsed.ok) {
    return { ok: false, field: "dataset", error: parsed.error };
  }

  const values = parsed.values;
  const n = values.length;

  // Welford's single-pass algorithm for mean and M2
  let count = 0;
  let mean = 0;
  let m2 = 0;
  let sum = 0;
  let min = values[0];
  let max = values[0];
  let allPositive = true;
  let logSum = 0;

  const freqMap = new Map<number, number>();

  for (const x of values) {
    count += 1;
    sum += x;
    if (x < min) min = x;
    if (x > max) max = x;
    if (x <= 0) {
      allPositive = false;
    } else {
      logSum += Math.log(x);
    }

    const delta = x - mean;
    mean += delta / count;
    const delta2 = x - mean;
    m2 += delta * delta2;

    const normalizedKey = Object.is(x, -0) ? 0 : x;
    freqMap.set(normalizedKey, (freqMap.get(normalizedKey) ?? 0) + 1);
  }

  const sorted = [...values].sort((a, b) => a - b);
  const median = computeMedian(sorted);

  let maxFreq = 0;
  for (const freq of freqMap.values()) {
    if (freq > maxFreq) maxFreq = freq;
  }
  const modes: number[] = [];
  if (maxFreq > 1) {
    for (const [val, freq] of freqMap.entries()) {
      if (freq === maxFreq) modes.push(val);
    }
    modes.sort((a, b) => a - b);
  }
  const hasMode = modes.length > 0 && modes.length < freqMap.size;

  const populationVariance = m2 / n;
  const populationStdDev = Math.sqrt(populationVariance);
  const sampleVariance = n >= 2 ? m2 / (n - 1) : null;
  const sampleStdDev = sampleVariance !== null ? Math.sqrt(sampleVariance) : null;
  const geometricMean = allPositive ? Math.exp(logSum / n) : null;

  let q1: number | null = null;
  let q3: number | null = null;
  let iqr: number | null = null;
  if (n >= 4) {
    const mid = Math.floor(n / 2);
    const lowerHalf = sorted.slice(0, mid);
    const upperHalf = n % 2 === 0 ? sorted.slice(mid) : sorted.slice(mid + 1);
    q1 = computeMedian(lowerHalf);
    q3 = computeMedian(upperHalf);
    iqr = q3 - q1;
  }

  return {
    ok: true,
    result: {
      count,
      sum,
      mean,
      median,
      modes: hasMode ? modes : [],
      modeFrequency: hasMode ? maxFreq : 1,
      hasMode,
      min,
      max,
      range: max - min,
      geometricMean,
      sampleVariance,
      sampleStdDev,
      populationVariance,
      populationStdDev,
      q1,
      q3,
      iqr,
      sortedPreview: sorted.slice(0, 50),
    },
  };
}
