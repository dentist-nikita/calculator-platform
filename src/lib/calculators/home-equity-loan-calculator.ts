export type CostUnit = "amount" | "percent";
export type ClosingCostPaymentMode = "upfront" | "deduct" | "finance";

export type HomeEquityLoanInput = {
  loanAmount: string;
  interestRate: string;
  loanTermYears: string;
  includeClosingCosts: boolean;
  closingCosts: string;
  closingCostUnit: CostUnit;
  closingCostMode: ClosingCostPaymentMode;
  homeValue: string;
  mortgageBalance: string;
  maxLtvPercent: string;
};

export type HomeEquityLoanField = keyof HomeEquityLoanInput;

export type HomeEquityMonthlyRow = {
  month: number;
  year: number;
  payment: number;
  principal: number;
  interest: number;
  endingBalance: number;
};

export type HomeEquityAnnualRow = {
  year: number;
  payment: number;
  principal: number;
  interest: number;
  endingBalance: number;
};

export type HomeEquityLoanResult = {
  requestedLoanAmount: number;
  closingCostAmount: number;
  financedLoanAmount: number;
  netProceeds: number;
  interestRate: number;
  effectiveApr: number;
  loanTermYears: number;
  monthlyPayment: number;
  totalPayments: number;
  totalInterest: number;
  totalCost: number;
  homeValue: number;
  mortgageBalance: number;
  maxLtvPercent: number;
  maxBorrowableEquity: number;
  combinedLtvPercent: number;
  exceedsMaxLtv: boolean;
  annualSchedule: HomeEquityAnnualRow[];
  monthlySchedule: HomeEquityMonthlyRow[];
};

export type HomeEquityLoanCalculation =
  | { ok: true; result: HomeEquityLoanResult }
  | { ok: false; field: HomeEquityLoanField; error: string };

const MAX_CURRENCY = 100_000_000;
const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INT_PATTERN = /^\d+$/;

function parseDecimal(
  raw: string,
  field: HomeEquityLoanField,
  label: string,
  options: { allowZero: boolean; max: number }
): number | HomeEquityLoanCalculation {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    if (options.allowZero) return 0;
    return { ok: false, field, error: `Enter ${label.toLowerCase()}.` };
  }
  if (!DECIMAL_PATTERN.test(trimmed)) {
    return {
      ok: false,
      field,
      error: `Enter a valid non-negative number for ${label.toLowerCase()}.`,
    };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, field, error: `${label} must be a finite number.` };
  }
  if (!options.allowZero && value <= 0) {
    return { ok: false, field, error: `${label} must be greater than zero.` };
  }
  if (value > options.max) {
    return {
      ok: false,
      field,
      error: `${label} cannot exceed ${new Intl.NumberFormat("en-US").format(options.max)}.`,
    };
  }
  return value;
}

function parseTermYears(raw: string): number | HomeEquityLoanCalculation {
  if (raw.length > 32) {
    return { ok: false, field: "loanTermYears", error: "Loan term must be 32 characters or fewer." };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, field: "loanTermYears", error: "Enter loan term in years." };
  }
  if (!INT_PATTERN.test(trimmed)) {
    return { ok: false, field: "loanTermYears", error: "Loan term must be a whole number of years." };
  }
  const value = Number(trimmed);
  if (!Number.isSafeInteger(value) || value < 1 || value > 40) {
    return { ok: false, field: "loanTermYears", error: "Loan term must be between 1 and 40 years." };
  }
  return value;
}

/**
 * Solves Regulation Z APR via bisection: equates net amount financed to the
 * present value of the fixed monthly payments.
 */
function solveMonthlyApr(netFinanced: number, monthlyPayment: number, months: number): number {
  if (netFinanced <= 0 || monthlyPayment <= 0 || months <= 0) return 0;
  const totalPaid = monthlyPayment * months;
  if (totalPaid <= netFinanced) return 0;

  let low = 0;
  let high = 1; // 1200% APR upper bound
  for (let i = 0; i < 100; i += 1) {
    const mid = (low + high) / 2;
    const pv =
      mid === 0
        ? monthlyPayment * months
        : (monthlyPayment * (1 - Math.pow(1 + mid, -months))) / mid;
    if (pv > netFinanced) {
      low = mid;
    } else {
      high = mid;
    }
  }
  return ((low + high) / 2) * 12 * 100;
}

export function calculateHomeEquityLoan(input: HomeEquityLoanInput): HomeEquityLoanCalculation {
  const requestedLoanAmount = parseDecimal(input.loanAmount, "loanAmount", "Loan amount", {
    allowZero: false,
    max: MAX_CURRENCY,
  });
  if (typeof requestedLoanAmount !== "number") return requestedLoanAmount;

  const interestRate = parseDecimal(input.interestRate, "interestRate", "Interest rate", {
    allowZero: true,
    max: 100,
  });
  if (typeof interestRate !== "number") return interestRate;

  const loanTermYears = parseTermYears(input.loanTermYears);
  if (typeof loanTermYears !== "number") return loanTermYears;

  let closingCostAmount = 0;
  if (input.includeClosingCosts) {
    const rawCost = parseDecimal(input.closingCosts, "closingCosts", "Closing costs", {
      allowZero: true,
      max: input.closingCostUnit === "percent" ? 50 : MAX_CURRENCY,
    });
    if (typeof rawCost !== "number") return rawCost;
    closingCostAmount =
      input.closingCostUnit === "percent"
        ? requestedLoanAmount * (rawCost / 100)
        : rawCost;
  }

  if (input.includeClosingCosts && input.closingCostMode !== "finance" && closingCostAmount >= requestedLoanAmount) {
    return {
      ok: false,
      field: "closingCosts",
      error: "Closing costs must be less than the loan amount.",
    };
  }

  const homeValue = parseDecimal(input.homeValue, "homeValue", "Home value", {
    allowZero: true,
    max: MAX_CURRENCY,
  });
  if (typeof homeValue !== "number") return homeValue;

  const mortgageBalance = parseDecimal(
    input.mortgageBalance,
    "mortgageBalance",
    "Outstanding mortgage balance",
    { allowZero: true, max: MAX_CURRENCY }
  );
  if (typeof mortgageBalance !== "number") return mortgageBalance;

  const maxLtvPercent = parseDecimal(input.maxLtvPercent, "maxLtvPercent", "Maximum LTV", {
    allowZero: false,
    max: 100,
  });
  if (typeof maxLtvPercent !== "number") return maxLtvPercent;

  const financedLoanAmount =
    input.includeClosingCosts && input.closingCostMode === "finance"
      ? requestedLoanAmount + closingCostAmount
      : requestedLoanAmount;

  const netProceeds =
    input.includeClosingCosts && input.closingCostMode === "deduct"
      ? requestedLoanAmount - closingCostAmount
      : requestedLoanAmount;

  // Regulation Z amount financed: net cash received less prepaid finance charges
  const regZAmountFinanced =
    input.includeClosingCosts && input.closingCostMode !== "finance"
      ? requestedLoanAmount - closingCostAmount
      : requestedLoanAmount;

  const totalMonths = loanTermYears * 12;
  const monthlyRate = interestRate / 100 / 12;
  const monthlyPayment =
    monthlyRate === 0
      ? financedLoanAmount / totalMonths
      : (financedLoanAmount * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths))) /
        (Math.pow(1 + monthlyRate, totalMonths) - 1);

  const effectiveApr =
    closingCostAmount === 0
      ? interestRate
      : solveMonthlyApr(regZAmountFinanced, monthlyPayment, totalMonths);

  const monthlySchedule: HomeEquityMonthlyRow[] = [];
  const annualSchedule: HomeEquityAnnualRow[] = [];
  let balance = financedLoanAmount;
  let totalInterest = 0;
  let totalPayments = 0;
  let yearPayment = 0;
  let yearPrincipal = 0;
  let yearInterest = 0;

  for (let month = 1; month <= totalMonths; month += 1) {
    const interest = monthlyRate === 0 ? 0 : balance * monthlyRate;
    let principal = monthlyPayment - interest;
    let payment = monthlyPayment;
    if (month === totalMonths || principal > balance) {
      principal = balance;
      payment = principal + interest;
    }
    balance = Math.max(0, balance - principal);
    totalInterest += interest;
    totalPayments += payment;

    const year = Math.ceil(month / 12);
    monthlySchedule.push({
      month,
      year,
      payment,
      principal,
      interest,
      endingBalance: balance,
    });

    yearPayment += payment;
    yearPrincipal += principal;
    yearInterest += interest;

    if (month % 12 === 0 || month === totalMonths) {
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

  const totalCost =
    totalPayments +
    (input.includeClosingCosts && input.closingCostMode === "upfront" ? closingCostAmount : 0);

  const maxBorrowableEquity =
    homeValue > 0 ? Math.max(0, homeValue * (maxLtvPercent / 100) - mortgageBalance) : 0;
  const combinedLtvPercent =
    homeValue > 0 ? ((mortgageBalance + financedLoanAmount) / homeValue) * 100 : 0;
  const exceedsMaxLtv = homeValue > 0 && financedLoanAmount > maxBorrowableEquity;

  return {
    ok: true,
    result: {
      requestedLoanAmount,
      closingCostAmount,
      financedLoanAmount,
      netProceeds,
      interestRate,
      effectiveApr,
      loanTermYears,
      monthlyPayment,
      totalPayments,
      totalInterest,
      totalCost,
      homeValue,
      mortgageBalance,
      maxLtvPercent,
      maxBorrowableEquity,
      combinedLtvPercent,
      exceedsMaxLtv,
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
