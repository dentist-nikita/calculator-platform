export type RandomMode = "integer" | "decimal";
export type RandomSortOrder = "none" | "asc" | "desc";
export type RandomField = "min" | "max" | "count" | "precision";

export interface RandomNumberInput {
  mode: RandomMode;
  min: string;
  max: string;
  count: string;
  allowDuplicates: boolean;
  precision: string;
  sortOrder: RandomSortOrder;
}

export interface ParsedRandomInput {
  mode: RandomMode;
  min: number;
  max: number;
  count: number;
  allowDuplicates: boolean;
  precision: number;
  sortOrder: RandomSortOrder;
}

export interface RandomNumberResult {
  mode: RandomMode;
  values: number[];
  formattedValues: string[];
  min: number;
  max: number;
  count: number;
  allowDuplicates: boolean;
  precision: number;
  sortOrder: RandomSortOrder;
  sampleMin: number;
  sampleMax: number;
  sampleMean: number;
  sampleSum: number;
}

export type RandomValidation =
  | { ok: true; parsed: ParsedRandomInput }
  | { ok: false; field: RandomField; error: string };

export type RandomEvaluation =
  | { ok: true; result: RandomNumberResult }
  | { ok: false; field: RandomField; error: string };

const NUMBER_PATTERN = /^[+-]?(\d+(\.\d*)?|\.\d+)$/;
const INTEGER_PATTERN = /^[+-]?\d+$/;
const MIN_VALUE = -1_000_000_000;
const MAX_VALUE = 1_000_000_000;
const MAX_COUNT = 1_000;
const MAX_PRECISION = 10;

export type RandomUint32Provider = () => number;

function defaultUint32Provider(): number {
  if (typeof globalThis.crypto !== "undefined" && typeof globalThis.crypto.getRandomValues === "function") {
    const arr = new Uint32Array(1);
    globalThis.crypto.getRandomValues(arr);
    return arr[0];
  }
  return Math.floor(Math.random() * 0x1_0000_0000);
}

/**
 * Generates an unbiased uniform 53-bit float in [0, 1) using two 32-bit draws.
 */
function nextUnitFloat(nextUint32: RandomUint32Provider): number {
  const hi = nextUint32() >>> 5; // 27 bits
  const lo = nextUint32() >>> 6; // 26 bits
  return (hi * 67_108_864 + lo) / 9_007_199_254_740_992;
}

/**
 * Generates an unbiased uniform integer in [min, max] using rejection sampling.
 */
function nextUniformInt(min: number, max: number, nextUint32: RandomUint32Provider): number {
  const span = max - min + 1;
  if (span <= 1) return min;

  if (span <= 0x1_0000_0000) {
    const limit = 0x1_0000_0000 - (0x1_0000_0000 % span);
    let draw = nextUint32();
    while (draw >= limit) {
      draw = nextUint32();
    }
    return min + (draw % span);
  }

  // Span > 2^32 (up to 2e9 + 1 is < 2^32, so this is a safety fallback)
  return min + Math.floor(nextUnitFloat(nextUint32) * span);
}

function parseBoundedNumber(raw: string, integerOnly: boolean): number | null {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 32) return null;
  const pattern = integerOnly ? INTEGER_PATTERN : NUMBER_PATTERN;
  if (!pattern.test(trimmed)) return null;
  const num = Number(trimmed);
  if (!Number.isFinite(num)) return null;
  return num;
}

export function validateRandomNumberInput(input: RandomNumberInput): RandomValidation {
  const isIntMode = input.mode === "integer";

  const min = parseBoundedNumber(input.min, isIntMode);
  if (min === null) {
    return {
      ok: false,
      field: "min",
      error: isIntMode
        ? "Enter a valid whole number for the lower limit."
        : "Enter a valid finite number for the lower limit.",
    };
  }
  if (min < MIN_VALUE || min > MAX_VALUE) {
    return {
      ok: false,
      field: "min",
      error: "Lower limit must be between -1,000,000,000 and 1,000,000,000.",
    };
  }

  const max = parseBoundedNumber(input.max, isIntMode);
  if (max === null) {
    return {
      ok: false,
      field: "max",
      error: isIntMode
        ? "Enter a valid whole number for the upper limit."
        : "Enter a valid finite number for the upper limit.",
    };
  }
  if (max < MIN_VALUE || max > MAX_VALUE) {
    return {
      ok: false,
      field: "max",
      error: "Upper limit must be between -1,000,000,000 and 1,000,000,000.",
    };
  }
  if (min > max) {
    return {
      ok: false,
      field: "max",
      error: "Upper limit must be greater than or equal to the lower limit.",
    };
  }

  const count = parseBoundedNumber(input.count, true);
  if (count === null || !Number.isInteger(count) || count < 1 || count > MAX_COUNT) {
    return {
      ok: false,
      field: "count",
      error: `Enter a whole number between 1 and ${MAX_COUNT.toLocaleString("en-US")}.`,
    };
  }

  let precision = 0;
  if (!isIntMode) {
    const parsedPrecision = parseBoundedNumber(input.precision, true);
    if (
      parsedPrecision === null ||
      !Number.isInteger(parsedPrecision) ||
      parsedPrecision < 0 ||
      parsedPrecision > MAX_PRECISION
    ) {
      return {
        ok: false,
        field: "precision",
        error: `Decimal places must be a whole number from 0 to ${MAX_PRECISION}.`,
      };
    }
    precision = parsedPrecision;
  }

  if (!input.allowDuplicates) {
    if (isIntMode) {
      const available = max - min + 1;
      if (count > available) {
        return {
          ok: false,
          field: "count",
          error: `Only ${available.toLocaleString("en-US")} unique integer${available === 1 ? "" : "s"} exist between ${min.toLocaleString("en-US")} and ${max.toLocaleString("en-US")}.`,
        };
      }
    } else {
      const step = Math.pow(10, -precision);
      const possibleSteps = Math.floor((max - min) / step) + 1;
      if (count > possibleSteps) {
        return {
          ok: false,
          field: "count",
          error: "Not enough distinct rounded decimal values exist in this range for the selected decimal places.",
        };
      }
    }
  }

  return {
    ok: true,
    parsed: {
      mode: input.mode,
      min,
      max,
      count,
      allowDuplicates: input.allowDuplicates,
      precision,
      sortOrder: input.sortOrder,
    },
  };
}

export function formatRandomValue(value: number, mode: RandomMode, precision: number): string {
  if (Object.is(value, -0)) return mode === "decimal" && precision > 0 ? (0).toFixed(precision) : "0";
  if (mode === "integer") {
    return value.toLocaleString("en-US", { maximumFractionDigits: 0 });
  }
  return value.toLocaleString("en-US", {
    minimumFractionDigits: precision,
    maximumFractionDigits: precision,
  });
}

export function generateRandomNumbers(
  input: RandomNumberInput,
  nextUint32: RandomUint32Provider = defaultUint32Provider,
): RandomEvaluation {
  const validation = validateRandomNumberInput(input);
  if (!validation.ok) return validation;

  const { mode, min, max, count, allowDuplicates, precision, sortOrder } = validation.parsed;
  const values: number[] = [];

  if (mode === "integer") {
    if (allowDuplicates) {
      for (let i = 0; i < count; i++) {
        values.push(nextUniformInt(min, max, nextUint32));
      }
    } else {
      const span = max - min + 1;
      if (span <= 10_000) {
        // Partial Fisher-Yates on dense pool
        const pool = Array.from({ length: span }, (_, idx) => min + idx);
        for (let i = 0; i < count; i++) {
          const j = nextUniformInt(i, span - 1, nextUint32);
          const tmp = pool[i];
          pool[i] = pool[j];
          pool[j] = tmp;
          values.push(pool[i]);
        }
      } else {
        const seen = new Set<number>();
        while (values.length < count) {
          const candidate = nextUniformInt(min, max, nextUint32);
          if (!seen.has(candidate)) {
            seen.add(candidate);
            values.push(candidate);
          }
        }
      }
    }
  } else {
    const factor = Math.pow(10, precision);
    const seen = new Set<number>();
    let attempts = 0;
    const maxAttempts = count * 50 + 500;
    while (values.length < count && attempts < maxAttempts) {
      attempts++;
      const raw = min + nextUnitFloat(nextUint32) * (max - min);
      const rounded = Math.round(raw * factor) / factor;
      const clamped = Math.min(max, Math.max(min, Object.is(rounded, -0) ? 0 : rounded));
      if (allowDuplicates || !seen.has(clamped)) {
        seen.add(clamped);
        values.push(clamped);
      }
    }
    if (values.length < count) {
      return {
        ok: false,
        field: "count",
        error: "Could not draw enough unique decimal values in this range. Increase decimal places or allow duplicates.",
      };
    }
  }

  if (sortOrder === "asc") {
    values.sort((a, b) => a - b);
  } else if (sortOrder === "desc") {
    values.sort((a, b) => b - a);
  }

  let sampleMin = values[0];
  let sampleMax = values[0];
  let sampleSum = 0;
  for (const val of values) {
    if (val < sampleMin) sampleMin = val;
    if (val > sampleMax) sampleMax = val;
    sampleSum += val;
  }

  return {
    ok: true,
    result: {
      mode,
      values,
      formattedValues: values.map((v) => formatRandomValue(v, mode, precision)),
      min,
      max,
      count,
      allowDuplicates,
      precision,
      sortOrder,
      sampleMin,
      sampleMax,
      sampleMean: sampleSum / values.length,
      sampleSum,
    },
  };
}
