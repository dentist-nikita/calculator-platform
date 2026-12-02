export type LcmField = "numbers";

export interface LcmInput {
  numbers: string;
}

export interface LcmResult {
  values: bigint[];
  lcm: bigint;
  gcf: bigint;
  count: number;
}

export type LcmCalculation =
  | { ok: true; result: LcmResult }
  | { ok: false; field: LcmField; error: string };

const MAX_INPUT_LENGTH = 32;
const MAX_COUNT = 16;
const MAX_ABS_VALUE = BigInt("1000000000000");
const INTEGER_PATTERN = /^[+-]?\d+$/;

function absBigInt(value: bigint): bigint {
  return value < BigInt(0) ? -value : value;
}

export function gcdBigInt(a: bigint, b: bigint): bigint {
  let x = absBigInt(a);
  let y = absBigInt(b);
  while (y !== BigInt(0)) {
    const temp = x % y;
    x = y;
    y = temp;
  }
  return x;
}

export function lcmBigInt(a: bigint, b: bigint): bigint {
  if (a === BigInt(0) || b === BigInt(0)) {
    return BigInt(0);
  }
  const absA = absBigInt(a);
  const absB = absBigInt(b);
  return (absA / gcdBigInt(absA, absB)) * absB;
}

export function calculateLcm(input: LcmInput): LcmCalculation {
  const trimmed = input.numbers.trim();
  if (trimmed.length === 0) {
    return {
      ok: false,
      field: "numbers",
      error: "Enter at least 2 comma-separated integers (for example, 12, 18, 24).",
    };
  }
  if (trimmed.length > MAX_INPUT_LENGTH) {
    return {
      ok: false,
      field: "numbers",
      error: "Input must be 32 characters or fewer.",
    };
  }

  const rawTokens = trimmed.split(",");
  if (rawTokens.length < 2) {
    return {
      ok: false,
      field: "numbers",
      error: "Enter at least 2 integers separated by commas.",
    };
  }
  if (rawTokens.length > MAX_COUNT) {
    return {
      ok: false,
      field: "numbers",
      error: `Enter at most ${MAX_COUNT} integers.`,
    };
  }

  const values: bigint[] = [];
  for (const rawToken of rawTokens) {
    const token = rawToken.trim();
    if (token.length === 0) {
      return {
        ok: false,
        field: "numbers",
        error: "Remove empty items between commas.",
      };
    }
    if (!INTEGER_PATTERN.test(token)) {
      return {
        ok: false,
        field: "numbers",
        error: `"${token}" is not a valid whole integer.`,
      };
    }
    const parsed = BigInt(token);
    if (absBigInt(parsed) > MAX_ABS_VALUE) {
      return {
        ok: false,
        field: "numbers",
        error: "Each integer must be between -1,000,000,000,000 and 1,000,000,000,000.",
      };
    }
    values.push(parsed);
  }

  let currentLcm = absBigInt(values[0]);
  let currentGcf = absBigInt(values[0]);
  for (let i = 1; i < values.length; i += 1) {
    currentLcm = lcmBigInt(currentLcm, values[i]);
    currentGcf = gcdBigInt(currentGcf, values[i]);
  }

  return {
    ok: true,
    result: {
      values,
      lcm: currentLcm,
      gcf: currentGcf,
      count: values.length,
    },
  };
}
