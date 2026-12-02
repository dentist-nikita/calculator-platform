export type AverageReturnMode = "periodic" | "cashflow";
export type CashFlowAction = "deposit" | "withdraw";

export type CashFlowEntry = {
  action: CashFlowAction;
  amount: string;
  date: string;
};

export type AverageReturnInput = {
  mode: AverageReturnMode;
  periodicReturns: string[];
  startingBalance: string;
  startDate: string;
  endingBalance: string;
  endDate: string;
  cashFlows: CashFlowEntry[];
};

export type AverageReturnField =
  | `pr-${number}`
  | "startingBalance"
  | "startDate"
  | "endingBalance"
  | "endDate"
  | `cf-amount-${number}`
  | `cf-date-${number}`;

export type AverageReturnScheduleRow = {
  label: string;
  detail: string;
  periodReturnOrAmount: string;
  cumulativeValue: number;
};

export type AverageReturnResult = {
  mode: AverageReturnMode;
  primaryRatePercent: number;
  secondaryRatePercent: number;
  cumulativeReturnPercent: number;
  primaryLabel: string;
  secondaryLabel: string;
  stat1Label: string;
  stat1Value: string;
  stat2Label: string;
  stat2Value: string;
  schedule: AverageReturnScheduleRow[];
};

export type AverageReturnCalculation =
  | { ok: true; result: AverageReturnResult }
  | { ok: false; field: AverageReturnField; error: string };

const NON_NEG_DECIMAL = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const SIGNED_DECIMAL = /^-?(?:\d+(?:\.\d*)?|\.\d+)$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function parseDecimal(
  raw: string,
  field: AverageReturnField,
  label: string,
  min: number,
  max: number,
  allowZero = true,
  allowNegative = false,
  strictMin = false
): { ok: true; value: number } | { ok: false; field: AverageReturnField; error: string } {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (trimmed === "") {
    if (allowZero && min === 0 && !strictMin) return { ok: true, value: 0 };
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
    return { ok: false, field, error: `${label} must be ${max.toLocaleString("en-US")} or less.` };
  }
  return { ok: true, value };
}

function parseUtcDate(
  raw: string,
  field: AverageReturnField,
  label: string
): { ok: true; ms: number } | { ok: false; field: AverageReturnField; error: string } {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (!DATE_PATTERN.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a valid YYYY-MM-DD date.` };
  }
  const [y, m, d] = trimmed.split("-").map(Number);
  const ms = Date.UTC(y, m - 1, d);
  const check = new Date(ms);
  if (
    check.getUTCFullYear() !== y ||
    check.getUTCMonth() !== m - 1 ||
    check.getUTCDate() !== d
  ) {
    return { ok: false, field, error: `${label} is not a valid calendar date.` };
  }
  return { ok: true, ms };
}

type TimedFlow = { tYears: number; amount: number };

function evaluateXnpv(flows: TimedFlow[], rate: number): number {
  let sum = 0;
  for (const f of flows) {
    sum += f.amount / Math.pow(1 + rate, f.tYears);
  }
  return sum;
}

function solveXirr(flows: TimedFlow[]): number | null {
  const hasPos = flows.some((f) => f.amount > 0);
  const hasNeg = flows.some((f) => f.amount < 0);
  if (!hasPos || !hasNeg) return null;

  const grid: number[] = [];
  for (let r = -0.95; r < 0; r += 0.05) grid.push(r);
  for (let r = 0; r <= 2.0; r += 0.02) grid.push(r);
  for (let r = 2.2; r <= 10.0; r += 0.2) grid.push(r);

  let lo: number | null = null;
  let hi: number | null = null;
  let fLo = evaluateXnpv(flows, grid[0]);
  if (Math.abs(fLo) < 1e-9) return grid[0];

  for (let i = 1; i < grid.length; i++) {
    const r = grid[i];
    const fR = evaluateXnpv(flows, r);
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
  let vLo = evaluateXnpv(flows, left);
  for (let iter = 0; iter < 100; iter++) {
    const mid: number = (left + right) / 2;
    const vMid = evaluateXnpv(flows, mid);
    if (Math.abs(vMid) < 1e-9 || right - left < 1e-10) return mid;
    if (vLo * vMid < 0) right = mid;
    else {
      left = mid;
      vLo = vMid;
    }
  }
  return (left + right) / 2;
}

export function calculateAverageReturn(input: AverageReturnInput): AverageReturnCalculation {
  if (input.mode === "periodic") {
    if (input.periodicReturns.length === 0) {
      return { ok: false, field: "pr-0", error: "Add at least one period return." };
    }

    const rates: number[] = [];
    for (let i = 0; i < input.periodicReturns.length; i++) {
      const parsed = parseDecimal(
        input.periodicReturns[i],
        `pr-${i}`,
        `Period ${i + 1} return`,
        -100,
        1000,
        false,
        true,
        true
      );
      if (!parsed.ok) return parsed;
      rates.push(parsed.value);
    }

    const n = rates.length;
    const arithmeticMean = rates.reduce((acc, r) => acc + r, 0) / n;

    let growthFactor = 1;
    let portfolioValue = 10000;
    const schedule: AverageReturnScheduleRow[] = [];

    for (let i = 0; i < n; i++) {
      const r = rates[i] / 100;
      growthFactor *= 1 + r;
      portfolioValue *= 1 + r;
      schedule.push({
        label: `Period ${i + 1}`,
        detail: "Periodic return",
        periodReturnOrAmount: `${rates[i] >= 0 ? "+" : ""}${rates[i].toFixed(2)}%`,
        cumulativeValue: portfolioValue,
      });
    }

    const cumulativeReturn = (growthFactor - 1) * 100;
    const geometricMean = (Math.pow(growthFactor, 1 / n) - 1) * 100;

    return {
      ok: true,
      result: {
        mode: "periodic",
        primaryRatePercent: geometricMean,
        secondaryRatePercent: arithmeticMean,
        cumulativeReturnPercent: cumulativeReturn,
        primaryLabel: "GEOMETRIC MEAN (CAGR)",
        secondaryLabel: "Arithmetic Mean",
        stat1Label: "Periods",
        stat1Value: `${n}`,
        stat2Label: "Growth of $10,000",
        stat2Value: formatCurrency(portfolioValue),
        schedule,
      },
    };
  }

  const startBalParsed = parseDecimal(
    input.startingBalance,
    "startingBalance",
    "Starting balance",
    0,
    1_000_000_000,
    false,
    false,
    true
  );
  if (!startBalParsed.ok) return startBalParsed;
  const startingBalance = startBalParsed.value;

  const startDateParsed = parseUtcDate(input.startDate, "startDate", "Start date");
  if (!startDateParsed.ok) return startDateParsed;

  const endBalParsed = parseDecimal(
    input.endingBalance,
    "endingBalance",
    "Ending balance",
    0,
    1_000_000_000,
    true,
    false,
    false
  );
  if (!endBalParsed.ok) return endBalParsed;
  const endingBalance = endBalParsed.value;

  const endDateParsed = parseUtcDate(input.endDate, "endDate", "End date");
  if (!endDateParsed.ok) return endDateParsed;

  if (endDateParsed.ms <= startDateParsed.ms) {
    return { ok: false, field: "endDate", error: "End date must be after start date." };
  }

  const msPerDay = 86_400_000;
  const totalDays = (endDateParsed.ms - startDateParsed.ms) / msPerDay;
  const totalYears = totalDays / 365;

  const flows: TimedFlow[] = [{ tYears: 0, amount: -startingBalance }];
  let netDeposits = 0;

  const schedule: AverageReturnScheduleRow[] = [
    {
      label: input.startDate,
      detail: "Starting balance",
      periodReturnOrAmount: formatCurrency(startingBalance),
      cumulativeValue: startingBalance,
    },
  ];

  let runningNetInvested = startingBalance;

  for (let i = 0; i < input.cashFlows.length; i++) {
    const entry = input.cashFlows[i];
    if (entry.amount.trim() === "") continue;

    const amtParsed = parseDecimal(
      entry.amount,
      `cf-amount-${i}`,
      `Cash flow ${i + 1} amount`,
      0,
      1_000_000_000,
      false,
      false,
      true
    );
    if (!amtParsed.ok) return amtParsed;

    const dtParsed = parseUtcDate(entry.date, `cf-date-${i}`, `Cash flow ${i + 1} date`);
    if (!dtParsed.ok) return dtParsed;

    if (dtParsed.ms < startDateParsed.ms || dtParsed.ms > endDateParsed.ms) {
      return {
        ok: false,
        field: `cf-date-${i}`,
        error: `Cash flow ${i + 1} date must be between start and end dates.`,
      };
    }

    const tYears = (dtParsed.ms - startDateParsed.ms) / msPerDay / 365;
    const amt = amtParsed.value;
    const flowAmount = entry.action === "deposit" ? -amt : amt;
    flows.push({ tYears, amount: flowAmount });

    if (entry.action === "deposit") {
      netDeposits += amt;
      runningNetInvested += amt;
    } else {
      netDeposits -= amt;
      runningNetInvested -= amt;
    }

    schedule.push({
      label: entry.date,
      detail: entry.action === "deposit" ? "Deposit" : "Withdrawal",
      periodReturnOrAmount: `${entry.action === "deposit" ? "+" : "-"}${formatCurrency(amt)}`,
      cumulativeValue: runningNetInvested,
    });
  }

  flows.push({ tYears: totalYears, amount: endingBalance });
  schedule.push({
    label: input.endDate,
    detail: "Ending balance",
    periodReturnOrAmount: formatCurrency(endingBalance),
    cumulativeValue: endingBalance,
  });

  const xirr = solveXirr(flows);
  if (xirr === null || !Number.isFinite(xirr)) {
    return {
      ok: false,
      field: "endingBalance",
      error: "Unable to solve annualized return for these cash flows.",
    };
  }

  const netGain = endingBalance - startingBalance - netDeposits;
  const cumulativeReturn = (Math.pow(1 + xirr, totalYears) - 1) * 100;

  return {
    ok: true,
    result: {
      mode: "cashflow",
      primaryRatePercent: xirr * 100,
      secondaryRatePercent: (netGain / Math.max(1, startingBalance + Math.max(0, netDeposits))) * 100,
      cumulativeReturnPercent: cumulativeReturn,
      primaryLabel: "ANNUALIZED RETURN (XIRR)",
      secondaryLabel: "Simple Return on Capital",
      stat1Label: "Net Gain / Loss",
      stat1Value: formatCurrency(netGain),
      stat2Label: "Holding Span",
      stat2Value: `${totalYears.toFixed(2)} yr`,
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
