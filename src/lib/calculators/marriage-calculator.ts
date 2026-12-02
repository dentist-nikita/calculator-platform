export type TaxYear = "2025" | "2026";
export type PreMarriageStatus = "single" | "hoh";
export type DeductionMode = "standard" | "itemized";

export type SpouseTaxInput = {
  salaryIncome: string;
  interestDividends: string;
  qualifiedDividends: string;
  preTaxSavings: string;
  filingStatus: PreMarriageStatus;
  deductionMode: DeductionMode;
  itemizedDeduction: string;
  dependents: string;
};

export type MarriageTaxInput = {
  taxYear: TaxYear;
  stateTaxRate: string;
  spouse1: SpouseTaxInput;
  spouse2: SpouseTaxInput;
};

export type MarriageField =
  | "stateTaxRate"
  | `spouse1.${keyof SpouseTaxInput}`
  | `spouse2.${keyof SpouseTaxInput}`;

type Bracket = readonly [limit: number, rate: number];

type YearTaxConfig = {
  standardDeduction: Record<PreMarriageStatus | "mfj", number>;
  ordinaryBrackets: Record<PreMarriageStatus | "mfj", readonly Bracket[]>;
  ltcgBrackets: Record<PreMarriageStatus | "mfj", readonly Bracket[]>;
  niitThreshold: Record<PreMarriageStatus | "mfj", number>;
  addlMedicareThreshold: Record<PreMarriageStatus | "mfj", number>;
  ctcPhaseout: Record<PreMarriageStatus | "mfj", number>;
};

const TAX_CONFIGS: Record<TaxYear, YearTaxConfig> = {
  "2025": {
    standardDeduction: {
      single: 15750,
      hoh: 23625,
      mfj: 31500,
    },
    ordinaryBrackets: {
      single: [
        [11925, 0.1],
        [48475, 0.12],
        [103350, 0.22],
        [197300, 0.24],
        [250525, 0.32],
        [626350, 0.35],
        [Infinity, 0.37],
      ],
      hoh: [
        [17000, 0.1],
        [64850, 0.12],
        [103350, 0.22],
        [197300, 0.24],
        [250500, 0.32],
        [626350, 0.35],
        [Infinity, 0.37],
      ],
      mfj: [
        [23850, 0.1],
        [96950, 0.12],
        [206700, 0.22],
        [394600, 0.24],
        [501050, 0.32],
        [751600, 0.35],
        [Infinity, 0.37],
      ],
    },
    ltcgBrackets: {
      single: [
        [48350, 0],
        [533400, 0.15],
        [Infinity, 0.2],
      ],
      hoh: [
        [64750, 0],
        [566700, 0.15],
        [Infinity, 0.2],
      ],
      mfj: [
        [96700, 0],
        [600050, 0.15],
        [Infinity, 0.2],
      ],
    },
    niitThreshold: { single: 200000, hoh: 200000, mfj: 250000 },
    addlMedicareThreshold: { single: 200000, hoh: 200000, mfj: 250000 },
    ctcPhaseout: { single: 200000, hoh: 200000, mfj: 400000 },
  },
  "2026": {
    standardDeduction: {
      single: 16100,
      hoh: 24150,
      mfj: 32200,
    },
    ordinaryBrackets: {
      single: [
        [12400, 0.1],
        [50400, 0.12],
        [105700, 0.22],
        [201775, 0.24],
        [256225, 0.32],
        [640600, 0.35],
        [Infinity, 0.37],
      ],
      hoh: [
        [17000, 0.1],
        [64850, 0.12],
        [103350, 0.22],
        [197300, 0.24],
        [250500, 0.32],
        [626350, 0.35],
        [Infinity, 0.37],
      ],
      mfj: [
        [24800, 0.1],
        [100800, 0.12],
        [211400, 0.22],
        [403550, 0.24],
        [512450, 0.32],
        [768700, 0.35],
        [Infinity, 0.37],
      ],
    },
    ltcgBrackets: {
      single: [
        [49450, 0],
        [545500, 0.15],
        [Infinity, 0.2],
      ],
      hoh: [
        [66200, 0],
        [579600, 0.15],
        [Infinity, 0.2],
      ],
      mfj: [
        [98900, 0],
        [613700, 0.15],
        [Infinity, 0.2],
      ],
    },
    niitThreshold: { single: 200000, hoh: 200000, mfj: 250000 },
    addlMedicareThreshold: { single: 200000, hoh: 200000, mfj: 250000 },
    ctcPhaseout: { single: 200000, hoh: 200000, mfj: 400000 },
  },
};

export type TaxProfileSummary = {
  grossIncome: number;
  agi: number;
  deductionUsed: number;
  taxableIncome: number;
  federalTax: number;
  stateTax: number;
  totalTax: number;
  effectiveRate: number;
};

export type MarriageTaxResult = {
  taxYear: TaxYear;
  spouse1: TaxProfileSummary;
  spouse2: TaxProfileSummary;
  combinedSeparate: TaxProfileSummary;
  marriedJoint: TaxProfileSummary;
  /** Positive = marriage penalty (pay more married); Negative = marriage bonus (save money married). */
  taxDifference: number;
  outcome: "bonus" | "penalty" | "neutral";
  sourceCitation: string;
};

export type MarriageTaxCalculation =
  | { ok: true; result: MarriageTaxResult }
  | { ok: false; field: MarriageField; error: string };

const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INTEGER_PATTERN = /^\d+$/;

function parseDecimal(
  raw: string,
  field: MarriageField,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; field: MarriageField; error: string } {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (trimmed === "") {
    if (min === 0) return { ok: true, value: 0 };
    return { ok: false, field, error: `Enter ${label.toLowerCase()}.` };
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
  field: MarriageField,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; field: MarriageField; error: string } {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (trimmed === "") {
    if (min === 0) return { ok: true, value: 0 };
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

function computeProgressiveTax(amount: number, brackets: readonly Bracket[]): number {
  let tax = 0;
  let prevLimit = 0;
  for (const [limit, rate] of brackets) {
    if (amount <= prevLimit) break;
    const taxableInBracket = Math.min(amount, limit) - prevLimit;
    tax += taxableInBracket * rate;
    prevLimit = limit;
  }
  return tax;
}

function computeStackedLtcgTax(
  ordinaryTaxable: number,
  ltcgAmount: number,
  brackets: readonly Bracket[]
): number {
  if (ltcgAmount <= 0) return 0;
  let tax = 0;
  let stackPos = ordinaryTaxable;
  let remaining = ltcgAmount;

  for (const [limit, rate] of brackets) {
    if (remaining <= 0) break;
    if (stackPos >= limit) continue;
    const room = limit - stackPos;
    const taxedHere = Math.min(remaining, room);
    tax += taxedHere * rate;
    stackPos += taxedHere;
    remaining -= taxedHere;
  }
  return tax;
}

function computeTaxProfile(params: {
  year: TaxYear;
  status: PreMarriageStatus | "mfj";
  salary: number;
  ordinaryInv: number;
  qualDiv: number;
  preTax: number;
  deductionUsed: number;
  dependents: number;
  stateRate: number;
}): TaxProfileSummary {
  const cfg = TAX_CONFIGS[params.year];
  const grossIncome = params.salary + params.ordinaryInv + params.qualDiv;
  const agi = Math.max(0, grossIncome - params.preTax);
  const taxableIncome = Math.max(0, agi - params.deductionUsed);

  const ltcgPortion = Math.min(params.qualDiv, taxableIncome);
  const ordinaryTaxable = Math.max(0, taxableIncome - ltcgPortion);

  const ordinaryTax = computeProgressiveTax(ordinaryTaxable, cfg.ordinaryBrackets[params.status]);
  const ltcgTax = computeStackedLtcgTax(ordinaryTaxable, ltcgPortion, cfg.ltcgBrackets[params.status]);

  // 3.8% NIIT on lesser of net investment income or MAGI excess
  const investmentIncome = params.ordinaryInv + params.qualDiv;
  const niitExcess = Math.max(0, agi - cfg.niitThreshold[params.status]);
  const niit = 0.038 * Math.min(investmentIncome, niitExcess);

  // 0.9% Additional Medicare Tax on earned income above threshold
  const addlMedicare = 0.009 * Math.max(0, params.salary - cfg.addlMedicareThreshold[params.status]);

  // Child Tax Credit ($2,000 per dependent, phased out by $50 per $1,000 over threshold)
  const rawCtc = params.dependents * 2000;
  const phaseoutExcess = Math.max(0, agi - cfg.ctcPhaseout[params.status]);
  const phaseoutReduction = Math.ceil(phaseoutExcess / 1000) * 50;
  const ctc = Math.max(0, rawCtc - phaseoutReduction);

  const federalTax = Math.max(0, ordinaryTax + ltcgTax - ctc) + niit + addlMedicare;
  const stateTax = taxableIncome * params.stateRate;
  const totalTax = federalTax + stateTax;
  const effectiveRate = grossIncome > 0 ? (totalTax / grossIncome) * 100 : 0;

  return {
    grossIncome,
    agi,
    deductionUsed: params.deductionUsed,
    taxableIncome,
    federalTax,
    stateTax,
    totalTax,
    effectiveRate,
  };
}

type ParsedSpouse = {
  salary: number;
  ordinaryInv: number;
  qualDiv: number;
  preTax: number;
  filingStatus: PreMarriageStatus;
  deductionMode: DeductionMode;
  itemizedDeduction: number;
  dependents: number;
};

function parseSpouse(
  raw: SpouseTaxInput,
  prefix: "spouse1" | "spouse2",
  labelPrefix: string
): { ok: true; value: ParsedSpouse } | { ok: false; field: MarriageField; error: string } {
  const sal = parseDecimal(raw.salaryIncome, `${prefix}.salaryIncome`, `${labelPrefix} salary & business income`, 0, 10_000_000);
  if (!sal.ok) return sal;

  const inv = parseDecimal(raw.interestDividends, `${prefix}.interestDividends`, `${labelPrefix} ordinary interest & dividends`, 0, 10_000_000);
  if (!inv.ok) return inv;

  const qd = parseDecimal(raw.qualifiedDividends, `${prefix}.qualifiedDividends`, `${labelPrefix} qualified dividends & LTCG`, 0, 10_000_000);
  if (!qd.ok) return qd;

  const pre = parseDecimal(raw.preTaxSavings, `${prefix}.preTaxSavings`, `${labelPrefix} pre-tax 401(k)/IRA savings`, 0, 100_000);
  if (!pre.ok) return pre;

  const item = parseDecimal(raw.itemizedDeduction, `${prefix}.itemizedDeduction`, `${labelPrefix} itemized deductions`, 0, 2_000_000);
  if (!item.ok) return item;

  const dep = parseInteger(raw.dependents, `${prefix}.dependents`, `${labelPrefix} dependents`, 0, 15);
  if (!dep.ok) return dep;

  return {
    ok: true,
    value: {
      salary: sal.value,
      ordinaryInv: inv.value,
      qualDiv: qd.value,
      preTax: pre.value,
      filingStatus: raw.filingStatus,
      deductionMode: raw.deductionMode,
      itemizedDeduction: item.value,
      dependents: dep.value,
    },
  };
}

export function calculateMarriageTax(input: MarriageTaxInput): MarriageTaxCalculation {
  const stateParsed = parseDecimal(input.stateTaxRate, "stateTaxRate", "State & local tax rate", 0, 20);
  if (!stateParsed.ok) return stateParsed;
  const stateRate = stateParsed.value / 100;

  const s1Parsed = parseSpouse(input.spouse1, "spouse1", "Spouse 1");
  if (!s1Parsed.ok) return s1Parsed;
  const s1 = s1Parsed.value;

  const s2Parsed = parseSpouse(input.spouse2, "spouse2", "Spouse 2");
  if (!s2Parsed.ok) return s2Parsed;
  const s2 = s2Parsed.value;

  const cfg = TAX_CONFIGS[input.taxYear];

  const s1Deduction =
    s1.deductionMode === "standard"
      ? cfg.standardDeduction[s1.filingStatus]
      : s1.itemizedDeduction;
  const s2Deduction =
    s2.deductionMode === "standard"
      ? cfg.standardDeduction[s2.filingStatus]
      : s2.itemizedDeduction;

  const spouse1 = computeTaxProfile({
    year: input.taxYear,
    status: s1.filingStatus,
    salary: s1.salary,
    ordinaryInv: s1.ordinaryInv,
    qualDiv: s1.qualDiv,
    preTax: s1.preTax,
    deductionUsed: s1Deduction,
    dependents: s1.dependents,
    stateRate,
  });

  const spouse2 = computeTaxProfile({
    year: input.taxYear,
    status: s2.filingStatus,
    salary: s2.salary,
    ordinaryInv: s2.ordinaryInv,
    qualDiv: s2.qualDiv,
    preTax: s2.preTax,
    deductionUsed: s2Deduction,
    dependents: s2.dependents,
    stateRate,
  });

  const combinedGross = spouse1.grossIncome + spouse2.grossIncome;
  const combinedTotalTax = spouse1.totalTax + spouse2.totalTax;
  const combinedSeparate: TaxProfileSummary = {
    grossIncome: combinedGross,
    agi: spouse1.agi + spouse2.agi,
    deductionUsed: spouse1.deductionUsed + spouse2.deductionUsed,
    taxableIncome: spouse1.taxableIncome + spouse2.taxableIncome,
    federalTax: spouse1.federalTax + spouse2.federalTax,
    stateTax: spouse1.stateTax + spouse2.stateTax,
    totalTax: combinedTotalTax,
    effectiveRate: combinedGross > 0 ? (combinedTotalTax / combinedGross) * 100 : 0,
  };

  // Joint deduction: max of MFJ standard deduction or combined itemized deductions if either itemizes
  const mfjStandard = cfg.standardDeduction.mfj;
  const combinedItemized =
    (s1.deductionMode === "itemized" ? s1.itemizedDeduction : 0) +
    (s2.deductionMode === "itemized" ? s2.itemizedDeduction : 0);
  const jointDeduction =
    s1.deductionMode === "itemized" || s2.deductionMode === "itemized"
      ? Math.max(mfjStandard, combinedItemized)
      : mfjStandard;

  const marriedJoint = computeTaxProfile({
    year: input.taxYear,
    status: "mfj",
    salary: s1.salary + s2.salary,
    ordinaryInv: s1.ordinaryInv + s2.ordinaryInv,
    qualDiv: s1.qualDiv + s2.qualDiv,
    preTax: s1.preTax + s2.preTax,
    deductionUsed: jointDeduction,
    dependents: s1.dependents + s2.dependents,
    stateRate,
  });

  const taxDifference = marriedJoint.totalTax - combinedSeparate.totalTax;
  const outcome =
    Math.abs(taxDifference) < 1
      ? "neutral"
      : taxDifference < 0
        ? "bonus"
        : "penalty";

  return {
    ok: true,
    result: {
      taxYear: input.taxYear,
      spouse1,
      spouse2,
      combinedSeparate,
      marriedJoint,
      taxDifference,
      outcome,
      sourceCitation:
        input.taxYear === "2026"
          ? "IRS 2026 Federal Tax Brackets & Standard Deduction ($32,200 MFJ / $16,100 Single)"
          : "IRS 2025 Federal Tax Brackets & Standard Deduction ($31,500 MFJ / $15,750 Single)",
    },
  };
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}
