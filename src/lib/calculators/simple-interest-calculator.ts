export type SimpleInterestSolveFor = "balance" | "principal" | "rate" | "term";
export type RatePeriod = "year" | "month";
export type TermUnit = "years" | "months";

export type SimpleInterestInput = {
  solveFor: SimpleInterestSolveFor;
  balance: string;
  principal: string;
  rate: string;
  ratePeriod: RatePeriod;
  term: string;
  termUnit: TermUnit;
};

export type SimpleInterestField = keyof SimpleInterestInput;

export type SimpleInterestRow = {
  year: number;
  interestEarned: number;
  cumulativeInterest: number;
  endingBalance: number;
};

export type SimpleInterestResult = {
  solveFor: SimpleInterestSolveFor;
  balance: number;
  principal: number;
  annualRatePercent: number;
  rateInSelectedPeriodPercent: number;
  ratePeriod: RatePeriod;
  termYears: number;
  termInSelectedUnit: number;
  termUnit: TermUnit;
  totalInterest: number;
  schedule: SimpleInterestRow[];
};

export type SimpleInterestCalculation =
  | { ok: true; result: SimpleInterestResult }
  | { ok: false; field: SimpleInterestField; error: string };

const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;

function parseNonNegativeDecimal(
  raw: string,
  field: SimpleInterestField,
  label: string,
  max: number,
  mustBePositive = false
): { ok: true; value: number } | { ok: false; field: SimpleInterestField; error: string } {
  const trimmed = raw.trim();
  if (trimmed === "") {
    return { ok: false, field, error: `Enter ${label}.` };
  }
  if (!DECIMAL_PATTERN.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a non-negative number.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value) || value < 0 || value > max || (mustBePositive && value <= 0)) {
    return {
      ok: false,
      field,
      error: mustBePositive
        ? `${label} must be greater than 0 and at most ${max.toLocaleString("en-US")}.`
        : `${label} must be between 0 and ${max.toLocaleString("en-US")}.`,
    };
  }
  return { ok: true, value };
}

export function calculateSimpleInterest(input: SimpleInterestInput): SimpleInterestCalculation {
  let principal = 0;
  let balance = 0;
  let annualRatePercent = 0;
  let termYears = 0;

  if (input.solveFor !== "principal") {
    const pRes = parseNonNegativeDecimal(
      input.principal,
      "principal",
      "Principal",
      100_000_000,
      input.solveFor === "rate" || input.solveFor === "term"
    );
    if (!pRes.ok) return pRes;
    principal = pRes.value;
  }

  if (input.solveFor !== "balance") {
    const bRes = parseNonNegativeDecimal(input.balance, "balance", "End balance", 1_000_000_000);
    if (!bRes.ok) return bRes;
    balance = bRes.value;
  }

  if (input.solveFor !== "rate") {
    const rRes = parseNonNegativeDecimal(
      input.rate,
      "rate",
      "Interest rate",
      1_000,
      input.solveFor === "term"
    );
    if (!rRes.ok) return rRes;
    annualRatePercent = input.ratePeriod === "month" ? rRes.value * 12 : rRes.value;
  }

  if (input.solveFor !== "term") {
    const tRes = parseNonNegativeDecimal(
      input.term,
      "term",
      "Term",
      1_200,
      input.solveFor === "rate"
    );
    if (!tRes.ok) return tRes;
    termYears = input.termUnit === "months" ? tRes.value / 12 : tRes.value;
  }

  switch (input.solveFor) {
    case "balance": {
      const r = annualRatePercent / 100;
      const interest = principal * r * termYears;
      balance = principal + interest;
      break;
    }
    case "principal": {
      const r = annualRatePercent / 100;
      const denom = 1 + r * termYears;
      principal = balance / denom;
      break;
    }
    case "rate": {
      if (balance < principal) {
        return {
          ok: false,
          field: "balance",
          error: "End balance must be at least equal to the Principal for a non-negative interest rate.",
        };
      }
      const r = (balance - principal) / (principal * termYears);
      annualRatePercent = r * 100;
      break;
    }
    case "term": {
      if (balance < principal) {
        return {
          ok: false,
          field: "balance",
          error: "End balance must be at least equal to the Principal.",
        };
      }
      const r = annualRatePercent / 100;
      termYears = (balance - principal) / (principal * r);
      break;
    }
  }

  const totalInterest = balance - principal;
  const rateInSelectedPeriodPercent =
    input.ratePeriod === "month" ? annualRatePercent / 12 : annualRatePercent;
  const termInSelectedUnit = input.termUnit === "months" ? termYears * 12 : termYears;

  const scheduleYears = Math.min(Math.floor(termYears), 100);
  const schedule: SimpleInterestRow[] = [];
  const annualInterest = principal * (annualRatePercent / 100);

  for (let y = 1; y <= scheduleYears; y++) {
    const cumulativeInterest = annualInterest * y;
    schedule.push({
      year: y,
      interestEarned: annualInterest,
      cumulativeInterest,
      endingBalance: principal + cumulativeInterest,
    });
  }

  return {
    ok: true,
    result: {
      solveFor: input.solveFor,
      balance,
      principal,
      annualRatePercent,
      rateInSelectedPeriodPercent,
      ratePeriod: input.ratePeriod,
      termYears,
      termInSelectedUnit,
      termUnit: input.termUnit,
      totalInterest,
      schedule,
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
