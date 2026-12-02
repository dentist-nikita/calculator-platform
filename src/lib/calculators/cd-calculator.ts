export type CdCompounding =
  | "annually"
  | "semiannually"
  | "quarterly"
  | "monthly"
  | "daily"
  | "continuously";

export type CdInput = {
  initialDeposit: string;
  interestRate: string;
  compounding: CdCompounding;
  years: string;
  months: string;
  marginalTaxRate: string;
};

export type CdField = keyof CdInput;

export type CdScheduleRow = {
  periodLabel: string;
  startingBalance: number;
  interestEarned: number;
  taxPaid: number;
  endingBalance: number;
};

export type CdResult = {
  initialDeposit: number;
  interestRate: number;
  compounding: CdCompounding;
  totalYears: number;
  totalMonths: number;
  apy: number;
  endingBalancePreTax: number;
  totalInterestPreTax: number;
  estimatedTax: number;
  afterTaxInterest: number;
  afterTaxEndingBalance: number;
  marginalTaxRate: number;
  schedule: CdScheduleRow[];
};

export type CdCalculation =
  | { ok: true; result: CdResult }
  | { ok: false; field: CdField; error: string };

const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INTEGER_PATTERN = /^\d+$/;

const COMPOUNDING_PERIODS: Record<Exclude<CdCompounding, "continuously">, number> = {
  annually: 1,
  semiannually: 2,
  quarterly: 4,
  monthly: 12,
  daily: 365,
};

function parseDecimal(
  raw: string,
  field: CdField,
  label: string,
  min: number,
  max: number,
  allowZero = true
): { ok: true; value: number } | { ok: false; field: CdField; error: string } {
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
  field: CdField,
  label: string,
  min: number,
  max: number,
  allowEmptyZero = false
): { ok: true; value: number } | { ok: false; field: CdField; error: string } {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (trimmed === "") {
    if (allowEmptyZero && min === 0) return { ok: true, value: 0 };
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

function growthFactor(rateDecimal: number, compounding: CdCompounding, years: number): number {
  if (rateDecimal === 0 || years === 0) return 1;
  if (compounding === "continuously") {
    return Math.exp(rateDecimal * years);
  }
  const n = COMPOUNDING_PERIODS[compounding];
  return Math.pow(1 + rateDecimal / n, n * years);
}

export function calculateCd(input: CdInput): CdCalculation {
  const depositParsed = parseDecimal(input.initialDeposit, "initialDeposit", "Initial deposit", 0, 100_000_000, false);
  if (!depositParsed.ok) return depositParsed;
  const initialDeposit = depositParsed.value;

  const rateParsed = parseDecimal(input.interestRate, "interestRate", "Interest rate", 0, 50, true);
  if (!rateParsed.ok) return rateParsed;
  const interestRate = rateParsed.value;
  const r = interestRate / 100;

  const yearsParsed = parseInteger(input.years, "years", "Deposit length (years)", 0, 50, true);
  if (!yearsParsed.ok) return yearsParsed;
  const years = yearsParsed.value;

  const monthsParsed = parseInteger(input.months, "months", "Deposit length (months)", 0, 11, true);
  if (!monthsParsed.ok) return monthsParsed;
  const months = monthsParsed.value;

  const totalMonths = years * 12 + months;
  if (totalMonths < 1) {
    return { ok: false, field: "months", error: "Total deposit term must be at least 1 month." };
  }

  const taxParsed = parseDecimal(input.marginalTaxRate, "marginalTaxRate", "Marginal tax rate", 0, 60, true);
  if (!taxParsed.ok) return taxParsed;
  const marginalTaxRate = taxParsed.value;
  const taxRate = marginalTaxRate / 100;

  const totalYears = totalMonths / 12;
  const apy = (growthFactor(r, input.compounding, 1) - 1) * 100;
  const endingBalancePreTax = initialDeposit * growthFactor(r, input.compounding, totalYears);
  const totalInterestPreTax = endingBalancePreTax - initialDeposit;
  const estimatedTax = totalInterestPreTax * taxRate;
  const afterTaxInterest = totalInterestPreTax - estimatedTax;
  const afterTaxEndingBalance = initialDeposit + afterTaxInterest;

  const schedule: CdScheduleRow[] = [];
  let currentBalance = initialDeposit;

  for (let y = 1; y <= years; y++) {
    const nextBalance = initialDeposit * growthFactor(r, input.compounding, y);
    const interestEarned = nextBalance - currentBalance;
    const taxPaid = interestEarned * taxRate;
    schedule.push({
      periodLabel: `Year ${y}`,
      startingBalance: currentBalance,
      interestEarned,
      taxPaid,
      endingBalance: nextBalance,
    });
    currentBalance = nextBalance;
  }

  if (months > 0) {
    const interestEarned = endingBalancePreTax - currentBalance;
    const taxPaid = interestEarned * taxRate;
    const label = years > 0 ? `Year ${years + 1} (${months} mo)` : `${months} mo`;
    schedule.push({
      periodLabel: label,
      startingBalance: currentBalance,
      interestEarned,
      taxPaid,
      endingBalance: endingBalancePreTax,
    });
  }

  return {
    ok: true,
    result: {
      initialDeposit,
      interestRate,
      compounding: input.compounding,
      totalYears,
      totalMonths,
      apy,
      endingBalancePreTax,
      totalInterestPreTax,
      estimatedTax,
      afterTaxInterest,
      afterTaxEndingBalance,
      marginalTaxRate,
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
