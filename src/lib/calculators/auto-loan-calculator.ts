export type AutoLoanInput = {
  vehiclePrice: string;
  loanTermMonths: string;
  interestRate: string;
  cashIncentives: string;
  downPayment: string;
  tradeInValue: string;
  tradeInOwed: string;
  salesTaxRate: string;
  titleAndFees: string;
  includeTaxesAndFees: boolean;
};

export type AutoLoanMonthlyRow = {
  month: number;
  year: number;
  payment: number;
  principal: number;
  interest: number;
  endingBalance: number;
};

export type AutoLoanAnnualRow = {
  year: number;
  payment: number;
  principal: number;
  interest: number;
  endingBalance: number;
};

export type AutoLoanResult = {
  vehiclePrice: number;
  loanTermMonths: number;
  loanAmount: number;
  salesTaxAmount: number;
  titleAndFees: number;
  upfrontPayment: number;
  monthlyPayment: number;
  totalLoanPayments: number;
  totalInterest: number;
  totalOutOfPocketCost: number;
  netTradeInEquity: number;
  annualSchedule: AutoLoanAnnualRow[];
  monthlySchedule: AutoLoanMonthlyRow[];
};

export type AutoLoanField = keyof AutoLoanInput;

export type AutoLoanCalculation =
  | { ok: true; result: AutoLoanResult }
  | { ok: false; field: AutoLoanField; error: string };

const MAX_PRICE = 10_000_000;
const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INT_PATTERN = /^\d+$/;

function parseDecimal(
  raw: string,
  field: AutoLoanField,
  label: string,
  max: number,
  allowEmptyZero = false
): number | AutoLoanCalculation {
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

function parseTermMonths(raw: string): number | AutoLoanCalculation {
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

export function calculateAutoLoan(input: AutoLoanInput): AutoLoanCalculation {
  const vehiclePrice = parseDecimal(input.vehiclePrice, "vehiclePrice", "Auto price", MAX_PRICE);
  if (typeof vehiclePrice !== "number") return vehiclePrice;
  if (vehiclePrice <= 0) {
    return { ok: false, field: "vehiclePrice", error: "Auto price must be greater than $0." };
  }

  const loanTermMonths = parseTermMonths(input.loanTermMonths);
  if (typeof loanTermMonths !== "number") return loanTermMonths;

  const interestRate = parseDecimal(input.interestRate, "interestRate", "Interest rate", 100);
  if (typeof interestRate !== "number") return interestRate;

  const cashIncentives = parseDecimal(input.cashIncentives, "cashIncentives", "Cash incentives", MAX_PRICE, true);
  if (typeof cashIncentives !== "number") return cashIncentives;

  const downPayment = parseDecimal(input.downPayment, "downPayment", "Down payment", MAX_PRICE, true);
  if (typeof downPayment !== "number") return downPayment;

  const tradeInValue = parseDecimal(input.tradeInValue, "tradeInValue", "Trade-in value", MAX_PRICE, true);
  if (typeof tradeInValue !== "number") return tradeInValue;

  const tradeInOwed = parseDecimal(input.tradeInOwed, "tradeInOwed", "Amount owed on trade-in", MAX_PRICE, true);
  if (typeof tradeInOwed !== "number") return tradeInOwed;

  const salesTaxRate = parseDecimal(input.salesTaxRate, "salesTaxRate", "Sales tax rate", 25, true);
  if (typeof salesTaxRate !== "number") return salesTaxRate;

  const titleAndFees = parseDecimal(input.titleAndFees, "titleAndFees", "Title and registration fees", 1_000_000, true);
  if (typeof titleAndFees !== "number") return titleAndFees;

  const taxableBase = Math.max(0, vehiclePrice - tradeInValue - cashIncentives);
  const salesTaxAmount = taxableBase * (salesTaxRate / 100);
  const netTradeInEquity = tradeInValue - tradeInOwed;

  const baseFinanced = vehiclePrice - cashIncentives - downPayment - netTradeInEquity;
  const loanAmount = input.includeTaxesAndFees
    ? baseFinanced + salesTaxAmount + titleAndFees
    : baseFinanced;

  if (loanAmount <= 0) {
    return {
      ok: false,
      field: "downPayment",
      error: "Down payment, incentives, and trade-in equity leave $0 or less to finance.",
    };
  }

  const upfrontPayment = input.includeTaxesAndFees
    ? downPayment
    : downPayment + salesTaxAmount + titleAndFees;

  const monthlyRate = interestRate / 100 / 12;
  const monthlyPayment =
    monthlyRate === 0
      ? loanAmount / loanTermMonths
      : (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, loanTermMonths))) /
        (Math.pow(1 + monthlyRate, loanTermMonths) - 1);

  const monthlySchedule: AutoLoanMonthlyRow[] = [];
  const annualSchedule: AutoLoanAnnualRow[] = [];
  let balance = loanAmount;
  let totalInterest = 0;
  let totalLoanPayments = 0;

  let yearPayment = 0;
  let yearPrincipal = 0;
  let yearInterest = 0;

  for (let m = 1; m <= loanTermMonths; m++) {
    const year = Math.ceil(m / 12);
    const interest = balance * monthlyRate;
    const principal = Math.min(balance, monthlyPayment - interest);
    const payment = principal + interest;
    balance = Math.max(0, balance - principal);

    totalInterest += interest;
    totalLoanPayments += payment;

    monthlySchedule.push({
      month: m,
      year,
      payment,
      principal,
      interest,
      endingBalance: balance,
    });

    yearPayment += payment;
    yearPrincipal += principal;
    yearInterest += interest;

    if (m % 12 === 0 || m === loanTermMonths) {
      annualSchedule.push({
        year,
        payment: yearPayment,
        principal: yearPrincipal,
        interest: yearInterest,
        endingBalance: balance,
      });
      yearPayment = 0;
      yearPrincipal = 0;
      yearInterest = 0;
    }
  }

  return {
    ok: true,
    result: {
      vehiclePrice,
      loanTermMonths,
      loanAmount,
      salesTaxAmount,
      titleAndFees,
      upfrontPayment,
      monthlyPayment,
      totalLoanPayments,
      totalInterest,
      totalOutOfPocketCost: upfrontPayment + totalLoanPayments,
      netTradeInEquity,
      annualSchedule,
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
