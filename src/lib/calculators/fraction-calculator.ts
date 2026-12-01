export type FractionMode = "fraction" | "mixed" | "simplify";
export type FractionOperator = "+" | "-" | "*" | "/";

export type FractionField =
  | "whole1"
  | "numerator1"
  | "denominator1"
  | "operator"
  | "whole2"
  | "numerator2"
  | "denominator2";

export type FractionInput = {
  mode: FractionMode;
  whole1?: string;
  numerator1: string;
  denominator1: string;
  operator?: FractionOperator;
  whole2?: string;
  numerator2?: string;
  denominator2?: string;
};

export type FractionParts = {
  numerator: string;
  denominator: string;
  text: string;
};

export type MixedParts = {
  whole: string;
  numerator: string;
  denominator: string;
  text: string;
};

export type FractionResult = {
  simplified: FractionParts;
  mixed: MixedParts;
  unsimplified: FractionParts;
  gcd: string;
  decimal: string;
  isExactDecimal: boolean;
  formula: string;
  explanation: string;
};

export type FractionCalculation =
  | { ok: true; result: FractionResult }
  | { ok: false; field: FractionField; error: string };

const ZERO = BigInt(0);
const ONE = BigInt(1);
const NEG_ONE = BigInt(-1);
const FIVE = BigInt(5);
const TEN = BigInt(10);
const MAX_ABS_INPUT = BigInt("1000000000000");
const MIN_ABS_INPUT = BigInt("-1000000000000");
const INTEGER_PATTERN = /^-?\d+$/;

function parseInteger(
  raw: string | undefined,
  field: FractionField,
  options: { optionalZero?: boolean; nonZero?: boolean; positive?: boolean; nonNegative?: boolean } = {},
): bigint | FractionCalculation {
  const valueStr = raw ?? "";
  if (valueStr.length > 32) {
    return { ok: false, field, error: "Use a number no longer than 32 characters." };
  }
  const trimmed = valueStr.trim();
  if (!trimmed) {
    if (options.optionalZero) return ZERO;
    return { ok: false, field, error: "Enter a whole integer." };
  }
  if (!INTEGER_PATTERN.test(trimmed)) {
    return { ok: false, field, error: "Enter a valid integer without decimals (for example, 3 or -2)." };
  }
  const parsed = BigInt(trimmed);
  if (parsed < MIN_ABS_INPUT || parsed > MAX_ABS_INPUT) {
    return {
      ok: false,
      field,
      error: "Use an integer between −1,000,000,000,000 and 1,000,000,000,000.",
    };
  }
  if (options.nonZero && parsed === ZERO) {
    return { ok: false, field, error: "Denominator cannot be zero." };
  }
  if (options.positive && parsed <= ZERO) {
    return { ok: false, field, error: "Denominator must be greater than zero." };
  }
  if (options.nonNegative && parsed < ZERO) {
    return { ok: false, field, error: "Put the minus sign on the whole number, not the numerator." };
  }
  return parsed;
}

export function gcdBigInt(a: bigint, b: bigint): bigint {
  let x = a < ZERO ? -a : a;
  let y = b < ZERO ? -b : b;
  while (y !== ZERO) {
    const temp = x % y;
    x = y;
    y = temp;
  }
  return x === ZERO ? ONE : x;
}

function formatFractionText(numerator: bigint, denominator: bigint): string {
  if (numerator === ZERO) return "0";
  if (denominator === ONE) return numerator.toString();
  return `${numerator.toString()}/${denominator.toString()}`;
}

function formatMixed(numerator: bigint, denominator: bigint): MixedParts {
  if (numerator === ZERO) {
    return { whole: "0", numerator: "0", denominator: "1", text: "0" };
  }
  const sign = numerator < ZERO ? NEG_ONE : ONE;
  const absNum = numerator < ZERO ? -numerator : numerator;
  const wholeMag = absNum / denominator;
  const rem = absNum % denominator;

  if (rem === ZERO) {
    const signedWhole = sign * wholeMag;
    return {
      whole: signedWhole.toString(),
      numerator: "0",
      denominator: "1",
      text: signedWhole.toString(),
    };
  }

  if (wholeMag === ZERO) {
    const signedNum = sign * rem;
    return {
      whole: "0",
      numerator: signedNum.toString(),
      denominator: denominator.toString(),
      text: `${signedNum.toString()}/${denominator.toString()}`,
    };
  }

  const signedWhole = sign * wholeMag;
  return {
    whole: signedWhole.toString(),
    numerator: rem.toString(),
    denominator: denominator.toString(),
    text: `${signedWhole.toString()} ${rem.toString()}/${denominator.toString()}`,
  };
}

export function fractionToDecimal(
  numerator: bigint,
  denominator: bigint,
  maxDigits = 10,
): { text: string; isExact: boolean } {
  if (numerator === ZERO) return { text: "0", isExact: true };
  const sign = (numerator < ZERO) !== (denominator < ZERO) ? "-" : "";
  const absNum = numerator < ZERO ? -numerator : numerator;
  const absDen = denominator < ZERO ? -denominator : denominator;

  const integerPart = absNum / absDen;
  let remainder = absNum % absDen;
  if (remainder === ZERO) {
    return { text: `${sign}${integerPart.toString()}`, isExact: true };
  }

  const digits: bigint[] = [];
  for (let i = 0; i < maxDigits && remainder !== ZERO; i++) {
    remainder *= TEN;
    digits.push(remainder / absDen);
    remainder %= absDen;
  }

  if (remainder === ZERO) {
    return {
      text: `${sign}${integerPart.toString()}.${digits.map((d) => d.toString()).join("")}`,
      isExact: true,
    };
  }

  const nextDigit = (remainder * TEN) / absDen;
  let carry = nextDigit >= FIVE ? ONE : ZERO;
  for (let i = digits.length - 1; i >= 0 && carry > ZERO; i--) {
    const sum = digits[i] + carry;
    digits[i] = sum % TEN;
    carry = sum / TEN;
  }
  const roundedInt = integerPart + carry;
  const fracStr = digits.map((d) => d.toString()).join("").replace(/0+$/, "");
  const body = fracStr.length > 0 ? `${roundedInt.toString()}.${fracStr}` : roundedInt.toString();
  return { text: `≈ ${sign}${body}`, isExact: false };
}

function toImproper(whole: bigint, numerator: bigint, denominator: bigint): { num: bigint; den: bigint } {
  if (whole === ZERO) {
    return denominator < ZERO ? { num: -numerator, den: -denominator } : { num: numerator, den: denominator };
  }
  const sign = whole < ZERO ? NEG_ONE : ONE;
  const absWhole = whole < ZERO ? -whole : whole;
  return {
    num: sign * (absWhole * denominator + numerator),
    den: denominator,
  };
}

function buildSuccess(
  rawNum: bigint,
  rawDen: bigint,
  formula: string,
  explanationPrefix: string,
): FractionCalculation {
  const normNum = rawDen < ZERO ? -rawNum : rawNum;
  const normDen = rawDen < ZERO ? -rawDen : rawDen;

  const gcd = normNum === ZERO ? ONE : gcdBigInt(normNum, normDen);
  const simpNum = normNum === ZERO ? ZERO : normNum / gcd;
  const simpDen = normNum === ZERO ? ONE : normDen / gcd;

  const simplifiedText = formatFractionText(simpNum, simpDen);
  const mixed = formatMixed(simpNum, simpDen);
  const decimal = fractionToDecimal(simpNum, simpDen);

  return {
    ok: true,
    result: {
      simplified: {
        numerator: simpNum.toString(),
        denominator: simpDen.toString(),
        text: simplifiedText,
      },
      mixed,
      unsimplified: {
        numerator: normNum.toString(),
        denominator: normDen.toString(),
        text: formatFractionText(normNum, normDen),
      },
      gcd: gcd.toString(),
      decimal: decimal.text,
      isExactDecimal: decimal.isExact,
      formula,
      explanation: `${explanationPrefix} = ${simplifiedText}${mixed.text !== simplifiedText ? ` (${mixed.text})` : ""}.`,
    },
  };
}

const operatorSymbol: Record<FractionOperator, string> = {
  "+": "+",
  "-": "−",
  "*": "×",
  "/": "÷",
};

export function calculateFraction(input: FractionInput): FractionCalculation {
  if (input.mode === "simplify") {
    const w1 = parseInteger(input.whole1, "whole1", { optionalZero: true });
    if (typeof w1 !== "bigint") return w1;
    const n1 = parseInteger(input.numerator1, "numerator1", { nonNegative: w1 !== ZERO });
    if (typeof n1 !== "bigint") return n1;
    const d1 = parseInteger(
      input.denominator1,
      "denominator1",
      w1 !== ZERO ? { positive: true } : { nonZero: true },
    );
    if (typeof d1 !== "bigint") return d1;

    const { num, den } = toImproper(w1, n1, d1);
    const normNum = den < ZERO ? -num : num;
    const normDen = den < ZERO ? -den : den;
    const gcd = normNum === ZERO ? ONE : gcdBigInt(normNum, normDen);
    const inputLabel = w1 !== ZERO ? `${w1} ${n1}/${d1}` : `${normNum}/${normDen}`;
    return buildSuccess(
      normNum,
      normDen,
      `gcd(${(normNum < ZERO ? -normNum : normNum).toString()}, ${normDen.toString()}) = ${gcd.toString()}`,
      `Simplified ${inputLabel}`,
    );
  }

  const isMixed = input.mode === "mixed";
  const w1 = isMixed ? parseInteger(input.whole1, "whole1", { optionalZero: true }) : ZERO;
  if (typeof w1 !== "bigint") return w1;
  const n1 = parseInteger(input.numerator1, "numerator1", { nonNegative: isMixed && w1 !== ZERO });
  if (typeof n1 !== "bigint") return n1;
  const d1 = parseInteger(
    input.denominator1,
    "denominator1",
    isMixed ? { positive: true } : { nonZero: true },
  );
  if (typeof d1 !== "bigint") return d1;

  const w2 = isMixed ? parseInteger(input.whole2, "whole2", { optionalZero: true }) : ZERO;
  if (typeof w2 !== "bigint") return w2;
  const n2 = parseInteger(input.numerator2, "numerator2", { nonNegative: isMixed && w2 !== ZERO });
  if (typeof n2 !== "bigint") return n2;
  const d2 = parseInteger(
    input.denominator2,
    "denominator2",
    isMixed ? { positive: true } : { nonZero: true },
  );
  if (typeof d2 !== "bigint") return d2;

  const op = input.operator ?? "+";
  if (!["+", "-", "*", "/"].includes(op)) {
    return { ok: false, field: "operator", error: "Choose +, −, ×, or ÷." };
  }

  const f1 = toImproper(w1, n1, d1);
  const f2 = toImproper(w2, n2, d2);

  if (op === "/" && f2.num === ZERO) {
    return { ok: false, field: "numerator2", error: "Division by zero is undefined." };
  }

  let rawNum: bigint;
  let rawDen: bigint;
  let formula: string;

  switch (op) {
    case "+":
      rawNum = f1.num * f2.den + f2.num * f1.den;
      rawDen = f1.den * f2.den;
      formula = `(${f1.num} × ${f2.den} + ${f2.num} × ${f1.den}) ÷ (${f1.den} × ${f2.den}) = ${rawNum}/${rawDen}`;
      break;
    case "-":
      rawNum = f1.num * f2.den - f2.num * f1.den;
      rawDen = f1.den * f2.den;
      formula = `(${f1.num} × ${f2.den} − ${f2.num} × ${f1.den}) ÷ (${f1.den} × ${f2.den}) = ${rawNum}/${rawDen}`;
      break;
    case "*":
      rawNum = f1.num * f2.num;
      rawDen = f1.den * f2.den;
      formula = `(${f1.num} × ${f2.num}) ÷ (${f1.den} × ${f2.den}) = ${rawNum}/${rawDen}`;
      break;
    case "/":
      rawNum = f1.num * f2.den;
      rawDen = f1.den * f2.num;
      formula = `(${f1.num} × ${f2.den}) ÷ (${f1.den} × ${f2.num}) = ${rawNum}/${rawDen}`;
      break;
  }

  const leftText = `${f1.num}/${f1.den}`;
  const rightText = `${f2.num}/${f2.den}`;
  return buildSuccess(rawNum, rawDen, formula, `${leftText} ${operatorSymbol[op]} ${rightText}`);
}
