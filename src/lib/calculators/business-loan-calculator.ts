export type CompoundingFrequency = "annually" | "semiannually" | "quarterly" | "monthly" | "daily";
export type PaybackFrequency = "annually" | "semiannually" | "quarterly" | "monthly" | "biweekly" | "weekly";

export type BusinessLoanInput = {
  loanAmount: string;
  interestRate: string;
  compounding: CompoundingFrequency;
  loanTermYears: string;
  loanTermMonths: string;
  paybackFrequency: PaybackFrequency;
  originationFeePct: string;
  documentationFee: string;
  otherFees: string;
};

export type BusinessLoanScheduleRow = {
  year: number;
  payment: number;
  principal: number;
  interest: number;
  endingBalance: number;
};

export type BusinessLoanResult = {
  loanAmount: number;
  periodicPayment: number;
  paymentsPerYear: number;
  totalPaymentsCount: number;
  totalLoanPayments: number;
  totalInterest: number;
  totalFees: number;
  netProceeds: number;
  totalCost: number;
  effectiveAprWithFees: number | null;
  annualSchedule: BusinessLoanScheduleRow[];
};

export type BusinessLoanField = keyof BusinessLoanInput;

export type BusinessLoanCalculation =
  | { ok: true; result: BusinessLoanResult }
  | { ok: false; field: BusinessLoanField; error: string };

const PERIODS_PER_YEAR: Record<CompoundingFrequency | PaybackFrequency, number> = {
  annually: 1,
  semiannually: 2,
  quarterly: 4,
  monthly: 12,
  biweekly: 26,
  weekly: 52,
  daily: 365,
};

const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INT_PATTERN = /^\d+$/;
const MAX_LOAN = 100_000_000;

function parseDecimal(
  raw: string,
  field: BusinessLoanField,
  label: string,
  max: number,
  allowEmptyZero = false
): number | BusinessLoanCalculation {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    if (allowEmptyZero) return 0;
    return { ok: false, field, error: `Enter ${label.toLowerCase()}.` };
  }
  if (!DECIMAL_PATTERN.test(trimmed)) {
    return { ok: false, field, error: `Enter a valid non-negative number for ${label.toLowerCase()}.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, field, error: `${label} must be a finite number.` };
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

function parseIntField(
  raw: string,
  field: BusinessLoanField,
  label: string,
  min: number,
  max: number,
  allowEmptyZero = false
): number | BusinessLoanCalculation {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    if (allowEmptyZero) return 0;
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

function solveEffectivePeriodicRate(netProceeds: number, payment: number, periods: number): number | null {
  if (netProceeds <= 0 || payment <= 0 || periods <= 0) return null;
  if (payment * periods <= netProceeds) return 0;
  let low = 0;
  let high = 1;
  while (high < 100) {
    const pv = payment * ((1 - Math.pow(1 + high, -periods)) / high);
    if (pv < netProceeds) break;
    high *= 2;
  }
  for (let i = 0; i < 80; i++) {
    const mid = (low + high) / 2;
    const pv = mid === 0 ? payment * periods : payment * ((1 - Math.pow(1 + mid, -periods)) / mid);
    if (pv > netProceeds) {
      low = mid;
    } else {
      high = mid;
    }
  }
  return (low + high) / 2;
}

export function calculateBusinessLoan(input: BusinessLoanInput): BusinessLoanCalculation {
  const loanAmount = parseDecimal(input.loanAmount, "loanAmount", "Loan amount", MAX_LOAN);
  if (typeof loanAmount !== "number") return loanAmount;
  if (loanAmount <= 0) {
    return { ok: false, field: "loanAmount", error: "Loan amount must be greater than $0." };
  }

  const interestRate = parseDecimal(input.interestRate, "interestRate", "Interest rate", 100);
  if (typeof interestRate !== "number") return interestRate;

  const termYears = parseIntField(input.loanTermYears, "loanTermYears", "Loan term years", 0, 50, true);
  if (typeof termYears !== "number") return termYears;

  const termMonths = parseIntField(input.loanTermMonths, "loanTermMonths", "Loan term months", 0, 11, true);
  if (typeof termMonths !== "number") return termMonths;

  const totalYears = termYears + termMonths / 12;
  if (totalYears <= 0) {
    return { ok: false, field: "loanTermYears", error: "Loan term must be greater than 0 months." };
  }

  const originationFeePct = parseDecimal(
    input.originationFeePct,
    "originationFeePct",
    "Origination fee",
    50,
    true
  );
  if (typeof originationFeePct !== "number") return originationFeePct;

  const documentationFee = parseDecimal(
    input.documentationFee,
    "documentationFee",
    "Documentation fee",
    MAX_LOAN,
    true
  );
  if (typeof documentationFee !== "number") return documentationFee;

  const otherFees = parseDecimal(input.otherFees, "otherFees", "Other fees", MAX_LOAN, true);
  if (typeof otherFees !== "number") return otherFees;

  const c = PERIODS_PER_YEAR[input.compounding];
  const p = PERIODS_PER_YEAR[input.paybackFrequency];
  const totalPaymentsCount = Math.max(1, Math.round(totalYears * p));

  const nominal = interestRate / 100;
  const rPay =
    nominal === 0 ? 0 : c === p ? nominal / p : Math.pow(1 + nominal / c, c / p) - 1;

  const periodicPayment =
    rPay === 0
      ? loanAmount / totalPaymentsCount
      : (loanAmount * rPay * Math.pow(1 + rPay, totalPaymentsCount)) /
        (Math.pow(1 + rPay, totalPaymentsCount) - 1);

  let balance = loanAmount;
  let totalLoanPayments = 0;
  let totalInterest = 0;
  const annualSchedule: BusinessLoanScheduleRow[] = [];

  let yearPayment = 0;
  let yearPrincipal = 0;
  let yearInterest = 0;

  for (let i = 1; i <= totalPaymentsCount; i++) {
    const interest = balance * rPay;
    const payment = i === totalPaymentsCount ? balance + interest : periodicPayment;
    const principal = payment - interest;
    balance = Math.max(0, balance - principal);

    totalLoanPayments += payment;
    totalInterest += interest;
    yearPayment += payment;
    yearPrincipal += principal;
    yearInterest += interest;

    if (i % p === 0 || i === totalPaymentsCount) {
      annualSchedule.push({
        year: Math.ceil(i / p),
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

  const totalFees = loanAmount * (originationFeePct / 100) + documentationFee + otherFees;
  const netProceeds = loanAmount - totalFees;
  const totalCost = totalLoanPayments + totalFees;

  const effPeriodic = solveEffectivePeriodicRate(netProceeds, periodicPayment, totalPaymentsCount);
  const effectiveAprWithFees = effPeriodic !== null ? effPeriodic * p * 100 : null;

  return {
    ok: true,
    result: {
      loanAmount,
      periodicPayment,
      paymentsPerYear: p,
      totalPaymentsCount,
      totalLoanPayments,
      totalInterest,
      totalFees,
      netProceeds,
      totalCost,
      effectiveAprWithFees,
      annualSchedule,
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
