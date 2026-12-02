export type PaymentMode = "fixed-term" | "fixed-payment";

export type PaymentCalculatorInput = {
  mode: PaymentMode;
  loanAmount: string;
  loanTermYears: string;
  monthlyPayment: string;
  interestRate: string;
};

export type PaymentField = keyof PaymentCalculatorInput;

export type PaymentScheduleRow = {
  month: number;
  payment: number;
  principal: number;
  interest: number;
  endingBalance: number;
};

export type PaymentAnnualScheduleRow = {
  year: number;
  payment: number;
  principal: number;
  interest: number;
  endingBalance: number;
};

export type PaymentCalculatorResult = {
  mode: PaymentMode;
  loanAmount: number;
  interestRate: number;
  monthlyPayment: number;
  exactMonths: number;
  totalMonths: number;
  totalPayments: number;
  totalInterest: number;
  annualSchedule: PaymentAnnualScheduleRow[];
  monthlySchedule: PaymentScheduleRow[];
};

export type PaymentCalculation =
  | { ok: true; result: PaymentCalculatorResult }
  | { ok: false; field: PaymentField; error: string };

const MAX_AMOUNT = 100_000_000;
const MAX_MONTHS = 1_200;
const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;

function parseDecimal(
  raw: string,
  field: PaymentField,
  label: string,
  min: number,
  max: number,
  strictMin = false
): number | PaymentCalculation {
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

function buildSchedule(
  loanAmount: number,
  monthlyRate: number,
  scheduledPayment: number,
  totalMonths: number
): {
  monthlySchedule: PaymentScheduleRow[];
  annualSchedule: PaymentAnnualScheduleRow[];
  totalPayments: number;
  totalInterest: number;
} {
  const monthlySchedule: PaymentScheduleRow[] = [];
  const annualSchedule: PaymentAnnualScheduleRow[] = [];

  let balance = loanAmount;
  let totalPayments = 0;
  let totalInterest = 0;

  let yearPayment = 0;
  let yearPrincipal = 0;
  let yearInterest = 0;

  for (let month = 1; month <= totalMonths && balance > 1e-8; month++) {
    const interest = balance * monthlyRate;
    const isFinal = month === totalMonths || balance + interest <= scheduledPayment + 1e-6;
    const payment = isFinal ? balance + interest : scheduledPayment;
    const principal = payment - interest;
    balance = Math.max(0, balance - principal);

    totalPayments += payment;
    totalInterest += interest;

    monthlySchedule.push({
      month,
      payment,
      principal,
      interest,
      endingBalance: balance,
    });

    yearPayment += payment;
    yearPrincipal += principal;
    yearInterest += interest;

    if (month % 12 === 0 || isFinal) {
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

  return { monthlySchedule, annualSchedule, totalPayments, totalInterest };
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
 * Formats a duration in months into a human-readable years and months string.
 */
export function formatTermDuration(totalMonths: number): string {
  const rounded = Math.ceil(totalMonths - 1e-9);
  const years = Math.floor(rounded / 12);
  const months = rounded % 12;
  if (years === 0) return `${months} mo`;
  if (months === 0) return `${years} yr`;
  return `${years} yr ${months} mo`;
}

/**
 * Solves for either the fixed-term monthly loan payment or the payoff duration
 * for a chosen fixed monthly payment under standard US monthly amortization.
 */
export function calculatePayment(input: PaymentCalculatorInput): PaymentCalculation {
  const loanAmount = parseDecimal(input.loanAmount, "loanAmount", "Loan amount", 0, MAX_AMOUNT, true);
  if (typeof loanAmount !== "number") return loanAmount;

  const interestRate = parseDecimal(input.interestRate, "interestRate", "Interest rate", 0, 100, false);
  if (typeof interestRate !== "number") return interestRate;

  const monthlyRate = interestRate / 100 / 12;

  if (input.mode === "fixed-term") {
    const loanTermYears = parseDecimal(
      input.loanTermYears,
      "loanTermYears",
      "Loan term",
      0,
      100,
      true
    );
    if (typeof loanTermYears !== "number") return loanTermYears;

    const totalMonths = Math.round(loanTermYears * 12);
    if (totalMonths < 1 || totalMonths > MAX_MONTHS) {
      return {
        ok: false,
        field: "loanTermYears",
        error: "Loan term must equal between 1 month and 100 years (1,200 months).",
      };
    }

    const monthlyPayment =
      monthlyRate === 0
        ? loanAmount / totalMonths
        : (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths))) /
          (Math.pow(1 + monthlyRate, totalMonths) - 1);

    const schedule = buildSchedule(loanAmount, monthlyRate, monthlyPayment, totalMonths);

    return {
      ok: true,
      result: {
        mode: "fixed-term",
        loanAmount,
        interestRate,
        monthlyPayment,
        exactMonths: totalMonths,
        totalMonths,
        totalPayments: schedule.totalPayments,
        totalInterest: schedule.totalInterest,
        annualSchedule: schedule.annualSchedule,
        monthlySchedule: schedule.monthlySchedule,
      },
    };
  }

  const monthlyPayment = parseDecimal(
    input.monthlyPayment,
    "monthlyPayment",
    "Monthly payment",
    0,
    MAX_AMOUNT,
    true
  );
  if (typeof monthlyPayment !== "number") return monthlyPayment;

  const firstMonthInterest = loanAmount * monthlyRate;
  if (monthlyRate > 0 && monthlyPayment <= firstMonthInterest) {
    return {
      ok: false,
      field: "monthlyPayment",
      error: `Monthly payment must exceed the first month's interest (${formatCurrency(firstMonthInterest)}) to pay down the loan.`,
    };
  }

  const exactMonths =
    monthlyRate === 0
      ? loanAmount / monthlyPayment
      : Math.log(monthlyPayment / (monthlyPayment - firstMonthInterest)) /
        Math.log(1 + monthlyRate);

  if (!Number.isFinite(exactMonths) || exactMonths > MAX_MONTHS) {
    return {
      ok: false,
      field: "monthlyPayment",
      error: "Monthly payment is too small to pay off this loan within 100 years (1,200 months).",
    };
  }

  const totalMonths = Math.max(1, Math.ceil(exactMonths - 1e-9));
  const schedule = buildSchedule(loanAmount, monthlyRate, monthlyPayment, totalMonths);

  return {
    ok: true,
    result: {
      mode: "fixed-payment",
      loanAmount,
      interestRate,
      monthlyPayment,
      exactMonths,
      totalMonths: schedule.monthlySchedule.length,
      totalPayments: schedule.totalPayments,
      totalInterest: schedule.totalInterest,
      annualSchedule: schedule.annualSchedule,
      monthlySchedule: schedule.monthlySchedule,
    },
  };
}
