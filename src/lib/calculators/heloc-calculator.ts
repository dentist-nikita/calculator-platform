export type CostUnit = "amount" | "percent";
export type HelocClosingCostMode = "upfront" | "finance";

export type HelocInput = {
  loanAmount: string;
  interestRate: string;
  drawPeriodYears: string;
  repayPeriodYears: string;
  includeClosingCosts: boolean;
  closingCosts: string;
  closingCostUnit: CostUnit;
  closingCostMode: HelocClosingCostMode;
  annualFee: string;
  homeValue: string;
  mortgageBalance: string;
  maxLtvPercent: string;
};

export type HelocField = keyof HelocInput;

export type HelocMonthlyRow = {
  month: number;
  year: number;
  phase: "Draw" | "Repay";
  payment: number;
  principal: number;
  interest: number;
  endingBalance: number;
};

export type HelocAnnualRow = {
  year: number;
  phase: string;
  payment: number;
  principal: number;
  interest: number;
  annualFee: number;
  endingBalance: number;
};

export type HelocResult = {
  requestedLineAmount: number;
  closingCostAmount: number;
  financedPrincipal: number;
  interestRate: number;
  effectiveApr: number;
  drawPeriodYears: number;
  repayPeriodYears: number;
  totalTermYears: number;
  monthlyDrawPayment: number;
  monthlyRepayPayment: number;
  totalDrawInterest: number;
  totalRepayInterest: number;
  totalInterest: number;
  totalAnnualFees: number;
  totalCost: number;
  homeValue: number;
  mortgageBalance: number;
  maxLtvPercent: number;
  maxCreditLine: number;
  combinedLtvPercent: number;
  exceedsMaxLtv: boolean;
  annualSchedule: HelocAnnualRow[];
  monthlySchedule: HelocMonthlyRow[];
};

export type HelocCalculation =
  | { ok: true; result: HelocResult }
  | { ok: false; field: HelocField; error: string };

const MAX_CURRENCY = 100_000_000;
const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INT_PATTERN = /^\d+$/;

function parseDecimal(
  raw: string,
  field: HelocField,
  label: string,
  options: { allowZero: boolean; max: number }
): number | HelocCalculation {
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

function parseIntYears(
  raw: string,
  field: HelocField,
  label: string,
  min: number,
  max: number
): number | HelocCalculation {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, field, error: `Enter ${label.toLowerCase()}.` };
  }
  if (!INT_PATTERN.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a whole number of years.` };
  }
  const value = Number(trimmed);
  if (!Number.isSafeInteger(value) || value < min || value > max) {
    return { ok: false, field, error: `${label} must be between ${min} and ${max} years.` };
  }
  return value;
}

function solveHelocApr(
  netFinanced: number,
  drawMonths: number,
  drawPayment: number,
  repayMonths: number,
  repayPayment: number
): number {
  if (netFinanced <= 0) return 0;
  const totalOutflow = drawMonths * drawPayment + repayMonths * repayPayment;
  if (totalOutflow <= netFinanced) return 0;

  let low = 0;
  let high = 1;
  for (let i = 0; i < 100; i += 1) {
    const mid = (low + high) / 2;
    let pv = 0;
    if (mid === 0) {
      pv = totalOutflow;
    } else {
      if (drawMonths > 0) {
        pv += (drawPayment * (1 - Math.pow(1 + mid, -drawMonths))) / mid;
      }
      if (repayMonths > 0) {
        const pvRepayAtStart = (repayPayment * (1 - Math.pow(1 + mid, -repayMonths))) / mid;
        pv += pvRepayAtStart / Math.pow(1 + mid, drawMonths);
      }
    }
    if (pv > netFinanced) {
      low = mid;
    } else {
      high = mid;
    }
  }
  return ((low + high) / 2) * 12 * 100;
}

export function calculateHeloc(input: HelocInput): HelocCalculation {
  const requestedLineAmount = parseDecimal(input.loanAmount, "loanAmount", "HELOC amount", {
    allowZero: false,
    max: MAX_CURRENCY,
  });
  if (typeof requestedLineAmount !== "number") return requestedLineAmount;

  const interestRate = parseDecimal(input.interestRate, "interestRate", "Interest rate", {
    allowZero: true,
    max: 100,
  });
  if (typeof interestRate !== "number") return interestRate;

  const drawPeriodYears = parseIntYears(input.drawPeriodYears, "drawPeriodYears", "Draw period", 0, 20);
  if (typeof drawPeriodYears !== "number") return drawPeriodYears;

  const repayPeriodYears = parseIntYears(
    input.repayPeriodYears,
    "repayPeriodYears",
    "Repayment period",
    1,
    40
  );
  if (typeof repayPeriodYears !== "number") return repayPeriodYears;

  let closingCostAmount = 0;
  let annualFee = 0;
  if (input.includeClosingCosts) {
    const rawCost = parseDecimal(input.closingCosts, "closingCosts", "Closing costs", {
      allowZero: true,
      max: input.closingCostUnit === "percent" ? 50 : MAX_CURRENCY,
    });
    if (typeof rawCost !== "number") return rawCost;
    closingCostAmount =
      input.closingCostUnit === "percent"
        ? requestedLineAmount * (rawCost / 100)
        : rawCost;

    if (input.closingCostMode === "upfront" && closingCostAmount >= requestedLineAmount) {
      return {
        ok: false,
        field: "closingCosts",
        error: "Upfront closing costs must be less than the HELOC amount.",
      };
    }

    const parsedFee = parseDecimal(input.annualFee, "annualFee", "Annual fee", {
      allowZero: true,
      max: 100_000,
    });
    if (typeof parsedFee !== "number") return parsedFee;
    annualFee = parsedFee;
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

  const financedPrincipal =
    input.includeClosingCosts && input.closingCostMode === "finance"
      ? requestedLineAmount + closingCostAmount
      : requestedLineAmount;

  const monthlyRate = interestRate / 100 / 12;
  const drawMonths = drawPeriodYears * 12;
  const repayMonths = repayPeriodYears * 12;
  const totalMonths = drawMonths + repayMonths;

  const monthlyDrawPayment = financedPrincipal * monthlyRate;
  const monthlyRepayPayment =
    monthlyRate === 0
      ? financedPrincipal / repayMonths
      : (financedPrincipal * (monthlyRate * Math.pow(1 + monthlyRate, repayMonths))) /
        (Math.pow(1 + monthlyRate, repayMonths) - 1);

  const netFinanced =
    input.includeClosingCosts && input.closingCostMode === "upfront"
      ? requestedLineAmount - closingCostAmount
      : requestedLineAmount;

  const effectiveApr =
    closingCostAmount === 0
      ? interestRate
      : solveHelocApr(
          netFinanced,
          drawMonths,
          monthlyDrawPayment,
          repayMonths,
          monthlyRepayPayment
        );

  const monthlySchedule: HelocMonthlyRow[] = [];
  const annualSchedule: HelocAnnualRow[] = [];
  let balance = financedPrincipal;
  let totalDrawInterest = 0;
  let totalRepayInterest = 0;
  let yearPayment = 0;
  let yearPrincipal = 0;
  let yearInterest = 0;

  for (let month = 1; month <= totalMonths; month += 1) {
    const isDraw = month <= drawMonths;
    const interest = monthlyRate === 0 ? 0 : balance * monthlyRate;
    let principal = 0;
    let payment = interest;

    if (!isDraw) {
      principal = monthlyRepayPayment - interest;
      payment = monthlyRepayPayment;
      if (month === totalMonths || principal > balance) {
        principal = balance;
        payment = principal + interest;
      }
      balance = Math.max(0, balance - principal);
      totalRepayInterest += interest;
    } else {
      totalDrawInterest += interest;
    }

    const year = Math.ceil(month / 12);
    monthlySchedule.push({
      month,
      year,
      phase: isDraw ? "Draw" : "Repay",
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
        phase: year <= drawPeriodYears ? "Draw" : "Repay",
        payment: yearPayment,
        principal: yearPrincipal,
        interest: yearInterest,
        annualFee,
        endingBalance: balance,
      });
      yearPayment = 0;
      yearPrincipal = 0;
      yearInterest = 0;
    }
  }

  const totalTermYears = drawPeriodYears + repayPeriodYears;
  const totalInterest = totalDrawInterest + totalRepayInterest;
  const totalAnnualFees = annualFee * totalTermYears;
  const totalCost =
    financedPrincipal +
    totalInterest +
    totalAnnualFees +
    (input.includeClosingCosts && input.closingCostMode === "upfront" ? closingCostAmount : 0);

  const maxCreditLine =
    homeValue > 0 ? Math.max(0, homeValue * (maxLtvPercent / 100) - mortgageBalance) : 0;
  const combinedLtvPercent =
    homeValue > 0 ? ((mortgageBalance + financedPrincipal) / homeValue) * 100 : 0;
  const exceedsMaxLtv = homeValue > 0 && financedPrincipal > maxCreditLine;

  return {
    ok: true,
    result: {
      requestedLineAmount,
      closingCostAmount,
      financedPrincipal,
      interestRate,
      effectiveApr,
      drawPeriodYears,
      repayPeriodYears,
      totalTermYears,
      monthlyDrawPayment,
      monthlyRepayPayment,
      totalDrawInterest,
      totalRepayInterest,
      totalInterest,
      totalAnnualFees,
      totalCost,
      homeValue,
      mortgageBalance,
      maxLtvPercent,
      maxCreditLine,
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
