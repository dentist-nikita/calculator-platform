export type RefinanceLoanMode = "remaining-balance" | "original-loan";

export type RefinanceInput = {
  mode: RefinanceLoanMode;
  remainingBalance: string;
  currentMonthlyPayment: string;
  originalLoanAmount: string;
  originalTermYears: string;
  remainingYears: string;
  remainingMonths: string;
  currentInterestRate: string;
  newTermYears: string;
  newInterestRate: string;
  points: string;
  closingCosts: string;
  cashOut: string;
};

export type RefinanceResult = {
  mode: RefinanceLoanMode;
  remainingBalance: number;
  currentMonthlyPayment: number;
  currentRemainingMonths: number;
  currentTotalPayments: number;
  currentTotalInterest: number;
  newLoanAmount: number;
  newMonthlyPayment: number;
  newTermMonths: number;
  newTotalPayments: number;
  newTotalInterest: number;
  pointsCost: number;
  closingCosts: number;
  totalUpfrontCosts: number;
  cashOut: number;
  monthlySavings: number;
  breakEvenMonths: number | null;
  lifetimeSavings: number;
  newAprPercent: number;
};

export type RefinanceField = keyof RefinanceInput;

export type RefinanceCalculation =
  | { ok: true; result: RefinanceResult }
  | { ok: false; field: RefinanceField; error: string };

const MAX_AMOUNT = 100_000_000;
const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INT_PATTERN = /^\d+$/;

function parseDecimal(
  raw: string,
  field: RefinanceField,
  label: string,
  max: number,
  allowEmptyZero = false
): number | RefinanceCalculation {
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
    return { ok: false, field, error: `${label} cannot exceed ${new Intl.NumberFormat("en-US").format(max)}.` };
  }
  return value;
}

function parseInteger(
  raw: string,
  field: RefinanceField,
  label: string,
  min: number,
  max: number
): number | RefinanceCalculation {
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

function computeMonthlyPayment(principal: number, monthlyRate: number, months: number): number {
  if (monthlyRate === 0) return principal / months;
  const factor = Math.pow(1 + monthlyRate, months);
  return (principal * (monthlyRate * factor)) / (factor - 1);
}

/**
 * Estimates effective APR (Regulation Z style) via bisection given net amount financed
 * (newLoanAmount - totalUpfrontCosts) and the scheduled monthly payment over newTermMonths.
 */
function computeEffectiveApr(
  netAmountFinanced: number,
  monthlyPayment: number,
  months: number,
  fallbackRatePercent: number
): number {
  if (netAmountFinanced <= 0 || monthlyPayment <= 0 || months <= 0) return fallbackRatePercent;
  if (monthlyPayment * months <= netAmountFinanced) return 0;

  let low = 0;
  let high = 1; // 100% monthly rate = 1200% APR upper bound
  for (let i = 0; i < 60; i++) {
    const mid = (low + high) / 2;
    const pv =
      mid === 0
        ? monthlyPayment * months
        : monthlyPayment * ((1 - Math.pow(1 + mid, -months)) / mid);
    if (pv > netAmountFinanced) {
      low = mid;
    } else {
      high = mid;
    }
  }
  return ((low + high) / 2) * 12 * 100;
}

export function formatCurrency(value: number): string {
  const abs = Math.abs(value);
  const formatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(abs);
  return value < -0.005 ? `-${formatted}` : formatted;
}

export function calculateRefinance(input: RefinanceInput): RefinanceCalculation {
  const currentRate = parseDecimal(input.currentInterestRate, "currentInterestRate", "Current interest rate", 100);
  if (typeof currentRate !== "number") return currentRate;

  const newTermYears = parseInteger(input.newTermYears, "newTermYears", "New loan term", 1, 50);
  if (typeof newTermYears !== "number") return newTermYears;

  const newRate = parseDecimal(input.newInterestRate, "newInterestRate", "New interest rate", 100);
  if (typeof newRate !== "number") return newRate;

  const points = parseDecimal(input.points, "points", "Points", 10, true);
  if (typeof points !== "number") return points;

  const closingCosts = parseDecimal(input.closingCosts, "closingCosts", "Closing costs and fees", 10_000_000, true);
  if (typeof closingCosts !== "number") return closingCosts;

  const cashOut = parseDecimal(input.cashOut, "cashOut", "Cash-out amount", MAX_AMOUNT, true);
  if (typeof cashOut !== "number") return cashOut;

  const r1 = currentRate / 100 / 12;
  let remainingBalance = 0;
  let currentMonthlyPayment = 0;
  let currentRemainingMonths = 0;

  if (input.mode === "remaining-balance") {
    const rb = parseDecimal(input.remainingBalance, "remainingBalance", "Remaining balance", MAX_AMOUNT);
    if (typeof rb !== "number") return rb;
    if (rb <= 0) {
      return { ok: false, field: "remainingBalance", error: "Remaining balance must be greater than $0." };
    }

    const cmp = parseDecimal(input.currentMonthlyPayment, "currentMonthlyPayment", "Current monthly payment", 10_000_000);
    if (typeof cmp !== "number") return cmp;
    if (cmp <= 0) {
      return { ok: false, field: "currentMonthlyPayment", error: "Current monthly payment must be greater than $0." };
    }

    const minInterestPayment = rb * r1;
    if (r1 > 0 && cmp <= minInterestPayment) {
      return {
        ok: false,
        field: "currentMonthlyPayment",
        error: `Monthly payment must exceed monthly interest (${formatCurrency(minInterestPayment)}) to pay off the balance.`,
      };
    }

    remainingBalance = rb;
    currentMonthlyPayment = cmp;
    currentRemainingMonths =
      r1 === 0 ? rb / cmp : -Math.log(1 - (rb * r1) / cmp) / Math.log(1 + r1);
  } else {
    const origAmount = parseDecimal(input.originalLoanAmount, "originalLoanAmount", "Original loan amount", MAX_AMOUNT);
    if (typeof origAmount !== "number") return origAmount;
    if (origAmount <= 0) {
      return { ok: false, field: "originalLoanAmount", error: "Original loan amount must be greater than $0." };
    }

    const origTermYears = parseInteger(input.originalTermYears, "originalTermYears", "Original loan term", 1, 50);
    if (typeof origTermYears !== "number") return origTermYears;

    const remYears = parseInteger(input.remainingYears, "remainingYears", "Remaining years", 0, 50);
    if (typeof remYears !== "number") return remYears;

    const remMonths = parseInteger(input.remainingMonths, "remainingMonths", "Remaining months", 0, 599);
    if (typeof remMonths !== "number") return remMonths;

    const totalRemMonths = remYears * 12 + remMonths;
    const origTotalMonths = origTermYears * 12;
    if (totalRemMonths < 1) {
      return { ok: false, field: "remainingMonths", error: "Remaining time must be at least 1 month." };
    }
    if (totalRemMonths > origTotalMonths) {
      return {
        ok: false,
        field: "remainingYears",
        error: `Remaining time (${totalRemMonths} mo) cannot exceed the original ${origTotalMonths}-month term.`,
      };
    }

    currentMonthlyPayment = computeMonthlyPayment(origAmount, r1, origTotalMonths);
    currentRemainingMonths = totalRemMonths;
    remainingBalance =
      r1 === 0
        ? currentMonthlyPayment * totalRemMonths
        : currentMonthlyPayment * ((1 - Math.pow(1 + r1, -totalRemMonths)) / r1);
  }

  const currentTotalPayments = currentMonthlyPayment * currentRemainingMonths;
  const currentTotalInterest = Math.max(0, currentTotalPayments - remainingBalance);

  const newLoanAmount = remainingBalance + cashOut;
  const newTermMonths = newTermYears * 12;
  const r2 = newRate / 100 / 12;
  const newMonthlyPayment = computeMonthlyPayment(newLoanAmount, r2, newTermMonths);
  const newTotalPayments = newMonthlyPayment * newTermMonths;
  const newTotalInterest = Math.max(0, newTotalPayments - newLoanAmount);

  const pointsCost = newLoanAmount * (points / 100);
  const totalUpfrontCosts = pointsCost + closingCosts;

  if (totalUpfrontCosts >= newLoanAmount) {
    return {
      ok: false,
      field: "closingCosts",
      error: "Total upfront points and closing costs must be less than the new loan amount.",
    };
  }

  const monthlySavings = currentMonthlyPayment - newMonthlyPayment;
  const breakEvenMonths =
    monthlySavings > 0.005 ? totalUpfrontCosts / monthlySavings : null;
  const lifetimeSavings = currentTotalInterest - newTotalInterest - totalUpfrontCosts;
  const newAprPercent = computeEffectiveApr(
    newLoanAmount - totalUpfrontCosts,
    newMonthlyPayment,
    newTermMonths,
    newRate
  );

  return {
    ok: true,
    result: {
      mode: input.mode,
      remainingBalance,
      currentMonthlyPayment,
      currentRemainingMonths,
      currentTotalPayments,
      currentTotalInterest,
      newLoanAmount,
      newMonthlyPayment,
      newTermMonths,
      newTotalPayments,
      newTotalInterest,
      pointsCost,
      closingCosts,
      totalUpfrontCosts,
      cashOut,
      monthlySavings,
      breakEvenMonths,
      lifetimeSavings,
      newAprPercent,
    },
  };
}
