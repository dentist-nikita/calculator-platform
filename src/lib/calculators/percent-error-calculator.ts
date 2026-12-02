export type PercentErrorField = "observedValue" | "trueValue";

export interface PercentErrorInput {
  observedValue: string;
  trueValue: string;
}

export interface PercentErrorResult {
  observedValue: number;
  trueValue: number;
  absoluteError: number;
  signedError: number;
  percentError: number;
  signedPercentError: number;
  relativeError: number;
}

export type PercentErrorEvaluation =
  | { ok: true; result: PercentErrorResult }
  | { ok: false; field: PercentErrorField; error: string };

const NUMBER_PATTERN = /^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/;
const MAX_ABS = 1e15;

function parseFiniteInput(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 32) return null;
  if (!NUMBER_PATTERN.test(trimmed)) return null;
  const num = Number(trimmed);
  if (!Number.isFinite(num) || Math.abs(num) > MAX_ABS) return null;
  return Object.is(num, -0) ? 0 : num;
}

export function formatPercentErrorNumber(value: number, maxFractionDigits = 6): string {
  if (!Number.isFinite(value)) return "—";
  const normalized = Object.is(value, -0) ? 0 : value;
  return normalized.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxFractionDigits,
  });
}

export function calculatePercentError(input: PercentErrorInput): PercentErrorEvaluation {
  const observedValue = parseFiniteInput(input.observedValue);
  if (observedValue === null) {
    return {
      ok: false,
      field: "observedValue",
      error: "Enter a valid finite number for the observed (measured) value.",
    };
  }

  const trueValue = parseFiniteInput(input.trueValue);
  if (trueValue === null) {
    return {
      ok: false,
      field: "trueValue",
      error: "Enter a valid finite number for the true (accepted) value.",
    };
  }

  if (trueValue === 0) {
    return {
      ok: false,
      field: "trueValue",
      error: "True value cannot be 0 because percent error divides by the true value.",
    };
  }

  const signedError = observedValue - trueValue;
  const absoluteError = Math.abs(signedError);
  const relativeError = absoluteError / Math.abs(trueValue);
  const percentError = relativeError * 100;
  const signedPercentError = (signedError / Math.abs(trueValue)) * 100;

  return {
    ok: true,
    result: {
      observedValue,
      trueValue,
      absoluteError,
      signedError,
      percentError,
      signedPercentError,
      relativeError,
    },
  };
}
