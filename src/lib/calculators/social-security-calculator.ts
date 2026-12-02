export const FULL_RETIREMENT_AGE = 67;
export const MIN_CLAIM_AGE = 62;
export const MAX_CLAIM_AGE = 70;

export type SocialSecurityInput = {
  fraMonthlyBenefit: string;
  claimAge1: string;
  claimAge2: string;
  lifeExpectancy: string;
  colaRate: string;
};

export type ClaimScenarioSummary = {
  claimAge: number;
  factorPercent: number;
  initialMonthlyBenefit: number;
  initialAnnualBenefit: number;
  cumulativeBenefit: number;
};

export type SocialSecurityAllAgeRow = {
  claimAge: number;
  factorPercent: number;
  monthlyBenefitToday: number;
  cumulativeBenefit: number;
};

export type SocialSecurityScheduleRow = {
  age: number;
  cumulativeAge1: number;
  cumulativeAge2: number;
  differenceAge2MinusAge1: number;
};

export type SocialSecurityResult = {
  fraMonthlyBenefit: number;
  lifeExpectancy: number;
  colaRate: number;
  scenario1: ClaimScenarioSummary;
  scenario2: ClaimScenarioSummary;
  breakEvenAge: number | null;
  higherLifetimeOption: "age1" | "age2" | "tie";
  lifetimeDifference: number;
  allAgesTable: SocialSecurityAllAgeRow[];
  cumulativeSchedule: SocialSecurityScheduleRow[];
};

export type SocialSecurityField = keyof SocialSecurityInput;

export type SocialSecurityCalculation =
  | { ok: true; result: SocialSecurityResult }
  | { ok: false; field: SocialSecurityField; error: string };

const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INTEGER_PATTERN = /^\d+$/;

function parseDecimal(
  raw: string,
  field: SocialSecurityField,
  label: string,
  min: number,
  max: number,
  allowZero = true
): { ok: true; value: number } | { ok: false; field: SocialSecurityField; error: string } {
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
  field: SocialSecurityField,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; field: SocialSecurityField; error: string } {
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

/**
 * Computes the SSA benefit adjustment factor relative to Full Retirement Age (67).
 * - Early claiming (< 67): -5/9% per month for first 36 months, -5/12% per month beyond 36 months.
 * - Delayed claiming (> 67): +8% per year (+2/3% per month) up to age 70.
 */
export function computeSsaBenefitFactor(claimAge: number): number {
  if (claimAge === FULL_RETIREMENT_AGE) return 1;
  if (claimAge < FULL_RETIREMENT_AGE) {
    const monthsEarly = (FULL_RETIREMENT_AGE - claimAge) * 12;
    const first36 = Math.min(monthsEarly, 36);
    const beyond36 = Math.max(0, monthsEarly - 36);
    const reduction = first36 * (5 / 9 / 100) + beyond36 * (5 / 12 / 100);
    return 1 - reduction;
  }
  const yearsDelayed = claimAge - FULL_RETIREMENT_AGE;
  return 1 + yearsDelayed * 0.08;
}

function computeCumulativeForAge(
  fraMonthlyBenefit: number,
  claimAge: number,
  lifeExpectancy: number,
  colaRate: number
): number {
  const factor = computeSsaBenefitFactor(claimAge);
  const baseAnnual = fraMonthlyBenefit * factor * 12;
  let total = 0;
  for (let age = claimAge; age < lifeExpectancy; age++) {
    total += baseAnnual * Math.pow(1 + colaRate / 100, age - MIN_CLAIM_AGE);
  }
  return total;
}

export function calculateSocialSecurity(input: SocialSecurityInput): SocialSecurityCalculation {
  const fraParsed = parseDecimal(input.fraMonthlyBenefit, "fraMonthlyBenefit", "Monthly benefit at FRA", 0, 100_000, false);
  if (!fraParsed.ok) return fraParsed;
  const fraMonthlyBenefit = fraParsed.value;

  const age1Parsed = parseInteger(input.claimAge1, "claimAge1", "Claiming age A", MIN_CLAIM_AGE, MAX_CLAIM_AGE);
  if (!age1Parsed.ok) return age1Parsed;
  const claimAge1 = age1Parsed.value;

  const age2Parsed = parseInteger(input.claimAge2, "claimAge2", "Claiming age B", MIN_CLAIM_AGE, MAX_CLAIM_AGE);
  if (!age2Parsed.ok) return age2Parsed;
  const claimAge2 = age2Parsed.value;

  const lifeParsed = parseInteger(input.lifeExpectancy, "lifeExpectancy", "Life expectancy", 62, 115);
  if (!lifeParsed.ok) return lifeParsed;
  const lifeExpectancy = lifeParsed.value;

  const maxClaim = Math.max(claimAge1, claimAge2);
  if (lifeExpectancy <= maxClaim) {
    return {
      ok: false,
      field: "lifeExpectancy",
      error: `Life expectancy must be greater than ${maxClaim}.`,
    };
  }

  const colaParsed = parseDecimal(input.colaRate, "colaRate", "Annual COLA", 0, 15, true);
  if (!colaParsed.ok) return colaParsed;
  const colaRate = colaParsed.value;

  const factor1 = computeSsaBenefitFactor(claimAge1);
  const factor2 = computeSsaBenefitFactor(claimAge2);
  const initMonth1 = fraMonthlyBenefit * factor1;
  const initMonth2 = fraMonthlyBenefit * factor2;

  const cumulativeSchedule: SocialSecurityScheduleRow[] = [];
  let cum1 = 0;
  let cum2 = 0;
  let breakEvenAge: number | null = null;
  const laterAge = Math.max(claimAge1, claimAge2);

  for (let age = MIN_CLAIM_AGE; age < lifeExpectancy; age++) {
    const colaMultiplier = Math.pow(1 + colaRate / 100, age - MIN_CLAIM_AGE);
    if (age >= claimAge1) {
      cum1 += initMonth1 * 12 * colaMultiplier;
    }
    if (age >= claimAge2) {
      cum2 += initMonth2 * 12 * colaMultiplier;
    }
    if (
      breakEvenAge === null &&
      claimAge1 !== claimAge2 &&
      age >= laterAge &&
      ((claimAge2 > claimAge1 && cum2 >= cum1) || (claimAge1 > claimAge2 && cum1 >= cum2))
    ) {
      breakEvenAge = age + 1;
    }
    cumulativeSchedule.push({
      age: age + 1,
      cumulativeAge1: cum1,
      cumulativeAge2: cum2,
      differenceAge2MinusAge1: cum2 - cum1,
    });
  }

  const allAgesTable: SocialSecurityAllAgeRow[] = [];
  for (let age = MIN_CLAIM_AGE; age <= MAX_CLAIM_AGE; age++) {
    const factor = computeSsaBenefitFactor(age);
    allAgesTable.push({
      claimAge: age,
      factorPercent: factor * 100,
      monthlyBenefitToday: fraMonthlyBenefit * factor,
      cumulativeBenefit: computeCumulativeForAge(fraMonthlyBenefit, age, lifeExpectancy, colaRate),
    });
  }

  const diff = cum2 - cum1;
  const higherLifetimeOption: "age1" | "age2" | "tie" =
    Math.abs(diff) < 0.01 ? "tie" : diff > 0 ? "age2" : "age1";

  return {
    ok: true,
    result: {
      fraMonthlyBenefit,
      lifeExpectancy,
      colaRate,
      scenario1: {
        claimAge: claimAge1,
        factorPercent: factor1 * 100,
        initialMonthlyBenefit: initMonth1,
        initialAnnualBenefit: initMonth1 * 12,
        cumulativeBenefit: cum1,
      },
      scenario2: {
        claimAge: claimAge2,
        factorPercent: factor2 * 100,
        initialMonthlyBenefit: initMonth2,
        initialAnnualBenefit: initMonth2 * 12,
        cumulativeBenefit: cum2,
      },
      breakEvenAge,
      higherLifetimeOption,
      lifetimeDifference: Math.abs(diff),
      allAgesTable,
      cumulativeSchedule,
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
