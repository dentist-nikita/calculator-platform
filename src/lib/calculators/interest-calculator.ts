import {
  nominalToEffectiveAnnualRate,
  type CompoundingFrequency,
} from "./compound-interest-calculator";

export type ContributionTiming = "beginning" | "end";

export type InterestInput = {
  initialInvestment: string;
  annualContribution: string;
  monthlyContribution: string;
  contributionTiming: ContributionTiming;
  interestRate: string;
  compoundingFrequency: CompoundingFrequency;
  years: string;
  months: string;
  taxRate: string;
  inflationRate: string;
};

export type AnnualInterestRow = {
  year: number;
  deposit: number;
  interest: number;
  tax: number;
  endingBalance: number;
  realEndingBalance: number;
};

export type InterestResult = {
  initialInvestment: number;
  totalContributions: number;
  totalPrincipalAndContributions: number;
  totalGrossInterest: number;
  totalTaxPaid: number;
  totalNetInterest: number;
  endingBalance: number;
  purchasingPower: number;
  effectiveAnnualRatePercent: number;
  totalMonths: number;
  annualSchedule: AnnualInterestRow[];
};

export type InterestField = keyof InterestInput;

export type InterestCalculation =
  | { ok: true; result: InterestResult }
  | { ok: false; field: InterestField; error: string };

const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INTEGER_PATTERN = /^\d+$/;

function parseNonNegativeDecimal(
  raw: string,
  field: InterestField,
  label: string,
  max: number,
  allowEmptyZero = false
): { ok: true; value: number } | { ok: false; field: InterestField; error: string } {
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

function parseNonNegativeInt(
  raw: string,
  field: InterestField,
  label: string,
  max: number,
  allowEmptyZero = false
): { ok: true; value: number } | { ok: false; field: InterestField; error: string } {
  const trimmed = raw.trim();
  if (trimmed === "") {
    if (allowEmptyZero) return { ok: true, value: 0 };
    return { ok: false, field, error: `Enter ${label}.` };
  }
  if (!INTEGER_PATTERN.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a whole number.` };
  }
  const value = Number(trimmed);
  if (!Number.isSafeInteger(value) || value < 0 || value > max) {
    return {
      ok: false,
      field,
      error: `${label} must be a whole number between 0 and ${max}.`,
    };
  }
  return { ok: true, value };
}

/**
 * Simulates investment interest accumulation with periodic contributions,
 * contribution timing (beginning/end), compounding frequency, marginal tax,
 * and inflation-adjusted purchasing power.
 */
export function calculateInterest(input: InterestInput): InterestCalculation {
  const initialParsed = parseNonNegativeDecimal(
    input.initialInvestment,
    "initialInvestment",
    "Initial investment",
    100_000_000
  );
  if (!initialParsed.ok) return initialParsed;

  const annualParsed = parseNonNegativeDecimal(
    input.annualContribution,
    "annualContribution",
    "Annual contribution",
    10_000_000,
    true
  );
  if (!annualParsed.ok) return annualParsed;

  const monthlyParsed = parseNonNegativeDecimal(
    input.monthlyContribution,
    "monthlyContribution",
    "Monthly contribution",
    10_000_000,
    true
  );
  if (!monthlyParsed.ok) return monthlyParsed;

  const rateParsed = parseNonNegativeDecimal(
    input.interestRate,
    "interestRate",
    "Interest rate (APR)",
    100
  );
  if (!rateParsed.ok) return rateParsed;

  const yearsParsed = parseNonNegativeInt(input.years, "years", "Years", 100, true);
  if (!yearsParsed.ok) return yearsParsed;

  const monthsParsed = parseNonNegativeInt(input.months, "months", "Months", 11, true);
  if (!monthsParsed.ok) return monthsParsed;

  const totalMonths = yearsParsed.value * 12 + monthsParsed.value;
  if (totalMonths < 1) {
    return {
      ok: false,
      field: "years",
      error: "Investment length must be at least 1 month.",
    };
  }

  const taxParsed = parseNonNegativeDecimal(
    input.taxRate,
    "taxRate",
    "Tax rate",
    99.99,
    true
  );
  if (!taxParsed.ok) return taxParsed;

  const inflationParsed = parseNonNegativeDecimal(
    input.inflationRate,
    "inflationRate",
    "Inflation rate",
    50,
    true
  );
  if (!inflationParsed.ok) return inflationParsed;

  const initialInvestment = initialParsed.value;
  const annualContribution = annualParsed.value;
  const monthlyContribution = monthlyParsed.value;
  const nominalRate = rateParsed.value / 100;
  const taxRate = taxParsed.value / 100;
  const inflationRate = inflationParsed.value / 100;

  const ear = nominalToEffectiveAnnualRate(nominalRate, input.compoundingFrequency);
  const monthlyRate = ear === 0 ? 0 : Math.pow(1 + ear, 1 / 12) - 1;

  let balance = initialInvestment;
  let totalContributions = 0;
  let totalGrossInterest = 0;
  let totalTaxPaid = 0;
  let totalNetInterest = 0;

  let yearDeposit = 0;
  let yearInterest = 0;
  let yearTax = 0;
  const annualSchedule: AnnualInterestRow[] = [];

  for (let m = 1; m <= totalMonths; m++) {
    let monthContribution = 0;

    if (input.contributionTiming === "beginning") {
      monthContribution += monthlyContribution;
      if ((m - 1) % 12 === 0) {
        monthContribution += annualContribution;
      }
      balance += monthContribution;
      totalContributions += monthContribution;
      yearDeposit += monthContribution;
    }

    const grossInterest = balance * monthlyRate;
    const taxPaid = grossInterest * taxRate;
    const netInterest = grossInterest - taxPaid;

    balance += netInterest;
    totalGrossInterest += grossInterest;
    totalTaxPaid += taxPaid;
    totalNetInterest += netInterest;
    yearInterest += netInterest;
    yearTax += taxPaid;

    if (input.contributionTiming === "end") {
      monthContribution += monthlyContribution;
      if (m % 12 === 0) {
        monthContribution += annualContribution;
      }
      balance += monthContribution;
      totalContributions += monthContribution;
      yearDeposit += monthContribution;
    }

    if (m % 12 === 0 || m === totalMonths) {
      const yearIndex = Math.ceil(m / 12);
      const elapsedYears = m / 12;
      const realEndingBalance =
        inflationRate === 0 ? balance : balance / Math.pow(1 + inflationRate, elapsedYears);

      annualSchedule.push({
        year: yearIndex,
        deposit: yearDeposit,
        interest: yearInterest,
        tax: yearTax,
        endingBalance: balance,
        realEndingBalance,
      });

      yearDeposit = 0;
      yearInterest = 0;
      yearTax = 0;
    }
  }

  const totalYears = totalMonths / 12;
  const purchasingPower =
    inflationRate === 0 ? balance : balance / Math.pow(1 + inflationRate, totalYears);

  return {
    ok: true,
    result: {
      initialInvestment,
      totalContributions,
      totalPrincipalAndContributions: initialInvestment + totalContributions,
      totalGrossInterest,
      totalTaxPaid,
      totalNetInterest,
      endingBalance: balance,
      purchasingPower,
      effectiveAnnualRatePercent: ear * 100,
      totalMonths,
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
