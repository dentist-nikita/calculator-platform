export type AmountUnit = "percent" | "amount";

export type MortgageInput = {
  homePrice: string;
  downPayment: string;
  downPaymentUnit: AmountUnit;
  loanTermYears: string;
  interestRate: string;
  includeCosts: boolean;
  propertyTax: string;
  propertyTaxUnit: AmountUnit;
  homeInsurance: string;
  homeInsuranceUnit: AmountUnit;
  pmi: string;
  pmiUnit: AmountUnit;
  hoaMonthly: string;
  otherCostsAnnual: string;
  extraMonthly: string;
  extraYearly: string;
  extraOneTime: string;
};

export type MonthlyScheduleRow = {
  month: number;
  year: number;
  interest: number;
  principal: number;
  extraPrincipal: number;
  pmi: number;
  endingBalance: number;
};

export type AnnualScheduleRow = {
  year: number;
  interest: number;
  principal: number;
  extraPrincipal: number;
  endingBalance: number;
};

export type MortgageResult = {
  homePrice: number;
  downPaymentAmount: number;
  downPaymentPercent: number;
  loanAmount: number;
  loanTermMonths: number;
  monthlyPI: number;
  monthlyPropertyTax: number;
  monthlyHomeInsurance: number;
  monthlyPMIInitial: number;
  monthlyHOA: number;
  monthlyOtherCosts: number;
  totalMonthlyPayment: number;
  payoffMonths: number;
  baselineMonths: number;
  monthsSaved: number;
  totalInterest: number;
  baselineTotalInterest: number;
  interestSaved: number;
  totalPaidPI: number;
  totalOwnershipCosts: number;
  annualSchedule: AnnualScheduleRow[];
  monthlySchedule: MonthlyScheduleRow[];
};

export type MortgageField = keyof MortgageInput;

export type MortgageCalculation =
  | { ok: true; result: MortgageResult }
  | { ok: false; field: MortgageField; error: string };

const MAX_HOME_PRICE = 100_000_000;
const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;

function parseNonNegativeDecimal(
  raw: string,
  field: MortgageField,
  label: string,
  max: number = MAX_HOME_PRICE,
  allowEmptyZero = false
): number | MortgageCalculation {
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

function computeMonthlyPI(principal: number, monthlyRate: number, totalMonths: number): number {
  if (monthlyRate === 0) return principal / totalMonths;
  const factor = Math.pow(1 + monthlyRate, totalMonths);
  return (principal * (monthlyRate * factor)) / (factor - 1);
}

function simulateBaselineInterest(principal: number, monthlyRate: number, totalMonths: number, monthlyPI: number): number {
  let balance = principal;
  let totalInterest = 0;
  for (let m = 1; m <= totalMonths && balance > 1e-8; m++) {
    const interest = balance * monthlyRate;
    const principalPaid = Math.min(balance, monthlyPI - interest);
    balance = Math.max(0, balance - principalPaid);
    totalInterest += interest;
  }
  return totalInterest;
}

export function calculateMortgage(input: MortgageInput): MortgageCalculation {
  const homePrice = parseNonNegativeDecimal(input.homePrice, "homePrice", "Home price", MAX_HOME_PRICE);
  if (typeof homePrice !== "number") return homePrice;
  if (homePrice < 1) {
    return { ok: false, field: "homePrice", error: "Home price must be at least $1." };
  }

  const downRaw = parseNonNegativeDecimal(input.downPayment, "downPayment", "Down payment", MAX_HOME_PRICE);
  if (typeof downRaw !== "number") return downRaw;

  let downPaymentAmount: number;
  let downPaymentPercent: number;
  if (input.downPaymentUnit === "percent") {
    if (downRaw >= 100) {
      return { ok: false, field: "downPayment", error: "Down payment percentage must be less than 100%." };
    }
    downPaymentPercent = downRaw;
    downPaymentAmount = (homePrice * downRaw) / 100;
  } else {
    if (downRaw >= homePrice) {
      return { ok: false, field: "downPayment", error: "Down payment must be less than the home price." };
    }
    downPaymentAmount = downRaw;
    downPaymentPercent = (downRaw / homePrice) * 100;
  }

  const loanAmount = homePrice - downPaymentAmount;
  if (loanAmount <= 0) {
    return { ok: false, field: "downPayment", error: "Loan amount must be greater than zero." };
  }

  const termYears = parseNonNegativeDecimal(input.loanTermYears, "loanTermYears", "Loan term", 50);
  if (typeof termYears !== "number") return termYears;
  if (!Number.isInteger(termYears) || termYears < 1 || termYears > 50) {
    return { ok: false, field: "loanTermYears", error: "Loan term must be a whole number of years from 1 to 50." };
  }

  const interestRate = parseNonNegativeDecimal(input.interestRate, "interestRate", "Interest rate", 50);
  if (typeof interestRate !== "number") return interestRate;

  let annualPropertyTax = 0;
  let annualHomeInsurance = 0;
  let annualPMI = 0;
  let monthlyHOA = 0;
  let annualOther = 0;

  if (input.includeCosts) {
    const taxRaw = parseNonNegativeDecimal(input.propertyTax, "propertyTax", "Property tax", MAX_HOME_PRICE, true);
    if (typeof taxRaw !== "number") return taxRaw;
    if (input.propertyTaxUnit === "percent" && taxRaw > 25) {
      return { ok: false, field: "propertyTax", error: "Property tax rate cannot exceed 25%." };
    }
    annualPropertyTax = input.propertyTaxUnit === "percent" ? (homePrice * taxRaw) / 100 : taxRaw;

    const insRaw = parseNonNegativeDecimal(input.homeInsurance, "homeInsurance", "Home insurance", MAX_HOME_PRICE, true);
    if (typeof insRaw !== "number") return insRaw;
    if (input.homeInsuranceUnit === "percent" && insRaw > 25) {
      return { ok: false, field: "homeInsurance", error: "Home insurance rate cannot exceed 25%." };
    }
    annualHomeInsurance = input.homeInsuranceUnit === "percent" ? (homePrice * insRaw) / 100 : insRaw;

    const pmiRaw = parseNonNegativeDecimal(input.pmi, "pmi", "PMI insurance", MAX_HOME_PRICE, true);
    if (typeof pmiRaw !== "number") return pmiRaw;
    if (input.pmiUnit === "percent" && pmiRaw > 10) {
      return { ok: false, field: "pmi", error: "PMI rate cannot exceed 10%." };
    }
    annualPMI = input.pmiUnit === "percent" ? (loanAmount * pmiRaw) / 100 : pmiRaw;

    const hoaRaw = parseNonNegativeDecimal(input.hoaMonthly, "hoaMonthly", "HOA fee", MAX_HOME_PRICE, true);
    if (typeof hoaRaw !== "number") return hoaRaw;
    monthlyHOA = hoaRaw;

    const otherRaw = parseNonNegativeDecimal(input.otherCostsAnnual, "otherCostsAnnual", "Other costs", MAX_HOME_PRICE, true);
    if (typeof otherRaw !== "number") return otherRaw;
    annualOther = otherRaw;
  }

  const extraMonthly = parseNonNegativeDecimal(input.extraMonthly, "extraMonthly", "Extra monthly payment", MAX_HOME_PRICE, true);
  if (typeof extraMonthly !== "number") return extraMonthly;
  const extraYearly = parseNonNegativeDecimal(input.extraYearly, "extraYearly", "Extra yearly payment", MAX_HOME_PRICE, true);
  if (typeof extraYearly !== "number") return extraYearly;
  const extraOneTime = parseNonNegativeDecimal(input.extraOneTime, "extraOneTime", "One-time extra payment", MAX_HOME_PRICE, true);
  if (typeof extraOneTime !== "number") return extraOneTime;

  const loanTermMonths = termYears * 12;
  const monthlyRate = interestRate / 100 / 12;
  const monthlyPI = computeMonthlyPI(loanAmount, monthlyRate, loanTermMonths);

  if (!Number.isFinite(monthlyPI)) {
    return { ok: false, field: "interestRate", error: "These values exceed supported numeric precision." };
  }

  const baselineTotalInterest = simulateBaselineInterest(loanAmount, monthlyRate, loanTermMonths, monthlyPI);
  const ltvThreshold = homePrice * 0.8;
  const monthlyPropertyTax = annualPropertyTax / 12;
  const monthlyHomeInsurance = annualHomeInsurance / 12;
  const monthlyOtherCosts = annualOther / 12;
  const monthlyPMIRate = annualPMI / 12;

  const monthlySchedule: MonthlyScheduleRow[] = [];
  const annualMap = new Map<number, AnnualScheduleRow>();

  let balance = loanAmount;
  let totalInterest = 0;
  let totalPaidPI = 0;
  let totalPMIPaid = 0;

  for (let m = 1; m <= loanTermMonths && balance > 1e-8; m++) {
    const year = Math.ceil(m / 12);
    const interest = balance * monthlyRate;
    const scheduledPrincipal = Math.min(balance, monthlyPI - interest);
    const remainingAfterScheduled = Math.max(0, balance - scheduledPrincipal);

    let plannedExtra = extraMonthly;
    if (m % 12 === 0) plannedExtra += extraYearly;
    if (m === 1) plannedExtra += extraOneTime;

    const extraPrincipal = Math.min(remainingAfterScheduled, plannedExtra);
    const endingBalance = Math.max(0, remainingAfterScheduled - extraPrincipal);
    const pmiThisMonth = balance > ltvThreshold ? monthlyPMIRate : 0;

    balance = endingBalance;
    totalInterest += interest;
    totalPaidPI += interest + scheduledPrincipal + extraPrincipal;
    totalPMIPaid += pmiThisMonth;

    monthlySchedule.push({
      month: m,
      year,
      interest,
      principal: scheduledPrincipal,
      extraPrincipal,
      pmi: pmiThisMonth,
      endingBalance,
    });

    const existing = annualMap.get(year);
    if (existing) {
      existing.interest += interest;
      existing.principal += scheduledPrincipal;
      existing.extraPrincipal += extraPrincipal;
      existing.endingBalance = endingBalance;
    } else {
      annualMap.set(year, {
        year,
        interest,
        principal: scheduledPrincipal,
        extraPrincipal,
        endingBalance,
      });
    }
  }

  const payoffMonths = monthlySchedule.length;
  const monthlyPMIInitial = loanAmount > ltvThreshold ? monthlyPMIRate : 0;
  const totalMonthlyPayment =
    monthlyPI +
    monthlyPropertyTax +
    monthlyHomeInsurance +
    monthlyPMIInitial +
    monthlyHOA +
    monthlyOtherCosts;

  const totalOwnershipCosts =
    (monthlyPropertyTax + monthlyHomeInsurance + monthlyHOA + monthlyOtherCosts) * payoffMonths +
    totalPMIPaid;

  return {
    ok: true,
    result: {
      homePrice,
      downPaymentAmount,
      downPaymentPercent,
      loanAmount,
      loanTermMonths,
      monthlyPI,
      monthlyPropertyTax,
      monthlyHomeInsurance,
      monthlyPMIInitial,
      monthlyHOA,
      monthlyOtherCosts,
      totalMonthlyPayment,
      payoffMonths,
      baselineMonths: loanTermMonths,
      monthsSaved: Math.max(0, loanTermMonths - payoffMonths),
      totalInterest,
      baselineTotalInterest,
      interestSaved: Math.max(0, baselineTotalInterest - totalInterest),
      totalPaidPI,
      totalOwnershipCosts,
      annualSchedule: Array.from(annualMap.values()),
      monthlySchedule,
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
