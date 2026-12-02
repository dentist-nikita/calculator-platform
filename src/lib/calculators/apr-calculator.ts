export type AprMode = "general" | "mortgage";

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

export type AprCalculatorInput = {
  mode: AprMode;
  // General APR fields
  loanAmount: string;
  termYears: string;
  termMonths: string;
  interestRate: string;
  compounding: CompoundingFrequency;
  payback: PaybackFrequency;
  loanedFees: string;
  upfrontFees: string;
  // Mortgage APR fields
  houseValue: string;
  downPaymentPercent: string;
  mortgageTermYears: string;
  mortgageInterestRate: string;
  loanFees: string;
  points: string;
  pmiAnnual: string;
};

export type AprField = keyof AprCalculatorInput;

export type AprCalculatorResult = {
  mode: AprMode;
  realAprPercent: number;
  nominalRatePercent: number;
  loanAmount: number;
  netAmountFinanced: number;
  totalFinancedAmount: number;
  periodicPayment: number;
  paymentsPerYear: number;
  totalPaymentsCount: number;
  totalPayments: number;
  totalInterestAndFees: number;
  upfrontCharges: number;
  loanedFees: number;
};

export type AprCalculation =
  | { ok: true; result: AprCalculatorResult }
  | { ok: false; field: AprField; error: string };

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

function parseDecimal(
  raw: string,
  field: AprField,
  label: string,
  min: number,
  max: number,
  strictMin = false
): number | AprCalculation {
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
    return {
      ok: false,
      field,
      error: `${label} cannot exceed ${new Intl.NumberFormat("en-US").format(max)}.`,
    };
  }
  return value;
}

function parseInteger(
  raw: string,
  field: AprField,
  label: string,
  min: number,
  max: number
): number | AprCalculation {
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

function computeAmortizedPayment(principal: number, periodicRate: number, totalPeriods: number): number {
  if (periodicRate === 0) {
    return principal / totalPeriods;
  }
  const factor = Math.pow(1 + periodicRate, totalPeriods);
  return (principal * (periodicRate * factor)) / (factor - 1);
}

/**
 * Solves for the Regulation Z / Truth in Lending actuarial APR using
 * Newton-Raphson safeguarded with bisection fallback.
 */
function solveActuarialAprPercent(
  netProceeds: number,
  payment: number,
  totalPeriods: number,
  periodsPerYear: number
): number {
  const totalPaid = payment * totalPeriods;
  if (Math.abs(totalPaid - netProceeds) < 1e-9 || totalPaid <= netProceeds) {
    return 0;
  }

  const pvAtRate = (r: number): number => {
    if (r === 0) return payment * totalPeriods;
    return (payment * (1 - Math.pow(1 + r, -totalPeriods))) / r;
  };

  const dPvDr = (r: number): number => {
    const onePlusR = 1 + r;
    const powNegN = Math.pow(onePlusR, -totalPeriods);
    return (
      (payment * (totalPeriods * r * Math.pow(onePlusR, -totalPeriods - 1) - (1 - powNegN))) /
      (r * r)
    );
  };

  let lo = 0;
  let hi = 2.0; // up to 200% per period
  while (pvAtRate(hi) > netProceeds && hi < 64) {
    hi *= 2;
  }

  let guess = Math.min(Math.max(0.05 / periodsPerYear, 1e-6), hi * 0.5);

  for (let iter = 0; iter < 100; iter++) {
    const f = pvAtRate(guess) - netProceeds;
    if (Math.abs(f) < 1e-10) break;

    if (f > 0) {
      lo = Math.max(lo, guess);
    } else {
      hi = Math.min(hi, guess);
    }

    const df = dPvDr(guess);
    let next = Number.isFinite(df) && Math.abs(df) > 1e-12 ? guess - f / df : (lo + hi) / 2;
    if (!Number.isFinite(next) || next <= lo || next >= hi) {
      next = (lo + hi) / 2;
    }

    if (Math.abs(next - guess) < 1e-12) {
      guess = next;
      break;
    }
    guess = next;
  }

  return guess * periodsPerYear * 100;
}

/**
 * Formats a numeric USD amount for `en-US` display.
 */
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

/**
 * Calculates the effective APR (Truth in Lending actuarial rate) for either
 * a general installment loan or a mortgage with points, closing fees, and PMI.
 */
export function calculateApr(input: AprCalculatorInput): AprCalculation {
  if (input.mode === "general") {
    const loanAmount = parseDecimal(input.loanAmount, "loanAmount", "Loan amount", 0, MAX_AMOUNT, true);
    if (typeof loanAmount !== "number") return loanAmount;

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

    const interestRate = parseDecimal(input.interestRate, "interestRate", "Interest rate", 0, 100, false);
    if (typeof interestRate !== "number") return interestRate;

    const loanedFees = parseDecimal(input.loanedFees, "loanedFees", "Loaned fees", 0, MAX_AMOUNT, false);
    if (typeof loanedFees !== "number") return loanedFees;

    const upfrontFees = parseDecimal(input.upfrontFees, "upfrontFees", "Upfront fees", 0, MAX_AMOUNT, false);
    if (typeof upfrontFees !== "number") return upfrontFees;

    if (upfrontFees >= loanAmount) {
      return {
        ok: false,
        field: "upfrontFees",
        error: "Upfront fees must be less than the loan amount so net amount financed is positive.",
      };
    }

    const nominalRate = interestRate / 100;
    const effectiveAnnualRate = computeEffectiveAnnualRate(nominalRate, input.compounding);
    const paymentsPerYear = PAYBACK_PERIODS[input.payback];
    const totalPaymentsCount = Math.max(1, Math.round((totalTermMonths / 12) * paymentsPerYear));
    const periodicRate =
      effectiveAnnualRate === 0 ? 0 : Math.pow(1 + effectiveAnnualRate, 1 / paymentsPerYear) - 1;

    const totalFinancedAmount = loanAmount + loanedFees;
    const periodicPayment = computeAmortizedPayment(
      totalFinancedAmount,
      periodicRate,
      totalPaymentsCount
    );
    const netAmountFinanced = loanAmount - upfrontFees;
    const realAprPercent = solveActuarialAprPercent(
      netAmountFinanced,
      periodicPayment,
      totalPaymentsCount,
      paymentsPerYear
    );

    const totalPayments = periodicPayment * totalPaymentsCount;
    const totalInterestAndFees = totalPayments - netAmountFinanced;

    return {
      ok: true,
      result: {
        mode: "general",
        realAprPercent,
        nominalRatePercent: interestRate,
        loanAmount,
        netAmountFinanced,
        totalFinancedAmount,
        periodicPayment,
        paymentsPerYear,
        totalPaymentsCount,
        totalPayments,
        totalInterestAndFees,
        upfrontCharges: upfrontFees,
        loanedFees,
      },
    };
  }

  // Mortgage APR mode
  const houseValue = parseDecimal(input.houseValue, "houseValue", "Home price", 0, MAX_AMOUNT, true);
  if (typeof houseValue !== "number") return houseValue;

  const downPaymentPercent = parseDecimal(
    input.downPaymentPercent,
    "downPaymentPercent",
    "Down payment",
    0,
    100,
    false
  );
  if (typeof downPaymentPercent !== "number") return downPaymentPercent;
  if (downPaymentPercent >= 100) {
    return {
      ok: false,
      field: "downPaymentPercent",
      error: "Down payment must be less than 100%.",
    };
  }

  const mortgageTermYears = parseInteger(
    input.mortgageTermYears,
    "mortgageTermYears",
    "Loan term",
    1,
    50
  );
  if (typeof mortgageTermYears !== "number") return mortgageTermYears;

  const mortgageInterestRate = parseDecimal(
    input.mortgageInterestRate,
    "mortgageInterestRate",
    "Interest rate",
    0,
    100,
    false
  );
  if (typeof mortgageInterestRate !== "number") return mortgageInterestRate;

  const loanFees = parseDecimal(input.loanFees, "loanFees", "Loan fees", 0, MAX_AMOUNT, false);
  if (typeof loanFees !== "number") return loanFees;

  const points = parseDecimal(input.points, "points", "Discount points", 0, 20, false);
  if (typeof points !== "number") return points;

  const pmiAnnual = parseDecimal(input.pmiAnnual, "pmiAnnual", "Annual PMI", 0, 1_000_000, false);
  if (typeof pmiAnnual !== "number") return pmiAnnual;

  const loanAmount = houseValue * (1 - downPaymentPercent / 100);
  const pointsCost = loanAmount * (points / 100);
  const upfrontCharges = loanFees + pointsCost;

  if (upfrontCharges >= loanAmount) {
    return {
      ok: false,
      field: "loanFees",
      error: "Total loan fees and points must be less than the mortgage loan amount.",
    };
  }

  const totalPaymentsCount = mortgageTermYears * 12;
  const monthlyRate = mortgageInterestRate / 100 / 12;
  const piPayment = computeAmortizedPayment(loanAmount, monthlyRate, totalPaymentsCount);
  const periodicPayment = piPayment + pmiAnnual / 12;
  const netAmountFinanced = loanAmount - upfrontCharges;

  const realAprPercent = solveActuarialAprPercent(
    netAmountFinanced,
    periodicPayment,
    totalPaymentsCount,
    12
  );

  const totalPayments = periodicPayment * totalPaymentsCount;
  const totalInterestAndFees = totalPayments - netAmountFinanced;

  return {
    ok: true,
    result: {
      mode: "mortgage",
      realAprPercent,
      nominalRatePercent: mortgageInterestRate,
      loanAmount,
      netAmountFinanced,
      totalFinancedAmount: loanAmount,
      periodicPayment,
      paymentsPerYear: 12,
      totalPaymentsCount,
      totalPayments,
      totalInterestAndFees,
      upfrontCharges,
      loanedFees: 0,
    },
  };
}
