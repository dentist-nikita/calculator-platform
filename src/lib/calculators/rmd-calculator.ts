export const IRS_UNIFORM_LIFETIME_TABLE: Record<number, number> = {
  72: 27.4,
  73: 26.5,
  74: 25.5,
  75: 24.6,
  76: 23.7,
  77: 22.9,
  78: 22.0,
  79: 21.1,
  80: 20.2,
  81: 19.4,
  82: 18.5,
  83: 17.7,
  84: 16.8,
  85: 16.0,
  86: 15.2,
  87: 14.4,
  88: 13.7,
  89: 12.9,
  90: 12.2,
  91: 11.5,
  92: 10.8,
  93: 10.1,
  94: 9.5,
  95: 8.9,
  96: 8.4,
  97: 7.8,
  98: 7.3,
  99: 6.8,
  100: 6.4,
  101: 6.0,
  102: 5.6,
  103: 5.2,
  104: 4.9,
  105: 4.6,
  106: 4.3,
  107: 4.1,
  108: 3.9,
  109: 3.7,
  110: 3.5,
  111: 3.4,
  112: 3.3,
  113: 3.1,
  114: 3.0,
  115: 2.9,
  116: 2.8,
  117: 2.7,
  118: 2.5,
  119: 2.3,
  120: 2.0,
};

export function getUniformLifetimeFactor(age: number): number {
  if (age >= 120) return 2.0;
  return IRS_UNIFORM_LIFETIME_TABLE[age] ?? 27.4;
}

export function getRmdStartAge(birthYear: number): 72 | 73 | 75 {
  if (birthYear <= 1950) return 72;
  if (birthYear <= 1959) return 73;
  return 75;
}

export type RmdInput = {
  birthYear: string;
  rmdYear: string;
  accountBalance: string;
  spouseSoleBeneficiary: "no" | "yes";
  spouseBirthYear: string;
  estimatedReturn: string;
};

export type RmdField = keyof RmdInput;

export type RmdScheduleRow = {
  year: number;
  age: number;
  beginningBalance: number;
  distributionPeriod: number;
  rmdAmount: number;
  endingBalance: number;
};

export type RmdResult = {
  birthYear: number;
  rmdYear: number;
  ageInRmdYear: number;
  rmdStartAge: 72 | 73 | 75;
  firstRmdYear: number;
  rmdRequiredThisYear: boolean;
  distributionPeriod: number | null;
  rmdAmount: number;
  accountBalance: number;
  usesTableII: boolean;
  spouseAgeInRmdYear: number | null;
  sourceCitation: string;
  schedule: RmdScheduleRow[];
};

export type RmdCalculation =
  | { ok: true; result: RmdResult }
  | { ok: false; field: RmdField; error: string };

const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INTEGER_PATTERN = /^\d+$/;

function parseDecimal(
  raw: string,
  field: RmdField,
  label: string,
  min: number,
  max: number,
  allowZero = true
): { ok: true; value: number } | { ok: false; field: RmdField; error: string } {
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
  field: RmdField,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; field: RmdField; error: string } {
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

export function calculateRmd(input: RmdInput): RmdCalculation {
  const birthParsed = parseInteger(input.birthYear, "birthYear", "Your year of birth", 1905, 2005);
  if (!birthParsed.ok) return birthParsed;
  const birthYear = birthParsed.value;

  const rmdYearParsed = parseInteger(input.rmdYear, "rmdYear", "RMD distribution year", 2024, 2050);
  if (!rmdYearParsed.ok) return rmdYearParsed;
  const rmdYear = rmdYearParsed.value;

  const ageInRmdYear = rmdYear - birthYear;
  if (ageInRmdYear < 18 || ageInRmdYear > 125) {
    return {
      ok: false,
      field: "rmdYear",
      error: "RMD year must place your age between 18 and 125.",
    };
  }

  const balanceParsed = parseDecimal(input.accountBalance, "accountBalance", "Prior Dec 31 account balance", 0, 100_000_000, true);
  if (!balanceParsed.ok) return balanceParsed;
  const accountBalance = balanceParsed.value;

  const returnParsed = parseDecimal(input.estimatedReturn, "estimatedReturn", "Estimated annual return", 0, 25, true);
  if (!returnParsed.ok) return returnParsed;
  const rAnnual = returnParsed.value / 100;

  let spouseAgeInRmdYear: number | null = null;
  let usesTableII = false;

  if (input.spouseSoleBeneficiary === "yes") {
    const spBirthParsed = parseInteger(
      input.spouseBirthYear,
      "spouseBirthYear",
      "Spouse's year of birth",
      1905,
      2015
    );
    if (!spBirthParsed.ok) return spBirthParsed;
    spouseAgeInRmdYear = rmdYear - spBirthParsed.value;
    if (spouseAgeInRmdYear < 18 || spouseAgeInRmdYear > 125) {
      return {
        ok: false,
        field: "spouseBirthYear",
        error: "Spouse's age in RMD year must be between 18 and 125.",
      };
    }
    if (ageInRmdYear - spouseAgeInRmdYear > 10) {
      usesTableII = true;
    }
  }

  const rmdStartAge = getRmdStartAge(birthYear);
  const firstRmdYear = birthYear + rmdStartAge;
  const rmdRequiredThisYear = ageInRmdYear >= rmdStartAge;

  const distributionPeriod = rmdRequiredThisYear
    ? getUniformLifetimeFactor(ageInRmdYear)
    : null;
  const rmdAmount =
    rmdRequiredThisYear && distributionPeriod !== null
      ? accountBalance / distributionPeriod
      : 0;

  // Project schedule from max(ageInRmdYear, rmdStartAge) through age 100
  const schedule: RmdScheduleRow[] = [];
  let projBalance = accountBalance;

  // If before RMD start age, grow balance until first RMD year
  if (ageInRmdYear < rmdStartAge) {
    const yearsUntilStart = rmdStartAge - ageInRmdYear;
    projBalance = accountBalance * Math.pow(1 + rAnnual, yearsUntilStart);
  }

  const startScheduleAge = Math.max(ageInRmdYear, rmdStartAge);
  const endScheduleAge = Math.min(100, Math.max(startScheduleAge + 5, 95));

  for (let age = startScheduleAge; age <= endScheduleAge; age++) {
    const year = birthYear + age;
    const factor = getUniformLifetimeFactor(age);
    const rmd = projBalance / factor;
    const endingBalance = Math.max(0, (projBalance - rmd) * (1 + rAnnual));
    schedule.push({
      year,
      age,
      beginningBalance: projBalance,
      distributionPeriod: factor,
      rmdAmount: rmd,
      endingBalance,
    });
    projBalance = endingBalance;
  }

  return {
    ok: true,
    result: {
      birthYear,
      rmdYear,
      ageInRmdYear,
      rmdStartAge,
      firstRmdYear,
      rmdRequiredThisYear,
      distributionPeriod,
      rmdAmount,
      accountBalance,
      usesTableII,
      spouseAgeInRmdYear,
      sourceCitation: "IRS Publication 590-B (Table III, Uniform Lifetime Table) & SECURE 2.0 Act §107",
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
