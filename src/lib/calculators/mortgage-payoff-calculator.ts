export type PayoffInputMode = "known" | "unknown";
export type PayoffStrategy = "extra" | "biweekly" | "together" | "original";

export type MortgagePayoffInput = {
  inputMode: PayoffInputMode;
  payoffStrategy: PayoffStrategy;
  originalLoanAmount: string;
  originalTermYears: string;
  interestRate: string;
  remainingYears: string;
  remainingMonths: string;
  unpaidPrincipal: string;
  monthlyPayment: string;
  extraMonthly: string;
  extraAnnual: string;
  extraOneTime: string;
};

export type MortgagePayoffAnnualRow = {
  year: number;
  principalPaid: number;
  interestPaid: number;
  endingBalance: number;
};

export type MortgagePayoffResult = {
  inputMode: PayoffInputMode;
  payoffStrategy: PayoffStrategy;
  remainingPrincipal: number;
  scheduledMonthlyPayment: number;
  originalMonthsRemaining: number;
  newMonthsRemaining: number;
  monthsSaved: number;
  originalTotalInterest: number;
  newTotalInterest: number;
  interestSaved: number;
  originalTotalPayments: number;
  newTotalPayments: number;
  biweeklyPayment: number | null;
  schedule: MortgagePayoffAnnualRow[];
};

export type MortgagePayoffField = keyof MortgagePayoffInput;

export type MortgagePayoffCalculation =
  | { ok: true; result: MortgagePayoffResult }
  | { ok: false; field: MortgagePayoffField; error: string };

const MAX_AMOUNT = 100_000_000;
const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INT_PATTERN = /^\d+$/;

function parseDecimal(
  raw: string,
  field: MortgagePayoffField,
  label: string,
  max: number,
  allowEmptyZero = false
): number | MortgagePayoffCalculation {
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

function parseIntField(
  raw: string,
  field: MortgagePayoffField,
  label: string,
  min: number,
  max: number,
  allowEmptyZero = false
): number | MortgagePayoffCalculation {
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

function computeMonthlyPayment(principal: number, monthlyRate: number, months: number): number {
  if (monthlyRate === 0) return principal / months;
  const factor = Math.pow(1 + monthlyRate, months);
  return (principal * (monthlyRate * factor)) / (factor - 1);
}

function simulateMonthly(
  startingBalance: number,
  monthlyRate: number,
  basePayment: number,
  extraMonthly: number,
  extraAnnual: number,
  extraOneTime: number
): {
  months: number;
  totalInterest: number;
  totalPayments: number;
  schedule: MortgagePayoffAnnualRow[];
} {
  let balance = Math.max(0, startingBalance - extraOneTime);
  let totalInterest = 0;
  let totalPayments = Math.min(startingBalance, extraOneTime);
  let months = 0;
  const schedule: MortgagePayoffAnnualRow[] = [];

  if (balance <= 1e-6) {
    return { months: 0, totalInterest: 0, totalPayments, schedule };
  }

  let yearPrincipal = 0;
  let yearInterest = 0;
  const maxMonths = 1200;

  while (balance > 1e-6 && months < maxMonths) {
    months += 1;
    const interest = balance * monthlyRate;
    const annualBoost = months % 12 === 0 ? extraAnnual : 0;
    const plannedPayment = basePayment + extraMonthly + annualBoost;
    const actualPayment = Math.min(balance + interest, plannedPayment);
    const principal = actualPayment - interest;

    balance = Math.max(0, balance - principal);
    totalInterest += interest;
    totalPayments += actualPayment;
    yearPrincipal += principal;
    yearInterest += interest;

    if (months % 12 === 0 || balance <= 1e-6) {
      schedule.push({
        year: Math.ceil(months / 12),
        principalPaid: yearPrincipal,
        interestPaid: yearInterest,
        endingBalance: balance,
      });
      yearPrincipal = 0;
      yearInterest = 0;
    }
  }

  return { months, totalInterest, totalPayments, schedule };
}

function simulateBiweekly(
  startingBalance: number,
  annualRatePercent: number,
  baseMonthlyPayment: number
): {
  months: number;
  totalInterest: number;
  totalPayments: number;
  schedule: MortgagePayoffAnnualRow[];
} {
  const biweeklyRate = annualRatePercent / 100 / 26;
  const biweeklyPayment = baseMonthlyPayment / 2;
  let balance = startingBalance;
  let totalInterest = 0;
  let totalPayments = 0;
  let periods = 0;
  const schedule: MortgagePayoffAnnualRow[] = [];

  let yearPrincipal = 0;
  let yearInterest = 0;
  const maxPeriods = 2600;

  while (balance > 1e-6 && periods < maxPeriods) {
    periods += 1;
    const interest = balance * biweeklyRate;
    const actualPayment = Math.min(balance + interest, biweeklyPayment);
    const principal = actualPayment - interest;

    balance = Math.max(0, balance - principal);
    totalInterest += interest;
    totalPayments += actualPayment;
    yearPrincipal += principal;
    yearInterest += interest;

    if (periods % 26 === 0 || balance <= 1e-6) {
      schedule.push({
        year: Math.ceil(periods / 26),
        principalPaid: yearPrincipal,
        interestPaid: yearInterest,
        endingBalance: balance,
      });
      yearPrincipal = 0;
      yearInterest = 0;
    }
  }

  const months = Math.round((periods * 12) / 26);
  return { months, totalInterest, totalPayments, schedule };
}

export function calculateMortgagePayoff(input: MortgagePayoffInput): MortgagePayoffCalculation {
  const interestRate = parseDecimal(input.interestRate, "interestRate", "Interest rate", 100);
  if (typeof interestRate !== "number") return interestRate;
  const monthlyRate = interestRate / 100 / 12;

  const extraMonthly = parseDecimal(input.extraMonthly, "extraMonthly", "Extra monthly payment", MAX_AMOUNT, true);
  if (typeof extraMonthly !== "number") return extraMonthly;

  const extraAnnual = parseDecimal(input.extraAnnual, "extraAnnual", "Extra annual payment", MAX_AMOUNT, true);
  if (typeof extraAnnual !== "number") return extraAnnual;

  const extraOneTime = parseDecimal(input.extraOneTime, "extraOneTime", "Extra one-time payment", MAX_AMOUNT, true);
  if (typeof extraOneTime !== "number") return extraOneTime;

  let remainingPrincipal = 0;
  let scheduledMonthlyPayment = 0;
  let originalMonthsRemaining = 0;

  if (input.inputMode === "known") {
    const originalLoanAmount = parseDecimal(
      input.originalLoanAmount,
      "originalLoanAmount",
      "Original loan amount",
      MAX_AMOUNT
    );
    if (typeof originalLoanAmount !== "number") return originalLoanAmount;
    if (originalLoanAmount <= 0) {
      return { ok: false, field: "originalLoanAmount", error: "Original loan amount must be greater than $0." };
    }

    const originalTermYears = parseIntField(input.originalTermYears, "originalTermYears", "Original loan term", 1, 50);
    if (typeof originalTermYears !== "number") return originalTermYears;

    const remainingYears = parseIntField(input.remainingYears, "remainingYears", "Remaining years", 0, 50, true);
    if (typeof remainingYears !== "number") return remainingYears;

    const remainingMonths = parseIntField(input.remainingMonths, "remainingMonths", "Remaining months", 0, 11, true);
    if (typeof remainingMonths !== "number") return remainingMonths;

    originalMonthsRemaining = remainingYears * 12 + remainingMonths;
    if (originalMonthsRemaining <= 0) {
      return { ok: false, field: "remainingYears", error: "Remaining term must be at least 1 month." };
    }
    const originalTotalMonths = originalTermYears * 12;
    if (originalMonthsRemaining > originalTotalMonths) {
      return {
        ok: false,
        field: "remainingYears",
        error: "Remaining term cannot exceed original loan term.",
      };
    }

    scheduledMonthlyPayment = computeMonthlyPayment(originalLoanAmount, monthlyRate, originalTotalMonths);
    if (monthlyRate === 0) {
      remainingPrincipal = scheduledMonthlyPayment * originalMonthsRemaining;
    } else {
      remainingPrincipal =
        scheduledMonthlyPayment * ((1 - Math.pow(1 + monthlyRate, -originalMonthsRemaining)) / monthlyRate);
    }
  } else {
    const unpaidPrincipal = parseDecimal(
      input.unpaidPrincipal,
      "unpaidPrincipal",
      "Unpaid principal balance",
      MAX_AMOUNT
    );
    if (typeof unpaidPrincipal !== "number") return unpaidPrincipal;
    if (unpaidPrincipal <= 0) {
      return { ok: false, field: "unpaidPrincipal", error: "Unpaid principal balance must be greater than $0." };
    }

    const monthlyPayment = parseDecimal(input.monthlyPayment, "monthlyPayment", "Monthly payment", MAX_AMOUNT);
    if (typeof monthlyPayment !== "number") return monthlyPayment;
    if (monthlyPayment <= 0) {
      return { ok: false, field: "monthlyPayment", error: "Monthly payment must be greater than $0." };
    }

    const minInterestPayment = unpaidPrincipal * monthlyRate;
    if (monthlyPayment <= minInterestPayment + 1e-6) {
      return {
        ok: false,
        field: "monthlyPayment",
        error: "Monthly payment must exceed monthly interest to pay off the loan.",
      };
    }

    remainingPrincipal = unpaidPrincipal;
    scheduledMonthlyPayment = monthlyPayment;
    const baseline = simulateMonthly(remainingPrincipal, monthlyRate, scheduledMonthlyPayment, 0, 0, 0);
    originalMonthsRemaining = baseline.months;
  }

  const originalSim = simulateMonthly(remainingPrincipal, monthlyRate, scheduledMonthlyPayment, 0, 0, 0);

  let newMonthsRemaining = originalSim.months;
  let newTotalInterest = originalSim.totalInterest;
  let newTotalPayments = originalSim.totalPayments;
  let schedule = originalSim.schedule;
  let biweeklyPayment: number | null = null;

  if (input.payoffStrategy === "together") {
    newMonthsRemaining = 0;
    newTotalInterest = 0;
    newTotalPayments = remainingPrincipal;
    schedule = [];
  } else if (input.payoffStrategy === "extra") {
    const extraSim = simulateMonthly(
      remainingPrincipal,
      monthlyRate,
      scheduledMonthlyPayment,
      extraMonthly,
      extraAnnual,
      extraOneTime
    );
    newMonthsRemaining = extraSim.months;
    newTotalInterest = extraSim.totalInterest;
    newTotalPayments = extraSim.totalPayments;
    schedule = extraSim.schedule;
  } else if (input.payoffStrategy === "biweekly") {
    biweeklyPayment = scheduledMonthlyPayment / 2;
    const biweeklySim = simulateBiweekly(remainingPrincipal, interestRate, scheduledMonthlyPayment);
    newMonthsRemaining = biweeklySim.months;
    newTotalInterest = biweeklySim.totalInterest;
    newTotalPayments = biweeklySim.totalPayments;
    schedule = biweeklySim.schedule;
  }

  const monthsSaved = Math.max(0, originalSim.months - newMonthsRemaining);
  const interestSaved = Math.max(0, originalSim.totalInterest - newTotalInterest);

  return {
    ok: true,
    result: {
      inputMode: input.inputMode,
      payoffStrategy: input.payoffStrategy,
      remainingPrincipal,
      scheduledMonthlyPayment,
      originalMonthsRemaining: originalSim.months,
      newMonthsRemaining,
      monthsSaved,
      originalTotalInterest: originalSim.totalInterest,
      newTotalInterest,
      interestSaved,
      originalTotalPayments: originalSim.totalPayments,
      newTotalPayments,
      biweeklyPayment,
      schedule,
    },
  };
}

export function formatMonthsAsYearsMonths(totalMonths: number): string {
  if (totalMonths <= 0) return "0 months (Paid off today)";
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  if (years === 0) return `${months} ${months === 1 ? "month" : "months"}`;
  if (months === 0) return `${years} ${years === 1 ? "year" : "years"}`;
  return `${years} ${years === 1 ? "year" : "years"}, ${months} ${months === 1 ? "month" : "months"}`;
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}
