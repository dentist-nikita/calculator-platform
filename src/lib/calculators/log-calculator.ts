export type LogBaseMode = "10" | "e" | "2" | "custom";
export type LogField = "value" | "customBase";

export interface LogInput {
  value: string;
  baseMode: LogBaseMode;
  customBase: string;
}

export interface LogResult {
  value: number;
  baseMode: LogBaseMode;
  base: number;
  baseLabel: string;
  logarithm: number;
  log10: number;
  ln: number;
  log2: number;
}

export type LogEvaluation =
  | { ok: true; result: LogResult }
  | { ok: false; field: LogField; error: string };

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

export function formatLogNumber(value: number, maxFractionDigits = 8): string {
  if (!Number.isFinite(value)) return "—";
  const normalized = Object.is(value, -0) ? 0 : value;
  return normalized.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxFractionDigits,
  });
}

export function calculateLog(input: LogInput): LogEvaluation {
  const value = parseFiniteInput(input.value);
  if (value === null || value <= 0) {
    return {
      ok: false,
      field: "value",
      error: "Argument x must be a positive finite number greater than 0.",
    };
  }

  let base: number;
  let baseLabel: string;
  let logarithm: number;

  const log10 = Math.log10(value);
  const ln = Math.log(value);
  const log2 = Math.log2(value);

  switch (input.baseMode) {
    case "10":
      base = 10;
      baseLabel = "10";
      logarithm = log10;
      break;
    case "e":
      base = Math.E;
      baseLabel = "e";
      logarithm = ln;
      break;
    case "2":
      base = 2;
      baseLabel = "2";
      logarithm = log2;
      break;
    case "custom": {
      const parsedBase = parseFiniteInput(input.customBase);
      if (parsedBase === null || parsedBase <= 0 || parsedBase === 1) {
        return {
          ok: false,
          field: "customBase",
          error: "Custom base must be greater than 0 and not equal to 1.",
        };
      }
      base = parsedBase;
      baseLabel = formatLogNumber(base, 6);
      logarithm = ln / Math.log(base);
      break;
    }
  }

  return {
    ok: true,
    result: {
      value,
      baseMode: input.baseMode,
      base,
      baseLabel,
      logarithm,
      log10,
      ln,
      log2,
    },
  };
}
