export type YesNoOption = "no" | "yes";

export type RothIraInput = {
  currentBalance: string;
  annualContribution: string;
  maximizeContribution: YesNoOption;
  expectedReturn: string;
  currentAge: string;
  retirementAge: string;
  marginalTaxRate: string;
};

export type RothIraScheduleRow = {
  year: number;
  age: number;
  annualContribution: number;
  rothBalance: number;
  taxableBalance: number;
  taxAdvantage: number;
};

export type RothIraResult = {
  yearsToRetirement: number;
  rothEndingBalance: number;
  taxableEndingBalance: number;
  taxSavingsAdvantage: number;
  totalPrincipalAndContributions: number;
  totalRothEarnings: number;
  annualSchedule: RothIraScheduleRow[];
};

export type RothIraField = keyof RothIraInput;

export type RothIraCalculation =
  | { ok: true; result: RothIraResult }
  | { ok: false; field: RothIraField; error: string };

// 2026 IRS IRA contribution limit ($7,500 under 50; $8,600 age 50+)
export const IRS_IRA_LIMIT_2026 = 7500;
export const IRS_IRA_LIMIT_50_PLUS_2026 = 8600;

const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INTEGER_PATTERN = /^\d+$/;

function parseDecimal(
  raw: string,
  field: RothIraField,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; field: RothIraField; error: string } {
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
  if (!Number.isFinite(value) || value < min || value > max) {
    return { ok: false, field, error: `${label} must be between ${min} and ${max.toLocaleString("en-US")}.` };
  }
  return { ok: true, value };
}

function parseInteger(
  raw: string,
  field: RothIraField,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; field: RothIraField; error: string } {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (trimmed === "") {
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

export function calculateRothIra(input: RothIraInput): RothIraCalculation {
  const balanceParsed = parseDecimal(input.currentBalance, "currentBalance", "Current balance", 0, 100_000_000);
  if (!balanceParsed.ok) return balanceParsed;

  const contribParsed = parseDecimal(input.annualContribution, "annualContribution", "Annual contribution", 0, 100_000);
  if (!contribParsed.ok) return contribParsed;

  const returnParsed = parseDecimal(input.expectedReturn, "expectedReturn", "Expected annual return", 0, 50);
  if (!returnParsed.ok) return returnParsed;

  const currentAgeParsed = parseInteger(input.currentAge, "currentAge", "Current age", 18, 99);
  if (!currentAgeParsed.ok) return currentAgeParsed;

  const retirementAgeParsed = parseInteger(input.retirementAge, "retirementAge", "Retirement age", 19, 100);
  if (!retirementAgeParsed.ok) return retirementAgeParsed;

  if (retirementAgeParsed.value <= currentAgeParsed.value) {
    return {
      ok: false,
      field: "retirementAge",
      error: "Retirement age must be greater than current age.",
    };
  }

  const taxParsed = parseDecimal(input.marginalTaxRate, "marginalTaxRate", "Marginal tax rate", 0, 60);
  if (!taxParsed.ok) return taxParsed;

  const yearsToRetirement = retirementAgeParsed.value - currentAgeParsed.value;
  const r = returnParsed.value / 100;
  const rTaxable = r * (1 - taxParsed.value / 100);

  let rothBalance = balanceParsed.value;
  let taxableBalance = balanceParsed.value;
  let totalContributions = 0;
  const annualSchedule: RothIraScheduleRow[] = [];

  for (let y = 0; y < yearsToRetirement; y++) {
    const age = currentAgeParsed.value + y;
    const annualContribution =
      input.maximizeContribution === "yes"
        ? age >= 50
          ? IRS_IRA_LIMIT_50_PLUS_2026
          : IRS_IRA_LIMIT_2026
        : contribParsed.value;

    rothBalance = rothBalance * (1 + r) + annualContribution;
    taxableBalance = taxableBalance * (1 + rTaxable) + annualContribution;
    totalContributions += annualContribution;

    annualSchedule.push({
      year: y + 1,
      age,
      annualContribution,
      rothBalance,
      taxableBalance,
      taxAdvantage: rothBalance - taxableBalance,
    });
  }

  const totalPrincipalAndContributions = balanceParsed.value + totalContributions;

  return {
    ok: true,
    result: {
      yearsToRetirement,
      rothEndingBalance: rothBalance,
      taxableEndingBalance: taxableBalance,
      taxSavingsAdvantage: rothBalance - taxableBalance,
      totalPrincipalAndContributions,
      totalRothEarnings: rothBalance - totalPrincipalAndContributions,
      annualSchedule,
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
