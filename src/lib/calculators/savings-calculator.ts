import {
  nominalToEffectiveAnnualRate,
  type CompoundingFrequency,
} from "./compound-interest-calculator";

export type SavingsInput = {
  initialDeposit: string;
  annualContribution: string;
  monthlyContribution: string;
  interestRate: string;
  compoundingFrequency: CompoundingFrequency;
  years: string;
  taxRate: string;
  inflationRate: string;
  annualIncreaseRate: string;
  monthlyIncreaseRate: string;
};

export type SavingsScheduleRow = {
  year: number;
  deposits: number;
  grossInterest: number;
  taxPaid: number;
  netInterest: number;
  endingBalance: number;
  realEndingBalance: number;
};

export type SavingsResult = {
  initialDeposit: number;
  totalDeposits: number;
  totalPrincipalAndDeposits: number;
  totalGrossInterest: number;
  totalTaxPaid: number;
  totalNetInterest: number;
  endingBalance: number;
  purchasingPower: number;
  effectiveAnnualRatePercent: number;
  years: number;
  annualSchedule: SavingsScheduleRow[];
};

export type SavingsField = keyof SavingsInput;

export type SavingsCalculation =
  | { ok: true; result: SavingsResult }
  | { ok: false; field: SavingsField; error: string };

const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INTEGER_PATTERN = /^\d+$/;

function parseNonNegativeDecimal(
  raw: string,
  field: SavingsField,
  label: string,
  max: number,
  allowEmptyZero = false
): { ok: true; value: number } | { ok: false; field: SavingsField; error: string } {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (trimmed === "") {
    if (allowEmptyZero) return { ok: true, value: 0 };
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
  field: SavingsField,
  label: string,
  max: number
): { ok: true; value: number } | { ok: false; field: SavingsField; error: string } {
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
 * Simulates savings growth with initial deposit, recurring monthly and annual deposits
 * (with optional annual deposit growth), APY/APR compounding, marginal interest tax,
 * and inflation-adjusted purchasing power.
 */
export function calculateSavings(input: SavingsInput): SavingsCalculation {
  const initialParsed = parseNonNegativeDecimal(
    input.initialDeposit,
    "initialDeposit",
    "Initial deposit",
    100_000_000
  );
  if (!initialParsed.ok) return initialParsed;

  const annualParsed = parseNonNegativeDecimal(
    input.annualContribution,
    "annualContribution",
    "Annual contribution",
    100_000_000,
    true
  );
  if (!annualParsed.ok) return annualParsed;

  const monthlyParsed = parseNonNegativeDecimal(
    input.monthlyContribution,
    "monthlyContribution",
    "Monthly contribution",
    100_000_000,
    true
  );
  if (!monthlyParsed.ok) return monthlyParsed;

  const rateParsed = parseNonNegativeDecimal(
    input.interestRate,
    "interestRate",
    "Interest rate",
    100
  );
  if (!rateParsed.ok) return rateParsed;

  const yearsParsed = parseNonNegativeInt(input.years, "years", "Years to save", 100);
  if (!yearsParsed.ok) return yearsParsed;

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

  const annualIncParsed = parseNonNegativeDecimal(
    input.annualIncreaseRate,
    "annualIncreaseRate",
    "Annual contribution increase",
    50,
    true
  );
  if (!annualIncParsed.ok) return annualIncParsed;

  const monthlyIncParsed = parseNonNegativeDecimal(
    input.monthlyIncreaseRate,
    "monthlyIncreaseRate",
    "Monthly contribution increase",
    50,
    true
  );
  if (!monthlyIncParsed.ok) return monthlyIncParsed;

  const initialDeposit = initialParsed.value;
  const baseAnnual = annualParsed.value;
  const baseMonthly = monthlyParsed.value;
  const nominalRateDecimal = rateParsed.value / 100;
  const years = yearsParsed.value;
  const taxDecimal = taxParsed.value / 100;
  const inflationDecimal = inflationParsed.value / 100;
  const annualIncDecimal = annualIncParsed.value / 100;
  const monthlyIncDecimal = monthlyIncParsed.value / 100;

  const earDecimal = nominalToEffectiveAnnualRate(
    nominalRateDecimal,
    input.compoundingFrequency
  );
  const monthlyRate = earDecimal === 0 ? 0 : Math.pow(1 + earDecimal, 1 / 12) - 1;

  let balance = initialDeposit;
  let totalDeposits = 0;
  let totalGrossInterest = 0;
  let totalTaxPaid = 0;
  const annualSchedule: SavingsScheduleRow[] = [];

  for (let year = 1; year <= years; year += 1) {
    const yearAnnualDeposit = baseAnnual * Math.pow(1 + annualIncDecimal, year - 1);
    const yearMonthlyDeposit = baseMonthly * Math.pow(1 + monthlyIncDecimal, year - 1);
    let yearDeposits = 0;
    let yearGrossInterest = 0;

    for (let month = 1; month <= 12; month += 1) {
      const monthInterest = balance * monthlyRate;
      yearGrossInterest += monthInterest;
      balance += monthInterest + yearMonthlyDeposit;
      yearDeposits += yearMonthlyDeposit;
      if (month === 12 && yearAnnualDeposit > 0) {
        balance += yearAnnualDeposit;
        yearDeposits += yearAnnualDeposit;
      }
    }

    const yearTax = yearGrossInterest * taxDecimal;
    balance -= yearTax;
    const yearNetInterest = yearGrossInterest - yearTax;

    totalDeposits += yearDeposits;
    totalGrossInterest += yearGrossInterest;
    totalTaxPaid += yearTax;

    const realEndingBalance =
      inflationDecimal === 0 ? balance : balance / Math.pow(1 + inflationDecimal, year);

    annualSchedule.push({
      year,
      deposits: yearDeposits,
      grossInterest: yearGrossInterest,
      taxPaid: yearTax,
      netInterest: yearNetInterest,
      endingBalance: balance,
      realEndingBalance,
    });
  }

  const purchasingPower =
    years === 0 || inflationDecimal === 0
      ? balance
      : balance / Math.pow(1 + inflationDecimal, years);

  return {
    ok: true,
    result: {
      initialDeposit,
      totalDeposits,
      totalPrincipalAndDeposits: initialDeposit + totalDeposits,
      totalGrossInterest,
      totalTaxPaid,
      totalNetInterest: totalGrossInterest - totalTaxPaid,
      endingBalance: balance,
      purchasingPower,
      effectiveAnnualRatePercent: earDecimal * 100,
      years,
      annualSchedule,
    },
  };
}
