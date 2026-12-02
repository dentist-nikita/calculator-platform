export type EstateTaxYear = "2025" | "2026";

export const ESTATE_TAX_EXEMPTIONS: Record<EstateTaxYear, number> = {
  "2025": 13_990_000,
  "2026": 15_000_000,
};

export const ESTATE_TAX_YEAR_LABELS: Record<EstateTaxYear, string> = {
  "2025": "2025 ($13.99M exemption)",
  "2026": "2026 ($15.00M exemption)",
};

export type EstateTaxInput = {
  taxYear: EstateTaxYear;
  residence: string;
  stocks: string;
  savings: string;
  vehicles: string;
  retirement: string;
  lifeInsurance: string;
  otherAssets: string;
  debts: string;
  funeralAndAdmin: string;
  charitable: string;
  stateEstateTax: string;
  lifetimeGifted: string;
};

export type EstateTaxField = keyof EstateTaxInput;

export type EstateTaxResult = {
  taxYear: EstateTaxYear;
  exemptionAmount: number;
  grossEstate: number;
  totalDeductions: number;
  taxableEstate: number;
  lifetimeGifted: number;
  taxBase: number;
  amountOverExemption: number;
  tentativeTaxOnBase: number;
  applicableCreditAmount: number;
  estimatedFederalEstateTax: number;
  effectiveTaxRatePercent: number;
  netEstateAfterFederalTax: number;
};

export type EstateTaxCalculation =
  | { ok: true; result: EstateTaxResult }
  | { ok: false; field: EstateTaxField; error: string };

const MAX_DOLLAR_INPUT = 1_000_000_000_000; // $1 trillion upper bound

/**
 * IRC § 2001(c) progressive unified estate and gift tax rate schedule.
 */
const IRC_2001C_BRACKETS: ReadonlyArray<{
  upTo: number;
  baseTax: number;
  rate: number;
  over: number;
}> = [
  { upTo: 10_000, baseTax: 0, rate: 0.18, over: 0 },
  { upTo: 20_000, baseTax: 1_800, rate: 0.2, over: 10_000 },
  { upTo: 40_000, baseTax: 3_800, rate: 0.22, over: 20_000 },
  { upTo: 60_000, baseTax: 8_200, rate: 0.24, over: 40_000 },
  { upTo: 80_000, baseTax: 13_000, rate: 0.26, over: 60_000 },
  { upTo: 100_000, baseTax: 18_200, rate: 0.28, over: 80_000 },
  { upTo: 150_000, baseTax: 23_800, rate: 0.3, over: 100_000 },
  { upTo: 250_000, baseTax: 38_800, rate: 0.32, over: 150_000 },
  { upTo: 500_000, baseTax: 70_800, rate: 0.34, over: 250_000 },
  { upTo: 750_000, baseTax: 155_800, rate: 0.37, over: 500_000 },
  { upTo: 1_000_000, baseTax: 248_300, rate: 0.39, over: 750_000 },
  { upTo: Number.POSITIVE_INFINITY, baseTax: 345_800, rate: 0.4, over: 1_000_000 },
];

export function computeTentativeTax(amount: number): number {
  if (amount <= 0) return 0;
  for (const bracket of IRC_2001C_BRACKETS) {
    if (amount <= bracket.upTo) {
      return bracket.baseTax + (amount - bracket.over) * bracket.rate;
    }
  }
  return 0;
}

function parseNonNegativeCurrency(
  raw: string,
  label: string
): { ok: true; value: number } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (trimmed.length === 0) {
    return { ok: true, value: 0 };
  }
  if (trimmed.length > 32) {
    return { ok: false, error: `${label} must be 32 characters or fewer.` };
  }
  const normalized = trimmed.replace(/[$,\s]/g, "");
  if (!/^-?\d*(\.\d+)?$/.test(normalized) || normalized === "" || normalized === ".") {
    return { ok: false, error: `Enter a valid dollar amount for ${label}.` };
  }
  const parsed = Number(normalized);
  if (!Number.isFinite(parsed)) {
    return { ok: false, error: `${label} must be a finite number.` };
  }
  if (parsed < 0) {
    return { ok: false, error: `${label} cannot be negative.` };
  }
  if (parsed > MAX_DOLLAR_INPUT) {
    return { ok: false, error: `${label} must be $1 trillion or less.` };
  }
  return { ok: true, value: parsed };
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function calculateEstateTax(input: EstateTaxInput): EstateTaxCalculation {
  const fields: Array<[EstateTaxField, string]> = [
    ["residence", "Residence & real estate"],
    ["stocks", "Stocks, bonds & investments"],
    ["savings", "Savings, CDs & checking"],
    ["vehicles", "Vehicles & personal property"],
    ["retirement", "Retirement plans"],
    ["lifeInsurance", "Life insurance benefit"],
    ["otherAssets", "Other assets"],
    ["debts", "Debts & mortgages"],
    ["funeralAndAdmin", "Funeral & administration expenses"],
    ["charitable", "Charitable contributions"],
    ["stateEstateTax", "State estate or inheritance taxes"],
    ["lifetimeGifted", "Lifetime taxable gifts"],
  ];

  const parsed: Record<string, number> = {};
  for (const [key, label] of fields) {
    const res = parseNonNegativeCurrency(input[key] as string, label);
    if (!res.ok) {
      return { ok: false, field: key, error: res.error };
    }
    parsed[key] = res.value;
  }

  const grossEstate =
    parsed.residence +
    parsed.stocks +
    parsed.savings +
    parsed.vehicles +
    parsed.retirement +
    parsed.lifeInsurance +
    parsed.otherAssets;

  const totalDeductions =
    parsed.debts + parsed.funeralAndAdmin + parsed.charitable + parsed.stateEstateTax;

  const taxableEstate = Math.max(0, grossEstate - totalDeductions);
  const lifetimeGifted = parsed.lifetimeGifted;
  const taxBase = taxableEstate + lifetimeGifted;

  const exemptionAmount = ESTATE_TAX_EXEMPTIONS[input.taxYear];
  const tentativeTaxOnBase = computeTentativeTax(taxBase);
  const applicableCreditAmount = computeTentativeTax(exemptionAmount);
  const estimatedFederalEstateTax = Math.max(0, tentativeTaxOnBase - applicableCreditAmount);
  const amountOverExemption = Math.max(0, taxBase - exemptionAmount);

  const effectiveTaxRatePercent =
    grossEstate > 0 ? (estimatedFederalEstateTax / grossEstate) * 100 : 0;
  const netEstateAfterFederalTax = Math.max(0, taxableEstate - estimatedFederalEstateTax);

  return {
    ok: true,
    result: {
      taxYear: input.taxYear,
      exemptionAmount,
      grossEstate,
      totalDeductions,
      taxableEstate,
      lifetimeGifted,
      taxBase,
      amountOverExemption,
      tentativeTaxOnBase,
      applicableCreditAmount,
      estimatedFederalEstateTax,
      effectiveTaxRatePercent,
      netEstateAfterFederalTax,
    },
  };
}
