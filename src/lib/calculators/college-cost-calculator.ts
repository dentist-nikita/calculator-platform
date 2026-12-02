export type CollegeCostInput = {
  todayAnnualCost: string;
  costIncreaseRate: string;
  collegeLengthYears: string;
  startInYears: string;
  percentFromSavings: string;
  currentSavings: string;
  returnRate: string;
  taxRateOnReturn: string;
};

export type CollegeYearRow = {
  attendanceYear: number;
  yearsFromNow: number;
  annualCost: number;
  cumulativeCost: number;
};

export type CollegeCostResult = {
  totalProjectedCost: number;
  firstYearCost: number;
  targetSavingsAmount: number;
  afterTaxReturnRate: number;
  projectedSavingsAtStart: number;
  savingsShortfall: number;
  requiredMonthlySavings: number;
  yearlyBreakdown: CollegeYearRow[];
};

export type CollegeCostField = keyof CollegeCostInput;

export type CollegeCostCalculation =
  | { ok: true; result: CollegeCostResult }
  | { ok: false; field: CollegeCostField; error: string };

export const COLLEGE_COST_PRESETS = [
  { id: "in-state-4yr", label: "4-year in-state public ($30,990)", value: "30990" },
  { id: "out-state-4yr", label: "4-year out-of-state public ($50,920)", value: "50920" },
  { id: "private-4yr", label: "4-year private ($65,470)", value: "65470" },
  { id: "public-2yr", label: "2-year public ($21,320)", value: "21320" },
] as const;

const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INT_PATTERN = /^\d+$/;
const MAX_COST = 1_000_000;

function parseDecimal(
  raw: string,
  field: CollegeCostField,
  label: string,
  max: number,
  allowEmptyZero = false
): number | CollegeCostCalculation {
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
  field: CollegeCostField,
  label: string,
  min: number,
  max: number
): number | CollegeCostCalculation {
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

export function calculateCollegeCost(input: CollegeCostInput): CollegeCostCalculation {
  const todayAnnualCost = parseDecimal(input.todayAnnualCost, "todayAnnualCost", "Today's annual cost", MAX_COST);
  if (typeof todayAnnualCost !== "number") return todayAnnualCost;
  if (todayAnnualCost <= 0) {
    return { ok: false, field: "todayAnnualCost", error: "Annual college cost must be greater than $0." };
  }

  const costIncreaseRate = parseDecimal(input.costIncreaseRate, "costIncreaseRate", "Cost increase rate", 30);
  if (typeof costIncreaseRate !== "number") return costIncreaseRate;

  const collegeLengthYears = parseInteger(
    input.collegeLengthYears,
    "collegeLengthYears",
    "Attendance duration",
    1,
    10
  );
  if (typeof collegeLengthYears !== "number") return collegeLengthYears;

  const startInYears = parseInteger(input.startInYears, "startInYears", "Years until college starts", 0, 25);
  if (typeof startInYears !== "number") return startInYears;

  const percentFromSavings = parseDecimal(
    input.percentFromSavings,
    "percentFromSavings",
    "Percent from savings",
    100
  );
  if (typeof percentFromSavings !== "number") return percentFromSavings;

  const currentSavings = parseDecimal(input.currentSavings, "currentSavings", "Current savings", 50_000_000, true);
  if (typeof currentSavings !== "number") return currentSavings;

  const returnRate = parseDecimal(input.returnRate, "returnRate", "Investment return rate", 50);
  if (typeof returnRate !== "number") return returnRate;

  const taxRateOnReturn = parseDecimal(input.taxRateOnReturn, "taxRateOnReturn", "Tax rate on return", 100);
  if (typeof taxRateOnReturn !== "number") return taxRateOnReturn;

  const g = costIncreaseRate / 100;
  const yearlyBreakdown: CollegeYearRow[] = [];
  let totalProjectedCost = 0;

  for (let k = 0; k < collegeLengthYears; k++) {
    const yearsFromNow = startInYears + k;
    const annualCost = todayAnnualCost * Math.pow(1 + g, yearsFromNow);
    totalProjectedCost += annualCost;
    yearlyBreakdown.push({
      attendanceYear: k + 1,
      yearsFromNow,
      annualCost,
      cumulativeCost: totalProjectedCost,
    });
  }

  const firstYearCost = yearlyBreakdown[0]?.annualCost ?? todayAnnualCost;
  const targetSavingsAmount = totalProjectedCost * (percentFromSavings / 100);
  const afterTaxReturnRate = (returnRate / 100) * (1 - taxRateOnReturn / 100);
  const projectedSavingsAtStart = currentSavings * Math.pow(1 + afterTaxReturnRate, startInYears);
  const savingsShortfall = Math.max(0, targetSavingsAmount - projectedSavingsAtStart);

  let requiredMonthlySavings = 0;
  if (savingsShortfall > 0 && startInYears > 0) {
    const months = startInYears * 12;
    const monthlyNetRate = afterTaxReturnRate / 12;
    if (monthlyNetRate === 0) {
      requiredMonthlySavings = savingsShortfall / months;
    } else {
      const factor = Math.pow(1 + monthlyNetRate, months) - 1;
      requiredMonthlySavings = (savingsShortfall * monthlyNetRate) / factor;
    }
  }

  return {
    ok: true,
    result: {
      totalProjectedCost,
      firstYearCost,
      targetSavingsAmount,
      afterTaxReturnRate: afterTaxReturnRate * 100,
      projectedSavingsAtStart,
      savingsShortfall,
      requiredMonthlySavings,
      yearlyBreakdown,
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
