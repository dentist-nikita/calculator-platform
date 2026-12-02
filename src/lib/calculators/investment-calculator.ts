import {
  nominalToEffectiveAnnualRate,
  type CompoundingFrequency,
} from "./compound-interest-calculator";

export type ContributionFrequency = "monthly" | "annually";
export type ContributionTiming = "beginning" | "end";

export type InvestmentInput = {
  startingAmount: string;
  years: string;
  returnRate: string;
  compoundingFrequency: CompoundingFrequency;
  additionalContribution: string;
  contributionFrequency: ContributionFrequency;
  contributionTiming: ContributionTiming;
};

export type InvestmentScheduleRow = {
  year: number;
  startingBalance: number;
  contributions: number;
  interestEarned: number;
  endingBalance: number;
  cumulativeContributions: number;
  cumulativeInterest: number;
};

export type InvestmentResult = {
  startingAmount: number;
  totalContributions: number;
  totalPrincipalAndContributions: number;
  totalInterest: number;
  endingBalance: number;
  effectiveAnnualRatePercent: number;
  years: number;
  annualSchedule: InvestmentScheduleRow[];
};

export type InvestmentField = keyof InvestmentInput;

export type InvestmentCalculation =
  | { ok: true; result: InvestmentResult }
  | { ok: false; field: InvestmentField; error: string };

const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INTEGER_PATTERN = /^\d+$/;

function parseNonNegativeDecimal(
  raw: string,
  field: InvestmentField,
  label: string,
  max: number
): { ok: true; value: number } | { ok: false; field: InvestmentField; error: string } {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (trimmed === "") {
    return { ok: false, field, error: `Enter ${label.toLowerCase()}.` };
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
  field: InvestmentField,
  label: string,
  max: number
): { ok: true; value: number } | { ok: false; field: InvestmentField; error: string } {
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
 * Calculates projected investment growth with starting principal, periodic contributions
 * (monthly or annually, beginning or end of period), nominal return rate, and compounding frequency.
 */
export function calculateInvestment(input: InvestmentInput): InvestmentCalculation {
  const startingParsed = parseNonNegativeDecimal(
    input.startingAmount,
    "startingAmount",
    "Starting amount",
    100_000_000
  );
  if (!startingParsed.ok) return startingParsed;

  const yearsParsed = parseNonNegativeInt(input.years, "years", "Investment length", 100);
  if (!yearsParsed.ok) return yearsParsed;

  const rateParsed = parseNonNegativeDecimal(
    input.returnRate,
    "returnRate",
    "Return rate",
    100
  );
  if (!rateParsed.ok) return rateParsed;

  const contributionParsed = parseNonNegativeDecimal(
    input.additionalContribution,
    "additionalContribution",
    "Additional contribution",
    100_000_000
  );
  if (!contributionParsed.ok) return contributionParsed;

  const startingAmount = startingParsed.value;
  const years = yearsParsed.value;
  const nominalRateDecimal = rateParsed.value / 100;
  const contribution = contributionParsed.value;

  const earDecimal = nominalToEffectiveAnnualRate(
    nominalRateDecimal,
    input.compoundingFrequency
  );
  const monthlyRate = earDecimal === 0 ? 0 : Math.pow(1 + earDecimal, 1 / 12) - 1;

  let balance = startingAmount;
  let cumulativeContributions = 0;
  let cumulativeInterest = 0;
  const annualSchedule: InvestmentScheduleRow[] = [];

  for (let year = 1; year <= years; year += 1) {
    const yearStartBalance = balance;
    let yearContributions = 0;
    let yearInterest = 0;

    if (input.contributionFrequency === "monthly") {
      for (let month = 1; month <= 12; month += 1) {
        if (input.contributionTiming === "beginning") {
          balance += contribution;
          yearContributions += contribution;
        }
        const monthInterest = balance * monthlyRate;
        balance += monthInterest;
        yearInterest += monthInterest;
        if (input.contributionTiming === "end") {
          balance += contribution;
          yearContributions += contribution;
        }
      }
    } else {
      if (input.contributionTiming === "beginning") {
        balance += contribution;
        yearContributions += contribution;
      }
      yearInterest = balance * earDecimal;
      balance += yearInterest;
      if (input.contributionTiming === "end") {
        balance += contribution;
        yearContributions += contribution;
      }
    }

    cumulativeContributions += yearContributions;
    cumulativeInterest += yearInterest;

    annualSchedule.push({
      year,
      startingBalance: yearStartBalance,
      contributions: yearContributions,
      interestEarned: yearInterest,
      endingBalance: balance,
      cumulativeContributions,
      cumulativeInterest,
    });
  }

  return {
    ok: true,
    result: {
      startingAmount,
      totalContributions: cumulativeContributions,
      totalPrincipalAndContributions: startingAmount + cumulativeContributions,
      totalInterest: cumulativeInterest,
      endingBalance: balance,
      effectiveAnnualRatePercent: earDecimal * 100,
      years,
      annualSchedule,
    },
  };
}
