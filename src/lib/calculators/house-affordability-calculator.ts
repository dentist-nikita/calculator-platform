export type AffordabilityMode = "income" | "budget";
export type AmountUnit = "percent" | "amount";
export type DtiPreset = "conventional" | "fha" | "va" | "custom";

export type HouseAffordabilityInput = {
  mode: AffordabilityMode;
  annualIncome: string;
  monthlyBudget: string;
  loanTermYears: string;
  interestRate: string;
  monthlyDebt: string;
  downPayment: string;
  downPaymentUnit: AmountUnit;
  dtiPreset: DtiPreset;
  customDtiPercent: string;
  includeTaxesAndFees: boolean;
  propertyTax: string;
  propertyTaxUnit: AmountUnit;
  hoa: string;
  hoaUnit: AmountUnit;
  insurance: string;
  insuranceUnit: AmountUnit;
};

export type HouseAffordabilityResult = {
  mode: AffordabilityMode;
  affordableHomePrice: number;
  loanAmount: number;
  downPaymentAmount: number;
  downPaymentPercent: number;
  maxMonthlyHousingBudget: number;
  monthlyPI: number;
  monthlyPropertyTax: number;
  monthlyInsurance: number;
  monthlyHoa: number;
  totalMonthlyPayment: number;
  frontEndDtiPercent: number | null;
  backEndDtiPercent: number | null;
  closingCostsEstimate: number;
  cashNeededAtClosing: number;
  debtExceedsDtiLimit: boolean;
};

export type HouseAffordabilityField = keyof HouseAffordabilityInput;

export type HouseAffordabilityCalculation =
  | { ok: true; result: HouseAffordabilityResult }
  | { ok: false; field: HouseAffordabilityField; error: string };

export const DTI_PRESET_LABELS: Record<DtiPreset, string> = {
  conventional: "Conventional loan (28% / 36% rule)",
  fha: "FHA loan (31% / 43% rule)",
  va: "VA loan (41% back-end)",
  custom: "Custom DTI ratio",
};

const MAX_AMOUNT = 100_000_000;
const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INT_PATTERN = /^\d+$/;

function parseDecimal(
  raw: string,
  field: HouseAffordabilityField,
  label: string,
  max: number,
  allowEmptyZero = false
): number | HouseAffordabilityCalculation {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    if (allowEmptyZero) return 0;
    return { ok: false, field, error: `Enter ${label.toLowerCase()}.` };
  }
  if (!DECIMAL_PATTERN.test(trimmed)) {
    return { ok: false, field, error: `Enter a valid non-negative number for ${label.toLowerCase()}.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, field, error: `${label} must be a finite number.` };
  }
  if (value > max) {
    return { ok: false, field, error: `${label} cannot exceed ${new Intl.NumberFormat("en-US").format(max)}.` };
  }
  return value;
}

function parseInteger(
  raw: string,
  field: HouseAffordabilityField,
  label: string,
  min: number,
  max: number
): number | HouseAffordabilityCalculation {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, field, error: `Enter ${label.toLowerCase()}.` };
  }
  if (!INT_PATTERN.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a whole number.` };
  }
  const value = Number(trimmed);
  if (!Number.isSafeInteger(value) || value < min || value > max) {
    return { ok: false, field, error: `${label} must be between ${min} and ${max}.` };
  }
  return value;
}

function monthlyPiFactor(annualRatePercent: number, months: number): number {
  const r = annualRatePercent / 100 / 12;
  if (r === 0) return 1 / months;
  const factor = Math.pow(1 + r, months);
  return (r * factor) / (factor - 1);
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatCurrencyCents(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function calculateHouseAffordability(input: HouseAffordabilityInput): HouseAffordabilityCalculation {
  const loanTermYears = parseInteger(input.loanTermYears, "loanTermYears", "Loan term", 1, 50);
  if (typeof loanTermYears !== "number") return loanTermYears;

  const interestRate = parseDecimal(input.interestRate, "interestRate", "Interest rate", 100);
  if (typeof interestRate !== "number") return interestRate;

  const downPaymentVal = parseDecimal(
    input.downPayment,
    "downPayment",
    "Down payment",
    input.downPaymentUnit === "percent" ? 99.9 : MAX_AMOUNT,
    true
  );
  if (typeof downPaymentVal !== "number") return downPaymentVal;
  if (input.downPaymentUnit === "percent" && downPaymentVal >= 100) {
    return { ok: false, field: "downPayment", error: "Down payment percentage must be less than 100%." };
  }

  let maxMonthlyHousingBudget = 0;
  let grossMonthlyIncome: number | null = null;
  let monthlyDebt = 0;

  if (input.mode === "income") {
    const annualIncome = parseDecimal(input.annualIncome, "annualIncome", "Annual household income", MAX_AMOUNT);
    if (typeof annualIncome !== "number") return annualIncome;
    if (annualIncome <= 0) {
      return { ok: false, field: "annualIncome", error: "Annual household income must be greater than $0." };
    }

    const debt = parseDecimal(input.monthlyDebt, "monthlyDebt", "Monthly debt payments", 10_000_000, true);
    if (typeof debt !== "number") return debt;
    monthlyDebt = debt;
    grossMonthlyIncome = annualIncome / 12;

    let frontRatio = 0.28;
    let backRatio = 0.36;
    if (input.dtiPreset === "fha") {
      frontRatio = 0.31;
      backRatio = 0.43;
    } else if (input.dtiPreset === "va") {
      frontRatio = 0.41;
      backRatio = 0.41;
    } else if (input.dtiPreset === "custom") {
      const customPct = parseDecimal(input.customDtiPercent, "customDtiPercent", "Custom DTI ratio", 80);
      if (typeof customPct !== "number") return customPct;
      if (customPct <= 0) {
        return { ok: false, field: "customDtiPercent", error: "Custom DTI ratio must be greater than 0%." };
      }
      frontRatio = customPct / 100;
      backRatio = customPct / 100;
    }

    const frontLimit = grossMonthlyIncome * frontRatio;
    const backLimit = grossMonthlyIncome * backRatio - monthlyDebt;
    maxMonthlyHousingBudget = Math.max(0, Math.min(frontLimit, backLimit));
  } else {
    const budget = parseDecimal(input.monthlyBudget, "monthlyBudget", "Monthly housing budget", 10_000_000);
    if (typeof budget !== "number") return budget;
    if (budget <= 0) {
      return { ok: false, field: "monthlyBudget", error: "Monthly housing budget must be greater than $0." };
    }
    maxMonthlyHousingBudget = budget;
  }

  const applyTaxesAndFees = input.mode === "income" || input.includeTaxesAndFees;
  let propertyTaxVal = 0;
  let insuranceVal = 0;
  let hoaVal = 0;

  if (applyTaxesAndFees) {
    const tax = parseDecimal(
      input.propertyTax,
      "propertyTax",
      "Property tax",
      input.propertyTaxUnit === "percent" ? 25 : 10_000_000,
      true
    );
    if (typeof tax !== "number") return tax;
    propertyTaxVal = tax;

    const ins = parseDecimal(
      input.insurance,
      "insurance",
      "Homeowners insurance",
      input.insuranceUnit === "percent" ? 25 : 10_000_000,
      true
    );
    if (typeof ins !== "number") return ins;
    insuranceVal = ins;

    const hoa = parseDecimal(
      input.hoa,
      "hoa",
      "HOA / co-op fee",
      input.hoaUnit === "percent" ? 25 : 10_000_000,
      true
    );
    if (typeof hoa !== "number") return hoa;
    hoaVal = hoa;
  }

  const fixedMonthlyCosts =
    (applyTaxesAndFees && input.propertyTaxUnit === "amount" ? propertyTaxVal / 12 : 0) +
    (applyTaxesAndFees && input.insuranceUnit === "amount" ? insuranceVal / 12 : 0) +
    (applyTaxesAndFees && input.hoaUnit === "amount" ? hoaVal : 0);

  const propMonthlyRate =
    (applyTaxesAndFees && input.propertyTaxUnit === "percent" ? propertyTaxVal / 100 / 12 : 0) +
    (applyTaxesAndFees && input.insuranceUnit === "percent" ? insuranceVal / 100 / 12 : 0) +
    (applyTaxesAndFees && input.hoaUnit === "percent" ? hoaVal / 100 / 12 : 0);

  const months = loanTermYears * 12;
  const c = monthlyPiFactor(interestRate, months);
  const availableAfterFixed = maxMonthlyHousingBudget - fixedMonthlyCosts;

  let affordableHomePrice = 0;
  let loanAmount = 0;
  let downPaymentAmount = 0;

  if (availableAfterFixed > 0) {
    if (input.downPaymentUnit === "percent") {
      const d = downPaymentVal / 100;
      const denom = (1 - d) * c + propMonthlyRate;
      affordableHomePrice = denom > 0 ? availableAfterFixed / denom : 0;
      downPaymentAmount = affordableHomePrice * d;
      loanAmount = affordableHomePrice - downPaymentAmount;
    } else {
      const D = downPaymentVal;
      const denomWithLoan = c + propMonthlyRate;
      const pWithLoan = denomWithLoan > 0 ? (availableAfterFixed + D * c) / denomWithLoan : 0;
      if (pWithLoan > D) {
        affordableHomePrice = pWithLoan;
        downPaymentAmount = D;
        loanAmount = pWithLoan - D;
      } else {
        // Down payment covers entire home price (no mortgage needed)
        affordableHomePrice = propMonthlyRate > 0 ? availableAfterFixed / propMonthlyRate : D;
        downPaymentAmount = Math.min(D, affordableHomePrice);
        loanAmount = 0;
      }
    }
  }

  const monthlyPI = loanAmount * c;
  const monthlyPropertyTax =
    applyTaxesAndFees && input.propertyTaxUnit === "percent"
      ? affordableHomePrice * (propertyTaxVal / 100 / 12)
      : applyTaxesAndFees
        ? propertyTaxVal / 12
        : 0;
  const monthlyInsurance =
    applyTaxesAndFees && input.insuranceUnit === "percent"
      ? affordableHomePrice * (insuranceVal / 100 / 12)
      : applyTaxesAndFees
        ? insuranceVal / 12
        : 0;
  const monthlyHoa =
    applyTaxesAndFees && input.hoaUnit === "percent"
      ? affordableHomePrice * (hoaVal / 100 / 12)
      : applyTaxesAndFees
        ? hoaVal
        : 0;

  const totalMonthlyPayment = monthlyPI + monthlyPropertyTax + monthlyInsurance + monthlyHoa;
  const downPaymentPercent = affordableHomePrice > 0 ? (downPaymentAmount / affordableHomePrice) * 100 : 0;

  const frontEndDtiPercent =
    grossMonthlyIncome && grossMonthlyIncome > 0
      ? (totalMonthlyPayment / grossMonthlyIncome) * 100
      : null;
  const backEndDtiPercent =
    grossMonthlyIncome && grossMonthlyIncome > 0
      ? ((totalMonthlyPayment + monthlyDebt) / grossMonthlyIncome) * 100
      : null;

  const closingCostsEstimate = affordableHomePrice * 0.03;
  const cashNeededAtClosing = downPaymentAmount + closingCostsEstimate;

  return {
    ok: true,
    result: {
      mode: input.mode,
      affordableHomePrice,
      loanAmount,
      downPaymentAmount,
      downPaymentPercent,
      maxMonthlyHousingBudget,
      monthlyPI,
      monthlyPropertyTax,
      monthlyInsurance,
      monthlyHoa,
      totalMonthlyPayment,
      frontEndDtiPercent,
      backEndDtiPercent,
      closingCostsEstimate,
      cashNeededAtClosing,
      debtExceedsDtiLimit: input.mode === "income" && maxMonthlyHousingBudget <= 0,
    },
  };
}
