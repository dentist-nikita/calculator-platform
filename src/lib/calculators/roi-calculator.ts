export type RoiTimeMode = "length" | "dates";

export type RoiCalculatorInput = {
  amountInvested: string;
  amountReturned: string;
  timeMode: RoiTimeMode;
  investmentLength: string;
  startDate: string;
  endDate: string;
};

export type RoiField = keyof RoiCalculatorInput;

export type RoiCalculatorResult = {
  amountInvested: number;
  amountReturned: number;
  investmentGain: number;
  simpleRoiPercent: number;
  annualizedRoiPercent: number;
  durationYears: number;
  durationDays: number | null;
};

export type RoiCalculation =
  | { ok: true; result: RoiCalculatorResult }
  | { ok: false; field: RoiField; error: string };

const MAX_AMOUNT = 1_000_000_000;
const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
const MS_PER_DAY = 86_400_000;

function parseDecimal(
  raw: string,
  field: RoiField,
  label: string,
  min: number,
  max: number,
  strictMin = false
): number | RoiCalculation {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, field, error: `Enter ${label.toLowerCase()}.` };
  }
  if (!DECIMAL_PATTERN.test(trimmed)) {
    return { ok: false, field, error: `Enter a valid non-negative number for ${label.toLowerCase()}.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, field, error: `${label} must be a finite number.` };
  }
  if (strictMin ? value <= min : value < min) {
    return {
      ok: false,
      field,
      error: strictMin
        ? `${label} must be greater than ${min}.`
        : `${label} must be at least ${min}.`,
    };
  }
  if (value > max) {
    return {
      ok: false,
      field,
      error: `${label} cannot exceed ${new Intl.NumberFormat("en-US").format(max)}.`,
    };
  }
  return value;
}

function parseUtcDate(raw: string, field: RoiField, label: string): number | RoiCalculation {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  const match = ISO_DATE_PATTERN.exec(trimmed);
  if (!match) {
    return { ok: false, field, error: `Enter a valid ${label.toLowerCase()} (YYYY-MM-DD).` };
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const utcMs = Date.UTC(year, month - 1, day);
  const check = new Date(utcMs);
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    return { ok: false, field, error: `${label} is not a valid calendar date.` };
  }
  return utcMs;
}

/**
 * Formats a numeric USD amount for `en-US` display.
 */
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

/**
 * Calculates net investment gain, simple ROI (%), and annualized ROI (CAGR %)
 * from either an investment length in years or exact start/end calendar dates.
 */
export function calculateRoi(input: RoiCalculatorInput): RoiCalculation {
  const amountInvested = parseDecimal(
    input.amountInvested,
    "amountInvested",
    "Amount invested",
    0,
    MAX_AMOUNT,
    true
  );
  if (typeof amountInvested !== "number") return amountInvested;

  const amountReturned = parseDecimal(
    input.amountReturned,
    "amountReturned",
    "Amount returned",
    0,
    MAX_AMOUNT,
    false
  );
  if (typeof amountReturned !== "number") return amountReturned;

  let durationYears: number;
  let durationDays: number | null = null;

  if (input.timeMode === "length") {
    const length = parseDecimal(
      input.investmentLength,
      "investmentLength",
      "Investment length",
      0.001,
      1000,
      false
    );
    if (typeof length !== "number") return length;
    durationYears = length;
  } else {
    const startMs = parseUtcDate(input.startDate, "startDate", "Start date");
    if (typeof startMs !== "number") return startMs;

    const endMs = parseUtcDate(input.endDate, "endDate", "End date");
    if (typeof endMs !== "number") return endMs;

    if (endMs <= startMs) {
      return {
        ok: false,
        field: "endDate",
        error: "End date must be after start date.",
      };
    }

    durationDays = Math.round((endMs - startMs) / MS_PER_DAY);
    durationYears = durationDays / 365;
  }

  const investmentGain = amountReturned - amountInvested;
  const simpleRoiPercent = (investmentGain / amountInvested) * 100;
  const annualizedRoiPercent =
    amountReturned === 0
      ? -100
      : (Math.pow(amountReturned / amountInvested, 1 / durationYears) - 1) * 100;

  return {
    ok: true,
    result: {
      amountInvested,
      amountReturned,
      investmentGain,
      simpleRoiPercent,
      annualizedRoiPercent,
      durationYears,
      durationDays,
    },
  };
}
