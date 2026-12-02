export type TaxYear = "2026" | "2025";
export type FilingStatus = "single" | "mfj" | "mfs" | "hoh";
export type DeductionMode = "standard" | "itemized";

export type TaxCalculatorInput = {
  taxYear: TaxYear;
  filingStatus: FilingStatus;
  grossIncome: string;
  preTaxDeductions: string;
  deductionMode: DeductionMode;
  itemizedDeductions: string;
  taxCredits: string;
  taxWithheld: string;
};

export type TaxCalculatorField = keyof TaxCalculatorInput;

export type TaxBracketRow = {
  rate: number;
  min: number;
  max: number | null;
  taxableInBracket: number;
  taxInBracket: number;
};

export type TaxCalculatorResult = {
  taxYear: TaxYear;
  filingStatus: FilingStatus;
  grossIncome: number;
  preTaxDeductions: number;
  adjustedGrossIncome: number;
  deductionMode: DeductionMode;
  standardDeduction: number;
  appliedDeduction: number;
  taxableIncome: number;
  taxBeforeCredits: number;
  taxCredits: number;
  estimatedTax: number;
  taxWithheld: number;
  refundOrOwed: number;
  effectiveTaxRate: number;
  marginalTaxRate: number;
  afterTaxIncome: number;
  bracketBreakdown: TaxBracketRow[];
  sourceLabel: string;
};

export type TaxCalculatorCalculation =
  | { ok: true; result: TaxCalculatorResult }
  | { ok: false; field: TaxCalculatorField; error: string };

type BracketDef = { rate: number; upTo: number | null };

export const FILING_STATUS_LABELS: Record<FilingStatus, string> = {
  single: "Single",
  mfj: "Married Filing Jointly",
  mfs: "Married Filing Separately",
  hoh: "Head of Household",
};

export const TAX_YEAR_DATA: Record<
  TaxYear,
  {
    sourceLabel: string;
    standardDeductions: Record<FilingStatus, number>;
    brackets: Record<FilingStatus, BracketDef[]>;
  }
> = {
  "2026": {
    sourceLabel: "IRS Rev. Proc. 2025-32 (Tax Year 2026)",
    standardDeductions: {
      single: 16100,
      mfj: 32200,
      mfs: 16100,
      hoh: 24150,
    },
    brackets: {
      single: [
        { rate: 10, upTo: 12400 },
        { rate: 12, upTo: 50400 },
        { rate: 22, upTo: 105700 },
        { rate: 24, upTo: 201775 },
        { rate: 32, upTo: 256225 },
        { rate: 35, upTo: 640600 },
        { rate: 37, upTo: null },
      ],
      mfj: [
        { rate: 10, upTo: 24800 },
        { rate: 12, upTo: 100800 },
        { rate: 22, upTo: 211400 },
        { rate: 24, upTo: 403550 },
        { rate: 32, upTo: 512450 },
        { rate: 35, upTo: 768700 },
        { rate: 37, upTo: null },
      ],
      mfs: [
        { rate: 10, upTo: 12400 },
        { rate: 12, upTo: 50400 },
        { rate: 22, upTo: 105700 },
        { rate: 24, upTo: 201775 },
        { rate: 32, upTo: 256225 },
        { rate: 35, upTo: 384350 },
        { rate: 37, upTo: null },
      ],
      hoh: [
        { rate: 10, upTo: 17700 },
        { rate: 12, upTo: 67450 },
        { rate: 22, upTo: 105700 },
        { rate: 24, upTo: 201750 },
        { rate: 32, upTo: 256200 },
        { rate: 35, upTo: 640600 },
        { rate: 37, upTo: null },
      ],
    },
  },
  "2025": {
    sourceLabel: "IRS Rev. Proc. 2024-40 (Tax Year 2025)",
    standardDeductions: {
      single: 15000,
      mfj: 30000,
      mfs: 15000,
      hoh: 22500,
    },
    brackets: {
      single: [
        { rate: 10, upTo: 11925 },
        { rate: 12, upTo: 48475 },
        { rate: 22, upTo: 103350 },
        { rate: 24, upTo: 197300 },
        { rate: 32, upTo: 250525 },
        { rate: 35, upTo: 626350 },
        { rate: 37, upTo: null },
      ],
      mfj: [
        { rate: 10, upTo: 23850 },
        { rate: 12, upTo: 96950 },
        { rate: 22, upTo: 206700 },
        { rate: 24, upTo: 394600 },
        { rate: 32, upTo: 501050 },
        { rate: 35, upTo: 751600 },
        { rate: 37, upTo: null },
      ],
      mfs: [
        { rate: 10, upTo: 11925 },
        { rate: 12, upTo: 48475 },
        { rate: 22, upTo: 103350 },
        { rate: 24, upTo: 197300 },
        { rate: 32, upTo: 250525 },
        { rate: 35, upTo: 375800 },
        { rate: 37, upTo: null },
      ],
      hoh: [
        { rate: 10, upTo: 17000 },
        { rate: 12, upTo: 64850 },
        { rate: 22, upTo: 103350 },
        { rate: 24, upTo: 197300 },
        { rate: 32, upTo: 250500 },
        { rate: 35, upTo: 626350 },
        { rate: 37, upTo: null },
      ],
    },
  },
};

const MAX_CURRENCY = 100_000_000;
const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;

function parseNonNegativeCurrency(
  raw: string,
  field: TaxCalculatorField,
  label: string
): number | TaxCalculatorCalculation {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, field, error: `Enter ${label.toLowerCase()}.` };
  }
  if (!DECIMAL_PATTERN.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a valid non-negative number.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, field, error: `${label} must be a finite number.` };
  }
  if (value < 0 || value > MAX_CURRENCY) {
    return {
      ok: false,
      field,
      error: `${label} must be between $0 and $${MAX_CURRENCY.toLocaleString("en-US")}.`,
    };
  }
  return value;
}

export function computeProgressiveFederalTax(
  taxableIncome: number,
  taxYear: TaxYear,
  filingStatus: FilingStatus
): { tax: number; marginalRate: number; breakdown: TaxBracketRow[] } {
  const brackets = TAX_YEAR_DATA[taxYear].brackets[filingStatus];
  let prevMax = 0;
  let totalTax = 0;
  let marginalRate = brackets[0].rate;
  const breakdown: TaxBracketRow[] = [];

  for (const b of brackets) {
    const cap = b.upTo ?? Infinity;
    const taxableInBracket =
      taxableIncome > prevMax ? Math.min(taxableIncome, cap) - prevMax : 0;
    const taxInBracket = taxableInBracket * (b.rate / 100);
    if (taxableInBracket > 0) {
      marginalRate = b.rate;
    }
    totalTax += taxInBracket;
    breakdown.push({
      rate: b.rate,
      min: prevMax,
      max: b.upTo,
      taxableInBracket,
      taxInBracket,
    });
    prevMax = cap;
  }

  return { tax: totalTax, marginalRate, breakdown };
}

export function calculateFederalTax(input: TaxCalculatorInput): TaxCalculatorCalculation {
  const grossIncome = parseNonNegativeCurrency(input.grossIncome, "grossIncome", "Gross Income");
  if (typeof grossIncome !== "number") return grossIncome;

  const preTaxDeductions = parseNonNegativeCurrency(
    input.preTaxDeductions,
    "preTaxDeductions",
    "Pre-Tax Deductions"
  );
  if (typeof preTaxDeductions !== "number") return preTaxDeductions;

  if (preTaxDeductions > grossIncome) {
    return {
      ok: false,
      field: "preTaxDeductions",
      error: "Pre-tax deductions cannot exceed gross income.",
    };
  }

  const itemizedDeductions = parseNonNegativeCurrency(
    input.itemizedDeductions,
    "itemizedDeductions",
    "Itemized Deductions"
  );
  if (typeof itemizedDeductions !== "number") return itemizedDeductions;

  const taxCredits = parseNonNegativeCurrency(input.taxCredits, "taxCredits", "Tax Credits");
  if (typeof taxCredits !== "number") return taxCredits;

  const taxWithheld = parseNonNegativeCurrency(input.taxWithheld, "taxWithheld", "Tax Withheld");
  if (typeof taxWithheld !== "number") return taxWithheld;

  const yearConfig = TAX_YEAR_DATA[input.taxYear];
  const standardDeduction = yearConfig.standardDeductions[input.filingStatus];
  const appliedDeduction =
    input.deductionMode === "itemized" ? itemizedDeductions : standardDeduction;

  const adjustedGrossIncome = Math.max(0, grossIncome - preTaxDeductions);
  const taxableIncome = Math.max(0, adjustedGrossIncome - appliedDeduction);

  const { tax: taxBeforeCredits, marginalRate, breakdown } = computeProgressiveFederalTax(
    taxableIncome,
    input.taxYear,
    input.filingStatus
  );

  const estimatedTax = Math.max(0, taxBeforeCredits - taxCredits);
  const effectiveTaxRate = grossIncome > 0 ? (estimatedTax / grossIncome) * 100 : 0;
  const refundOrOwed = taxWithheld - estimatedTax;
  const afterTaxIncome = grossIncome - preTaxDeductions - estimatedTax;

  return {
    ok: true,
    result: {
      taxYear: input.taxYear,
      filingStatus: input.filingStatus,
      grossIncome,
      preTaxDeductions,
      adjustedGrossIncome,
      deductionMode: input.deductionMode,
      standardDeduction,
      appliedDeduction,
      taxableIncome,
      taxBeforeCredits,
      taxCredits,
      estimatedTax,
      taxWithheld,
      refundOrOwed,
      effectiveTaxRate,
      marginalTaxRate: taxableIncome > 0 ? marginalRate : 0,
      afterTaxIncome,
      bracketBreakdown: breakdown,
      sourceLabel: yearConfig.sourceLabel,
    },
  };
}

export function formatCurrency(value: number): string {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function formatPercent(value: number): string {
  return `${value.toFixed(2)}%`;
}
