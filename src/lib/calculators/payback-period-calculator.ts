export type PaybackMode = "fixed" | "irregular";
export type CashFlowDirection = "increase" | "decrease";

export type PaybackInput = {
  mode: PaybackMode;
  initialInvestment: string;
  annualCashFlow: string;
  cashFlowChangeDirection: CashFlowDirection;
  cashFlowChangeRate: string;
  years: string;
  discountRate: string;
  irregularCashFlows: string[];
};

export type PaybackField =
  | "initialInvestment"
  | "annualCashFlow"
  | "cashFlowChangeRate"
  | "years"
  | "discountRate"
  | `cf-${number}`;

export type PaybackScheduleRow = {
  year: number;
  cashFlow: number;
  cumulativeCashFlow: number;
  discountedCashFlow: number;
  cumulativeDiscountedCashFlow: number;
};

export type PaybackResult = {
  mode: PaybackMode;
  initialInvestment: number;
  discountRate: number;
  years: number;
  paybackPeriodYears: number | null;
  discountedPaybackPeriodYears: number | null;
  totalCashInflow: number;
  netProfit: number;
  npv: number;
  roiPercent: number;
  schedule: PaybackScheduleRow[];
};

export type PaybackCalculation =
  | { ok: true; result: PaybackResult }
  | { ok: false; field: PaybackField; error: string };

const NON_NEG_DECIMAL = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const SIGNED_DECIMAL = /^-?(?:\d+(?:\.\d*)?|\.\d+)$/;
const INTEGER_PATTERN = /^\d+$/;

function parseDecimal(
  raw: string,
  field: PaybackField,
  label: string,
  min: number,
  max: number,
  allowZero = true,
  allowNegative = false
): { ok: true; value: number } | { ok: false; field: PaybackField; error: string } {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (trimmed === "") {
    if (allowZero && min === 0) return { ok: true, value: 0 };
    return { ok: false, field, error: `Enter a value for ${label.toLowerCase()}.` };
  }
  const pattern = allowNegative ? SIGNED_DECIMAL : NON_NEG_DECIMAL;
  if (!pattern.test(trimmed)) {
    return {
      ok: false,
      field,
      error: allowNegative
        ? `${label} must be a valid number.`
        : `${label} must be a non-negative number.`,
    };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, field, error: `${label} must be a finite number.` };
  }
  if (allowZero ? value < min : value <= min) {
    return {
      ok: false,
      field,
      error: allowZero
        ? `${label} must be at least ${min}.`
        : `${label} must be greater than ${min}.`,
    };
  }
  if (value > max) {
    return { ok: false, field, error: `${label} must be ${max.toLocaleString("en-US")} or less.` };
  }
  return { ok: true, value };
}

function parseInteger(
  raw: string,
  field: PaybackField,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; field: PaybackField; error: string } {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (trimmed === "") {
    return { ok: false, field, error: `Enter ${label.toLowerCase()}.` };
  }
  if (!INTEGER_PATTERN.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a whole number.` };
  }
  const value = Number(trimmed);
  if (!Number.isSafeInteger(value) || value < min || value > max) {
    return { ok: false, field, error: `${label} must be between ${min} and ${max}.` };
  }
  return { ok: true, value };
}

export function calculatePaybackPeriod(input: PaybackInput): PaybackCalculation {
  const initParsed = parseDecimal(
    input.initialInvestment,
    "initialInvestment",
    "Initial investment",
    0,
    1_000_000_000,
    false
  );
  if (!initParsed.ok) return initParsed;
  const initialInvestment = initParsed.value;

  const discParsed = parseDecimal(input.discountRate, "discountRate", "Discount rate", 0, 50, true);
  if (!discParsed.ok) return discParsed;
  const discountRate = discParsed.value;
  const d = discountRate / 100;

  const cashFlows: number[] = [];

  if (input.mode === "fixed") {
    const cfParsed = parseDecimal(
      input.annualCashFlow,
      "annualCashFlow",
      "Annual cash flow",
      0,
      1_000_000_000,
      false
    );
    if (!cfParsed.ok) return cfParsed;
    const baseCf = cfParsed.value;

    const changeParsed = parseDecimal(
      input.cashFlowChangeRate,
      "cashFlowChangeRate",
      "Annual cash flow change",
      0,
      100,
      true
    );
    if (!changeParsed.ok) return changeParsed;
    const g =
      (input.cashFlowChangeDirection === "increase" ? 1 : -1) * (changeParsed.value / 100);

    const yearsParsed = parseInteger(input.years, "years", "Number of years", 1, 50);
    if (!yearsParsed.ok) return yearsParsed;
    const years = yearsParsed.value;

    for (let t = 0; t < years; t++) {
      cashFlows.push(baseCf * Math.pow(1 + g, t));
    }
  } else {
    if (input.irregularCashFlows.length === 0) {
      return { ok: false, field: "cf-0", error: "Add at least one annual cash flow." };
    }
    for (let i = 0; i < input.irregularCashFlows.length; i++) {
      const parsed = parseDecimal(
        input.irregularCashFlows[i],
        `cf-${i}`,
        `Year ${i + 1} cash flow`,
        -1_000_000_000,
        1_000_000_000,
        true,
        true
      );
      if (!parsed.ok) return parsed;
      cashFlows.push(parsed.value);
    }
  }

  let cum = -initialInvestment;
  let cumDisc = -initialInvestment;
  let paybackPeriodYears: number | null = null;
  let discountedPaybackPeriodYears: number | null = null;
  let totalCashInflow = 0;

  const schedule: PaybackScheduleRow[] = [];

  for (let i = 0; i < cashFlows.length; i++) {
    const year = i + 1;
    const cf = cashFlows[i];
    const dcf = cf / Math.pow(1 + d, year);

    const prevCum = cum;
    const prevCumDisc = cumDisc;

    cum += cf;
    cumDisc += dcf;
    totalCashInflow += cf;

    if (paybackPeriodYears === null && prevCum < 0 && cum >= 0 && cf > 0) {
      paybackPeriodYears = i + -prevCum / cf;
    }
    if (discountedPaybackPeriodYears === null && prevCumDisc < 0 && cumDisc >= 0 && dcf > 0) {
      discountedPaybackPeriodYears = i + -prevCumDisc / dcf;
    }

    schedule.push({
      year,
      cashFlow: cf,
      cumulativeCashFlow: cum,
      discountedCashFlow: dcf,
      cumulativeDiscountedCashFlow: cumDisc,
    });
  }

  const netProfit = totalCashInflow - initialInvestment;
  const npv = cumDisc;
  const roiPercent = (netProfit / initialInvestment) * 100;

  return {
    ok: true,
    result: {
      mode: input.mode,
      initialInvestment,
      discountRate,
      years: cashFlows.length,
      paybackPeriodYears,
      discountedPaybackPeriodYears,
      totalCashInflow,
      netProfit,
      npv,
      roiPercent,
      schedule,
    },
  };
}

export function formatCurrency(value: number): string {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
