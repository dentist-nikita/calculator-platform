export type PercentageMode = "part-of-whole" | "percent-change" | "percent-difference";

export type PercentageInput = {
  mode: PercentageMode;
  first: string;
  second: string;
};

export type PercentageResult = {
  value: number;
  formatted: string;
  formula: string;
  explanation: string;
};

export type PercentageCalculation =
  | { ok: true; result: PercentageResult }
  | { ok: false; field: "first" | "second"; error: string };

const MAX_ABSOLUTE_INPUT = 1_000_000_000_000;
const DECIMAL_PATTERN = /^-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;

function readNumber(raw: string, field: "first" | "second"): number | PercentageCalculation {
  if (raw.length > 32) return { ok: false, field, error: "Use a number no longer than 32 characters." };
  const trimmed = raw.trim();
  if (!trimmed) return { ok: false, field, error: "Enter a number to calculate." };
  if (!DECIMAL_PATTERN.test(trimmed)) {
    return { ok: false, field, error: "Use a number with a decimal point if needed (for example, 12.5)." };
  }

  const value = Number(trimmed);
  if (!Number.isFinite(value)) return { ok: false, field, error: "Enter a finite number." };
  if (Math.abs(value) > MAX_ABSOLUTE_INPUT) {
    return { ok: false, field, error: "Use a value between −1,000,000,000,000 and 1,000,000,000,000." };
  }
  return value;
}

function formatPercentage(value: number): string {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 4,
    minimumFractionDigits: 0,
  }).format(value);
}

export function calculatePercentage(input: PercentageInput): PercentageCalculation {
  const first = readNumber(input.first, "first");
  if (typeof first !== "number") return first;
  const second = readNumber(input.second, "second");
  if (typeof second !== "number") return second;

  let value: number;
  let formula: string;
  let explanation: string;

  switch (input.mode) {
    case "part-of-whole":
      if (second === 0) {
        return { ok: false, field: "second", error: "The whole cannot be zero because the percentage would be undefined." };
      }
      value = (first / second) * 100;
      formula = "(part ÷ whole) × 100";
      explanation = `${formatPercentage(first)} is ${formatPercentage(value)}% of ${formatPercentage(second)}.`;
      break;
    case "percent-change":
      if (first <= 0) {
        return { ok: false, field: "first", error: "The starting value must be greater than zero for percent change." };
      }
      value = ((second - first) / first) * 100;
      formula = "((new value − old value) ÷ old value) × 100";
      explanation = `The change from ${formatPercentage(first)} to ${formatPercentage(second)} is ${formatPercentage(value)}%. A positive result is an increase; a negative result is a decrease.`;
      break;
    case "percent-difference": {
      const scale = Math.max(Math.abs(first), Math.abs(second));
      if (scale === 0) {
        return { ok: false, field: "second", error: "Percent difference is undefined when both values are zero." };
      }
      // Normalize before subtraction and averaging to avoid overflow/underflow at numeric extremes.
      const scaledFirst = first / scale;
      const scaledSecond = second / scale;
      const averageMagnitude = (Math.abs(scaledFirst) + Math.abs(scaledSecond)) / 2;
      value = (Math.abs(scaledFirst - scaledSecond) / averageMagnitude) * 100;
      formula = "(|value 1 − value 2| ÷ ((|value 1| + |value 2|) ÷ 2)) × 100";
      explanation = `The symmetric difference between ${formatPercentage(first)} and ${formatPercentage(second)} is ${formatPercentage(value)}%.`;
      break;
    }
    default:
      return { ok: false, field: "first", error: "Choose one of the available percentage calculations." };
  }

  if (!Number.isFinite(value)) {
    return { ok: false, field: "first", error: "These values produce a result outside the supported numeric range." };
  }

  return {
    ok: true,
    result: { value, formatted: formatPercentage(value), formula, explanation },
  };
}

