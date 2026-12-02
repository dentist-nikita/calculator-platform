export type AmountUnit = "percent" | "amount";
export type VaUseType = "first" | "subsequent";
export type YesNoOption = "no" | "yes";
export type FundingFeePaymentOption = "financed" | "upfront";

export type VaMortgageInput = {
  homePrice: string;
  downPayment: string;
  downPaymentUnit: AmountUnit;
  loanTermYears: string;
  interestRate: string;
  firstTimeUse: VaUseType;
  fundingFeeExempt: YesNoOption;
  fundingFeeOption: FundingFeePaymentOption;
  propertyTax: string;
  propertyTaxUnit: AmountUnit;
  homeInsurance: string;
  hoaMonthly: string;
  otherCostsAnnual: string;
};

export type VaAnnualScheduleRow = {
  year: number;
  interest: number;
  principal: number;
  endingBalance: number;
};

export type VaMortgageResult = {
  homePrice: number;
  downPaymentAmount: number;
  downPaymentPercent: number;
  baseLoanAmount: number;
  fundingFeeRatePercent: number;
  fundingFeeAmount: number;
  totalLoanAmount: number;
  loanTermYears: number;
  loanTermMonths: number;
  interestRate: number;
  monthlyPI: number;
  monthlyPropertyTax: number;
  monthlyHomeInsurance: number;
  monthlyHOA: number;
  monthlyOtherCosts: number;
  monthlyEscrowTotal: number;
  totalMonthlyPayment: number;
  upfrontCashAtClosing: number;
  totalInterest: number;
  totalPaidPI: number;
  annualSchedule: VaAnnualScheduleRow[];
};

export type VaMortgageField = keyof VaMortgageInput;

export type VaMortgageCalculation =
  | { ok: true; result: VaMortgageResult }
  | { ok: false; field: VaMortgageField; error: string };

const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INTEGER_PATTERN = /^\d+$/;

function parseDecimal(
  raw: string,
  field: VaMortgageField,
  label: string,
  min: number,
  max: number,
  allowZero = true
): { ok: true; value: number } | { ok: false; field: VaMortgageField; error: string } {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (trimmed === "") {
    if (allowZero && min === 0) {
      return { ok: true, value: 0 };
    }
    return { ok: false, field, error: `Enter a value for ${label.toLowerCase()}.` };
  }
  if (!DECIMAL_PATTERN.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a non-negative number.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, field, error: `${label} must be a finite number.` };
  }
  if (allowZero ? value < min : value <= min) {
    return {
      ok: false,
      field,
      error: allowZero
        ? `${label} must be at least ${min}.`
        : `${label} must be greater than ${min}.`,
    };
  }
  if (value > max) {
    return { ok: false, field, error: `${label} must be ${max.toLocaleString("en-US")} or less.` };
  }
  return { ok: true, value };
}

function parseInteger(
  raw: string,
  field: VaMortgageField,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; field: VaMortgageField; error: string } {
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

/**
 * Returns the VA purchase/construction loan funding fee rate (%) effective April 7, 2023.
 * Source: U.S. Department of Veterans Affairs (va.gov/housing-assistance/home-loans/funding-fee-and-closing-costs).
 */
export function getVaFundingFeeRatePercent(
  downPaymentPercent: number,
  firstTimeUse: VaUseType,
  exempt: YesNoOption
): number {
  if (exempt === "yes") {
    return 0;
  }
  if (downPaymentPercent >= 10) {
    return 1.25;
  }
  if (downPaymentPercent >= 5) {
    return 1.5;
  }
  return firstTimeUse === "first" ? 2.15 : 3.3;
}

export function calculateVaMortgage(input: VaMortgageInput): VaMortgageCalculation {
  const homePriceParsed = parseDecimal(input.homePrice, "homePrice", "Home price", 0, 100_000_000, false);
  if (!homePriceParsed.ok) return homePriceParsed;
  const homePrice = homePriceParsed.value;

  const downParsed = parseDecimal(
    input.downPayment,
    "downPayment",
    "Down payment",
    0,
    input.downPaymentUnit === "percent" ? 99.9999 : homePrice - 0.01,
    true
  );
  if (!downParsed.ok) {
    if (input.downPaymentUnit === "amount" && Number(input.downPayment.trim()) >= homePrice) {
      return { ok: false, field: "downPayment", error: "Down payment must be less than the home price." };
    }
    return downParsed;
  }

  const downPaymentAmount =
    input.downPaymentUnit === "percent" ? homePrice * (downParsed.value / 100) : downParsed.value;
  if (downPaymentAmount >= homePrice) {
    return { ok: false, field: "downPayment", error: "Down payment must be less than the home price." };
  }
  const downPaymentPercent = (downPaymentAmount / homePrice) * 100;
  const baseLoanAmount = homePrice - downPaymentAmount;

  const termParsed = parseInteger(input.loanTermYears, "loanTermYears", "Loan term", 1, 50);
  if (!termParsed.ok) return termParsed;
  const loanTermYears = termParsed.value;
  const loanTermMonths = loanTermYears * 12;

  const rateParsed = parseDecimal(input.interestRate, "interestRate", "Interest rate", 0, 100, true);
  if (!rateParsed.ok) return rateParsed;
  const interestRate = rateParsed.value;

  const propTaxParsed = parseDecimal(
    input.propertyTax,
    "propertyTax",
    "Property taxes",
    0,
    input.propertyTaxUnit === "percent" ? 25 : 10_000_000,
    true
  );
  if (!propTaxParsed.ok) return propTaxParsed;

  const insParsed = parseDecimal(input.homeInsurance, "homeInsurance", "Home insurance", 0, 1_000_000, true);
  if (!insParsed.ok) return insParsed;

  const hoaParsed = parseDecimal(input.hoaMonthly, "hoaMonthly", "HOA fee", 0, 100_000, true);
  if (!hoaParsed.ok) return hoaParsed;

  const otherParsed = parseDecimal(input.otherCostsAnnual, "otherCostsAnnual", "Other annual costs", 0, 1_000_000, true);
  if (!otherParsed.ok) return otherParsed;

  const fundingFeeRatePercent = getVaFundingFeeRatePercent(
    downPaymentPercent,
    input.firstTimeUse,
    input.fundingFeeExempt
  );
  const fundingFeeAmount = baseLoanAmount * (fundingFeeRatePercent / 100);
  const totalLoanAmount =
    input.fundingFeeOption === "financed" ? baseLoanAmount + fundingFeeAmount : baseLoanAmount;
  const upfrontCashAtClosing =
    downPaymentAmount + (input.fundingFeeOption === "upfront" ? fundingFeeAmount : 0);

  const monthlyRate = interestRate / 100 / 12;
  let monthlyPI: number;
  if (monthlyRate === 0) {
    monthlyPI = totalLoanAmount / loanTermMonths;
  } else {
    const factor = Math.pow(1 + monthlyRate, loanTermMonths);
    monthlyPI = (totalLoanAmount * (monthlyRate * factor)) / (factor - 1);
  }

  const annualPropertyTax =
    input.propertyTaxUnit === "percent" ? homePrice * (propTaxParsed.value / 100) : propTaxParsed.value;
  const monthlyPropertyTax = annualPropertyTax / 12;
  const monthlyHomeInsurance = insParsed.value / 12;
  const monthlyHOA = hoaParsed.value;
  const monthlyOtherCosts = otherParsed.value / 12;
  const monthlyEscrowTotal =
    monthlyPropertyTax + monthlyHomeInsurance + monthlyHOA + monthlyOtherCosts;
  const totalMonthlyPayment = monthlyPI + monthlyEscrowTotal;

  const totalPaidPI = monthlyPI * loanTermMonths;
  const totalInterest = totalPaidPI - totalLoanAmount;

  const annualSchedule: VaAnnualScheduleRow[] = [];
  let balance = totalLoanAmount;
  for (let year = 1; year <= loanTermYears; year++) {
    let yearInterest = 0;
    let yearPrincipal = 0;
    for (let m = 1; m <= 12; m++) {
      const interestPayment = balance * monthlyRate;
      const principalPayment = Math.min(balance, monthlyPI - interestPayment);
      yearInterest += interestPayment;
      yearPrincipal += principalPayment;
      balance = Math.max(0, balance - principalPayment);
    }
    annualSchedule.push({
      year,
      interest: yearInterest,
      principal: yearPrincipal,
      endingBalance: balance,
    });
  }

  return {
    ok: true,
    result: {
      homePrice,
      downPaymentAmount,
      downPaymentPercent,
      baseLoanAmount,
      fundingFeeRatePercent,
      fundingFeeAmount,
      totalLoanAmount,
      loanTermYears,
      loanTermMonths,
      interestRate,
      monthlyPI,
      monthlyPropertyTax,
      monthlyHomeInsurance,
      monthlyHOA,
      monthlyOtherCosts,
      monthlyEscrowTotal,
      totalMonthlyPayment,
      upfrontCashAtClosing,
      totalInterest,
      totalPaidPI,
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
