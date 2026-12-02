import { formatBigIntBases, type BaseKind, type BaseRepresentations } from "./binary-calculator";

export type HexMode = "arithmetic" | "convert";
export type HexOperator = "add" | "subtract" | "multiply" | "divide";
export type HexField = "operand1" | "operand2" | "convertValue";

export interface HexInput {
  mode: HexMode;
  operand1: string;
  operator: HexOperator;
  operand2: string;
  convertValue: string;
  fromBase: BaseKind;
}

export interface HexResult {
  mode: HexMode;
  representations: BaseRepresentations;
  operatorSymbol?: string;
  operand1Reps?: BaseRepresentations;
  operand2Reps?: BaseRepresentations;
  remainderReps?: BaseRepresentations | null;
}

export type HexEvaluation =
  | { ok: true; result: HexResult }
  | { ok: false; field: HexField; error: string };

const MAX_INPUT_CHARS = 32;
const BASE_PATTERNS: Record<BaseKind, RegExp> = {
  hex: /^[+-]?(0[xX])?[0-9a-fA-F]+$/,
  decimal: /^[+-]?\d+$/,
  binary: /^[+-]?[01]+$/,
  octal: /^[+-]?[0-7]+$/,
};

const RADIX_MAP: Record<BaseKind, number> = {
  hex: 16,
  decimal: 10,
  binary: 2,
  octal: 8,
};

function parseBigIntInBase(raw: string, base: BaseKind): bigint | null {
  const trimmed = raw.trim().replace(/\s+/g, "");
  if (!trimmed || trimmed.length > MAX_INPUT_CHARS) return null;
  if (!BASE_PATTERNS[base].test(trimmed)) return null;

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

export function calculateHex(input: HexInput): HexEvaluation {
  if (input.mode === "arithmetic") {
    const a = parseBigIntInBase(input.operand1, "hex");
    if (a === null) {
      return {
        ok: false,
        field: "operand1",
        error: "Enter a valid hexadecimal number using digits 0–9 and A–F.",
      };
    }

    const b = parseBigIntInBase(input.operand2, "hex");
    if (b === null) {
      return {
        ok: false,
        field: "operand2",
        error: "Enter a valid hexadecimal number using digits 0–9 and A–F.",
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
            error: "Cannot divide by hexadecimal 0.",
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
      hex: "hexadecimal digits (0–9, A–F)",
      decimal: "decimal digits (0–9)",
      binary: "binary digits (0 and 1)",
      octal: "octal digits (0–7)",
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
