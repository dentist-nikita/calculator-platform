export type MutualFundInput = {
  initialInvestment: string;
  annualContribution: string;
  monthlyContribution: string;
  annualReturnRate: string;
  years: string;
  months: string;
  frontEndLoad: string;
  deferredSalesCharge: string;
  expenseRatio: string;
};

export type MutualFundField = keyof MutualFundInput;

export type MutualFundScheduleRow = {
  periodLabel: string;
  contributions: number;
  grossEndingBalance: number;
  netEndingBalance: number;
  cumulativeFeeDrag: number;
};

export type MutualFundResult = {
  netEndingBalance: number;
  grossEndingBalance: number;
  totalFeeDrag: number;
  totalContributions: number;
  netGain: number;
  grossGain: number;
  totalFrontEndLoad: number;
  deferredSalesFee: number;
  estimatedExpenseRatioCost: number;
  totalMonths: number;
  annualReturnRate: number;
  expenseRatio: number;
  schedule: MutualFundScheduleRow[];
};

export type MutualFundCalculation =
  | { ok: true; result: MutualFundResult }
  | { ok: false; field: MutualFundField; error: string };

const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INTEGER_PATTERN = /^\d+$/;

function parseDecimal(
  raw: string,
  field: MutualFundField,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; field: MutualFundField; error: string } {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (trimmed === "") {
    if (min === 0) return { ok: true, value: 0 };
    return { ok: false, field, error: `Enter a value for ${label.toLowerCase()}.` };
  }
  if (!DECIMAL_PATTERN.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a non-negative number.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, field, error: `${label} must be a finite number.` };
  }
  if (value < min) {
    return { ok: false, field, error: `${label} must be at least ${min}.` };
  }
  if (value > max) {
    return { ok: false, field, error: `${label} must be ${max.toLocaleString("en-US")} or less.` };
  }
  return { ok: true, value };
}

function parseInteger(
  raw: string,
  field: MutualFundField,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; field: MutualFundField; error: string } {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (trimmed === "") {
    if (min === 0) return { ok: true, value: 0 };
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

export function calculateMutualFund(input: MutualFundInput): MutualFundCalculation {
  const initParsed = parseDecimal(input.initialInvestment, "initialInvestment", "Initial investment", 0, 100_000_000);
  if (!initParsed.ok) return initParsed;
  const initialInvestment = initParsed.value;

  const annualAddParsed = parseDecimal(input.annualContribution, "annualContribution", "Annual contribution", 0, 10_000_000);
  if (!annualAddParsed.ok) return annualAddParsed;
  const annualContribution = annualAddParsed.value;

  const monthlyAddParsed = parseDecimal(input.monthlyContribution, "monthlyContribution", "Monthly contribution", 0, 1_000_000);
  if (!monthlyAddParsed.ok) return monthlyAddParsed;
  const monthlyContribution = monthlyAddParsed.value;

  const returnParsed = parseDecimal(input.annualReturnRate, "annualReturnRate", "Rate of return", 0, 50);
  if (!returnParsed.ok) return returnParsed;
  const annualReturnRate = returnParsed.value;

  const yearsParsed = parseInteger(input.years, "years", "Holding length (years)", 0, 80);
  if (!yearsParsed.ok) return yearsParsed;
  const years = yearsParsed.value;

  const monthsParsed = parseInteger(input.months, "months", "Holding length (months)", 0, 11);
  if (!monthsParsed.ok) return monthsParsed;
  const months = monthsParsed.value;

  const totalMonths = years * 12 + months;
  if (totalMonths < 1) {
    return { ok: false, field: "months", error: "Holding length must be at least 1 month." };
  }

  if (initialInvestment === 0 && annualContribution === 0 && monthlyContribution === 0) {
    return {
      ok: false,
      field: "initialInvestment",
      error: "Enter a positive initial investment or contribution.",
    };
  }

  const frontLoadParsed = parseDecimal(input.frontEndLoad, "frontEndLoad", "Front-end sales charge", 0, 20);
  if (!frontLoadParsed.ok) return frontLoadParsed;
  const frontLoadRate = frontLoadParsed.value / 100;

  const deferParsed = parseDecimal(input.deferredSalesCharge, "deferredSalesCharge", "Deferred sales charge", 0, 20);
  if (!deferParsed.ok) return deferParsed;
  const deferRate = deferParsed.value / 100;

  const expenseParsed = parseDecimal(input.expenseRatio, "expenseRatio", "Annual expense ratio", 0, 10);
  if (!expenseParsed.ok) return expenseParsed;
  const expenseRatio = expenseParsed.value;

  const grossMonthlyRate = annualReturnRate / 100 / 12;
  const netMonthlyRate = (annualReturnRate - expenseRatio) / 100 / 12;

  let grossBalance = initialInvestment;
  let netBalance = initialInvestment * (1 - frontLoadRate);
  let totalContributions = initialInvestment;
  let totalFrontEndLoad = initialInvestment * frontLoadRate;
  let yearContributions = initialInvestment;

  const schedule: MutualFundScheduleRow[] = [];

  for (let m = 1; m <= totalMonths; m++) {
    const annualAdd = m % 12 === 1 && annualContribution > 0 ? annualContribution : 0;
    const periodContribution = monthlyContribution + annualAdd;

    if (annualAdd > 0) {
      grossBalance += annualAdd;
      netBalance += annualAdd * (1 - frontLoadRate);
      totalFrontEndLoad += annualAdd * frontLoadRate;
    }

    grossBalance = grossBalance * (1 + grossMonthlyRate) + monthlyContribution;
    netBalance = netBalance * (1 + netMonthlyRate) + monthlyContribution * (1 - frontLoadRate);

    totalContributions += periodContribution;
    totalFrontEndLoad += monthlyContribution * frontLoadRate;
    yearContributions += periodContribution;

    const isYearEnd = m % 12 === 0;
    const isFinalMonth = m === totalMonths;

    if (isYearEnd || isFinalMonth) {
      const yearNum = Math.ceil(m / 12);
      const remMonths = m % 12;
      const periodLabel = remMonths === 0 ? `Year ${yearNum}` : `Year ${yearNum} (${remMonths} mo)`;
      schedule.push({
        periodLabel,
        contributions: yearContributions,
        grossEndingBalance: grossBalance,
        netEndingBalance: netBalance,
        cumulativeFeeDrag: grossBalance - netBalance,
      });
      yearContributions = 0;
    }
  }

  const deferredSalesFee = Math.max(0, netBalance) * deferRate;
  const netEndingBalance = netBalance - deferredSalesFee;
  const totalFeeDrag = grossBalance - netEndingBalance;
  const estimatedExpenseRatioCost = Math.max(0, totalFeeDrag - totalFrontEndLoad - deferredSalesFee);

  return {
    ok: true,
    result: {
      netEndingBalance,
      grossEndingBalance: grossBalance,
      totalFeeDrag,
      totalContributions,
      netGain: netEndingBalance - totalContributions,
      grossGain: grossBalance - totalContributions,
      totalFrontEndLoad,
      deferredSalesFee,
      estimatedExpenseRatioCost,
      totalMonths,
      annualReturnRate,
      expenseRatio,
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
