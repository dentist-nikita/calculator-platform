import { AngleMode, evaluateScientificExpression } from "../scientific-expression";

export type { AngleMode };

export type ScientificInput = {
  expression: string;
  angleMode: AngleMode;
  ans?: number;
};

export type ScientificResult = {
  value: number;
  formatted: string;
  angleMode: AngleMode;
  expression: string;
};

export type ScientificCalculation =
  | { ok: true; result: ScientificResult }
  | { ok: false; error: string };

export type MemoryOperation = "add" | "subtract" | "clear";

export type MemoryUpdate =
  | { ok: true; memory: number }
  | { ok: false; error: string };

const MAX_MEMORY_MAGNITUDE = 1e100;

export function formatScientificValue(value: number): string {
  if (Object.is(value, -0) || value === 0) return "0";
  const rounded = Number(value.toPrecision(12));
  if (Math.abs(rounded) >= 1e12 || (Math.abs(rounded) > 0 && Math.abs(rounded) < 1e-6)) {
    return String(rounded);
  }
  return new Intl.NumberFormat("en-US", {
    maximumSignificantDigits: 12,
    useGrouping: true,
  }).format(rounded);
}

export function calculateScientific(input: ScientificInput): ScientificCalculation {
  if (input.angleMode !== "deg" && input.angleMode !== "rad") {
    return { ok: false, error: "Choose either DEG or RAD angle mode." };
  }

  const trimmed = input.expression.trim();
  if (!trimmed) {
    return { ok: false, error: "Enter an expression to calculate." };
  }

  try {
    const rawValue = evaluateScientificExpression(trimmed, input.angleMode, {
      ans: input.ans ?? 0,
    });
    const value = Object.is(rawValue, -0) ? 0 : rawValue;
    return {
      ok: true,
      result: {
        value,
        formatted: formatScientificValue(value),
        angleMode: input.angleMode,
        expression: trimmed,
      },
    };
  } catch (cause) {
    return {
      ok: false,
      error: cause instanceof Error ? cause.message : "Check the expression syntax.",
    };
  }
}

export function updateMemory(
  currentMemory: number,
  operand: number,
  operation: MemoryOperation,
): MemoryUpdate {
  if (operation === "clear") {
    return { ok: true, memory: 0 };
  }
  if (!Number.isFinite(currentMemory) || !Number.isFinite(operand)) {
    return { ok: false, error: "Memory value must be a finite number." };
  }
  const next = operation === "add" ? currentMemory + operand : currentMemory - operand;
  if (!Number.isFinite(next) || Math.abs(next) > MAX_MEMORY_MAGNITUDE) {
    return { ok: false, error: "Memory value is outside the supported numeric range." };
  }
  return { ok: true, memory: Object.is(next, -0) ? 0 : next };
}
