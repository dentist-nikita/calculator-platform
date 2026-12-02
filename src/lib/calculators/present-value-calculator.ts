export type PresentValueMode = "lump-sum" | "annuity";
export type PresentValueTiming = "beginning" | "end";

export type PresentValueInput = {
  mode: PresentValueMode;
  futureValue: string;
  periodicDeposit: string;
  numberOfPeriods: string;
  interestRate: string;
  depositTiming: PresentValueTiming;
};

export type PresentValueField = keyof PresentValueInput;

export type PresentValueScheduleRow = {
  period: number;
  cashFlow: number;
  discountFactor: number;
  presentValue: number;
  cumulativePresentValue: number;
};

export type PresentValueResult = {
  mode: PresentValueMode;
  presentValue: number;
  totalFutureCashFlow: number;
  totalDiscount: number;
  numberOfPeriods: number;
  interestRate: number;
  depositTiming: PresentValueTiming;
  schedule: PresentValueScheduleRow[];
};

export type PresentValueCalculation =
  | { ok: true; result: PresentValueResult }
  | { ok: false; field: PresentValueField; error: string };

const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INTEGER_PATTERN = /^\d+$/;

function parseDecimal(
  raw: string,
  field: PresentValueField,
  label: string,
  min: number,
  max: number,
  allowZero = true
): { ok: true; value: number } | { ok: false; field: PresentValueField; error: string } {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (trimmed === "") {
    if (allowZero && min === 0) return { ok: true, value: 0 };
    return { ok: false, field, error: `Enter a value for ${label.toLowerCase()}.` };
  }
  if (!DECIMAL_PATTERN.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a non-negative number.` };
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
  field: PresentValueField,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; field: PresentValueField; error: string } {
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

export function calculatePresentValue(input: PresentValueInput): PresentValueCalculation {
  const nParsed = parseInteger(input.numberOfPeriods, "numberOfPeriods", "Number of periods", 1, 120);
  if (!nParsed.ok) return nParsed;
  const numberOfPeriods = nParsed.value;

  const rateParsed = parseDecimal(input.interestRate, "interestRate", "Discount rate per period", 0, 50, true);
  if (!rateParsed.ok) return rateParsed;
  const interestRate = rateParsed.value;
  const r = interestRate / 100;

  if (input.mode === "lump-sum") {
    const fvParsed = parseDecimal(input.futureValue, "futureValue", "Future value", 0, 100_000_000, false);
    if (!fvParsed.ok) return fvParsed;
    const fv = fvParsed.value;

    const discountFactor = Math.pow(1 + r, -numberOfPeriods);
    const presentValue = fv * discountFactor;
    const totalDiscount = fv - presentValue;

    const schedule: PresentValueScheduleRow[] = [];
    for (let p = 1; p <= numberOfPeriods; p++) {
      const df = Math.pow(1 + r, -p);
      const valAtPeriod = fv * Math.pow(1 + r, -(numberOfPeriods - p));
      schedule.push({
        period: p,
        cashFlow: p === numberOfPeriods ? fv : 0,
        discountFactor: df,
        presentValue: valAtPeriod,
        cumulativePresentValue: presentValue,
      });
    }

    return {
      ok: true,
      result: {
        mode: "lump-sum",
        presentValue,
        totalFutureCashFlow: fv,
        totalDiscount,
        numberOfPeriods,
        interestRate,
        depositTiming: input.depositTiming,
        schedule,
      },
    };
  }

  const pmtParsed = parseDecimal(input.periodicDeposit, "periodicDeposit", "Periodic deposit", 0, 10_000_000, false);
  if (!pmtParsed.ok) return pmtParsed;
  const pmt = pmtParsed.value;

  let presentValue = 0;
  if (r === 0) {
    presentValue = pmt * numberOfPeriods;
  } else {
    const factor = (1 - Math.pow(1 + r, -numberOfPeriods)) / r;
    presentValue = pmt * factor * (input.depositTiming === "beginning" ? 1 + r : 1);
  }

  const totalFutureCashFlow = pmt * numberOfPeriods;
  const totalDiscount = totalFutureCashFlow - presentValue;

  const schedule: PresentValueScheduleRow[] = [];
  let cumulative = 0;
  for (let p = 1; p <= numberOfPeriods; p++) {
    const discountExponent = input.depositTiming === "beginning" ? p - 1 : p;
    const df = Math.pow(1 + r, -discountExponent);
    const pvOfPayment = pmt * df;
    cumulative += pvOfPayment;
    schedule.push({
      period: p,
      cashFlow: pmt,
      discountFactor: df,
      presentValue: pvOfPayment,
      cumulativePresentValue: cumulative,
    });
  }

  return {
    ok: true,
    result: {
      mode: "annuity",
      presentValue,
      totalFutureCashFlow,
      totalDiscount,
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
