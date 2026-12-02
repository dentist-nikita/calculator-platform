export type IraInput = {
  currentBalance: string;
  annualContribution: string;
  expectedReturn: string;
  currentAge: string;
  retirementAge: string;
  currentTaxRate: string;
  retirementTaxRate: string;
};

export type IraScheduleRow = {
  year: number;
  age: number;
  traditionalPreTaxBalance: number;
  traditionalAfterTaxBalance: number;
  rothBalance: number;
  rothAdvantage: number;
};

export type IraWinner = "traditional" | "roth" | "tie";

export type IraResult = {
  yearsToRetirement: number;
  traditionalPreTaxBalance: number;
  traditionalAfterTaxBalance: number;
  rothBalance: number;
  rothAdvantage: number;
  winner: IraWinner;
  winnerAdvantageAmount: number;
  annualSchedule: IraScheduleRow[];
};

export type IraField = keyof IraInput;

export type IraCalculation =
  | { ok: true; result: IraResult }
  | { ok: false; field: IraField; error: string };

const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INTEGER_PATTERN = /^\d+$/;

function parseDecimal(
  raw: string,
  field: IraField,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; field: IraField; error: string } {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (trimmed === "") {
    if (min === 0) return { ok: true, value: 0 };
    return { ok: false, field, error: `Enter a value for ${label.toLowerCase()}.` };
  }
  if (!DECIMAL_PATTERN.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a non-negative number.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value) || value < min || value > max) {
    return { ok: false, field, error: `${label} must be between ${min} and ${max.toLocaleString("en-US")}.` };
  }
  return { ok: true, value };
}

function parseInteger(
  raw: string,
  field: IraField,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; field: IraField; error: string } {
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

export function calculateIra(input: IraInput): IraCalculation {
  const balanceParsed = parseDecimal(input.currentBalance, "currentBalance", "Current balance", 0, 100_000_000);
  if (!balanceParsed.ok) return balanceParsed;

  const contribParsed = parseDecimal(input.annualContribution, "annualContribution", "Annual pre-tax contribution", 0, 100_000);
  if (!contribParsed.ok) return contribParsed;

  const returnParsed = parseDecimal(input.expectedReturn, "expectedReturn", "Expected annual return", 0, 50);
  if (!returnParsed.ok) return returnParsed;

  const currentAgeParsed = parseInteger(input.currentAge, "currentAge", "Current age", 18, 99);
  if (!currentAgeParsed.ok) return currentAgeParsed;

  const retirementAgeParsed = parseInteger(input.retirementAge, "retirementAge", "Retirement age", 19, 100);
  if (!retirementAgeParsed.ok) return retirementAgeParsed;

  if (retirementAgeParsed.value <= currentAgeParsed.value) {
    return {
      ok: false,
      field: "retirementAge",
      error: "Retirement age must be greater than current age.",
    };
  }

  const currentTaxParsed = parseDecimal(input.currentTaxRate, "currentTaxRate", "Current marginal tax rate", 0, 60);
  if (!currentTaxParsed.ok) return currentTaxParsed;

  const retireTaxParsed = parseDecimal(input.retirementTaxRate, "retirementTaxRate", "Expected retirement tax rate", 0, 60);
  if (!retireTaxParsed.ok) return retireTaxParsed;

  const yearsToRetirement = retirementAgeParsed.value - currentAgeParsed.value;
  const r = returnParsed.value / 100;
  const currentTaxFactor = 1 - currentTaxParsed.value / 100;
  const retireTaxFactor = 1 - retireTaxParsed.value / 100;

  let traditionalPreTaxBalance = balanceParsed.value;
  let rothBalance = balanceParsed.value * currentTaxFactor;
  const rothAnnualContrib = contribParsed.value * currentTaxFactor;

  const annualSchedule: IraScheduleRow[] = [];

  for (let y = 0; y < yearsToRetirement; y++) {
    const age = currentAgeParsed.value + y;
    traditionalPreTaxBalance = traditionalPreTaxBalance * (1 + r) + contribParsed.value;
    rothBalance = rothBalance * (1 + r) + rothAnnualContrib;
    const traditionalAfterTaxBalance = traditionalPreTaxBalance * retireTaxFactor;
    const rothAdvantage = rothBalance - traditionalAfterTaxBalance;

    annualSchedule.push({
      year: y + 1,
      age,
      traditionalPreTaxBalance,
      traditionalAfterTaxBalance,
      rothBalance,
      rothAdvantage,
    });
  }

  const traditionalAfterTaxBalance = traditionalPreTaxBalance * retireTaxFactor;
  const rothAdvantage = rothBalance - traditionalAfterTaxBalance;

  let winner: IraWinner = "tie";
  if (Math.abs(rothAdvantage) >= 0.01) {
    winner = rothAdvantage > 0 ? "roth" : "traditional";
  }

  return {
    ok: true,
    result: {
      yearsToRetirement,
      traditionalPreTaxBalance,
      traditionalAfterTaxBalance,
      rothBalance,
      rothAdvantage,
      winner,
      winnerAdvantageAmount: Math.abs(rothAdvantage),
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
