export type ExponentMode = "power" | "find-base" | "find-exponent";
export type ExponentField = "base" | "exponent" | "resultValue";

export interface ExponentInput {
  mode: ExponentMode;
  base: string;
  exponent: string;
  resultValue: string;
}

export interface ExponentResult {
  mode: ExponentMode;
  base: number;
  exponent: number;
  powerValue: number;
  primaryValue: number;
  isZeroToZero: boolean;
  reciprocalValue: number | null;
  naturalLogPower: number | null;
}

export type ExponentEvaluation =
  | { ok: true; result: ExponentResult }
  | { ok: false; field: ExponentField; error: string };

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

export function formatExponentNumber(value: number, maxFractionDigits = 8): string {
  if (!Number.isFinite(value)) return "—";
  const normalized = Object.is(value, -0) ? 0 : value;
  const abs = Math.abs(normalized);
  if (abs !== 0 && (abs >= 1e12 || abs < 1e-7)) {
    return normalized.toExponential(6);
  }
  return normalized.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxFractionDigits,
  });
}

export function calculateExponent(input: ExponentInput): ExponentEvaluation {
  if (input.mode === "power") {
    const base = parseFiniteInput(input.base);
    if (base === null) {
      return { ok: false, field: "base", error: "Enter a valid finite number for the base." };
    }
    const exponent = parseFiniteInput(input.exponent);
    if (exponent === null) {
      return { ok: false, field: "exponent", error: "Enter a valid finite number for the exponent." };
    }
    if (base === 0 && exponent < 0) {
      return {
        ok: false,
        field: "exponent",
        error: "0 raised to a negative exponent is undefined (division by zero).",
      };
    }
    if (base < 0 && !Number.isInteger(exponent)) {
      return {
        ok: false,
        field: "exponent",
        error: "A negative base raised to a non-integer exponent does not produce a real number.",
      };
    }

    const powerValue = Math.pow(base, exponent);
    if (!Number.isFinite(powerValue)) {
      return {
        ok: false,
        field: "exponent",
        error: "The result exceeds standard double-precision floating-point limits.",
      };
    }

    return {
      ok: true,
      result: {
        mode: "power",
        base,
        exponent,
        powerValue,
        primaryValue: powerValue,
        isZeroToZero: base === 0 && exponent === 0,
        reciprocalValue: powerValue !== 0 ? 1 / powerValue : null,
        naturalLogPower: powerValue > 0 ? Math.log(powerValue) : null,
      },
    };
  }

  if (input.mode === "find-base") {
    const resultValue = parseFiniteInput(input.resultValue);
    if (resultValue === null) {
      return { ok: false, field: "resultValue", error: "Enter a valid finite number for the result." };
    }
    const exponent = parseFiniteInput(input.exponent);
    if (exponent === null) {
      return { ok: false, field: "exponent", error: "Enter a valid finite number for the exponent." };
    }
    if (exponent === 0) {
      return {
        ok: false,
        field: "exponent",
        error: "Exponent cannot be 0 when solving for the base (x^(1/0) is undefined).",
      };
    }
    if (resultValue === 0 && exponent < 0) {
      return {
        ok: false,
        field: "resultValue",
        error: "Result cannot be 0 when the exponent is negative.",
      };
    }

    let base: number;
    if (resultValue < 0) {
      if (Number.isInteger(exponent) && Math.abs(exponent) % 2 === 1) {
        base = -Math.pow(Math.abs(resultValue), 1 / exponent);
      } else {
        return {
          ok: false,
          field: "resultValue",
          error: "A negative result only has a real base when the exponent is an odd integer.",
        };
      }
    } else {
      base = Math.pow(resultValue, 1 / exponent);
    }

    if (!Number.isFinite(base)) {
      return {
        ok: false,
        field: "exponent",
        error: "The computed base exceeds standard floating-point limits.",
      };
    }

    return {
      ok: true,
      result: {
        mode: "find-base",
        base,
        exponent,
        powerValue: resultValue,
        primaryValue: base,
        isZeroToZero: false,
        reciprocalValue: resultValue !== 0 ? 1 / resultValue : null,
        naturalLogPower: resultValue > 0 ? Math.log(resultValue) : null,
      },
    };
  }

  // find-exponent
  const base = parseFiniteInput(input.base);
  if (base === null) {
    return { ok: false, field: "base", error: "Enter a valid finite number for the base." };
  }
  if (base <= 0 || base === 1) {
    return {
      ok: false,
      field: "base",
      error: "Base must be greater than 0 and not equal to 1 to solve for a unique real exponent.",
    };
  }

  const resultValue = parseFiniteInput(input.resultValue);
  if (resultValue === null) {
    return { ok: false, field: "resultValue", error: "Enter a valid finite number for the result." };
  }
  if (resultValue <= 0) {
    return {
      ok: false,
      field: "resultValue",
      error: "Result must be greater than 0 when solving for an exponent with a positive base.",
    };
  }

  const exponent = Math.log(resultValue) / Math.log(base);
  if (!Number.isFinite(exponent)) {
    return {
      ok: false,
      field: "resultValue",
      error: "The computed exponent exceeds standard floating-point limits.",
    };
  }

  return {
    ok: true,
    result: {
      mode: "find-exponent",
      base,
      exponent,
      powerValue: resultValue,
      primaryValue: exponent,
      isZeroToZero: false,
      reciprocalValue: 1 / resultValue,
      naturalLogPower: Math.log(resultValue),
    },
  };
}
