export type FilingStatus =
  | "married_jointly"
  | "single"
  | "married_separately"
  | "head_of_household";

export type RentVsBuyInput = {
  homePrice: string;
  downPaymentPercent: string;
  interestRate: string;
  loanTermYears: string;
  holdingYears: string;
  monthlyRent: string;
  buyingClosingPercent: string;
  sellingClosingPercent: string;
  propertyTaxPercent: string;
  propertyTaxIncreasePercent: string;
  homeInsuranceAnnual: string;
  hoaMonthly: string;
  maintenancePercent: string;
  homeAppreciationPercent: string;
  costInflationPercent: string;
  rentIncreasePercent: string;
  rentersInsuranceMonthly: string;
  securityDeposit: string;
  upfrontRentCost: string;
  investmentReturnPercent: string;
  marginalTaxRatePercent: string;
  filingStatus: FilingStatus;
};

export type RentVsBuyYearRow = {
  year: number;
  annualBuyOutflow: number;
  annualRentOutflow: number;
  homeValue: number;
  loanBalance: number;
  buyerNetWealth: number;
  renterNetWealth: number;
  netAdvantageBuying: number;
};

export type RentVsBuyResult = {
  holdingYears: number;
  homePrice: number;
  downPaymentAmount: number;
  loanAmount: number;
  monthlyPI: number;
  initialBuyCash: number;
  breakEvenYear: number | null;
  buyerNetWealthAtHorizon: number;
  renterNetWealthAtHorizon: number;
  netAdvantageAtHorizon: number;
  totalBuyOutflowAtHorizon: number;
  totalRentOutflowAtHorizon: number;
  homeValueAtHorizon: number;
  loanBalanceAtHorizon: number;
  schedule: RentVsBuyYearRow[];
};

export type RentVsBuyField = keyof RentVsBuyInput;

export type RentVsBuyCalculation =
  | { ok: true; result: RentVsBuyResult }
  | { ok: false; field: RentVsBuyField; error: string };

export const FILING_STATUS_LABELS: Record<FilingStatus, string> = {
  married_jointly: "Married Filing Jointly",
  single: "Single",
  married_separately: "Married Filing Separately",
  head_of_household: "Head of Household",
};

const STANDARD_DEDUCTION: Record<FilingStatus, number> = {
  married_jointly: 30000,
  single: 15000,
  married_separately: 15000,
  head_of_household: 22500,
};

const SALT_CAP = 10000;
const MAX_AMOUNT = 100_000_000;
const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INT_PATTERN = /^\d+$/;

function parseDecimal(
  raw: string,
  field: RentVsBuyField,
  label: string,
  max: number,
  allowEmptyZero = false
): number | RentVsBuyCalculation {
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
  field: RentVsBuyField,
  label: string,
  min: number,
  max: number
): number | RentVsBuyCalculation {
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

function computeMonthlyPayment(principal: number, monthlyRate: number, months: number): number {
  if (principal <= 0) return 0;
  if (monthlyRate === 0) return principal / months;
  const factor = Math.pow(1 + monthlyRate, months);
  return (principal * (monthlyRate * factor)) / (factor - 1);
}

export function formatCurrency(value: number): string {
  const abs = Math.abs(value);
  const formatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(abs);
  return value < -0.5 ? `-${formatted}` : formatted;
}

export function calculateRentVsBuy(input: RentVsBuyInput): RentVsBuyCalculation {
  const homePrice = parseDecimal(input.homePrice, "homePrice", "Home price", MAX_AMOUNT);
  if (typeof homePrice !== "number") return homePrice;
  if (homePrice <= 0) {
    return { ok: false, field: "homePrice", error: "Home price must be greater than $0." };
  }

  const downPaymentPercent = parseDecimal(input.downPaymentPercent, "downPaymentPercent", "Down payment", 99.9, true);
  if (typeof downPaymentPercent !== "number") return downPaymentPercent;
  if (downPaymentPercent >= 100) {
    return { ok: false, field: "downPaymentPercent", error: "Down payment must be less than 100%." };
  }

  const interestRate = parseDecimal(input.interestRate, "interestRate", "Interest rate", 100);
  if (typeof interestRate !== "number") return interestRate;

  const loanTermYears = parseInteger(input.loanTermYears, "loanTermYears", "Loan term", 1, 50);
  if (typeof loanTermYears !== "number") return loanTermYears;

  const holdingYears = parseInteger(input.holdingYears, "holdingYears", "Planned stay", 1, 50);
  if (typeof holdingYears !== "number") return holdingYears;

  const monthlyRent = parseDecimal(input.monthlyRent, "monthlyRent", "Monthly rent", 10_000_000);
  if (typeof monthlyRent !== "number") return monthlyRent;
  if (monthlyRent <= 0) {
    return { ok: false, field: "monthlyRent", error: "Monthly rent must be greater than $0." };
  }

  const buyingClosingPercent = parseDecimal(input.buyingClosingPercent, "buyingClosingPercent", "Buying closing costs", 20, true);
  if (typeof buyingClosingPercent !== "number") return buyingClosingPercent;

  const sellingClosingPercent = parseDecimal(input.sellingClosingPercent, "sellingClosingPercent", "Selling closing costs", 25, true);
  if (typeof sellingClosingPercent !== "number") return sellingClosingPercent;

  const propertyTaxPercent = parseDecimal(input.propertyTaxPercent, "propertyTaxPercent", "Property tax rate", 25, true);
  if (typeof propertyTaxPercent !== "number") return propertyTaxPercent;

  const propertyTaxIncreasePercent = parseDecimal(input.propertyTaxIncreasePercent, "propertyTaxIncreasePercent", "Property tax increase", 25, true);
  if (typeof propertyTaxIncreasePercent !== "number") return propertyTaxIncreasePercent;

  const homeInsuranceAnnual = parseDecimal(input.homeInsuranceAnnual, "homeInsuranceAnnual", "Home insurance", 10_000_000, true);
  if (typeof homeInsuranceAnnual !== "number") return homeInsuranceAnnual;

  const hoaMonthly = parseDecimal(input.hoaMonthly, "hoaMonthly", "Monthly HOA fee", 1_000_000, true);
  if (typeof hoaMonthly !== "number") return hoaMonthly;

  const maintenancePercent = parseDecimal(input.maintenancePercent, "maintenancePercent", "Maintenance cost", 25, true);
  if (typeof maintenancePercent !== "number") return maintenancePercent;

  const homeAppreciationPercent = parseDecimal(input.homeAppreciationPercent, "homeAppreciationPercent", "Home appreciation", 50, true);
  if (typeof homeAppreciationPercent !== "number") return homeAppreciationPercent;

  const costInflationPercent = parseDecimal(input.costInflationPercent, "costInflationPercent", "Cost & insurance inflation", 50, true);
  if (typeof costInflationPercent !== "number") return costInflationPercent;

  const rentIncreasePercent = parseDecimal(input.rentIncreasePercent, "rentIncreasePercent", "Annual rent increase", 50, true);
  if (typeof rentIncreasePercent !== "number") return rentIncreasePercent;

  const rentersInsuranceMonthly = parseDecimal(input.rentersInsuranceMonthly, "rentersInsuranceMonthly", "Renter's insurance", 100_000, true);
  if (typeof rentersInsuranceMonthly !== "number") return rentersInsuranceMonthly;

  const securityDeposit = parseDecimal(input.securityDeposit, "securityDeposit", "Security deposit", 1_000_000, true);
  if (typeof securityDeposit !== "number") return securityDeposit;

  const upfrontRentCost = parseDecimal(input.upfrontRentCost, "upfrontRentCost", "Upfront rental cost", 1_000_000, true);
  if (typeof upfrontRentCost !== "number") return upfrontRentCost;

  const investmentReturnPercent = parseDecimal(input.investmentReturnPercent, "investmentReturnPercent", "Investment return", 50, true);
  if (typeof investmentReturnPercent !== "number") return investmentReturnPercent;

  const marginalTaxRatePercent = parseDecimal(input.marginalTaxRatePercent, "marginalTaxRatePercent", "Marginal tax rate", 60, true);
  if (typeof marginalTaxRatePercent !== "number") return marginalTaxRatePercent;

  const downPaymentAmount = homePrice * (downPaymentPercent / 100);
  const loanAmount = homePrice - downPaymentAmount;
  const monthlyRate = interestRate / 100 / 12;
  const totalLoanMonths = loanTermYears * 12;
  const monthlyPI = computeMonthlyPayment(loanAmount, monthlyRate, totalLoanMonths);

  const buyingClosingAmount = homePrice * (buyingClosingPercent / 100);
  const initialBuyCash = downPaymentAmount + buyingClosingAmount;

  const horizonCap = Math.min(50, Math.max(holdingYears, Math.min(30, loanTermYears)));
  const standardDed = STANDARD_DEDUCTION[input.filingStatus];
  const investRate = investmentReturnPercent / 100;

  let loanBalance = loanAmount;
  let monthsElapsed = 0;
  let renterPortfolio = initialBuyCash - upfrontRentCost - securityDeposit;
  let totalBuyOutflow = initialBuyCash;
  let totalRentOutflow = upfrontRentCost;
  let breakEvenYear: number | null = null;

  const schedule: RentVsBuyYearRow[] = [];
  let horizonRow: RentVsBuyYearRow | null = null;
  let totalBuyOutflowAtHorizon = totalBuyOutflow;
  let totalRentOutflowAtHorizon = totalRentOutflow;

  for (let year = 1; year <= horizonCap; year++) {
    let annualPI = 0;
    let annualInterest = 0;

    for (let m = 1; m <= 12; m++) {
      monthsElapsed++;
      if (monthsElapsed <= totalLoanMonths && loanBalance > 0) {
        const interest = loanBalance * monthlyRate;
        const principal = Math.min(loanBalance, monthlyPI - interest);
        loanBalance = Math.max(0, loanBalance - principal);
        annualPI += interest + principal;
        annualInterest += interest;
      }
    }

    const propTax =
      homePrice *
      (propertyTaxPercent / 100) *
      Math.pow(1 + propertyTaxIncreasePercent / 100, year - 1);
    const costScale = Math.pow(1 + costInflationPercent / 100, year - 1);
    const insurance = homeInsuranceAnnual * costScale;
    const hoa = hoaMonthly * 12 * costScale;
    const maintenance = homePrice * (maintenancePercent / 100) * costScale;

    const itemizedDeductions = annualInterest + Math.min(propTax, SALT_CAP);
    const taxSavings =
      Math.max(0, itemizedDeductions - standardDed) * (marginalTaxRatePercent / 100);

    const annualBuyOutflow = annualPI + propTax + insurance + hoa + maintenance - taxSavings;
    const annualRentOutflow =
      monthlyRent * 12 * Math.pow(1 + rentIncreasePercent / 100, year - 1) +
      rentersInsuranceMonthly * 12 * costScale;

    totalBuyOutflow += annualBuyOutflow;
    totalRentOutflow += annualRentOutflow;

    // Renter's portfolio compounds and absorbs the annual cash-flow difference
    renterPortfolio = renterPortfolio * (1 + investRate) + (annualBuyOutflow - annualRentOutflow);

    const homeValue = homePrice * Math.pow(1 + homeAppreciationPercent / 100, year);
    const sellingCosts = homeValue * (sellingClosingPercent / 100);
    const buyerNetWealth = homeValue - sellingCosts - loanBalance;
    const renterNetWealth = renterPortfolio + securityDeposit;
    const netAdvantageBuying = buyerNetWealth - renterNetWealth;

    if (breakEvenYear === null && netAdvantageBuying >= 0) {
      breakEvenYear = year;
    }

    const row: RentVsBuyYearRow = {
      year,
      annualBuyOutflow,
      annualRentOutflow,
      homeValue,
      loanBalance,
      buyerNetWealth,
      renterNetWealth,
      netAdvantageBuying,
    };
    schedule.push(row);

    if (year === holdingYears) {
      horizonRow = row;
      totalBuyOutflowAtHorizon = totalBuyOutflow;
      totalRentOutflowAtHorizon = totalRentOutflow;
    }
  }

  const targetRow = horizonRow ?? schedule[schedule.length - 1];

  return {
    ok: true,
    result: {
      holdingYears,
      homePrice,
      downPaymentAmount,
      loanAmount,
      monthlyPI,
      initialBuyCash,
      breakEvenYear,
      buyerNetWealthAtHorizon: targetRow.buyerNetWealth,
      renterNetWealthAtHorizon: targetRow.renterNetWealth,
      netAdvantageAtHorizon: targetRow.netAdvantageBuying,
      totalBuyOutflowAtHorizon,
      totalRentOutflowAtHorizon,
      homeValueAtHorizon: targetRow.homeValue,
      loanBalanceAtHorizon: targetRow.loanBalance,
      schedule,
    },
  };
}
