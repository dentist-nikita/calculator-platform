export type CreditCardMode = "fixed-payment" | "target-timeframe";

export type CreditCardInput = {
  mode: CreditCardMode;
  balance: string;
  apr: string;
  monthlyPayment: string;
  payoffYears: string;
  payoffMonths: string;
};

export type CreditCardField = keyof CreditCardInput;

export type CreditCardScheduleRow = {
  month: number;
  payment: number;
  principal: number;
  interest: number;
  endingBalance: number;
};

export type CreditCardResult = {
  mode: CreditCardMode;
  balance: number;
  aprPercent: number;
  monthlyPayment: number;
  payoffMonths: number;
  payoffYearsPart: number;
  payoffMonthsPart: number;
  totalPayments: number;
  totalInterest: number;
  firstMonthInterest: number;
  schedule: CreditCardScheduleRow[];
};

export type CreditCardCalculation =
  | { ok: true; result: CreditCardResult }
  | { ok: false; field: CreditCardField; error: string };

const MAX_MONTHS = 1200; // 100 years cap

function parseNumberField(
  raw: string,
  label: string,
  opts: { min: number; max: number; integer?: boolean; allowBlankAsZero?: boolean }
): { ok: true; value: number } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (trimmed.length === 0) {
    if (opts.allowBlankAsZero) return { ok: true, value: 0 };
    return { ok: false, error: `Enter a value for ${label}.` };
  }
  if (trimmed.length > 32) {
    return { ok: false, error: `${label} must be 32 characters or fewer.` };
  }
  const normalized = trimmed.replace(/[$,%\s]/g, "");
  if (!/^-?\d*(\.\d+)?$/.test(normalized) || normalized === "" || normalized === ".") {
    return { ok: false, error: `Enter a valid number for ${label}.` };
  }
  const parsed = Number(normalized);
  if (!Number.isFinite(parsed)) {
    return { ok: false, error: `${label} must be a finite number.` };
  }
  if (opts.integer && !Number.isInteger(parsed)) {
    return { ok: false, error: `${label} must be a whole number.` };
  }
  if (parsed < opts.min || parsed > opts.max) {
    return {
      ok: false,
      error: `${label} must be between ${opts.min.toLocaleString("en-US")} and ${opts.max.toLocaleString("en-US")}.`,
    };
  }
  return { ok: true, value: parsed };
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function calculateCreditCard(input: CreditCardInput): CreditCardCalculation {
  const balRes = parseNumberField(input.balance, "Credit card balance", {
    min: 0.01,
    max: 100_000_000,
  });
  if (!balRes.ok) return { ok: false, field: "balance", error: balRes.error };

  const aprRes = parseNumberField(input.apr, "Interest rate (APR)", {
    min: 0,
    max: 100,
  });
  if (!aprRes.ok) return { ok: false, field: "apr", error: aprRes.error };

  const balance = balRes.value;
  const aprPercent = aprRes.value;
  const monthlyRate = aprPercent / 100 / 12;
  const firstMonthInterest = balance * monthlyRate;

  let monthlyPayment = 0;

  if (input.mode === "fixed-payment") {
    const payRes = parseNumberField(input.monthlyPayment, "Monthly payment", {
      min: 0.01,
      max: 100_000_000,
    });
    if (!payRes.ok) return { ok: false, field: "monthlyPayment", error: payRes.error };
    monthlyPayment = payRes.value;

    if (monthlyRate > 0 && monthlyPayment <= firstMonthInterest) {
      return {
        ok: false,
        field: "monthlyPayment",
        error: `Monthly payment must exceed the first month's interest (${formatCurrency(firstMonthInterest)}) to pay off the balance.`,
      };
    }

    const exactMonths =
      monthlyRate === 0
        ? balance / monthlyPayment
        : -Math.log(1 - (balance * monthlyRate) / monthlyPayment) / Math.log(1 + monthlyRate);

    if (!Number.isFinite(exactMonths) || exactMonths > MAX_MONTHS) {
      return {
        ok: false,
        field: "monthlyPayment",
        error: "Payoff exceeds 100 years (1,200 months). Increase the monthly payment.",
      };
    }
  } else {
    const yrRes = parseNumberField(input.payoffYears, "Payoff years", {
      min: 0,
      max: 100,
      integer: true,
      allowBlankAsZero: true,
    });
    if (!yrRes.ok) return { ok: false, field: "payoffYears", error: yrRes.error };

    const moRes = parseNumberField(input.payoffMonths, "Payoff months", {
      min: 0,
      max: 1199,
      integer: true,
      allowBlankAsZero: true,
    });
    if (!moRes.ok) return { ok: false, field: "payoffMonths", error: moRes.error };

    const targetMonths = yrRes.value * 12 + moRes.value;
    if (targetMonths < 1 || targetMonths > MAX_MONTHS) {
      return {
        ok: false,
        field: "payoffMonths",
        error: "Total payoff timeframe must be between 1 and 1,200 months (100 years).",
      };
    }

    monthlyPayment =
      monthlyRate === 0
        ? balance / targetMonths
        : (balance * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -targetMonths));
  }

  // Month-by-month simulation for exact payoff schedule & final partial payment
  const schedule: CreditCardScheduleRow[] = [];
  let remaining = balance;
  let totalPayments = 0;
  let totalInterest = 0;
  let month = 0;

  while (remaining > 1e-6 && month < MAX_MONTHS) {
    month += 1;
    const interest = remaining * monthlyRate;
    const due = remaining + interest;
    const payment = Math.min(monthlyPayment, due);
    const principal = payment - interest;
    remaining = Math.max(0, remaining - principal);
    totalPayments += payment;
    totalInterest += interest;

    schedule.push({
      month,
      payment,
      principal,
      interest,
      endingBalance: remaining,
    });
  }

  const payoffMonths = schedule.length;
  const payoffYearsPart = Math.floor(payoffMonths / 12);
  const payoffMonthsPart = payoffMonths % 12;

  return {
    ok: true,
    result: {
      mode: input.mode,
      balance,
      aprPercent,
      monthlyPayment,
      payoffMonths,
      payoffYearsPart,
      payoffMonthsPart,
      totalPayments,
      totalInterest,
      firstMonthInterest,
      schedule,
    },
  };
}
