export type BinaryMode = "arithmetic" | "convert";
export type BinaryOperator = "add" | "subtract" | "multiply" | "divide";
export type BaseKind = "binary" | "decimal" | "octal" | "hex";
export type BinaryField = "operand1" | "operand2" | "convertValue";

export interface BinaryInput {
  mode: BinaryMode;
  operand1: string;
  operator: BinaryOperator;
  operand2: string;
  convertValue: string;
  fromBase: BaseKind;
}

export interface BaseRepresentations {
  binary: string;
  decimal: string;
  octal: string;
  hex: string;
}

export interface BinaryResult {
  mode: BinaryMode;
  representations: BaseRepresentations;
  operatorSymbol?: string;
  operand1Reps?: BaseRepresentations;
  operand2Reps?: BaseRepresentations;
  remainderReps?: BaseRepresentations | null;
}

export type BinaryEvaluation =
  | { ok: true; result: BinaryResult }
  | { ok: false; field: BinaryField; error: string };

const MAX_INPUT_CHARS = 32;
const BASE_PREFIXES: Record<BaseKind, RegExp> = {
  binary: /^[+-]?[01]+$/,
  decimal: /^[+-]?\d+$/,
  octal: /^[+-]?[0-7]+$/,
  hex: /^[+-]?(0[xX])?[0-9a-fA-F]+$/,
};

const RADIX_MAP: Record<BaseKind, number> = {
  binary: 2,
  decimal: 10,
  octal: 8,
  hex: 16,
};

function parseBigIntInBase(raw: string, base: BaseKind): bigint | null {
  const trimmed = raw.trim().replace(/\s+/g, "");
  if (!trimmed || trimmed.length > MAX_INPUT_CHARS) return null;
  if (!BASE_PREFIXES[base].test(trimmed)) return null;

  const isNegative = trimmed.startsWith("-");
  let digits = trimmed.replace(/^[+-]/, "");
  if (base === "hex") {
    digits = digits.replace(/^0[xX]/, "");
  }
  if (!digits) return null;

  const radix = BigInt(RADIX_MAP[base]);
  let acc = BigInt(0);
  for (const ch of digits.toLowerCase()) {
    const code = ch.charCodeAt(0);
    const digit = code >= 97 ? code - 87 : code - 48;
    acc = acc * radix + BigInt(digit);
  }
  return isNegative ? -acc : acc;
}

export function formatBigIntBases(value: bigint): BaseRepresentations {
  const zero = BigInt(0);
  const sign = value < zero ? "-" : "";
  const abs = value < zero ? -value : value;
  return {
    binary: `${sign}${abs.toString(2)}`,
    decimal: `${sign}${abs.toString(10)}`,
    octal: `${sign}${abs.toString(8)}`,
    hex: `${sign}${abs.toString(16).toUpperCase()}`,
  };
}

export function calculateBinary(input: BinaryInput): BinaryEvaluation {
  if (input.mode === "arithmetic") {
    const a = parseBigIntInBase(input.operand1, "binary");
    if (a === null) {
      return {
        ok: false,
        field: "operand1",
        error: "Enter a valid binary number using only 0 and 1 (optional leading -).",
      };
    }

    const b = parseBigIntInBase(input.operand2, "binary");
    if (b === null) {
      return {
        ok: false,
        field: "operand2",
        error: "Enter a valid binary number using only 0 and 1 (optional leading -).",
      };
    }

    let value: bigint;
    let remainder: bigint | null = null;
    let operatorSymbol = "+";

    switch (input.operator) {
      case "add":
        value = a + b;
        operatorSymbol = "+";
        break;
      case "subtract":
        value = a - b;
        operatorSymbol = "−";
        break;
      case "multiply":
        value = a * b;
        operatorSymbol = "×";
        break;
      case "divide":
        if (b === BigInt(0)) {
          return {
            ok: false,
            field: "operand2",
            error: "Cannot divide by binary 0.",
          };
        }
        value = a / b;
        remainder = a % b;
        operatorSymbol = "÷";
        break;
    }

    return {
      ok: true,
      result: {
        mode: "arithmetic",
        representations: formatBigIntBases(value),
        operatorSymbol,
        operand1Reps: formatBigIntBases(a),
        operand2Reps: formatBigIntBases(b),
        remainderReps: remainder !== null ? formatBigIntBases(remainder) : null,
      },
    };
  }

  const parsed = parseBigIntInBase(input.convertValue, input.fromBase);
  if (parsed === null) {
    const expected: Record<BaseKind, string> = {
      binary: "binary digits (0 and 1)",
      decimal: "decimal digits (0–9)",
      octal: "octal digits (0–7)",
      hex: "hexadecimal digits (0–9, A–F)",
    };
    return {
      ok: false,
      field: "convertValue",
      error: `Enter a valid integer using ${expected[input.fromBase]}.`,
    };
  }

  return {
    ok: true,
    result: {
      mode: "convert",
      representations: formatBigIntBases(parsed),
    },
  };
}
