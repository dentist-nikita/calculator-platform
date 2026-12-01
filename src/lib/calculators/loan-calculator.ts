export type LoanMode = "amortized" | "deferred" | "bond";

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

export type LoanCalculatorInput = {
  mode: LoanMode;
  loanAmount: string;
  dueAmount: string;
  termYears: string;
  termMonths: string;
  interestRate: string;
  compounding: CompoundingFrequency;
  payback: PaybackFrequency;
};

export type LoanScheduleRow = {
  period: number;
  payment: number;
  principal: number;
  interest: number;
  endingBalance: number;
};

export type LoanAnnualScheduleRow = {
  year: number;
  payment: number;
  principal: number;
  interest: number;
  endingBalance: number;
};

export type LoanCalculatorResult =
  | {
      mode: "amortized";
      loanAmount: number;
      totalTermMonths: number;
      totalPaymentsCount: number;
      paymentsPerYear: number;
      periodicPayment: number;
      totalPayments: number;
      totalInterest: number;
      effectiveAnnualRate: number;
      periodicRate: number;
      annualSchedule: LoanAnnualScheduleRow[];
      periodicSchedule: LoanScheduleRow[];
    }
  | {
      mode: "deferred";
      loanAmount: number;
      totalTermMonths: number;
      amountDueAtMaturity: number;
      totalInterest: number;
      effectiveAnnualRate: number;
    }
  | {
      mode: "bond";
      dueAmount: number;
      totalTermMonths: number;
      presentValue: number;
      totalInterest: number;
      effectiveAnnualRate: number;
    };

export type LoanField = keyof LoanCalculatorInput;

export type LoanCalculation =
  | { ok: true; result: LoanCalculatorResult }
  | { ok: false; field: LoanField; error: string };

const MAX_AMOUNT = 100_000_000;
const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INT_PATTERN = /^\d+$/;

const COMPOUNDING_PERIODS: Record<Exclude<CompoundingFrequency, "continuously">, number> = {
  annually: 1,
  semiannually: 2,
  quarterly: 4,
  monthly: 12,
  semimonthly: 24,
  biweekly: 26,
  weekly: 52,
  daily: 365,
};

export const PAYBACK_PERIODS: Record<PaybackFrequency, number> = {
  daily: 365,
  weekly: 52,
  biweekly: 26,
  semimonthly: 24,
  monthly: 12,
  quarterly: 4,
  semiannually: 2,
  annually: 1,
};

export const PAYBACK_LABELS: Record<PaybackFrequency, string> = {
  daily: "Every Day",
  weekly: "Every Week",
  biweekly: "Every 2 Weeks",
  semimonthly: "Every Half Month",
  monthly: "Every Month",
  quarterly: "Every Quarter",
  semiannually: "Every 6 Months",
  annually: "Every Year",
};

export const COMPOUNDING_LABELS: Record<CompoundingFrequency, string> = {
  annually: "Annually (APY)",
  semiannually: "Semi-annually",
  quarterly: "Quarterly",
  monthly: "Monthly (APR)",
  semimonthly: "Semi-monthly",
  biweekly: "Biweekly",
  weekly: "Weekly",
  daily: "Daily",
  continuously: "Continuously",
};

function parseDecimal(
  raw: string,
  field: LoanField,
  label: string,
  min: number,
  max: number
): number | LoanCalculation {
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
  if (value < min || (min === 0 && label === "Loan Amount" && value === 0)) {
    return { ok: false, field, error: `${label} must be greater than ${min}.` };
  }
  if (value > max) {
    return { ok: false, field, error: `${label} cannot exceed ${new Intl.NumberFormat("en-US").format(max)}.` };
  }
  return value;
}

function parseInteger(
  raw: string,
  field: LoanField,
  label: string,
  min: number,
  max: number
): number | LoanCalculation {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, field, error: `Enter ${label.toLowerCase()}.` };
  }
  if (!INT_PATTERN.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a whole number.` };
  }
  const value = Number(trimmed);
  if (!Number.isSafeInteger(value) || value < min || value > max) {
    return { ok: false, field, error: `${label} must be between ${min} and ${max}.` };
  }
  return value;
}

function computeEffectiveAnnualRate(nominalRate: number, compounding: CompoundingFrequency): number {
  if (nominalRate === 0) return 0;
  if (compounding === "continuously") {
    return Math.exp(nominalRate) - 1;
  }
  const c = COMPOUNDING_PERIODS[compounding];
  return Math.pow(1 + nominalRate / c, c) - 1;
}

export function calculateLoan(input: LoanCalculatorInput): LoanCalculation {
  const termYears = parseInteger(input.termYears, "termYears", "Loan term years", 0, 100);
  if (typeof termYears !== "number") return termYears;

  const termMonths = parseInteger(input.termMonths, "termMonths", "Loan term months", 0, 1199);
  if (typeof termMonths !== "number") return termMonths;

  const totalTermMonths = termYears * 12 + termMonths;
  if (totalTermMonths < 1 || totalTermMonths > 1200) {
    return {
      ok: false,
      field: termYears === 0 ? "termMonths" : "termYears",
      error: "Total loan term must be between 1 month and 100 years (1,200 months).",
    };
  }

  const interestRate = parseDecimal(input.interestRate, "interestRate", "Interest rate", 0, 100);
  if (typeof interestRate !== "number") return interestRate;

  const nominalRate = interestRate / 100;
  const totalYears = totalTermMonths / 12;
  const effectiveAnnualRate = computeEffectiveAnnualRate(nominalRate, input.compounding);

  if (input.mode === "deferred") {
    const loanAmount = parseDecimal(input.loanAmount, "loanAmount", "Loan amount", 0, MAX_AMOUNT);
    if (typeof loanAmount !== "number") return loanAmount;
    if (loanAmount <= 0) {
      return { ok: false, field: "loanAmount", error: "Loan amount must be greater than $0." };
    }

    const growthFactor =
      input.compounding === "continuously"
        ? Math.exp(nominalRate * totalYears)
        : Math.pow(
            1 + nominalRate / COMPOUNDING_PERIODS[input.compounding],
            COMPOUNDING_PERIODS[input.compounding] * totalYears
          );

    const amountDueAtMaturity = loanAmount * growthFactor;
    return {
      ok: true,
      result: {
        mode: "deferred",
        loanAmount,
        totalTermMonths,
        amountDueAtMaturity,
        totalInterest: amountDueAtMaturity - loanAmount,
        effectiveAnnualRate,
      },
    };
  }

  if (input.mode === "bond") {
    const dueAmount = parseDecimal(input.dueAmount, "dueAmount", "Predetermined amount due", 0, MAX_AMOUNT);
    if (typeof dueAmount !== "number") return dueAmount;
    if (dueAmount <= 0) {
      return { ok: false, field: "dueAmount", error: "Predetermined amount due must be greater than $0." };
    }

    const discountFactor =
      input.compounding === "continuously"
        ? Math.exp(nominalRate * totalYears)
        : Math.pow(
            1 + nominalRate / COMPOUNDING_PERIODS[input.compounding],
            COMPOUNDING_PERIODS[input.compounding] * totalYears
          );

    const presentValue = dueAmount / discountFactor;
    return {
      ok: true,
      result: {
        mode: "bond",
        dueAmount,
        totalTermMonths,
        presentValue,
        totalInterest: dueAmount - presentValue,
        effectiveAnnualRate,
      },
    };
  }

  // Amortized mode
  const loanAmount = parseDecimal(input.loanAmount, "loanAmount", "Loan amount", 0, MAX_AMOUNT);
  if (typeof loanAmount !== "number") return loanAmount;
  if (loanAmount <= 0) {
    return { ok: false, field: "loanAmount", error: "Loan amount must be greater than $0." };
  }

  const paymentsPerYear = PAYBACK_PERIODS[input.payback];
  const totalPaymentsCount = Math.max(1, Math.round(totalYears * paymentsPerYear));

  let periodicRate = 0;
  if (nominalRate > 0) {
    if (
      input.compounding !== "continuously" &&
      COMPOUNDING_PERIODS[input.compounding] === paymentsPerYear
    ) {
      periodicRate = nominalRate / paymentsPerYear;
    } else {
      periodicRate = Math.pow(1 + effectiveAnnualRate, 1 / paymentsPerYear) - 1;
    }
  }

  const periodicPayment =
    periodicRate === 0
      ? loanAmount / totalPaymentsCount
      : (loanAmount * (periodicRate * Math.pow(1 + periodicRate, totalPaymentsCount))) /
        (Math.pow(1 + periodicRate, totalPaymentsCount) - 1);

  const periodicSchedule: LoanScheduleRow[] = [];
  const annualSchedule: LoanAnnualScheduleRow[] = [];
  let balance = loanAmount;
  let totalInterest = 0;
  let totalPayments = 0;

  let yearPayment = 0;
  let yearPrincipal = 0;
  let yearInterest = 0;

  for (let p = 1; p <= totalPaymentsCount; p++) {
    const interest = balance * periodicRate;
    const principal = Math.min(balance, periodicPayment - interest);
    const actualPayment = principal + interest;
    balance = Math.max(0, balance - principal);

    totalInterest += interest;
    totalPayments += actualPayment;

    if (periodicSchedule.length < 1200) {
      periodicSchedule.push({
        period: p,
        payment: actualPayment,
        principal,
        interest,
        endingBalance: balance,
      });
    }

    yearPayment += actualPayment;
    yearPrincipal += principal;
    yearInterest += interest;

    if (p % paymentsPerYear === 0 || p === totalPaymentsCount) {
      const year = Math.ceil(p / paymentsPerYear);
      annualSchedule.push({
        year,
        payment: yearPayment,
        principal: yearPrincipal,
        interest: yearInterest,
        endingBalance: balance,
      });
      yearPayment = 0;
      yearPrincipal = 0;
      yearInterest = 0;
    }
  }

  return {
    ok: true,
    result: {
      mode: "amortized",
      loanAmount,
      totalTermMonths,
      totalPaymentsCount,
      paymentsPerYear,
      periodicPayment,
      totalPayments,
      totalInterest,
      effectiveAnnualRate,
      periodicRate,
      annualSchedule,
      periodicSchedule,
    },
  };
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}
