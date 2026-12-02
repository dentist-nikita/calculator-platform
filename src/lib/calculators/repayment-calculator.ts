export type RepaymentMode = "fixed-time" | "fixed-installment";

export type CompoundingFrequency =
  | "annually"
  | "semiannually"
  | "quarterly"
  | "monthly"
  | "semimonthly"
  | "biweekly"
  | "weekly"
  | "daily"
  | "continuously";

export type PaybackFrequency =
  | "daily"
  | "weekly"
  | "biweekly"
  | "semimonthly"
  | "monthly"
  | "quarterly"
  | "semiannually"
  | "annually";

export const COMPOUNDING_LABELS: Record<CompoundingFrequency, string> = {
  monthly: "Monthly (APR)",
  annually: "Annually (APY)",
  semiannually: "Semi-Annually",
  quarterly: "Quarterly",
  semimonthly: "Semi-Monthly",
  biweekly: "Biweekly",
  weekly: "Weekly",
  daily: "Daily",
  continuously: "Continuously",
};

export const PAYBACK_LABELS: Record<PaybackFrequency, string> = {
  monthly: "Every Month",
  biweekly: "Every 2 Weeks",
  weekly: "Every Week",
  semimonthly: "Every Half Month",
  quarterly: "Every Quarter",
  semiannually: "Every 6 Months",
  annually: "Every Year",
  daily: "Every Day",
};

export const PAYBACK_SHORT_LABELS: Record<PaybackFrequency, string> = {
  daily: "day",
  weekly: "week",
  biweekly: "2 weeks",
  semimonthly: "half month",
  monthly: "month",
  quarterly: "quarter",
  semiannually: "6 months",
  annually: "year",
};

const COMPOUNDING_PER_YEAR: Record<Exclude<CompoundingFrequency, "continuously">, number> = {
  annually: 1,
  semiannually: 2,
  quarterly: 4,
  monthly: 12,
  semimonthly: 24,
  biweekly: 26,
  weekly: 52,
  daily: 365,
};

const PAYBACK_PER_YEAR: Record<PaybackFrequency, number> = {
  daily: 365,
  weekly: 52,
  biweekly: 26,
  semimonthly: 24,
  monthly: 12,
  quarterly: 4,
  semiannually: 2,
  annually: 1,
};

export type RepaymentInput = {
  mode: RepaymentMode;
  loanAmount: string;
  interestRate: string;
  compounding: CompoundingFrequency;
  payback: PaybackFrequency;
  termYears: string;
  termMonths: string;
  periodicPayment: string;
};

export type RepaymentField = keyof RepaymentInput;

export type RepaymentResult = {
  mode: RepaymentMode;
  loanAmount: number;
  interestRatePercent: number;
  effectiveAnnualRatePercent: number;
  effectivePeriodicRate: number;
  compounding: CompoundingFrequency;
  payback: PaybackFrequency;
  paymentsPerYear: number;
  periodicPayment: number;
  totalPaymentsCount: number;
  totalYears: number;
  totalPayments: number;
  totalInterest: number;
  firstPeriodInterest: number;
};

export type RepaymentCalculation =
  | { ok: true; result: RepaymentResult }
  | { ok: false; field: RepaymentField; error: string };

const MAX_PERIODS = 36_500; // 100 years daily cap

function parseBoundedNumber(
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

export function calculateRepayment(input: RepaymentInput): RepaymentCalculation {
  const amtRes = parseBoundedNumber(input.loanAmount, "Loan balance", {
    min: 0.01,
    max: 1_000_000_000,
  });
  if (!amtRes.ok) return { ok: false, field: "loanAmount", error: amtRes.error };

  const rateRes = parseBoundedNumber(input.interestRate, "Interest rate", {
    min: 0,
    max: 100,
  });
  if (!rateRes.ok) return { ok: false, field: "interestRate", error: rateRes.error };

  const loanAmount = amtRes.value;
  const interestRatePercent = rateRes.value;
  const nominalRate = interestRatePercent / 100;
  const paymentsPerYear = PAYBACK_PER_YEAR[input.payback];

  const ear =
    nominalRate === 0
      ? 0
      : input.compounding === "continuously"
        ? Math.exp(nominalRate) - 1
        : Math.pow(
            1 + nominalRate / COMPOUNDING_PER_YEAR[input.compounding],
            COMPOUNDING_PER_YEAR[input.compounding]
          ) - 1;

  const effectivePeriodicRate = ear === 0 ? 0 : Math.pow(1 + ear, 1 / paymentsPerYear) - 1;
  const firstPeriodInterest = loanAmount * effectivePeriodicRate;

  let periodicPayment = 0;
  let totalPaymentsCount = 0;
  let totalPayments = 0;
  let totalInterest = 0;

  if (input.mode === "fixed-time") {
    const yrRes = parseBoundedNumber(input.termYears, "Years", {
      min: 0,
      max: 100,
      integer: true,
      allowBlankAsZero: true,
    });
    if (!yrRes.ok) return { ok: false, field: "termYears", error: yrRes.error };

    const moRes = parseBoundedNumber(input.termMonths, "Months", {
      min: 0,
      max: 1199,
      integer: true,
      allowBlankAsZero: true,
    });
    if (!moRes.ok) return { ok: false, field: "termMonths", error: moRes.error };

    const totalYearsInput = yrRes.value + moRes.value / 12;
    if (totalYearsInput <= 0 || totalYearsInput > 100) {
      return {
        ok: false,
        field: "termMonths",
        error: "Repayment duration must be greater than 0 and at most 100 years.",
      };
    }

    totalPaymentsCount = Math.max(1, Math.round(totalYearsInput * paymentsPerYear));
    if (totalPaymentsCount > MAX_PERIODS) {
      return {
        ok: false,
        field: "termYears",
        error: "Total number of payments exceeds 36,500 periods.",
      };
    }

    periodicPayment =
      effectivePeriodicRate === 0
        ? loanAmount / totalPaymentsCount
        : (loanAmount * effectivePeriodicRate) /
          (1 - Math.pow(1 + effectivePeriodicRate, -totalPaymentsCount));

    totalPayments = periodicPayment * totalPaymentsCount;
    totalInterest = totalPayments - loanAmount;
  } else {
    const payRes = parseBoundedNumber(input.periodicPayment, "Fixed installment amount", {
      min: 0.01,
      max: 1_000_000_000,
    });
    if (!payRes.ok) return { ok: false, field: "periodicPayment", error: payRes.error };
    periodicPayment = payRes.value;

    if (effectivePeriodicRate > 0 && periodicPayment <= firstPeriodInterest) {
      return {
        ok: false,
        field: "periodicPayment",
        error: `Installment must exceed first period's interest (${formatCurrency(firstPeriodInterest)}) to pay off the loan.`,
      };
    }

    let remaining = loanAmount;
    let periods = 0;
    while (remaining > 1e-6 && periods < MAX_PERIODS) {
      periods += 1;
      const interest = remaining * effectivePeriodicRate;
      const actualPay = Math.min(periodicPayment, remaining + interest);
      remaining = Math.max(0, remaining + interest - actualPay);
      totalPayments += actualPay;
      totalInterest += interest;
    }

    if (remaining > 1e-6) {
      return {
        ok: false,
        field: "periodicPayment",
        error: "Payoff exceeds 100 years. Increase the installment amount.",
      };
    }

    totalPaymentsCount = periods;
  }

  return {
    ok: true,
    result: {
      mode: input.mode,
      loanAmount,
      interestRatePercent,
      effectiveAnnualRatePercent: ear * 100,
      effectivePeriodicRate,
      compounding: input.compounding,
      payback: input.payback,
      paymentsPerYear,
      periodicPayment,
      totalPaymentsCount,
      totalYears: totalPaymentsCount / paymentsPerYear,
      totalPayments,
      totalInterest,
      firstPeriodInterest,
    },
  };
}
