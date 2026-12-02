export type IrrMode = "irregular" | "fixed";
export type IrrRecurringType = "deposit" | "withdraw";
export type IrrFrequency = "monthly" | "quarterly" | "semiannually" | "annually";
export type IrrTiming = "beginning" | "end";

export type IrrInput = {
  mode: IrrMode;
  initialInvestment: string;
  irregularCashFlows: string[];
  discountRate: string;
  holdingYears: string;
  holdingMonths: string;
  endingBalance: string;
  recurringType: IrrRecurringType;
  recurringAmount: string;
  recurringFrequency: IrrFrequency;
  recurringTiming: IrrTiming;
};

export type IrrField =
  | "initialInvestment"
  | "discountRate"
  | "holdingYears"
  | "holdingMonths"
  | "endingBalance"
  | "recurringAmount"
  | `cf-${number}`;

export type IrrScheduleRow = {
  periodLabel: string;
  cashFlow: number;
  discountedCashFlow: number;
  cumulativeCashFlow: number;
};

export type IrrResult = {
  mode: IrrMode;
  irrPercent: number;
  initialInvestment: number;
  totalCashInflows: number;
  totalCashOutflows: number;
  netProfit: number;
  npvAtDiscountRate: number;
  discountRate: number;
  schedule: IrrScheduleRow[];
};

export type IrrCalculation =
  | { ok: true; result: IrrResult }
  | { ok: false; field: IrrField; error: string };

const NON_NEG_DECIMAL = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const SIGNED_DECIMAL = /^-?(?:\d+(?:\.\d*)?|\.\d+)$/;
const INTEGER_PATTERN = /^\d+$/;

const FREQUENCY_PER_YEAR: Record<IrrFrequency, number> = {
  monthly: 12,
  quarterly: 4,
  semiannually: 2,
  annually: 1,
};

function parseDecimal(
  raw: string,
  field: IrrField,
  label: string,
  min: number,
  max: number,
  allowZero = true,
  allowNegative = false
): { ok: true; value: number } | { ok: false; field: IrrField; error: string } {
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
  field: IrrField,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; field: IrrField; error: string } {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (trimmed === "") {
    if (min === 0) return { ok: true, value: 0 };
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

type TimedCashFlow = { t: number; amount: number };

function evaluateNpv(flows: TimedCashFlow[], rate: number): number {
  let sum = 0;
  for (const cf of flows) {
    sum += cf.amount / Math.pow(1 + rate, cf.t);
  }
  return sum;
}

function solveIrr(flows: TimedCashFlow[]): number | null {
  const hasPos = flows.some((f) => f.amount > 0);
  const hasNeg = flows.some((f) => f.amount < 0);
  if (!hasPos || !hasNeg) return null;

  // Scan grid from -0.95 to 10.0 to find a sign change bracket
  const grid: number[] = [];
  for (let r = -0.95; r < 0; r += 0.05) grid.push(r);
  for (let r = 0; r <= 2.0; r += 0.02) grid.push(r);
  for (let r = 2.2; r <= 10.0; r += 0.2) grid.push(r);

  let lo: number | null = null;
  let hi: number | null = null;
  let fLo = evaluateNpv(flows, grid[0]);

  if (Math.abs(fLo) < 1e-9) return grid[0];

  for (let i = 1; i < grid.length; i++) {
    const r = grid[i];
    const fR = evaluateNpv(flows, r);
    if (Math.abs(fR) < 1e-9) return r;
    if (fLo * fR < 0) {
      lo = grid[i - 1];
      hi = r;
      break;
    }
    fLo = fR;
  }

  if (lo === null || hi === null) return null;

  let left: number = lo;
  let right: number = hi;
  let vLo = evaluateNpv(flows, left);
  for (let iter = 0; iter < 100; iter++) {
    const mid: number = (left + right) / 2;
    const vMid = evaluateNpv(flows, mid);
    if (Math.abs(vMid) < 1e-9 || right - left < 1e-10) {
      return mid;
    }
    if (vLo * vMid < 0) {
      right = mid;
    } else {
      left = mid;
      vLo = vMid;
    }
  }
  return (left + right) / 2;
}

export function calculateIrr(input: IrrInput): IrrCalculation {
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

  if (input.mode === "irregular") {
    if (input.irregularCashFlows.length === 0) {
      return { ok: false, field: "cf-0", error: "Add at least one cash flow period." };
    }

    const flows: TimedCashFlow[] = [{ t: 0, amount: -initialInvestment }];
    let totalInflows = 0;
    let totalOutflows = initialInvestment;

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
      const amt = parsed.value;
      flows.push({ t: i + 1, amount: amt });
      if (amt >= 0) totalInflows += amt;
      else totalOutflows += Math.abs(amt);
    }

    const irr = solveIrr(flows);
    if (irr === null || !Number.isFinite(irr)) {
      return {
        ok: false,
        field: "cf-0",
        error: "No valid IRR found. Ensure cumulative inflows can offset outflows.",
      };
    }

    const npvAtDiscountRate = evaluateNpv(flows, d);
    let cum = 0;
    const schedule: IrrScheduleRow[] = flows.map((f, idx) => {
      cum += f.amount;
      return {
        periodLabel: idx === 0 ? "Year 0 (Initial)" : `Year ${idx}`,
        cashFlow: f.amount,
        discountedCashFlow: f.amount / Math.pow(1 + irr, f.t),
        cumulativeCashFlow: cum,
      };
    });

    return {
      ok: true,
      result: {
        mode: "irregular",
        irrPercent: irr * 100,
        initialInvestment,
        totalCashInflows: totalInflows,
        totalCashOutflows: totalOutflows,
        netProfit: totalInflows - totalOutflows,
        npvAtDiscountRate,
        discountRate,
        schedule,
      },
    };
  }

  const yearsParsed = parseInteger(input.holdingYears, "holdingYears", "Holding years", 0, 80);
  if (!yearsParsed.ok) return yearsParsed;
  const holdingYears = yearsParsed.value;

  const monthsParsed = parseInteger(input.holdingMonths, "holdingMonths", "Holding months", 0, 11);
  if (!monthsParsed.ok) return monthsParsed;
  const holdingMonths = monthsParsed.value;

  const totalMonths = holdingYears * 12 + holdingMonths;
  if (totalMonths < 1) {
    return { ok: false, field: "holdingMonths", error: "Holding period must be at least 1 month." };
  }

  const endParsed = parseDecimal(input.endingBalance, "endingBalance", "Ending balance", 0, 1_000_000_000, true);
  if (!endParsed.ok) return endParsed;
  const endingBalance = endParsed.value;

  const recParsed = parseDecimal(input.recurringAmount, "recurringAmount", "Recurring cash flow", 0, 100_000_000, true);
  if (!recParsed.ok) return recParsed;
  const recurringAmount = recParsed.value;

  const totalYears = totalMonths / 12;
  const freq = FREQUENCY_PER_YEAR[input.recurringFrequency];
  const numPayments = Math.floor(totalYears * freq + 1e-9);

  const flows: TimedCashFlow[] = [{ t: 0, amount: -initialInvestment }];
  const signedRecurring = input.recurringType === "deposit" ? -recurringAmount : recurringAmount;

  let totalInflows = endingBalance;
  let totalOutflows = initialInvestment;

  if (recurringAmount > 0) {
    for (let k = 1; k <= numPayments; k++) {
      const t = (input.recurringTiming === "beginning" ? k - 1 : k) / freq;
      flows.push({ t, amount: signedRecurring });
      if (signedRecurring >= 0) totalInflows += signedRecurring;
      else totalOutflows += Math.abs(signedRecurring);
    }
  }

  flows.push({ t: totalYears, amount: endingBalance });

  const irr = solveIrr(flows);
  if (irr === null || !Number.isFinite(irr)) {
    return {
      ok: false,
      field: "endingBalance",
      error: "No valid IRR found for this cash flow combination.",
    };
  }

  const npvAtDiscountRate = evaluateNpv(flows, d);
  const netRecurring = signedRecurring * numPayments;
  const schedule: IrrScheduleRow[] = [
    {
      periodLabel: "Start (Year 0)",
      cashFlow: -initialInvestment,
      discountedCashFlow: -initialInvestment,
      cumulativeCashFlow: -initialInvestment,
    },
    ...(numPayments > 0 && recurringAmount > 0
      ? [
          {
            periodLabel: `${numPayments} recurring (${input.recurringFrequency})`,
            cashFlow: netRecurring,
            discountedCashFlow: flows
              .slice(1, -1)
              .reduce((acc, f) => acc + f.amount / Math.pow(1 + irr, f.t), 0),
            cumulativeCashFlow: -initialInvestment + netRecurring,
          },
        ]
      : []),
    {
      periodLabel: `End (${totalYears.toFixed(2)} yr)`,
      cashFlow: endingBalance,
      discountedCashFlow: endingBalance / Math.pow(1 + irr, totalYears),
      cumulativeCashFlow: -initialInvestment + netRecurring + endingBalance,
    },
  ];

  return {
    ok: true,
    result: {
      mode: "fixed",
      irrPercent: irr * 100,
      initialInvestment,
      totalCashInflows: totalInflows,
      totalCashOutflows: totalOutflows,
      netProfit: totalInflows - totalOutflows,
      npvAtDiscountRate,
      discountRate,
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
