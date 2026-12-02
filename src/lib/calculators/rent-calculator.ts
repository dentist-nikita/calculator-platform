export type IncomeUnit = "year" | "month";

export type RentInput = {
  income: string;
  incomeUnit: IncomeUnit;
  monthlyDebt: string;
};

export type RentResult = {
  grossMonthlyIncome: number;
  grossAnnualIncome: number;
  monthlyDebt: number;
  recommendedMaxRent: number;
  comfortableLowRent: number;
  comfortableHighRent: number;
  hud30PercentRent: number;
  dti36MaxRent: number;
  stretch40PercentRent: number;
  currentDebtRatioPercent: number;
  debtConstrained: boolean;
};

export type RentField = keyof RentInput;

export type RentCalculation =
  | { ok: true; result: RentResult }
  | { ok: false; field: RentField; error: string };

const MAX_INCOME = 100_000_000;
const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;

function parseDecimal(
  raw: string,
  field: RentField,
  label: string,
  max: number,
  allowEmptyZero = false
): number | RentCalculation {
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

export function calculateRentAffordability(input: RentInput): RentCalculation {
  const income = parseDecimal(input.income, "income", "Pre-tax income", MAX_INCOME);
  if (typeof income !== "number") return income;
  if (income <= 0) {
    return { ok: false, field: "income", error: "Pre-tax income must be greater than $0." };
  }

  const monthlyDebt = parseDecimal(input.monthlyDebt, "monthlyDebt", "Monthly debt payments", MAX_INCOME, true);
  if (typeof monthlyDebt !== "number") return monthlyDebt;

  const grossMonthlyIncome = input.incomeUnit === "year" ? income / 12 : income;
  const grossAnnualIncome = grossMonthlyIncome * 12;

  const hud30PercentRent = grossMonthlyIncome * 0.3;
  const dti36MaxRent = Math.max(0, grossMonthlyIncome * 0.36 - monthlyDebt);
  const recommendedMaxRent = Math.min(hud30PercentRent, dti36MaxRent);

  const comfortableLowRent = Math.min(grossMonthlyIncome * 0.25, dti36MaxRent);
  const comfortableHighRent = Math.min(grossMonthlyIncome * 0.28, dti36MaxRent);
  const stretch40PercentRent = Math.max(0, Math.min(grossMonthlyIncome * 0.4, grossMonthlyIncome * 0.43 - monthlyDebt));

  const currentDebtRatioPercent = (monthlyDebt / grossMonthlyIncome) * 100;
  const debtConstrained = dti36MaxRent < hud30PercentRent;

  return {
    ok: true,
    result: {
      grossMonthlyIncome,
      grossAnnualIncome,
      monthlyDebt,
      recommendedMaxRent,
      comfortableLowRent,
      comfortableHighRent,
      hud30PercentRent,
      dti36MaxRent,
      stretch40PercentRent,
      currentDebtRatioPercent,
      debtConstrained,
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
