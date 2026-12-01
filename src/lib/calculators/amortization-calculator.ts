export type AmortizationInput = {
  loanAmount: string;
  loanTermYears: string;
  loanTermMonths: string;
  interestRate: string;
  extraMonthly: string;
  extraYearly: string;
  extraOneTime: string;
};

export type AmortizationMonthlyRow = {
  month: number;
  year: number;
  principal: number;
  interest: number;
  extraPrincipal: number;
  endingBalance: number;
};

export type AmortizationAnnualRow = {
  year: number;
  principal: number;
  interest: number;
  extraPrincipal: number;
  endingBalance: number;
};

export type AmortizationResult = {
  loanAmount: number;
  totalTermMonths: number;
  monthlyPayment: number;
  payoffMonths: number;
  monthsSaved: number;
  totalInterest: number;
  baselineTotalInterest: number;
  interestSaved: number;
  totalPaid: number;
  annualSchedule: AmortizationAnnualRow[];
  monthlySchedule: AmortizationMonthlyRow[];
};

export type AmortizationField = keyof AmortizationInput;

export type AmortizationCalculation =
  | { ok: true; result: AmortizationResult }
  | { ok: false; field: AmortizationField; error: string };

const MAX_AMOUNT = 100_000_000;
const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INT_PATTERN = /^\d+$/;

function parseDecimal(
  raw: string,
  field: AmortizationField,
  label: string,
  max: number,
  allowEmptyZero = false
): number | AmortizationCalculation {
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
  field: AmortizationField,
  label: string,
  min: number,
  max: number
): number | AmortizationCalculation {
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

function computeMonthlyPayment(principal: number, monthlyRate: number, totalMonths: number): number {
  if (monthlyRate === 0) return principal / totalMonths;
  const factor = Math.pow(1 + monthlyRate, totalMonths);
  return (principal * (monthlyRate * factor)) / (factor - 1);
}

export function calculateAmortization(input: AmortizationInput): AmortizationCalculation {
  const loanAmount = parseDecimal(input.loanAmount, "loanAmount", "Loan amount", MAX_AMOUNT);
  if (typeof loanAmount !== "number") return loanAmount;
  if (loanAmount <= 0) {
    return { ok: false, field: "loanAmount", error: "Loan amount must be greater than $0." };
  }

  const loanTermYears = parseInteger(input.loanTermYears, "loanTermYears", "Loan term years", 0, 50);
  if (typeof loanTermYears !== "number") return loanTermYears;

  const loanTermMonths = parseInteger(input.loanTermMonths, "loanTermMonths", "Loan term months", 0, 599);
  if (typeof loanTermMonths !== "number") return loanTermMonths;

  const totalTermMonths = loanTermYears * 12 + loanTermMonths;
  if (totalTermMonths < 1 || totalTermMonths > 600) {
    return {
      ok: false,
      field: loanTermYears === 0 ? "loanTermMonths" : "loanTermYears",
      error: "Total loan term must be between 1 month and 50 years (600 months).",
    };
  }

  const interestRate = parseDecimal(input.interestRate, "interestRate", "Interest rate", 100);
  if (typeof interestRate !== "number") return interestRate;

  const extraMonthly = parseDecimal(input.extraMonthly, "extraMonthly", "Extra monthly payment", MAX_AMOUNT, true);
  if (typeof extraMonthly !== "number") return extraMonthly;

  const extraYearly = parseDecimal(input.extraYearly, "extraYearly", "Extra yearly payment", MAX_AMOUNT, true);
  if (typeof extraYearly !== "number") return extraYearly;

  const extraOneTime = parseDecimal(input.extraOneTime, "extraOneTime", "One-time extra payment", MAX_AMOUNT, true);
  if (typeof extraOneTime !== "number") return extraOneTime;

  const monthlyRate = interestRate / 100 / 12;
  const monthlyPayment = computeMonthlyPayment(loanAmount, monthlyRate, totalTermMonths);

  // Baseline interest without extra payments
  let baselineBalance = loanAmount;
  let baselineTotalInterest = 0;
  for (let m = 1; m <= totalTermMonths && baselineBalance > 1e-8; m++) {
    const interest = baselineBalance * monthlyRate;
    const principalPaid = Math.min(baselineBalance, monthlyPayment - interest);
    baselineBalance = Math.max(0, baselineBalance - principalPaid);
    baselineTotalInterest += interest;
  }

  const monthlySchedule: AmortizationMonthlyRow[] = [];
  const annualSchedule: AmortizationAnnualRow[] = [];
  let balance = loanAmount;
  let totalInterest = 0;
  let totalPaid = 0;

  let yearPrincipal = 0;
  let yearInterest = 0;
  let yearExtra = 0;

  for (let m = 1; m <= totalTermMonths && balance > 1e-8; m++) {
    const year = Math.ceil(m / 12);
    const interest = balance * monthlyRate;
    const scheduledPrincipal = Math.min(balance, monthlyPayment - interest);
    const remainingAfterScheduled = Math.max(0, balance - scheduledPrincipal);

    const plannedExtra =
      extraMonthly + (m % 12 === 0 ? extraYearly : 0) + (m === 1 ? extraOneTime : 0);
    const extraPrincipal = Math.min(remainingAfterScheduled, plannedExtra);

    balance = Math.max(0, remainingAfterScheduled - extraPrincipal);
    totalInterest += interest;
    totalPaid += interest + scheduledPrincipal + extraPrincipal;

    monthlySchedule.push({
      month: m,
      year,
      principal: scheduledPrincipal,
      interest,
      extraPrincipal,
      endingBalance: balance,
    });

    yearPrincipal += scheduledPrincipal;
    yearInterest += interest;
    yearExtra += extraPrincipal;

    if (m % 12 === 0 || balance <= 1e-8 || m === totalTermMonths) {
      annualSchedule.push({
        year,
        principal: yearPrincipal,
        interest: yearInterest,
        extraPrincipal: yearExtra,
        endingBalance: balance,
      });
      yearPrincipal = 0;
      yearInterest = 0;
      yearExtra = 0;
    }
  }

  const payoffMonths = monthlySchedule.length;
  const monthsSaved = Math.max(0, totalTermMonths - payoffMonths);
  const interestSaved = Math.max(0, baselineTotalInterest - totalInterest);

  return {
    ok: true,
    result: {
      loanAmount,
      totalTermMonths,
      monthlyPayment,
      payoffMonths,
      monthsSaved,
      totalInterest,
      baselineTotalInterest,
      interestSaved,
      totalPaid,
      annualSchedule,
      monthlySchedule,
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
