export type AnnuityAdditionTiming = "beginning" | "end";

export type AnnuityInput = {
  startingPrincipal: string;
  annualAddition: string;
  monthlyAddition: string;
  additionTiming: AnnuityAdditionTiming;
  annualGrowthRate: string;
  years: string;
};

export type AnnuityField = keyof AnnuityInput;

export type AnnuityScheduleRow = {
  year: number;
  startingBalance: number;
  additions: number;
  interestEarned: number;
  endingBalance: number;
};

export type AnnuityResult = {
  endingBalance: number;
  startingPrincipal: number;
  totalAdditions: number;
  totalPrincipalAndAdditions: number;
  totalInterestEarned: number;
  years: number;
  annualGrowthRate: number;
  additionTiming: AnnuityAdditionTiming;
  schedule: AnnuityScheduleRow[];
};

export type AnnuityCalculation =
  | { ok: true; result: AnnuityResult }
  | { ok: false; field: AnnuityField; error: string };

const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INTEGER_PATTERN = /^\d+$/;

function parseDecimal(
  raw: string,
  field: AnnuityField,
  label: string,
  min: number,
  max: number,
  allowZero = true
): { ok: true; value: number } | { ok: false; field: AnnuityField; error: string } {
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
  field: AnnuityField,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; field: AnnuityField; error: string } {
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

export function calculateAnnuity(input: AnnuityInput): AnnuityCalculation {
  const principalParsed = parseDecimal(input.startingPrincipal, "startingPrincipal", "Starting principal", 0, 100_000_000, true);
  if (!principalParsed.ok) return principalParsed;
  const startingPrincipal = principalParsed.value;

  const annualAddParsed = parseDecimal(input.annualAddition, "annualAddition", "Annual addition", 0, 10_000_000, true);
  if (!annualAddParsed.ok) return annualAddParsed;
  const annualAddition = annualAddParsed.value;

  const monthlyAddParsed = parseDecimal(input.monthlyAddition, "monthlyAddition", "Monthly addition", 0, 1_000_000, true);
  if (!monthlyAddParsed.ok) return monthlyAddParsed;
  const monthlyAddition = monthlyAddParsed.value;

  const rateParsed = parseDecimal(input.annualGrowthRate, "annualGrowthRate", "Annual growth rate", 0, 50, true);
  if (!rateParsed.ok) return rateParsed;
  const annualGrowthRate = rateParsed.value;
  const rAnnual = annualGrowthRate / 100;
  const rMonthly = Math.pow(1 + rAnnual, 1 / 12) - 1;

  const yearsParsed = parseInteger(input.years, "years", "Years", 1, 80);
  if (!yearsParsed.ok) return yearsParsed;
  const years = yearsParsed.value;

  let balance = startingPrincipal;
  let totalAdditions = 0;
  const schedule: AnnuityScheduleRow[] = [];

  for (let y = 1; y <= years; y++) {
    const startingBalance = balance;
    let yearAdditions = 0;

    for (let m = 0; m < 12; m++) {
      if (input.additionTiming === "beginning") {
        if (m === 0 && annualAddition > 0) {
          balance += annualAddition;
          yearAdditions += annualAddition;
        }
        if (monthlyAddition > 0) {
          balance += monthlyAddition;
          yearAdditions += monthlyAddition;
        }
        balance *= 1 + rMonthly;
      } else {
        balance *= 1 + rMonthly;
        if (monthlyAddition > 0) {
          balance += monthlyAddition;
          yearAdditions += monthlyAddition;
        }
        if (m === 11 && annualAddition > 0) {
          balance += annualAddition;
          yearAdditions += annualAddition;
        }
      }
    }

    const interestEarned = balance - startingBalance - yearAdditions;
    totalAdditions += yearAdditions;
    schedule.push({
      year: y,
      startingBalance,
      additions: yearAdditions,
      interestEarned,
      endingBalance: balance,
    });
  }

  const totalPrincipalAndAdditions = startingPrincipal + totalAdditions;
  const totalInterestEarned = balance - totalPrincipalAndAdditions;

  return {
    ok: true,
    result: {
      endingBalance: balance,
      startingPrincipal,
      totalAdditions,
      totalPrincipalAndAdditions,
      totalInterestEarned,
      years,
      annualGrowthRate,
      additionTiming: input.additionTiming,
      schedule,
    },
  };
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);
}
