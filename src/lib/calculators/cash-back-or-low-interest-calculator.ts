export type CashBackOrLowInterestInput = {
  cashBackAmount: string;
  highInterestRate: string;
  lowInterestRate: string;
  vehiclePrice: string;
  loanTermMonths: string;
  downPayment: string;
  tradeInValue: string;
  salesTaxRate: string;
  titleAndFees: string;
  includeFeesInLoan: boolean;
};

export type CashBackOrLowInterestField = keyof CashBackOrLowInterestInput;

export type OfferBreakdown = {
  loanAmount: number;
  salesTaxAmount: number;
  monthlyPayment: number;
  totalLoanPayments: number;
  totalInterest: number;
  upfrontCashDue: number;
  totalCost: number;
};

export type CashBackOrLowInterestResult = {
  vehiclePrice: number;
  loanTermMonths: number;
  cashBackOffer: OfferBreakdown;
  lowInterestOffer: OfferBreakdown;
  betterOption: "cash-back" | "low-interest" | "equal";
  netSavings: number;
  monthlyDifference: number;
};

export type CashBackOrLowInterestCalculation =
  | { ok: true; result: CashBackOrLowInterestResult }
  | { ok: false; field: CashBackOrLowInterestField; error: string };

const MAX_PRICE = 10_000_000;
const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INT_PATTERN = /^\d+$/;

function parseDecimal(
  raw: string,
  field: CashBackOrLowInterestField,
  label: string,
  max: number,
  allowEmptyZero = false
): number | CashBackOrLowInterestCalculation {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    if (allowEmptyZero) return 0;
    return { ok: false, field, error: `Enter ${label.toLowerCase()}.` };
  }
  if (!DECIMAL_PATTERN.test(trimmed)) {
    return {
      ok: false,
      field,
      error: `Enter a valid non-negative number for ${label.toLowerCase()}.`,
    };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, field, error: `${label} must be a finite number.` };
  }
  if (value > max) {
    return {
      ok: false,
      field,
      error: `${label} cannot exceed ${new Intl.NumberFormat("en-US").format(max)}.`,
    };
  }
  return value;
}

function parseTermMonths(raw: string): number | CashBackOrLowInterestCalculation {
  if (raw.length > 32) {
    return { ok: false, field: "loanTermMonths", error: "Loan term must be 32 characters or fewer." };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, field: "loanTermMonths", error: "Enter loan term in months." };
  }
  if (!INT_PATTERN.test(trimmed)) {
    return { ok: false, field: "loanTermMonths", error: "Loan term must be a whole number of months." };
  }
  const value = Number(trimmed);
  if (!Number.isSafeInteger(value) || value < 1 || value > 120) {
    return { ok: false, field: "loanTermMonths", error: "Loan term must be between 1 and 120 months." };
  }
  return value;
}

function computeOffer(params: {
  vehiclePrice: number;
  downPayment: number;
  tradeInValue: number;
  cashBack: number;
  salesTaxRate: number;
  titleAndFees: number;
  includeFeesInLoan: boolean;
  annualRatePercent: number;
  termMonths: number;
}): OfferBreakdown {
  const {
    vehiclePrice,
    downPayment,
    tradeInValue,
    cashBack,
    salesTaxRate,
    titleAndFees,
    includeFeesInLoan,
    annualRatePercent,
    termMonths,
  } = params;

  const taxableBase = Math.max(0, vehiclePrice - tradeInValue - cashBack);
  const salesTaxAmount = taxableBase * (salesTaxRate / 100);
  const baseFinanced = Math.max(0, vehiclePrice - cashBack - downPayment - tradeInValue);
  const loanAmount = includeFeesInLoan
    ? baseFinanced + salesTaxAmount + titleAndFees
    : baseFinanced;

  const upfrontCashDue = includeFeesInLoan
    ? downPayment
    : downPayment + salesTaxAmount + titleAndFees;

  const monthlyRate = annualRatePercent / 100 / 12;
  const monthlyPayment =
    loanAmount === 0
      ? 0
      : monthlyRate === 0
      ? loanAmount / termMonths
      : (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, termMonths))) /
        (Math.pow(1 + monthlyRate, termMonths) - 1);

  const totalLoanPayments = monthlyPayment * termMonths;
  const totalInterest = Math.max(0, totalLoanPayments - loanAmount);
  const totalCost = upfrontCashDue + tradeInValue + totalLoanPayments;

  return {
    loanAmount,
    salesTaxAmount,
    monthlyPayment,
    totalLoanPayments,
    totalInterest,
    upfrontCashDue,
    totalCost,
  };
}

export function calculateCashBackOrLowInterest(
  input: CashBackOrLowInterestInput
): CashBackOrLowInterestCalculation {
  const cashBackAmount = parseDecimal(input.cashBackAmount, "cashBackAmount", "Cash back amount", MAX_PRICE, true);
  if (typeof cashBackAmount !== "number") return cashBackAmount;

  const highInterestRate = parseDecimal(input.highInterestRate, "highInterestRate", "Standard interest rate", 100);
  if (typeof highInterestRate !== "number") return highInterestRate;

  const lowInterestRate = parseDecimal(input.lowInterestRate, "lowInterestRate", "Low interest rate", 100);
  if (typeof lowInterestRate !== "number") return lowInterestRate;

  const vehiclePrice = parseDecimal(input.vehiclePrice, "vehiclePrice", "Auto price", MAX_PRICE);
  if (typeof vehiclePrice !== "number") return vehiclePrice;
  if (vehiclePrice <= 0) {
    return { ok: false, field: "vehiclePrice", error: "Auto price must be greater than $0." };
  }

  const loanTermMonths = parseTermMonths(input.loanTermMonths);
  if (typeof loanTermMonths !== "number") return loanTermMonths;

  const downPayment = parseDecimal(input.downPayment, "downPayment", "Down payment", MAX_PRICE, true);
  if (typeof downPayment !== "number") return downPayment;

  const tradeInValue = parseDecimal(input.tradeInValue, "tradeInValue", "Trade-in value", MAX_PRICE, true);
  if (typeof tradeInValue !== "number") return tradeInValue;

  const salesTaxRate = parseDecimal(input.salesTaxRate, "salesTaxRate", "Sales tax rate", 25, true);
  if (typeof salesTaxRate !== "number") return salesTaxRate;

  const titleAndFees = parseDecimal(input.titleAndFees, "titleAndFees", "Title and registration fees", 1_000_000, true);
  if (typeof titleAndFees !== "number") return titleAndFees;

  if (downPayment + tradeInValue >= vehiclePrice) {
    return {
      ok: false,
      field: "downPayment",
      error: "Down payment plus trade-in value must be less than the auto price.",
    };
  }

  const cashBackOffer = computeOffer({
    vehiclePrice,
    downPayment,
    tradeInValue,
    cashBack: cashBackAmount,
    salesTaxRate,
    titleAndFees,
    includeFeesInLoan: input.includeFeesInLoan,
    annualRatePercent: highInterestRate,
    termMonths: loanTermMonths,
  });

  const lowInterestOffer = computeOffer({
    vehiclePrice,
    downPayment,
    tradeInValue,
    cashBack: 0,
    salesTaxRate,
    titleAndFees,
    includeFeesInLoan: input.includeFeesInLoan,
    annualRatePercent: lowInterestRate,
    termMonths: loanTermMonths,
  });

  const diff = cashBackOffer.totalCost - lowInterestOffer.totalCost;
  const netSavings = Math.abs(diff);
  let betterOption: "cash-back" | "low-interest" | "equal" = "equal";
  if (diff > 0.01) {
    betterOption = "low-interest";
  } else if (diff < -0.01) {
    betterOption = "cash-back";
  }

  return {
    ok: true,
    result: {
      vehiclePrice,
      loanTermMonths,
      cashBackOffer,
      lowInterestOffer,
      betterOption,
      netSavings,
      monthlyDifference: Math.abs(
        cashBackOffer.monthlyPayment - lowInterestOffer.monthlyPayment
      ),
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
