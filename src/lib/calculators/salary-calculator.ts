export type SalaryPeriod =
  | "hour"
  | "day"
  | "week"
  | "biweek"
  | "semimonth"
  | "month"
  | "quarter"
  | "year";

export type SalaryInput = {
  amount: string;
  period: SalaryPeriod;
  hoursPerWeek: string;
  daysPerWeek: string;
  holidaysPerYear: string;
  vacationDaysPerYear: string;
};

export type SalaryField = keyof SalaryInput;

export type SalaryBreakdownRow = {
  period: SalaryPeriod;
  label: string;
  unadjusted: number;
  adjusted: number;
};

export type SalaryResult = {
  inputAmount: number;
  inputPeriod: SalaryPeriod;
  hoursPerWeek: number;
  daysPerWeek: number;
  holidaysPerYear: number;
  vacationDaysPerYear: number;
  totalWorkDaysPerYear: number;
  adjustedWorkDaysPerYear: number;
  totalWorkHoursPerYear: number;
  adjustedWorkHoursPerYear: number;
  adjustmentRatio: number;
  unadjustedAnnual: number;
  adjustedAnnual: number;
  rows: SalaryBreakdownRow[];
};

export type SalaryCalculation =
  | { ok: true; result: SalaryResult }
  | { ok: false; field: SalaryField; error: string };

export const SALARY_PERIOD_LABELS: Record<SalaryPeriod, string> = {
  hour: "Hourly",
  day: "Daily",
  week: "Weekly",
  biweek: "Bi-weekly",
  semimonth: "Semi-monthly",
  month: "Monthly",
  quarter: "Quarterly",
  year: "Annual",
};

const PERIOD_ORDER: SalaryPeriod[] = [
  "hour",
  "day",
  "week",
  "biweek",
  "semimonth",
  "month",
  "quarter",
  "year",
];

const MAX_AMOUNT = 100_000_000;
const WEEKS_PER_YEAR = 52;
const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;

function parseDecimal(
  raw: string,
  field: SalaryField,
  label: string,
  options: { allowZero?: boolean; max: number }
): number | SalaryCalculation {
  const { allowZero = false, max } = options;
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, field, error: `Enter ${label.toLowerCase()}.` };
  }
  if (!DECIMAL_PATTERN.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a valid non-negative number.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, field, error: `${label} must be a finite number.` };
  }
  if (!allowZero && value <= 0) {
    return { ok: false, field, error: `${label} must be greater than 0.` };
  }
  if (value > max) {
    return {
      ok: false,
      field,
      error: `${label} must be ${max.toLocaleString("en-US")} or less.`,
    };
  }
  return value;
}

export function calculateSalary(input: SalaryInput): SalaryCalculation {
  const amount = parseDecimal(input.amount, "amount", "Salary amount", {
    allowZero: false,
    max: MAX_AMOUNT,
  });
  if (typeof amount !== "number") return amount;

  const hoursPerWeek = parseDecimal(input.hoursPerWeek, "hoursPerWeek", "Hours per week", {
    allowZero: false,
    max: 168,
  });
  if (typeof hoursPerWeek !== "number") return hoursPerWeek;

  const daysPerWeek = parseDecimal(input.daysPerWeek, "daysPerWeek", "Days per week", {
    allowZero: false,
    max: 7,
  });
  if (typeof daysPerWeek !== "number") return daysPerWeek;

  const holidaysPerYear = parseDecimal(input.holidaysPerYear, "holidaysPerYear", "Holidays per year", {
    allowZero: true,
    max: 365,
  });
  if (typeof holidaysPerYear !== "number") return holidaysPerYear;

  const vacationDaysPerYear = parseDecimal(
    input.vacationDaysPerYear,
    "vacationDaysPerYear",
    "Vacation days per year",
    { allowZero: true, max: 365 }
  );
  if (typeof vacationDaysPerYear !== "number") return vacationDaysPerYear;

  const totalWorkDaysPerYear = WEEKS_PER_YEAR * daysPerWeek;
  const totalTimeOffDays = holidaysPerYear + vacationDaysPerYear;

  if (totalTimeOffDays >= totalWorkDaysPerYear) {
    return {
      ok: false,
      field: "vacationDaysPerYear",
      error: `Combined holidays and vacation days (${totalTimeOffDays}) must be less than total workdays per year (${totalWorkDaysPerYear}).`,
    };
  }

  const adjustedWorkDaysPerYear = totalWorkDaysPerYear - totalTimeOffDays;
  const adjustmentRatio = adjustedWorkDaysPerYear / totalWorkDaysPerYear;
  const totalWorkHoursPerYear = WEEKS_PER_YEAR * hoursPerWeek;
  const adjustedWorkHoursPerYear = totalWorkHoursPerYear * adjustmentRatio;

  const divisors: Record<SalaryPeriod, number> = {
    hour: totalWorkHoursPerYear,
    day: totalWorkDaysPerYear,
    week: WEEKS_PER_YEAR,
    biweek: 26,
    semimonth: 24,
    month: 12,
    quarter: 4,
    year: 1,
  };

  const unadjustedAnnual = amount * divisors[input.period];
  const adjustedAnnual = unadjustedAnnual * adjustmentRatio;

  const rows: SalaryBreakdownRow[] = PERIOD_ORDER.map((period) => {
    const unadjusted = unadjustedAnnual / divisors[period];
    return {
      period,
      label: SALARY_PERIOD_LABELS[period],
      unadjusted,
      adjusted: unadjusted * adjustmentRatio,
    };
  });

  return {
    ok: true,
    result: {
      inputAmount: amount,
      inputPeriod: input.period,
      hoursPerWeek,
      daysPerWeek,
      holidaysPerYear,
      vacationDaysPerYear,
      totalWorkDaysPerYear,
      adjustedWorkDaysPerYear,
      totalWorkHoursPerYear,
      adjustedWorkHoursPerYear,
      adjustmentRatio,
      unadjustedAnnual,
      adjustedAnnual,
      rows,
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
