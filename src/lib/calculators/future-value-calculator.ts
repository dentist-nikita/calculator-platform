export type DepositTiming = "beginning" | "end";

export type FutureValueInput = {
  startingAmount: string;
  periodicDeposit: string;
  numberOfPeriods: string;
  interestRate: string;
  depositTiming: DepositTiming;
};

export type FutureValueField = keyof FutureValueInput;

export type FutureValueScheduleRow = {
  period: number;
  startingBalance: number;
  deposit: number;
  interestEarned: number;
  endingBalance: number;
};

export type FutureValueResult = {
  futureValue: number;
  pvFutureValue: number;
  pmtFutureValue: number;
  startingAmount: number;
  periodicDeposit: number;
  totalDeposits: number;
  totalPrincipal: number;
  totalInterest: number;
  numberOfPeriods: number;
  interestRate: number;
  depositTiming: DepositTiming;
  schedule: FutureValueScheduleRow[];
};

export type FutureValueCalculation =
  | { ok: true; result: FutureValueResult }
  | { ok: false; field: FutureValueField; error: string };

const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INTEGER_PATTERN = /^\d+$/;

function parseDecimal(
  raw: string,
  field: FutureValueField,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; field: FutureValueField; error: string } {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (trimmed === "") {
    if (min === 0) return { ok: true, value: 0 };
    return { ok: false, field, error: `Enter a value for ${label.toLowerCase()}.` };
  }
  if (!DECIMAL_PATTERN.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a non-negative number.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, field, error: `${label} must be a finite number.` };
  }
  if (value < min) {
    return { ok: false, field, error: `${label} must be at least ${min}.` };
  }
  if (value > max) {
    return { ok: false, field, error: `${label} must be ${max.toLocaleString("en-US")} or less.` };
  }
  return { ok: true, value };
}

function parseInteger(
  raw: string,
  field: FutureValueField,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; field: FutureValueField; error: string } {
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

export function calculateFutureValue(input: FutureValueInput): FutureValueCalculation {
  const pvParsed = parseDecimal(input.startingAmount, "startingAmount", "Starting amount", 0, 100_000_000);
  if (!pvParsed.ok) return pvParsed;
  const startingAmount = pvParsed.value;

  const pmtParsed = parseDecimal(input.periodicDeposit, "periodicDeposit", "Periodic deposit", 0, 10_000_000);
  if (!pmtParsed.ok) return pmtParsed;
  const periodicDeposit = pmtParsed.value;

  const nParsed = parseInteger(input.numberOfPeriods, "numberOfPeriods", "Number of periods", 1, 120);
  if (!nParsed.ok) return nParsed;
  const numberOfPeriods = nParsed.value;

  const rateParsed = parseDecimal(input.interestRate, "interestRate", "Interest rate per period", 0, 50);
  if (!rateParsed.ok) return rateParsed;
  const interestRate = rateParsed.value;
  const r = interestRate / 100;

  if (startingAmount === 0 && periodicDeposit === 0) {
    return {
      ok: false,
      field: "startingAmount",
      error: "Enter a positive starting amount or periodic deposit.",
    };
  }

  const pvFutureValue = startingAmount * Math.pow(1 + r, numberOfPeriods);
  let pmtFutureValue = 0;
  if (periodicDeposit > 0) {
    if (r === 0) {
      pmtFutureValue = periodicDeposit * numberOfPeriods;
    } else {
      const annuityFactor = (Math.pow(1 + r, numberOfPeriods) - 1) / r;
      pmtFutureValue =
        periodicDeposit * annuityFactor * (input.depositTiming === "beginning" ? 1 + r : 1);
    }
  }

  const futureValue = pvFutureValue + pmtFutureValue;
  const totalDeposits = periodicDeposit * numberOfPeriods;
  const totalPrincipal = startingAmount + totalDeposits;
  const totalInterest = futureValue - totalPrincipal;

  const schedule: FutureValueScheduleRow[] = [];
  let balance = startingAmount;
  for (let p = 1; p <= numberOfPeriods; p++) {
    const startingBalance = balance;
    let interestEarned = 0;
    if (input.depositTiming === "beginning") {
      const afterDeposit = startingBalance + periodicDeposit;
      interestEarned = afterDeposit * r;
      balance = afterDeposit + interestEarned;
    } else {
      interestEarned = startingBalance * r;
      balance = startingBalance + interestEarned + periodicDeposit;
    }
    schedule.push({
      period: p,
      startingBalance,
      deposit: periodicDeposit,
      interestEarned,
      endingBalance: balance,
    });
  }

  return {
    ok: true,
    result: {
      futureValue,
      pvFutureValue,
      pmtFutureValue,
      startingAmount,
      periodicDeposit,
      totalDeposits,
      totalPrincipal,
      totalInterest,
      numberOfPeriods,
      interestRate,
      depositTiming: input.depositTiming,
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
