export type StudentLoanMode = "simple" | "repayment" | "projection";

export type StudentLoanInput = {
  mode: StudentLoanMode;
  // Simple mode
  simpleBalance: string;
  simpleTermYears: string;
  simpleRate: string;
  // Repayment mode
  repayBalance: string;
  repayMonthlyPayment: string;
  repayRate: string;
  extraMonthly: string;
  extraYearly: string;
  extraOneTime: string;
  // Projection mode
  projCurrentBalance: string;
  projAnnualNewLoan: string;
  projYearsToGraduate: string;
  projGraceMonths: string;
  projTermYears: string;
  projRate: string;
  projPayInterestInSchool: boolean;
};

export type StudentLoanScheduleRow = {
  year: number;
  payment: number;
  principal: number;
  interest: number;
  endingBalance: number;
};

export type StudentLoanResult = {
  mode: StudentLoanMode;
  startingBalance: number;
  monthlyPayment: number;
  payoffMonths: number;
  totalPayments: number;
  totalInterest: number;
  // Repayment comparison
  baselineMonths?: number;
  baselineTotalInterest?: number;
  monthsSaved?: number;
  interestSaved?: number;
  // Projection extras
  inSchoolInterest?: number;
  graceInterest?: number;
  balanceAtRepayment?: number;
  annualSchedule: StudentLoanScheduleRow[];
};

export type StudentLoanField = keyof StudentLoanInput;

export type StudentLoanCalculation =
  | { ok: true; result: StudentLoanResult }
  | { ok: false; field: StudentLoanField; error: string };

const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INT_PATTERN = /^\d+$/;
const MAX_AMOUNT = 10_000_000;

function parseDecimal(
  raw: string,
  field: StudentLoanField,
  label: string,
  max: number,
  allowEmptyZero = false
): number | StudentLoanCalculation {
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

function parseInteger(
  raw: string,
  field: StudentLoanField,
  label: string,
  min: number,
  max: number
): number | StudentLoanCalculation {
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

function computeMonthlyPayment(principal: number, annualRatePct: number, months: number): number {
  if (principal <= 0 || months <= 0) return 0;
  if (annualRatePct === 0) return principal / months;
  const r = annualRatePct / 1200;
  const factor = Math.pow(1 + r, months);
  return (principal * r * factor) / (factor - 1);
}

function simulateSchedule(
  startingBalance: number,
  annualRatePct: number,
  baseMonthlyPayment: number,
  extraMonthly = 0,
  extraYearly = 0,
  extraOneTime = 0,
  maxMonths = 1200
): {
  months: number;
  totalPayments: number;
  totalInterest: number;
  annualSchedule: StudentLoanScheduleRow[];
} {
  const r = annualRatePct / 1200;
  let balance = Math.max(0, startingBalance - extraOneTime);
  let totalPayments = Math.min(startingBalance, extraOneTime);
  let totalInterest = 0;
  const annualSchedule: StudentLoanScheduleRow[] = [];

  let month = 0;
  let yearPayment = totalPayments;
  let yearPrincipal = Math.min(startingBalance, extraOneTime);
  let yearInterest = 0;

  while (balance > 1e-6 && month < maxMonths) {
    month += 1;
    const interest = balance * r;
    let scheduledPayment = baseMonthlyPayment + extraMonthly;
    if (month % 12 === 0) {
      scheduledPayment += extraYearly;
    }
    const totalDue = balance + interest;
    const actualPayment = Math.min(totalDue, scheduledPayment);
    const principal = actualPayment - interest;
    balance = Math.max(0, balance - principal);

    totalPayments += actualPayment;
    totalInterest += interest;
    yearPayment += actualPayment;
    yearPrincipal += principal;
    yearInterest += interest;

    if (month % 12 === 0 || balance <= 1e-6) {
      annualSchedule.push({
        year: Math.ceil(month / 12),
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

  return { months: month, totalPayments, totalInterest, annualSchedule };
}

export function calculateStudentLoan(input: StudentLoanInput): StudentLoanCalculation {
  if (input.mode === "simple") {
    const balance = parseDecimal(input.simpleBalance, "simpleBalance", "Loan balance", MAX_AMOUNT);
    if (typeof balance !== "number") return balance;
    if (balance <= 0) {
      return { ok: false, field: "simpleBalance", error: "Loan balance must be greater than $0." };
    }

    const termYears = parseDecimal(input.simpleTermYears, "simpleTermYears", "Remaining term", 50);
    if (typeof termYears !== "number") return termYears;
    if (termYears <= 0) {
      return { ok: false, field: "simpleTermYears", error: "Remaining term must be greater than 0 years." };
    }
    const months = Math.max(1, Math.round(termYears * 12));

    const rate = parseDecimal(input.simpleRate, "simpleRate", "Interest rate", 50);
    if (typeof rate !== "number") return rate;

    const monthlyPayment = computeMonthlyPayment(balance, rate, months);
    const sim = simulateSchedule(balance, rate, monthlyPayment, 0, 0, 0, months + 12);

    return {
      ok: true,
      result: {
        mode: "simple",
        startingBalance: balance,
        monthlyPayment,
        payoffMonths: sim.months,
        totalPayments: sim.totalPayments,
        totalInterest: sim.totalInterest,
        annualSchedule: sim.annualSchedule,
      },
    };
  }

  if (input.mode === "repayment") {
    const balance = parseDecimal(input.repayBalance, "repayBalance", "Loan balance", MAX_AMOUNT);
    if (typeof balance !== "number") return balance;
    if (balance <= 0) {
      return { ok: false, field: "repayBalance", error: "Loan balance must be greater than $0." };
    }

    const monthlyPayment = parseDecimal(
      input.repayMonthlyPayment,
      "repayMonthlyPayment",
      "Monthly payment",
      MAX_AMOUNT
    );
    if (typeof monthlyPayment !== "number") return monthlyPayment;
    if (monthlyPayment <= 0) {
      return {
        ok: false,
        field: "repayMonthlyPayment",
        error: "Monthly payment must be greater than $0.",
      };
    }

    const rate = parseDecimal(input.repayRate, "repayRate", "Interest rate", 50);
    if (typeof rate !== "number") return rate;

    const extraMonthly = parseDecimal(input.extraMonthly, "extraMonthly", "Extra monthly payment", MAX_AMOUNT, true);
    if (typeof extraMonthly !== "number") return extraMonthly;

    const extraYearly = parseDecimal(input.extraYearly, "extraYearly", "Extra yearly payment", MAX_AMOUNT, true);
    if (typeof extraYearly !== "number") return extraYearly;

    const extraOneTime = parseDecimal(input.extraOneTime, "extraOneTime", "One-time extra payment", MAX_AMOUNT, true);
    if (typeof extraOneTime !== "number") return extraOneTime;

    const firstMonthInterest = balance * (rate / 1200);
    if (monthlyPayment <= firstMonthInterest) {
      return {
        ok: false,
        field: "repayMonthlyPayment",
        error: `Monthly payment must exceed first month's interest (${formatCurrency(firstMonthInterest)}) to pay off the loan.`,
      };
    }

    const baseline = simulateSchedule(balance, rate, monthlyPayment, 0, 0, 0, 1200);
    const withExtra = simulateSchedule(
      balance,
      rate,
      monthlyPayment,
      extraMonthly,
      extraYearly,
      extraOneTime,
      1200
    );

    return {
      ok: true,
      result: {
        mode: "repayment",
        startingBalance: balance,
        monthlyPayment: monthlyPayment + extraMonthly,
        payoffMonths: withExtra.months,
        totalPayments: withExtra.totalPayments,
        totalInterest: withExtra.totalInterest,
        baselineMonths: baseline.months,
        baselineTotalInterest: baseline.totalInterest,
        monthsSaved: Math.max(0, baseline.months - withExtra.months),
        interestSaved: Math.max(0, baseline.totalInterest - withExtra.totalInterest),
        annualSchedule: withExtra.annualSchedule,
      },
    };
  }

  // Projection mode
  const currentBalance = parseDecimal(
    input.projCurrentBalance,
    "projCurrentBalance",
    "Current balance",
    MAX_AMOUNT,
    true
  );
  if (typeof currentBalance !== "number") return currentBalance;

  const annualNewLoan = parseDecimal(
    input.projAnnualNewLoan,
    "projAnnualNewLoan",
    "Estimated annual loan",
    MAX_AMOUNT,
    true
  );
  if (typeof annualNewLoan !== "number") return annualNewLoan;

  if (currentBalance <= 0 && annualNewLoan <= 0) {
    return {
      ok: false,
      field: "projCurrentBalance",
      error: "Enter a current balance or estimated annual loan greater than $0.",
    };
  }

  const yearsToGraduate = parseInteger(
    input.projYearsToGraduate,
    "projYearsToGraduate",
    "Years to graduate",
    0,
    12
  );
  if (typeof yearsToGraduate !== "number") return yearsToGraduate;

  const graceMonths = parseInteger(input.projGraceMonths, "projGraceMonths", "Grace period", 0, 24);
  if (typeof graceMonths !== "number") return graceMonths;

  const termYears = parseInteger(input.projTermYears, "projTermYears", "Repayment term", 1, 40);
  if (typeof termYears !== "number") return termYears;

  const rate = parseDecimal(input.projRate, "projRate", "Interest rate", 50);
  if (typeof rate !== "number") return rate;

  const monthlyRate = rate / 1200;
  const schoolMonths = yearsToGraduate * 12;
  let principal = currentBalance;
  let accruedSchoolInterest = 0;

  for (let m = 0; m < schoolMonths; m++) {
    if (m % 12 === 0 && annualNewLoan > 0) {
      principal += annualNewLoan;
    }
    accruedSchoolInterest += principal * monthlyRate;
  }

  const balanceAfterSchool = input.projPayInterestInSchool ? principal : principal + accruedSchoolInterest;
  let accruedGraceInterest = 0;
  for (let m = 0; m < graceMonths; m++) {
    accruedGraceInterest += balanceAfterSchool * monthlyRate;
  }

  const balanceAtRepayment = input.projPayInterestInSchool
    ? principal
    : balanceAfterSchool + accruedGraceInterest;

  const repaymentMonths = termYears * 12;
  const monthlyPayment = computeMonthlyPayment(balanceAtRepayment, rate, repaymentMonths);
  const sim = simulateSchedule(balanceAtRepayment, rate, monthlyPayment, 0, 0, 0, repaymentMonths + 12);

  return {
    ok: true,
    result: {
      mode: "projection",
      startingBalance: principal,
      monthlyPayment,
      payoffMonths: sim.months,
      totalPayments:
        sim.totalPayments + (input.projPayInterestInSchool ? accruedSchoolInterest + accruedGraceInterest : 0),
      totalInterest: accruedSchoolInterest + accruedGraceInterest + sim.totalInterest,
      inSchoolInterest: accruedSchoolInterest,
      graceInterest: accruedGraceInterest,
      balanceAtRepayment,
      annualSchedule: sim.annualSchedule,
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

export function formatMonthsAsYearsMonths(totalMonths: number): string {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  if (years === 0) return `${months} mo`;
  if (months === 0) return `${years} yr`;
  return `${years} yr ${months} mo`;
}
