export type InterestRateInput = {
  loanAmount: string;
  termYears: string;
  termMonths: string;
  monthlyPayment: string;
};

export type InterestRateField = keyof InterestRateInput;

export type InterestRateResult = {
  aprPercent: number;
  apyPercent: number;
  monthlyRatePercent: number;
  loanAmount: number;
  monthlyPayment: number;
  totalMonths: number;
  totalPayments: number;
  totalInterest: number;
};

export type InterestRateCalculation =
  | { ok: true; result: InterestRateResult }
  | { ok: false; field: InterestRateField; error: string };

const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INT_PATTERN = /^\d+$/;

function parsePositiveDecimal(
  raw: string,
  field: InterestRateField,
  label: string,
  max: number
): { ok: true; value: number } | { ok: false; field: InterestRateField; error: string } {
  const trimmed = raw.trim();
  if (trimmed === "") {
    return { ok: false, field, error: `Enter ${label}.` };
  }
  if (!DECIMAL_PATTERN.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a positive number.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value) || value <= 0 || value > max) {
    return {
      ok: false,
      field,
      error: `${label} must be greater than 0 and at most ${max.toLocaleString("en-US")}.`,
    };
  }
  return { ok: true, value };
}

function parseNonNegativeInt(
  raw: string,
  field: InterestRateField,
  label: string,
  max: number
): { ok: true; value: number } | { ok: false; field: InterestRateField; error: string } {
  const trimmed = raw.trim();
  if (trimmed === "") {
    return { ok: true, value: 0 };
  }
  if (!INT_PATTERN.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a whole number.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value) || value < 0 || value > max) {
    return {
      ok: false,
      field,
      error: `${label} must be between 0 and ${max.toLocaleString("en-US")}.`,
    };
  }
  return { ok: true, value };
}

function pvOfAnnuity(monthlyPayment: number, r: number, months: number): number {
  if (r === 0) return monthlyPayment * months;
  return monthlyPayment * ((1 - Math.pow(1 + r, -months)) / r);
}

function solveMonthlyRate(loanAmount: number, monthlyPayment: number, months: number): number {
  // f(r) = PV(r) - loanAmount; strictly decreasing in r > 0
  let low = 0;
  let high = 1; // 1200% APR upper bound
  while (pvOfAnnuity(monthlyPayment, high, months) > loanAmount && high < 100) {
    high *= 2;
  }

  for (let iter = 0; iter < 120; iter++) {
    const mid = (low + high) / 2;
    const pv = pvOfAnnuity(monthlyPayment, mid, months);
    if (Math.abs(pv - loanAmount) < 1e-10 || Math.abs(high - low) < 1e-13) {
      return mid;
    }
    if (pv > loanAmount) {
      low = mid;
    } else {
      high = mid;
    }
  }
  return (low + high) / 2;
}

export function calculateInterestRate(input: InterestRateInput): InterestRateCalculation {
  const loanRes = parsePositiveDecimal(input.loanAmount, "loanAmount", "Loan amount", 100_000_000);
  if (!loanRes.ok) return loanRes;

  const yearsRes = parseNonNegativeInt(input.termYears, "termYears", "Loan term (years)", 100);
  if (!yearsRes.ok) return yearsRes;

  const monthsRes = parseNonNegativeInt(input.termMonths, "termMonths", "Loan term (months)", 1199);
  if (!monthsRes.ok) return monthsRes;

  const totalMonths = yearsRes.value * 12 + monthsRes.value;
  if (totalMonths < 1 || totalMonths > 1200) {
    return {
      ok: false,
      field: "termYears",
      error: "Total loan term must be between 1 month and 100 years (1,200 months).",
    };
  }

  const pmtRes = parsePositiveDecimal(input.monthlyPayment, "monthlyPayment", "Monthly payment", 100_000_000);
  if (!pmtRes.ok) return pmtRes;

  const loanAmount = loanRes.value;
  const monthlyPayment = pmtRes.value;
  const totalPayments = monthlyPayment * totalMonths;

  if (totalPayments + 1e-6 < loanAmount) {
    return {
      ok: false,
      field: "monthlyPayment",
      error: `Total payments (${formatCurrency(totalPayments)}) are less than the loan amount (${formatCurrency(loanAmount)}). Increase the monthly payment or loan term.`,
    };
  }

  const totalInterest = Math.max(0, totalPayments - loanAmount);
  const monthlyRate =
    Math.abs(totalPayments - loanAmount) < 1e-6
      ? 0
      : solveMonthlyRate(loanAmount, monthlyPayment, totalMonths);

  const aprPercent = monthlyRate * 12 * 100;
  const apyPercent = (Math.pow(1 + monthlyRate, 12) - 1) * 100;

  return {
    ok: true,
    result: {
      aprPercent,
      apyPercent,
      monthlyRatePercent: monthlyRate * 100,
      loanAmount,
      monthlyPayment,
      totalMonths,
      totalPayments,
      totalInterest,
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

export function formatRate(value: number, decimals = 3): string {
  return `${value.toFixed(decimals)}%`;
}
