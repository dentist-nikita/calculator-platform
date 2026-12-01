export type CompoundingFrequency =
  | "annually"
  | "semiannually"
  | "quarterly"
  | "monthly"
  | "semimonthly"
  | "biweekly"
  | "weekly"
  | "daily"
  | "continuously";

export type CompoundInterestMode = "growth" | "convert";

export type CompoundingOption = {
  value: CompoundingFrequency;
  label: string;
  periodsPerYear: number | null;
};

export const COMPOUNDING_OPTIONS: readonly CompoundingOption[] = [
  { value: "annually", label: "Annually (APY)", periodsPerYear: 1 },
  { value: "semiannually", label: "Semiannually", periodsPerYear: 2 },
  { value: "quarterly", label: "Quarterly", periodsPerYear: 4 },
  { value: "monthly", label: "Monthly (APR)", periodsPerYear: 12 },
  { value: "semimonthly", label: "Semimonthly", periodsPerYear: 24 },
  { value: "biweekly", label: "Biweekly", periodsPerYear: 26 },
  { value: "weekly", label: "Weekly", periodsPerYear: 52 },
  { value: "daily", label: "Daily", periodsPerYear: 365 },
  { value: "continuously", label: "Continuously", periodsPerYear: null },
] as const;

const PERIODS_MAP: Record<CompoundingFrequency, number | null> = {
  annually: 1,
  semiannually: 2,
  quarterly: 4,
  monthly: 12,
  semimonthly: 24,
  biweekly: 26,
  weekly: 52,
  daily: 365,
  continuously: null,
};

export type CompoundGrowthInput = {
  principal: string;
  interestRate: string;
  compoundingFrequency: CompoundingFrequency;
  years: string;
  monthlyContribution: string;
};

export type CompoundGrowthYearRow = {
  year: number;
  contributions: number;
  interestEarned: number;
  endingBalance: number;
};

export type CompoundGrowthResult = {
  principal: number;
  totalContributions: number;
  totalInterest: number;
  endingBalance: number;
  effectiveAnnualRatePercent: number;
  principalFutureValue: number;
  contributionsFutureValue: number;
  years: number;
  annualSchedule: CompoundGrowthYearRow[];
};

export type CompoundGrowthField = keyof CompoundGrowthInput;

export type CompoundGrowthCalculation =
  | { ok: true; result: CompoundGrowthResult }
  | { ok: false; field: CompoundGrowthField; error: string };

export type RateConversionInput = {
  rate: string;
  fromFrequency: CompoundingFrequency;
  toFrequency: CompoundingFrequency;
};

export type RateConversionResult = {
  inputRatePercent: number;
  convertedRatePercent: number;
  effectiveAnnualRatePercent: number;
  periodicRatePercent: number | null;
  fromFrequency: CompoundingFrequency;
  toFrequency: CompoundingFrequency;
  doublingTimeYears: number | null;
  ruleOf72Years: number | null;
};

export type RateConversionField = keyof RateConversionInput;

export type RateConversionCalculation =
  | { ok: true; result: RateConversionResult }
  | { ok: false; field: RateConversionField; error: string };

const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;

function parseNonNegativeDecimal<F extends string>(
  raw: string,
  field: F,
  label: string,
  max: number,
  allowEmptyZero = false
): { ok: true; value: number } | { ok: false; field: F; error: string } {
  const trimmed = raw.trim();
  if (trimmed === "") {
    if (allowEmptyZero) return { ok: true, value: 0 };
    return { ok: false, field, error: `Enter ${label}.` };
  }
  if (!DECIMAL_PATTERN.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a non-negative number.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value) || value < 0 || value > max) {
    return {
      ok: false,
      field,
      error: `${label} must be between 0 and ${max.toLocaleString("en-US")}.`,
    };
  }
  return { ok: true, value };
}

/**
 * Converts a nominal annual rate (decimal, e.g. 0.06) at a given compounding frequency
 * into an Effective Annual Rate (APY, decimal).
 */
export function nominalToEffectiveAnnualRate(
  nominalRateDecimal: number,
  frequency: CompoundingFrequency
): number {
  if (nominalRateDecimal === 0) return 0;
  const n = PERIODS_MAP[frequency];
  if (n === null) {
    return Math.exp(nominalRateDecimal) - 1;
  }
  return Math.pow(1 + nominalRateDecimal / n, n) - 1;
}

/**
 * Converts an Effective Annual Rate (APY, decimal) into an equivalent nominal annual rate
 * at the target compounding frequency.
 */
export function effectiveAnnualToNominalRate(
  effectiveAnnualRateDecimal: number,
  targetFrequency: CompoundingFrequency
): number {
  if (effectiveAnnualRateDecimal === 0) return 0;
  const n = PERIODS_MAP[targetFrequency];
  if (n === null) {
    return Math.log(1 + effectiveAnnualRateDecimal);
  }
  return n * (Math.pow(1 + effectiveAnnualRateDecimal, 1 / n) - 1);
}

/**
 * Calculates compound interest growth with optional monthly contributions.
 */
export function calculateCompoundGrowth(input: CompoundGrowthInput): CompoundGrowthCalculation {
  const principalParsed = parseNonNegativeDecimal(
    input.principal,
    "principal",
    "Initial principal",
    100_000_000
  );
  if (!principalParsed.ok) return principalParsed;

  const rateParsed = parseNonNegativeDecimal(
    input.interestRate,
    "interestRate",
    "Interest rate (APR)",
    100
  );
  if (!rateParsed.ok) return rateParsed;

  const yearsParsed = parseNonNegativeDecimal(
    input.years,
    "years",
    "Investment length (years)",
    100
  );
  if (!yearsParsed.ok) return yearsParsed;

  const monthlyParsed = parseNonNegativeDecimal(
    input.monthlyContribution,
    "monthlyContribution",
    "Monthly contribution",
    10_000_000,
    true
  );
  if (!monthlyParsed.ok) return monthlyParsed;

  const P = principalParsed.value;
  const nominalDecimal = rateParsed.value / 100;
  const t = yearsParsed.value;
  const C = monthlyParsed.value;

  const ear = nominalToEffectiveAnnualRate(nominalDecimal, input.compoundingFrequency);
  const effectiveMonthlyRate = ear === 0 ? 0 : Math.pow(1 + ear, 1 / 12) - 1;

  const principalFV = P * Math.pow(1 + ear, t);
  const totalMonths = t * 12;
  const contributionsFV =
    C === 0
      ? 0
      : effectiveMonthlyRate === 0
      ? C * totalMonths
      : C * ((Math.pow(1 + effectiveMonthlyRate, totalMonths) - 1) / effectiveMonthlyRate);

  const endingBalance = principalFV + contributionsFV;
  const totalContributions = P + C * totalMonths;
  const totalInterest = endingBalance - totalContributions;

  const annualSchedule: CompoundGrowthYearRow[] = [];
  const wholeYears = Math.floor(t);
  for (let y = 1; y <= wholeYears; y++) {
    const pAtY = P * Math.pow(1 + ear, y);
    const mAtY = y * 12;
    const cAtY =
      C === 0
        ? 0
        : effectiveMonthlyRate === 0
        ? C * mAtY
        : C * ((Math.pow(1 + effectiveMonthlyRate, mAtY) - 1) / effectiveMonthlyRate);
    const bal = pAtY + cAtY;
    const contrib = P + C * mAtY;
    annualSchedule.push({
      year: y,
      contributions: contrib,
      interestEarned: bal - contrib,
      endingBalance: bal,
    });
  }

  return {
    ok: true,
    result: {
      principal: P,
      totalContributions,
      totalInterest,
      endingBalance,
      effectiveAnnualRatePercent: ear * 100,
      principalFutureValue: principalFV,
      contributionsFutureValue: contributionsFV,
      years: t,
      annualSchedule,
    },
  };
}

/**
 * Converts an interest rate between compounding frequencies and computes APY.
 */
export function convertCompoundingRate(input: RateConversionInput): RateConversionCalculation {
  const rateParsed = parseNonNegativeDecimal(input.rate, "rate", "Interest rate", 100);
  if (!rateParsed.ok) return rateParsed;

  const inputDecimal = rateParsed.value / 100;
  const ear = nominalToEffectiveAnnualRate(inputDecimal, input.fromFrequency);
  const convertedDecimal =
    input.fromFrequency === input.toFrequency
      ? inputDecimal
      : effectiveAnnualToNominalRate(ear, input.toFrequency);

  const toPeriods = PERIODS_MAP[input.toFrequency];
  const periodicRatePercent = toPeriods !== null ? (convertedDecimal / toPeriods) * 100 : null;

  const earPercent = ear * 100;
  const doublingTimeYears = ear > 0 ? Math.log(2) / Math.log(1 + ear) : null;
  const ruleOf72Years = earPercent > 0 ? 72 / earPercent : null;

  return {
    ok: true,
    result: {
      inputRatePercent: rateParsed.value,
      convertedRatePercent: convertedDecimal * 100,
      effectiveAnnualRatePercent: earPercent,
      periodicRatePercent,
      fromFrequency: input.fromFrequency,
      toFrequency: input.toFrequency,
      doublingTimeYears,
      ruleOf72Years,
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

export function formatPercent(value: number, maxDecimals = 5): string {
  return `${new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: maxDecimals,
  }).format(value)}%`;
}
