export type YesNoOption = "yes" | "no";

export type Plan401kInput = {
  currentAge: string;
  retirementAge: string;
  annualSalary: string;
  currentBalance: string;
  contributionPercent: string;
  employerMatchPercent: string;
  employerMatchLimitPercent: string;
  salaryGrowthRate: string;
  annualReturnRate: string;
  inflationRate: string;
  enforceIrsLimit: YesNoOption;
};

export type Plan401kScheduleRow = {
  year: number;
  age: number;
  salary: number;
  employeeContribution: number;
  employerContribution: number;
  investmentGrowth: number;
  endingBalance: number;
  realEndingBalance: number;
};

export type Plan401kResult = {
  yearsToRetirement: number;
  endingBalance: number;
  realEndingBalance: number;
  totalEmployeeContributions: number;
  totalEmployerContributions: number;
  totalInvestmentGrowth: number;
  estimatedMonthlyIncome4Pct: number;
  realMonthlyIncome4Pct: number;
  firstYearEmployeeContribution: number;
  firstYearEmployerContribution: number;
  irsLimitApplied: boolean;
  annualSchedule: Plan401kScheduleRow[];
};

export type Plan401kField = keyof Plan401kInput;

export type Plan401kCalculation =
  | { ok: true; result: Plan401kResult }
  | { ok: false; field: Plan401kField; error: string };

// 2026 IRS elective deferral limit ($24,500) + age 50+ catch-up ($8,000) per IRS Notice 2025-67
export const IRS_401K_BASE_LIMIT_2026 = 24500;
export const IRS_401K_CATCHUP_50_PLUS_2026 = 8000;

const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INTEGER_PATTERN = /^\d+$/;

function parseDecimal(
  raw: string,
  field: Plan401kField,
  label: string,
  min: number,
  max: number,
  allowZero = true
): { ok: true; value: number } | { ok: false; field: Plan401kField; error: string } {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (trimmed === "") {
    if (allowZero && min === 0) return { ok: true, value: 0 };
    return { ok: false, field, error: `Enter a value for ${label.toLowerCase()}.` };
  }
  if (!DECIMAL_PATTERN.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a non-negative number.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, field, error: `${label} must be a finite number.` };
  }
  if (allowZero ? value < min : value <= min) {
    return {
      ok: false,
      field,
      error: allowZero
        ? `${label} must be at least ${min}.`
        : `${label} must be greater than ${min}.`,
    };
  }
  if (value > max) {
    return { ok: false, field, error: `${label} must be ${max.toLocaleString("en-US")} or less.` };
  }
  return { ok: true, value };
}

function parseInteger(
  raw: string,
  field: Plan401kField,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; field: Plan401kField; error: string } {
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

export function calculate401k(input: Plan401kInput): Plan401kCalculation {
  const currentAgeParsed = parseInteger(input.currentAge, "currentAge", "Current age", 18, 99);
  if (!currentAgeParsed.ok) return currentAgeParsed;
  const currentAge = currentAgeParsed.value;

  const retirementAgeParsed = parseInteger(
    input.retirementAge,
    "retirementAge",
    "Expected retirement age",
    19,
    100
  );
  if (!retirementAgeParsed.ok) return retirementAgeParsed;
  const retirementAge = retirementAgeParsed.value;

  if (retirementAge <= currentAge) {
    return {
      ok: false,
      field: "retirementAge",
      error: "Retirement age must be greater than current age.",
    };
  }

  const salaryParsed = parseDecimal(input.annualSalary, "annualSalary", "Annual salary", 0, 100_000_000, false);
  if (!salaryParsed.ok) return salaryParsed;

  const balanceParsed = parseDecimal(input.currentBalance, "currentBalance", "Current 401(k) balance", 0, 100_000_000, true);
  if (!balanceParsed.ok) return balanceParsed;

  const contribParsed = parseDecimal(input.contributionPercent, "contributionPercent", "Employee contribution", 0, 100, true);
  if (!contribParsed.ok) return contribParsed;

  const matchPctParsed = parseDecimal(input.employerMatchPercent, "employerMatchPercent", "Employer match", 0, 200, true);
  if (!matchPctParsed.ok) return matchPctParsed;

  const matchLimitParsed = parseDecimal(input.employerMatchLimitPercent, "employerMatchLimitPercent", "Employer match cap", 0, 100, true);
  if (!matchLimitParsed.ok) return matchLimitParsed;

  const salaryGrowthParsed = parseDecimal(input.salaryGrowthRate, "salaryGrowthRate", "Salary growth rate", 0, 30, true);
  if (!salaryGrowthParsed.ok) return salaryGrowthParsed;

  const returnParsed = parseDecimal(input.annualReturnRate, "annualReturnRate", "Expected annual return", 0, 50, true);
  if (!returnParsed.ok) return returnParsed;

  const inflationParsed = parseDecimal(input.inflationRate, "inflationRate", "Expected inflation rate", 0, 30, true);
  if (!inflationParsed.ok) return inflationParsed;

  const yearsToRetirement = retirementAge - currentAge;
  const monthlyReturn = returnParsed.value / 100 / 12;
  const salaryGrowth = salaryGrowthParsed.value / 100;
  const inflation = inflationParsed.value / 100;

  let balance = balanceParsed.value;
  let totalEmployeeContributions = 0;
  let totalEmployerContributions = 0;
  let irsLimitApplied = false;
  const annualSchedule: Plan401kScheduleRow[] = [];

  for (let y = 0; y < yearsToRetirement; y++) {
    const age = currentAge + y;
    const salary = salaryParsed.value * Math.pow(1 + salaryGrowth, y);
    const rawEmployee = salary * (contribParsed.value / 100);
    const irsCap =
      age >= 50
        ? IRS_401K_BASE_LIMIT_2026 + IRS_401K_CATCHUP_50_PLUS_2026
        : IRS_401K_BASE_LIMIT_2026;

    let employeeContribution = rawEmployee;
    if (input.enforceIrsLimit === "yes" && rawEmployee > irsCap) {
      employeeContribution = irsCap;
      irsLimitApplied = true;
    }

    const matchableContrib = Math.min(employeeContribution, salary * (matchLimitParsed.value / 100));
    const employerContribution = matchableContrib * (matchPctParsed.value / 100);
    const monthlyTotalContrib = (employeeContribution + employerContribution) / 12;

    const startBalance = balance;
    for (let m = 0; m < 12; m++) {
      balance = balance * (1 + monthlyReturn) + monthlyTotalContrib;
    }

    const investmentGrowth = balance - startBalance - employeeContribution - employerContribution;
    const realEndingBalance = balance / Math.pow(1 + inflation, y + 1);

    totalEmployeeContributions += employeeContribution;
    totalEmployerContributions += employerContribution;

    annualSchedule.push({
      year: y + 1,
      age,
      salary,
      employeeContribution,
      employerContribution,
      investmentGrowth,
      endingBalance: balance,
      realEndingBalance,
    });
  }

  const realEndingBalance = balance / Math.pow(1 + inflation, yearsToRetirement);
  const totalInvestmentGrowth =
    balance - balanceParsed.value - totalEmployeeContributions - totalEmployerContributions;

  return {
    ok: true,
    result: {
      yearsToRetirement,
      endingBalance: balance,
      realEndingBalance,
      totalEmployeeContributions,
      totalEmployerContributions,
      totalInvestmentGrowth,
      estimatedMonthlyIncome4Pct: (balance * 0.04) / 12,
      realMonthlyIncome4Pct: (realEndingBalance * 0.04) / 12,
      firstYearEmployeeContribution: annualSchedule[0]?.employeeContribution ?? 0,
      firstYearEmployerContribution: annualSchedule[0]?.employerContribution ?? 0,
      irsLimitApplied,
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
