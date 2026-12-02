export type RetirementInput = {
  currentAge: string;
  retirementAge: string;
  lifeExpectancy: string;
  currentSavings: string;
  monthlyContribution: string;
  desiredMonthlyIncome: string;
  otherMonthlyIncome: string;
  preRetirementReturn: string;
  postRetirementReturn: string;
  inflationRate: string;
};

export type RetirementScheduleRow = {
  age: number;
  phase: "Accumulation" | "Retirement";
  annualContributionOrWithdrawal: number;
  nominalEndingBalance: number;
  realEndingBalance: number;
};

export type RetirementResult = {
  yearsToRetirement: number;
  yearsInRetirement: number;
  nominalBalanceAtRetirement: number;
  realBalanceAtRetirement: number;
  netMonthlyNeedToday: number;
  firstYearNominalWithdrawal: number;
  nominalEndingBalance: number;
  realEndingBalance: number;
  depletionAge: number | null;
  moneyLastsThroughLifeExpectancy: boolean;
  annualSchedule: RetirementScheduleRow[];
};

export type RetirementField = keyof RetirementInput;

export type RetirementCalculation =
  | { ok: true; result: RetirementResult }
  | { ok: false; field: RetirementField; error: string };

const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INTEGER_PATTERN = /^\d+$/;

function parseDecimal(
  raw: string,
  field: RetirementField,
  label: string,
  min: number,
  max: number,
  allowZero = true
): { ok: true; value: number } | { ok: false; field: RetirementField; error: string } {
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
  field: RetirementField,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; field: RetirementField; error: string } {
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

export function calculateRetirement(input: RetirementInput): RetirementCalculation {
  const currentAgeParsed = parseInteger(input.currentAge, "currentAge", "Current age", 18, 95);
  if (!currentAgeParsed.ok) return currentAgeParsed;
  const currentAge = currentAgeParsed.value;

  const retireAgeParsed = parseInteger(input.retirementAge, "retirementAge", "Planned retirement age", 19, 100);
  if (!retireAgeParsed.ok) return retireAgeParsed;
  const retirementAge = retireAgeParsed.value;

  if (retirementAge <= currentAge) {
    return {
      ok: false,
      field: "retirementAge",
      error: "Planned retirement age must be greater than current age.",
    };
  }

  const lifeExpParsed = parseInteger(input.lifeExpectancy, "lifeExpectancy", "Life expectancy", 20, 120);
  if (!lifeExpParsed.ok) return lifeExpParsed;
  const lifeExpectancy = lifeExpParsed.value;

  if (lifeExpectancy <= retirementAge) {
    return {
      ok: false,
      field: "lifeExpectancy",
      error: "Life expectancy must be greater than planned retirement age.",
    };
  }

  const savingsParsed = parseDecimal(input.currentSavings, "currentSavings", "Current savings", 0, 100_000_000, true);
  if (!savingsParsed.ok) return savingsParsed;

  const contribParsed = parseDecimal(input.monthlyContribution, "monthlyContribution", "Monthly contribution", 0, 1_000_000, true);
  if (!contribParsed.ok) return contribParsed;

  const desiredParsed = parseDecimal(input.desiredMonthlyIncome, "desiredMonthlyIncome", "Desired monthly income", 0, 1_000_000, false);
  if (!desiredParsed.ok) return desiredParsed;

  const otherParsed = parseDecimal(input.otherMonthlyIncome, "otherMonthlyIncome", "Other monthly income", 0, 1_000_000, true);
  if (!otherParsed.ok) return otherParsed;

  const preReturnParsed = parseDecimal(input.preRetirementReturn, "preRetirementReturn", "Pre-retirement return", 0, 50, true);
  if (!preReturnParsed.ok) return preReturnParsed;

  const postReturnParsed = parseDecimal(input.postRetirementReturn, "postRetirementReturn", "Post-retirement return", 0, 50, true);
  if (!postReturnParsed.ok) return postReturnParsed;

  const inflationParsed = parseDecimal(input.inflationRate, "inflationRate", "Inflation rate", 0, 30, true);
  if (!inflationParsed.ok) return inflationParsed;

  const yearsToRetirement = retirementAge - currentAge;
  const yearsInRetirement = lifeExpectancy - retirementAge;
  const rPreMonthly = preReturnParsed.value / 100 / 12;
  const rPostMonthly = postReturnParsed.value / 100 / 12;
  const inflation = inflationParsed.value / 100;

  let balance = savingsParsed.value;
  const annualSchedule: RetirementScheduleRow[] = [];

  for (let y = 0; y < yearsToRetirement; y++) {
    for (let m = 0; m < 12; m++) {
      balance = balance * (1 + rPreMonthly) + contribParsed.value;
    }
    const yearsElapsed = y + 1;
    const realBalance = balance / Math.pow(1 + inflation, yearsElapsed);
    annualSchedule.push({
      age: currentAge + yearsElapsed,
      phase: "Accumulation",
      annualContributionOrWithdrawal: contribParsed.value * 12,
      nominalEndingBalance: balance,
      realEndingBalance: realBalance,
    });
  }

  const nominalBalanceAtRetirement = balance;
  const realBalanceAtRetirement =
    nominalBalanceAtRetirement / Math.pow(1 + inflation, yearsToRetirement);

  const netMonthlyNeedToday = Math.max(0, desiredParsed.value - otherParsed.value);
  const firstYearNominalWithdrawal =
    netMonthlyNeedToday * 12 * Math.pow(1 + inflation, yearsToRetirement);

  let depletionAge: number | null = null;
  for (let y = 0; y < yearsInRetirement; y++) {
    const yearsFromNow = yearsToRetirement + y;
    const monthlyWithdrawal = netMonthlyNeedToday * Math.pow(1 + inflation, yearsFromNow);
    let actualAnnualWithdrawal = 0;

    for (let m = 0; m < 12; m++) {
      if (balance <= 0) {
        balance = 0;
        break;
      }
      balance = balance * (1 + rPostMonthly);
      const draw = Math.min(balance, monthlyWithdrawal);
      balance -= draw;
      actualAnnualWithdrawal += draw;
      if (balance <= 0 && depletionAge === null) {
        depletionAge = retirementAge + y + (m + 1) / 12;
      }
    }

    const yearsElapsed = yearsToRetirement + y + 1;
    const realBalance = balance / Math.pow(1 + inflation, yearsElapsed);
    annualSchedule.push({
      age: currentAge + yearsElapsed,
      phase: "Retirement",
      annualContributionOrWithdrawal: -actualAnnualWithdrawal,
      nominalEndingBalance: balance,
      realEndingBalance: realBalance,
    });
  }

  const totalYears = yearsToRetirement + yearsInRetirement;
  const realEndingBalance = balance / Math.pow(1 + inflation, totalYears);

  return {
    ok: true,
    result: {
      yearsToRetirement,
      yearsInRetirement,
      nominalBalanceAtRetirement,
      realBalanceAtRetirement,
      netMonthlyNeedToday,
      firstYearNominalWithdrawal,
      nominalEndingBalance: balance,
      realEndingBalance,
      depletionAge,
      moneyLastsThroughLifeExpectancy: depletionAge === null,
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
