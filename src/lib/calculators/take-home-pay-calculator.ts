import {
  computeProgressiveFederalTax,
  FILING_STATUS_LABELS,
  TAX_YEAR_DATA,
  type FilingStatus,
  type TaxYear,
} from "./tax-calculator";

export type PayFrequency = "weekly" | "biweekly" | "semimonthly" | "monthly" | "annually";

export type TakeHomePayInput = {
  taxYear: TaxYear;
  filingStatus: FilingStatus;
  annualGross: string;
  payFrequency: PayFrequency;
  preTax401kPercent: string;
  preTaxHsaHealth: string;
  stateTaxRate: string;
  localTaxRate: string;
};

export type TakeHomePayField = keyof TakeHomePayInput;

export type PaycheckLineItem = {
  label: string;
  annual: number;
  perPaycheck: number;
};

export type TakeHomePayResult = {
  taxYear: TaxYear;
  filingStatus: FilingStatus;
  payFrequency: PayFrequency;
  periodsPerYear: number;
  annualGross: number;
  perPaycheckGross: number;
  preTax401kAnnual: number;
  preTaxHsaHealthAnnual: number;
  federalTaxableIncome: number;
  ficaWages: number;
  federalIncomeTax: number;
  socialSecurityTax: number;
  medicareTax: number;
  additionalMedicareTax: number;
  stateIncomeTax: number;
  localIncomeTax: number;
  totalTaxes: number;
  annualNet: number;
  perPaycheckNet: number;
  effectiveTotalTaxRate: number;
  takeHomePercent: number;
  socialSecurityWageBase: number;
  lineItems: PaycheckLineItem[];
};

export type TakeHomePayCalculation =
  | { ok: true; result: TakeHomePayResult }
  | { ok: false; field: TakeHomePayField; error: string };

export const PAY_FREQUENCY_CONFIG: Record<
  PayFrequency,
  { label: string; periods: number }
> = {
  weekly: { label: "Weekly (52/yr)", periods: 52 },
  biweekly: { label: "Bi-weekly (26/yr)", periods: 26 },
  semimonthly: { label: "Semi-monthly (24/yr)", periods: 24 },
  monthly: { label: "Monthly (12/yr)", periods: 12 },
  annually: { label: "Annually (1/yr)", periods: 1 },
};

export const SSA_WAGE_BASE: Record<TaxYear, number> = {
  "2026": 184500,
  "2025": 176100,
};

const ADDITIONAL_MEDICARE_THRESHOLD: Record<FilingStatus, number> = {
  single: 200000,
  hoh: 200000,
  mfj: 250000,
  mfs: 125000,
};

const MAX_CURRENCY = 100_000_000;
const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;

function parseBoundedNumber(
  raw: string,
  field: TakeHomePayField,
  label: string,
  min: number,
  max: number
): number | TakeHomePayCalculation {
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
  if (value < min || value > max) {
    return { ok: false, field, error: `${label} must be between ${min} and ${max.toLocaleString("en-US")}.` };
  }
  return value;
}

export function calculateTakeHomePay(input: TakeHomePayInput): TakeHomePayCalculation {
  const annualGross = parseBoundedNumber(input.annualGross, "annualGross", "Annual Gross Salary", 0, MAX_CURRENCY);
  if (typeof annualGross !== "number") return annualGross;

  const preTax401kPercent = parseBoundedNumber(
    input.preTax401kPercent,
    "preTax401kPercent",
    "401(k) Contribution (%)",
    0,
    100
  );
  if (typeof preTax401kPercent !== "number") return preTax401kPercent;

  const preTaxHsaHealth = parseBoundedNumber(
    input.preTaxHsaHealth,
    "preTaxHsaHealth",
    "Pre-Tax HSA / Health ($/yr)",
    0,
    MAX_CURRENCY
  );
  if (typeof preTaxHsaHealth !== "number") return preTaxHsaHealth;

  const stateTaxRate = parseBoundedNumber(input.stateTaxRate, "stateTaxRate", "State Tax Rate (%)", 0, 25);
  if (typeof stateTaxRate !== "number") return stateTaxRate;

  const localTaxRate = parseBoundedNumber(input.localTaxRate, "localTaxRate", "Local Tax Rate (%)", 0, 15);
  if (typeof localTaxRate !== "number") return localTaxRate;

  const preTax401kAnnual = annualGross * (preTax401kPercent / 100);
  if (preTax401kAnnual + preTaxHsaHealth > annualGross) {
    return {
      ok: false,
      field: "preTaxHsaHealth",
      error: "Combined pre-tax 401(k) and HSA/health deductions cannot exceed gross salary.",
    };
  }

  const periodsPerYear = PAY_FREQUENCY_CONFIG[input.payFrequency].periods;
  const standardDeduction = TAX_YEAR_DATA[input.taxYear].standardDeductions[input.filingStatus];

  const federalAgi = Math.max(0, annualGross - preTax401kAnnual - preTaxHsaHealth);
  const federalTaxableIncome = Math.max(0, federalAgi - standardDeduction);
  const { tax: federalIncomeTax } = computeProgressiveFederalTax(
    federalTaxableIncome,
    input.taxYear,
    input.filingStatus
  );

  // Section 125 / HSA payroll deductions reduce FICA wages; traditional 401(k) does not.
  const ficaWages = Math.max(0, annualGross - preTaxHsaHealth);
  const socialSecurityWageBase = SSA_WAGE_BASE[input.taxYear];
  const socialSecurityTax = Math.min(ficaWages, socialSecurityWageBase) * 0.062;
  const medicareTax = ficaWages * 0.0145;
  const addMedicareThreshold = ADDITIONAL_MEDICARE_THRESHOLD[input.filingStatus];
  const additionalMedicareTax = Math.max(0, ficaWages - addMedicareThreshold) * 0.009;

  const stateIncomeTax = federalAgi * (stateTaxRate / 100);
  const localIncomeTax = federalAgi * (localTaxRate / 100);

  const totalTaxes =
    federalIncomeTax +
    socialSecurityTax +
    medicareTax +
    additionalMedicareTax +
    stateIncomeTax +
    localIncomeTax;

  const annualNet = Math.max(0, annualGross - preTax401kAnnual - preTaxHsaHealth - totalTaxes);
  const perPaycheckGross = annualGross / periodsPerYear;
  const perPaycheckNet = annualNet / periodsPerYear;
  const effectiveTotalTaxRate = annualGross > 0 ? (totalTaxes / annualGross) * 100 : 0;
  const takeHomePercent = annualGross > 0 ? (annualNet / annualGross) * 100 : 0;

  const lineItems: PaycheckLineItem[] = [
    { label: "Gross Pay", annual: annualGross, perPaycheck: perPaycheckGross },
    { label: "Pre-Tax 401(k)", annual: -preTax401kAnnual, perPaycheck: -preTax401kAnnual / periodsPerYear },
    { label: "Pre-Tax HSA / Health", annual: -preTaxHsaHealth, perPaycheck: -preTaxHsaHealth / periodsPerYear },
    { label: "Federal Income Tax", annual: -federalIncomeTax, perPaycheck: -federalIncomeTax / periodsPerYear },
    { label: "Social Security (6.2%)", annual: -socialSecurityTax, perPaycheck: -socialSecurityTax / periodsPerYear },
    {
      label: additionalMedicareTax > 0 ? "Medicare (1.45% + 0.9%)" : "Medicare (1.45%)",
      annual: -(medicareTax + additionalMedicareTax),
      perPaycheck: -(medicareTax + additionalMedicareTax) / periodsPerYear,
    },
    { label: `State Tax (${stateTaxRate.toFixed(2)}%)`, annual: -stateIncomeTax, perPaycheck: -stateIncomeTax / periodsPerYear },
    { label: `Local Tax (${localTaxRate.toFixed(2)}%)`, annual: -localIncomeTax, perPaycheck: -localIncomeTax / periodsPerYear },
    { label: "Net Take-Home Pay", annual: annualNet, perPaycheck: perPaycheckNet },
  ];

  return {
    ok: true,
    result: {
      taxYear: input.taxYear,
      filingStatus: input.filingStatus,
      payFrequency: input.payFrequency,
      periodsPerYear,
      annualGross,
      perPaycheckGross,
      preTax401kAnnual,
      preTaxHsaHealthAnnual: preTaxHsaHealth,
      federalTaxableIncome,
      ficaWages,
      federalIncomeTax,
      socialSecurityTax,
      medicareTax,
      additionalMedicareTax,
      stateIncomeTax,
      localIncomeTax,
      totalTaxes,
      annualNet,
      perPaycheckNet,
      effectiveTotalTaxRate,
      takeHomePercent,
      socialSecurityWageBase,
      lineItems,
    },
  };
}

export { FILING_STATUS_LABELS };
