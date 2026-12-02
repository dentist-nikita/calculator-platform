export type SciMode = "convert" | "arithmetic";
export type SciOperator = "+" | "-" | "*" | "/";
export type SciField =
  | "mode"
  | "value"
  | "xMantissa"
  | "xExponent"
  | "yMantissa"
  | "yExponent"
  | "operator";

export interface SciInput {
  mode: SciMode;
  value?: string;
  xMantissa?: string;
  xExponent?: string;
  operator?: SciOperator;
  yMantissa?: string;
  yExponent?: string;
}

export interface SciResult {
  mantissa: number;
  exponent: number;
  scientific: string;
  eNotation: string;
  engineering: string;
  decimal: string | null;
}

export type SciCalculation =
  | { ok: true; result: SciResult }
  | { ok: false; field: SciField; error: string };

const MAX_INPUT_LENGTH = 32;
const MAX_EXPONENT = 1000;
const DECIMAL_OR_E_PATTERN = /^([+-]?(?:\d+\.?\d*|\.\d+))(?:[eE]([+-]?\d+))?$/;
const SCI_PATTERN = /^([+-]?(?:\d+\.?\d*|\.\d+))\s*(?:[×*xX])\s*10\^?\s*([+-]?\d+)$/;
const INTEGER_PATTERN = /^[+-]?\d+$/;
const VALID_OPS: ReadonlySet<SciOperator> = new Set(["+", "-", "*", "/"]);

function formatSig(n: number): string {
  if (Object.is(n, -0) || n === 0) return "0";
  const rounded = Number(n.toPrecision(12));
  return rounded.toString();
}

function normalizePair(rawMantissa: number, rawExponent: number): { mantissa: number; exponent: number } {
  if (rawMantissa === 0 || !Number.isFinite(rawMantissa)) {
    return { mantissa: 0, exponent: 0 };
  }
  const sign = rawMantissa < 0 ? -1 : 1;
  let abs = Math.abs(rawMantissa);
  let exp = rawExponent;

  // Use base-10 log shift first for large shifts, then fine-tune to [1, 10)
  const shift = Math.floor(Math.log10(abs));
  if (shift !== 0 && Number.isFinite(shift)) {
    abs = abs / Math.pow(10, shift);
    exp += shift;
  }
  while (abs >= 10) {
    abs /= 10;
    exp += 1;
  }
  while (abs < 1 && abs > 0) {
    abs *= 10;
    exp -= 1;
  }
  // Clean floating-point drift (e.g. 9.999999999999998 -> 10)
  const cleaned = Number(abs.toPrecision(12));
  if (cleaned >= 10) {
    return { mantissa: sign * (cleaned / 10), exponent: exp + 1 };
  }
  return { mantissa: sign * cleaned, exponent: exp };
}

function buildResult(mantissa: number, exponent: number): SciResult {
  const mStr = formatSig(mantissa);
  const expSign = exponent >= 0 ? `+${exponent}` : `${exponent}`;
  const scientific = `${mStr} × 10^${exponent}`;
  const eNotation = `${mStr}e${expSign}`;

  let engineering: string;
  if (mantissa === 0) {
    engineering = "0 × 10^0";
  } else {
    const engExp = Math.floor(exponent / 3) * 3;
    const engMantissa = Number((mantissa * Math.pow(10, exponent - engExp)).toPrecision(12));
    engineering = `${formatSig(engMantissa)} × 10^${engExp}`;
  }

  let decimal: string | null = null;
  if (mantissa === 0) {
    decimal = "0";
  } else if (Math.abs(exponent) <= 15) {
    const val = Number(`${mantissa}e${exponent}`);
    if (Number.isFinite(val)) {
      decimal = new Intl.NumberFormat("en-US", {
        maximumFractionDigits: 15,
        useGrouping: true,
      }).format(val);
    }
  }

  return {
    mantissa,
    exponent,
    scientific,
    eNotation,
    engineering,
    decimal,
  };
}

function parseSciString(raw: string): { ok: true; mantissa: number; exponent: number } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (trimmed.length === 0) {
    return { ok: false, error: "Enter a number, E-notation (1.23e7), or scientific notation (1.23 × 10^7)." };
  }
  if (trimmed.length > MAX_INPUT_LENGTH) {
    return { ok: false, error: "Input must be 32 characters or fewer." };
  }
  const normalized = trimmed.replace(/,/g, "");

  const sciMatch = SCI_PATTERN.exec(normalized);
  if (sciMatch) {
    const m = Number(sciMatch[1]);
    const e = Number(sciMatch[2]);
    if (!Number.isFinite(m) || !Number.isSafeInteger(e) || Math.abs(e) > MAX_EXPONENT) {
      return { ok: false, error: `Exponent must be an integer between -${MAX_EXPONENT} and ${MAX_EXPONENT}.` };
    }
    const pair = normalizePair(m, e);
    if (Math.abs(pair.exponent) > MAX_EXPONENT) {
      return { ok: false, error: `Normalized exponent must be between -${MAX_EXPONENT} and ${MAX_EXPONENT}.` };
    }
    return { ok: true, ...pair };
  }

  const eMatch = DECIMAL_OR_E_PATTERN.exec(normalized);
  if (eMatch) {
    const m = Number(eMatch[1]);
    const e = eMatch[2] ? Number(eMatch[2]) : 0;
    if (!Number.isFinite(m) || !Number.isSafeInteger(e) || Math.abs(e) > MAX_EXPONENT) {
      return { ok: false, error: `Exponent must be an integer between -${MAX_EXPONENT} and ${MAX_EXPONENT}.` };
    }
    const pair = normalizePair(m, e);
    if (Math.abs(pair.exponent) > MAX_EXPONENT) {
      return { ok: false, error: `Normalized exponent must be between -${MAX_EXPONENT} and ${MAX_EXPONENT}.` };
    }
    return { ok: true, ...pair };
  }

  return { ok: false, error: "Enter a valid decimal, E-notation (e.g. -5E-9), or a × 10^b expression." };
}

function parseMantissa(raw: string | undefined, label: string): { ok: true; value: number } | { ok: false; error: string } {
  const trimmed = (raw ?? "").trim();
  if (trimmed.length === 0) return { ok: false, error: `Enter ${label}.` };
  if (trimmed.length > MAX_INPUT_LENGTH) return { ok: false, error: `${label} must be 32 characters or fewer.` };
  const normalized = trimmed.replace(/,/g, "");
  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(normalized)) {
    return { ok: false, error: `Enter a valid decimal number for ${label}.` };
  }
  const num = Number(normalized);
  if (!Number.isFinite(num) || Math.abs(num) > 1e12) {
    return { ok: false, error: `${label} must be between -1e12 and 1e12.` };
  }
  return { ok: true, value: num };
}

function parseExponent(raw: string | undefined, label: string): { ok: true; value: number } | { ok: false; error: string } {
  const trimmed = (raw ?? "").trim();
  if (trimmed.length === 0) return { ok: false, error: `Enter ${label}.` };
  if (trimmed.length > MAX_INPUT_LENGTH) return { ok: false, error: `${label} must be 32 characters or fewer.` };
  const normalized = trimmed.replace(/,/g, "");
  if (!INTEGER_PATTERN.test(normalized)) {
    return { ok: false, error: `${label} must be a whole integer.` };
  }
  const num = Number(normalized);
  if (!Number.isSafeInteger(num) || Math.abs(num) > MAX_EXPONENT) {
    return { ok: false, error: `${label} must be an integer between -${MAX_EXPONENT} and ${MAX_EXPONENT}.` };
  }
  return { ok: true, value: num };
}

export function calculateScientificNotation(input: SciInput): SciCalculation {
  if (input.mode === "convert") {
    const parsed = parseSciString(input.value ?? "");
    if (!parsed.ok) {
      return { ok: false, field: "value", error: parsed.error };
    }
    return { ok: true, result: buildResult(parsed.mantissa, parsed.exponent) };
  }

  if (input.mode !== "arithmetic") {
    return { ok: false, field: "mode", error: "Choose Convert or Arithmetic mode." };
  }

  const op = input.operator ?? "*";
  if (!VALID_OPS.has(op)) {
    return { ok: false, field: "operator", error: "Choose +, −, ×, or ÷." };
  }

  const xm = parseMantissa(input.xMantissa, "X mantissa");
  if (!xm.ok) return { ok: false, field: "xMantissa", error: xm.error };
  const xe = parseExponent(input.xExponent, "X exponent");
  if (!xe.ok) return { ok: false, field: "xExponent", error: xe.error };
  const ym = parseMantissa(input.yMantissa, "Y mantissa");
  if (!ym.ok) return { ok: false, field: "yMantissa", error: ym.error };
  const ye = parseExponent(input.yExponent, "Y exponent");
  if (!ye.ok) return { ok: false, field: "yExponent", error: ye.error };

  const normX = normalizePair(xm.value, xe.value);
  const normY = normalizePair(ym.value, ye.value);

  let rawM: number;
  let rawE: number;

  if (op === "*") {
    rawM = normX.mantissa * normY.mantissa;
    rawE = normX.exponent + normY.exponent;
  } else if (op === "/") {
    if (normY.mantissa === 0) {
      return { ok: false, field: "yMantissa", error: "Cannot divide by zero." };
    }
    rawM = normX.mantissa / normY.mantissa;
    rawE = normX.exponent - normY.exponent;
  } else {
    const sign = op === "+" ? 1 : -1;
    if (normX.mantissa === 0) {
      rawM = sign * normY.mantissa;
      rawE = normY.exponent;
    } else if (normY.mantissa === 0) {
      rawM = normX.mantissa;
      rawE = normX.exponent;
    } else {
      const maxE = Math.max(normX.exponent, normY.exponent);
      const diffX = normX.exponent - maxE;
      const diffY = normY.exponent - maxE;
      const termX = diffX < -20 ? 0 : normX.mantissa * Math.pow(10, diffX);
      const termY = diffY < -20 ? 0 : normY.mantissa * Math.pow(10, diffY);
      rawM = termX + sign * termY;
      rawE = maxE;
    }
  }

  const finalPair = normalizePair(rawM, rawE);
  if (Math.abs(finalPair.exponent) > MAX_EXPONENT) {
    return {
      ok: false,
      field: "xExponent",
      error: `Result exponent (${finalPair.exponent}) exceeds ±${MAX_EXPONENT}.`,
    };
  }

  return { ok: true, result: buildResult(finalPair.mantissa, finalPair.exponent) };
}
