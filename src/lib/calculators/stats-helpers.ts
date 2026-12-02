export const NUMBER_PATTERN = /^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/;
export const MAX_FIELD_CHARS = 32;
export const MAX_DATASET_CHARS = 10_000;
export const MAX_DATA_POINTS = 5_000;

export function formatStatNumber(value: number, maxFractionDigits = 6): string {
  if (!Number.isFinite(value)) return "—";
  if (Object.is(value, -0) || Math.abs(value) === 0) return "0";
  return value.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxFractionDigits,
  });
}

export function formatPercent(fraction: number, maxFractionDigits = 4): string {
  if (!Number.isFinite(fraction)) return "—";
  const pct = fraction * 100;
  if (Object.is(pct, -0) || Math.abs(pct) === 0) return "0%";
  return `${pct.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxFractionDigits,
  })}%`;
}

export function parseBoundedNumber(
  raw: string,
  label: string,
  options?: { min?: number; max?: number; minExclusive?: number; maxExclusive?: number; integer?: boolean }
): { ok: true; value: number } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (trimmed.length === 0) {
    return { ok: false, error: `Enter ${label}.` };
  }
  if (raw.length > MAX_FIELD_CHARS) {
    return { ok: false, error: `${label} must be ${MAX_FIELD_CHARS} characters or fewer.` };
  }
  if (!NUMBER_PATTERN.test(trimmed)) {
    return { ok: false, error: `${label} must be a valid finite number.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, error: `${label} must be a finite number.` };
  }
  if (options?.integer && !Number.isInteger(value)) {
    return { ok: false, error: `${label} must be a whole number.` };
  }
  if (options?.min !== undefined && value < options.min) {
    return { ok: false, error: `${label} must be at least ${options.min.toLocaleString("en-US")}.` };
  }
  if (options?.max !== undefined && value > options.max) {
    return { ok: false, error: `${label} must be at most ${options.max.toLocaleString("en-US")}.` };
  }
  if (options?.minExclusive !== undefined && value <= options.minExclusive) {
    return { ok: false, error: `${label} must be greater than ${options.minExclusive.toLocaleString("en-US")}.` };
  }
  if (options?.maxExclusive !== undefined && value >= options.maxExclusive) {
    return { ok: false, error: `${label} must be less than ${options.maxExclusive.toLocaleString("en-US")}.` };
  }
  return { ok: true, value };
}

export function parseDataset(
  raw: string,
  minCount = 1
): { ok: true; values: number[] } | { ok: false; error: string } {
  if (raw.length > MAX_DATASET_CHARS) {
    return {
      ok: false,
      error: `Dataset input exceeds the ${MAX_DATASET_CHARS.toLocaleString("en-US")}-character limit.`,
    };
  }
  const tokens = raw
    .trim()
    .split(/[\s,;]+/)
    .filter((token) => token.length > 0);

  if (tokens.length === 0) {
    return {
      ok: false,
      error: "Enter at least one number separated by commas, spaces, or line breaks.",
    };
  }
  if (tokens.length > MAX_DATA_POINTS) {
    return {
      ok: false,
      error: `Enter at most ${MAX_DATA_POINTS.toLocaleString("en-US")} numbers.`,
    };
  }

  const values: number[] = [];
  for (const token of tokens) {
    if (!NUMBER_PATTERN.test(token)) {
      const safeToken = token.length > 20 ? `${token.slice(0, 20)}…` : token;
      return {
        ok: false,
        error: `Invalid number "${safeToken}". Enter finite numbers separated by commas, spaces, or line breaks.`,
      };
    }
    const num = Number(token);
    if (!Number.isFinite(num)) {
      return {
        ok: false,
        error: "All numbers in the dataset must be finite.",
      };
    }
    values.push(num);
  }

  if (values.length < minCount) {
    return {
      ok: false,
      error: `Enter at least ${minCount} numbers.`,
    };
  }

  return { ok: true, values };
}

/**
 * Complementary error function erfc(x) using W. J. Cody's Chebyshev rational
 * approximation (accurate to ~1e-15 across all real x).
 */
function erfc(x: number): number {
  const z = Math.abs(x);
  if (z === 0) return 1;
  if (z > 27) return x >= 0 ? 0 : 2;

  const t = 1 / (1 + 0.5 * z);
  const ans =
    t *
    Math.exp(
      -z * z -
        1.26551223 +
        t *
          (1.00002368 +
            t *
              (0.37409196 +
                t *
                  (0.09678418 +
                    t *
                      (-0.18628806 +
                        t *
                          (0.27886807 +
                            t *
                              (-1.13520398 +
                                t *
                                  (1.48851587 +
                                    t * (-0.82215223 + t * 0.17087277))))))))
    );
  return x >= 0 ? ans : 2 - ans;
}

/**
 * Standard normal cumulative distribution function Φ(z) = P(Z <= z).
 */
export function normalCdf(z: number): number {
  if (!Number.isFinite(z)) {
    return z > 0 ? 1 : 0;
  }
  return 0.5 * erfc(-z / Math.SQRT2);
}

/**
 * Inverse standard normal CDF Φ⁻¹(p) using Peter J. Acklam's rational
 * approximation (relative error < 1.15e-9 for 0 < p < 1).
 */
export function inverseNormalCdf(p: number): number {
  if (!(p > 0 && p < 1)) {
    throw new RangeError("Probability p must be strictly between 0 and 1.");
  }

  const a = [
    -3.969683028665376e1,
    2.209460984245205e2,
    -2.759285104469687e2,
    1.38357751867269e2,
    -3.066479806614716e1,
    2.506628277459239,
  ];
  const b = [
    -5.447609879822406e1,
    1.615858368580409e2,
    -1.556989798598866e2,
    6.680131188771972e1,
    -1.328068155288572e1,
  ];
  const c = [
    -7.784894002430293e-3,
    -3.223964580411365e-1,
    -2.400758277161838,
    -2.549732539343734,
    4.374664141464968,
    2.938163982698783,
  ];
  const d = [
    7.784695709041462e-3,
    3.224671290700398e-1,
    2.445134137142996,
    3.754408661907416,
  ];

  const pLow = 0.02425;
  const pHigh = 1 - pLow;

  let q: number;
  let r: number;

  if (p < pLow) {
    q = Math.sqrt(-2 * Math.log(p));
    return (
      (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
      ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
    );
  }
  if (p <= pHigh) {
    q = p - 0.5;
    r = q * q;
    return (
      ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) /
      (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1)
    );
  }
  q = Math.sqrt(-2 * Math.log(1 - p));
  return (
    -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
    ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
  );
}
