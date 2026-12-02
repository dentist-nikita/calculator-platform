import { parseDataset } from "./stats-helpers";

export type MmmrField = "dataset";

export interface MmmrInput {
  dataset: string;
}

export interface MmmrResult {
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
  sortedPreview: number[];
}

export type MmmrEvaluation =
  | { ok: true; result: MmmrResult }
  | { ok: false; field: MmmrField; error: string };

export function calculateMeanMedianModeRange(input: MmmrInput): MmmrEvaluation {
  const parsed = parseDataset(input.dataset, 1);
  if (!parsed.ok) {
    return { ok: false, field: "dataset", error: parsed.error };
  }

  const values = parsed.values;
  const count = values.length;
  let sum = 0;
  let min = values[0];
  let max = values[0];
  const freqMap = new Map<number, number>();

  for (const x of values) {
    sum += x;
    if (x < min) min = x;
    if (x > max) max = x;
    const key = Object.is(x, -0) ? 0 : x;
    freqMap.set(key, (freqMap.get(key) ?? 0) + 1);
  }

  const mean = sum / count;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(count / 2);
  const median = count % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;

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
      sortedPreview: sorted.slice(0, 50),
    },
  };
}
