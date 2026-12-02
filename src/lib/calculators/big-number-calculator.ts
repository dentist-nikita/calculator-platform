export type BigNumberOperator = "+" | "-" | "*" | "/" | "mod" | "pow";
export type BigNumberField = "operandA" | "operandB" | "operator";

export interface BigNumberInput {
  operandA: string;
  operator: BigNumberOperator;
  operandB: string;
}

export interface BigNumberResult {
  operandA: bigint;
  operandB: bigint;
  operator: BigNumberOperator;
  value: bigint;
  rawString: string;
  formatted: string;
  digitCount: number;
  quotient: bigint | null;
  remainder: bigint | null;
}

export type BigNumberCalculation =
  | { ok: true; result: BigNumberResult }
  | { ok: false; field: BigNumberField; error: string };

const MAX_INPUT_LENGTH = 32;
const MAX_POWER_EXPONENT = 1000;
const INTEGER_PATTERN = /^[+-]?\d+$/;
const VALID_OPERATORS: ReadonlySet<BigNumberOperator> = new Set([
  "+",
  "-",
  "*",
  "/",
  "mod",
  "pow",
]);

function formatBigIntCommas(value: bigint): string {
  const str = value.toString();
  const negative = str.startsWith("-");
  const digits = negative ? str.slice(1) : str;
  const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return negative ? `-${grouped}` : grouped;
}

function parseBigInteger(
  raw: string,
  label: string,
): { ok: true; value: bigint } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (trimmed.length === 0) {
    return { ok: false, error: `Enter an integer for ${label}.` };
  }
  if (trimmed.length > MAX_INPUT_LENGTH) {
    return { ok: false, error: `${label} must be 32 characters or fewer.` };
  }
  const normalized = trimmed.replace(/,/g, "");
  if (!INTEGER_PATTERN.test(normalized)) {
    return { ok: false, error: `${label} must be a whole integer without decimals.` };
  }
  return { ok: true, value: BigInt(normalized) };
}

function powBigInt(base: bigint, exponent: number): bigint {
  let result = BigInt(1);
  let b = base;
  let e = exponent;
  while (e > 0) {
    if (e % 2 === 1) {
      result *= b;
    }
    e = Math.floor(e / 2);
    if (e > 0) {
      b *= b;
    }
  }
  return result;
}

export function calculateBigNumber(input: BigNumberInput): BigNumberCalculation {
  if (!VALID_OPERATORS.has(input.operator)) {
    return { ok: false, field: "operator", error: "Choose +, −, ×, ÷, mod, or pow." };
  }

  const parsedA = parseBigInteger(input.operandA, "Operand A");
  if (!parsedA.ok) {
    return { ok: false, field: "operandA", error: parsedA.error };
  }
  const parsedB = parseBigInteger(input.operandB, "Operand B");
  if (!parsedB.ok) {
    return { ok: false, field: "operandB", error: parsedB.error };
  }

  const a = parsedA.value;
  const b = parsedB.value;
  const zero = BigInt(0);

  let value: bigint;
  let quotient: bigint | null = null;
  let remainder: bigint | null = null;

  switch (input.operator) {
    case "+":
      value = a + b;
      break;
    case "-":
      value = a - b;
      break;
    case "*":
      value = a * b;
      break;
    case "/":
      if (b === zero) {
        return { ok: false, field: "operandB", error: "Cannot divide by zero." };
      }
      value = a / b;
      quotient = value;
      remainder = a % b;
      break;
    case "mod":
      if (b === zero) {
        return { ok: false, field: "operandB", error: "Modulo divisor cannot be zero." };
      }
      value = a % b;
      quotient = a / b;
      remainder = value;
      break;
    case "pow": {
      if (b < zero || b > BigInt(MAX_POWER_EXPONENT)) {
        return {
          ok: false,
          field: "operandB",
          error: `Exponent must be an integer between 0 and ${MAX_POWER_EXPONENT}.`,
        };
      }
      value = powBigInt(a, Number(b));
      break;
    }
  }

  const rawString = value.toString();
  const digitCount = rawString.startsWith("-") ? rawString.length - 1 : rawString.length;

  return {
    ok: true,
    result: {
      operandA: a,
      operandB: b,
      operator: input.operator,
      value,
      rawString,
      formatted: formatBigIntCommas(value),
      digitCount,
      quotient,
      remainder,
    },
  };
}
