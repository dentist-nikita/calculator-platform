export type RootMode = "square" | "cube" | "nth";
export type RootField = "mode" | "radicand" | "index";

export interface RootInput {
  mode: RootMode;
  radicand: string;
  index?: string;
}

export interface RootResult {
  mode: RootMode;
  radicand: number;
  index: number;
  root: number;
  isExact: boolean;
  reciprocalExponent: number;
}

export type RootCalculation =
  | { ok: true; result: RootResult }
  | { ok: false; field: RootField; error: string };

const MAX_INPUT_LENGTH = 32;
const MAX_RADICAND_ABS = 1e15;
const MAX_ROOT_INDEX = 1000;
const NUMBER_PATTERN = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/;
const INTEGER_PATTERN = /^[+-]?\d+$/;

function parseFiniteNumber(raw: string, label: string): { ok: true; value: number } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (trimmed.length === 0) {
    return { ok: false, error: `Enter a value for ${label}.` };
  }
  if (trimmed.length > MAX_INPUT_LENGTH) {
    return { ok: false, error: `${label} must be 32 characters or fewer.` };
  }
  const normalized = trimmed.replace(/,/g, "");
  if (!NUMBER_PATTERN.test(normalized)) {
    return { ok: false, error: `Enter a valid numeric value for ${label}.` };
  }
  const parsed = Number(normalized);
  if (!Number.isFinite(parsed)) {
    return { ok: false, error: `${label} must be a finite number.` };
  }
  if (Math.abs(parsed) > MAX_RADICAND_ABS) {
    return { ok: false, error: `${label} must be between -1e15 and 1e15.` };
  }
  return { ok: true, value: parsed };
}

function parseRootIndex(raw: string | undefined): { ok: true; value: number } | { ok: false; error: string } {
  const trimmed = (raw ?? "").trim();
  if (trimmed.length === 0) {
    return { ok: false, error: "Enter a root index (n)." };
  }
  if (trimmed.length > MAX_INPUT_LENGTH) {
    return { ok: false, error: "Root index must be 32 characters or fewer." };
  }
  const normalized = trimmed.replace(/,/g, "");
  if (!INTEGER_PATTERN.test(normalized)) {
    return { ok: false, error: "Root index (n) must be a whole integer." };
  }
  const parsed = Number(normalized);
  if (!Number.isSafeInteger(parsed) || parsed < 1 || parsed > MAX_ROOT_INDEX) {
    return { ok: false, error: `Root index (n) must be an integer between 1 and ${MAX_ROOT_INDEX}.` };
  }
  return { ok: true, value: parsed };
}

export function calculateRoot(input: RootInput): RootCalculation {
  let n: number;
  if (input.mode === "square") {
    n = 2;
  } else if (input.mode === "cube") {
    n = 3;
  } else if (input.mode === "nth") {
    const parsedIndex = parseRootIndex(input.index);
    if (!parsedIndex.ok) {
      return { ok: false, field: "index", error: parsedIndex.error };
    }
    n = parsedIndex.value;
  } else {
    return { ok: false, field: "mode", error: "Choose square, cube, or nth root mode." };
  }

  const parsedRadicand = parseFiniteNumber(input.radicand, "radicand");
  if (!parsedRadicand.ok) {
    return { ok: false, field: "radicand", error: parsedRadicand.error };
  }
  const x = parsedRadicand.value;

  if (x < 0 && n % 2 === 0) {
    return {
      ok: false,
      field: "radicand",
      error:
        n === 2
          ? "Square root of a negative number is not a real number."
          : `Even root (n = ${n}) of a negative number is not a real number.`,
    };
  }

  let root: number;
  if (x === 0) {
    root = 0;
  } else if (n === 1) {
    root = x;
  } else if (n === 2) {
    root = Math.sqrt(x);
  } else if (n === 3) {
    root = Math.cbrt(x);
  } else if (x < 0) {
    root = -Math.pow(-x, 1 / n);
  } else {
    root = Math.pow(x, 1 / n);
  }

  if (!Number.isFinite(root)) {
    return { ok: false, field: "radicand", error: "Result is outside finite double-precision range." };
  }

  const rounded = Math.round(root);
  const isExact = Math.abs(root - rounded) < 1e-12 && Math.pow(rounded, n) === x;
  const finalRoot = isExact ? rounded : root;

  return {
    ok: true,
    result: {
      mode: input.mode,
      radicand: x,
      index: n,
      root: finalRoot === 0 ? 0 : finalRoot,
      isExact,
      reciprocalExponent: 1 / n,
    },
  };
}
