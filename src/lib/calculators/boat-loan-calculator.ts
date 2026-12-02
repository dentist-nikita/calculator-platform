export type BoatLoanMode = "boat-price" | "monthly-payment";
export type BoatLoanTermUnit = "years" | "months";
export type DownPaymentUnit = "$" | "%";

export type BoatLoanInput = {
  mode: BoatLoanMode;
  boatPrice: string;
  targetMonthlyPayment: string;
  loanTerm: string;
  loanTermUnit: BoatLoanTermUnit;
  interestRate: string;
  downPayment: string;
  downPaymentUnit: DownPaymentUnit;
  tradeInValue: string;
  salesTaxRate: string;
  titleAndFees: string;
  includeFeesInLoan: boolean;
};

export type BoatLoanScheduleRow = {
  year: number;
  payment: number;
  principal: number;
  interest: number;
  endingBalance: number;
};

export type BoatLoanResult = {
  mode: BoatLoanMode;
  boatPrice: number;
  loanTermMonths: number;
  downPaymentAmount: number;
  salesTaxAmount: number;
  titleAndFees: number;
  loanAmount: number;
  monthlyPayment: number;
  upfrontCashDue: number;
  totalLoanPayments: number;
  totalInterest: number;
  totalCost: number;
  annualSchedule: BoatLoanScheduleRow[];
};

export type BoatLoanField = keyof BoatLoanInput;

export type BoatLoanCalculation =
  | { ok: true; result: BoatLoanResult }
  | { ok: false; field: BoatLoanField; error: string };

const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INT_PATTERN = /^\d+$/;
const MAX_PRICE = 50_000_000;

function parseDecimal(
  raw: string,
  field: BoatLoanField,
  label: string,
  max: number,
  allowEmptyZero = false
): number | BoatLoanCalculation {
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
    return {
      ok: false,
      field,
      error: `${label} cannot exceed ${new Intl.NumberFormat("en-US").format(max)}.`,
    };
  }
  return value;
}

function parseTerm(raw: string, unit: BoatLoanTermUnit): number | BoatLoanCalculation {
  if (raw.length > 32) {
    return { ok: false, field: "loanTerm", error: "Loan term must be 32 characters or fewer." };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, field: "loanTerm", error: "Enter loan term." };
  }
  if (!INT_PATTERN.test(trimmed)) {
    return { ok: false, field: "loanTerm", error: "Loan term must be a whole number." };
  }
  const value = Number(trimmed);
  const max = unit === "years" ? 30 : 360;
  if (!Number.isSafeInteger(value) || value < 1 || value > max) {
    return { ok: false, field: "loanTerm", error: `Loan term must be between 1 and ${max} ${unit}.` };
  }
  return unit === "years" ? value * 12 : value;
}

export function calculateBoatLoan(input: BoatLoanInput): BoatLoanCalculation {
  const loanTermMonths = parseTerm(input.loanTerm, input.loanTermUnit);
  if (typeof loanTermMonths !== "number") return loanTermMonths;

  const interestRate = parseDecimal(input.interestRate, "interestRate", "Interest rate", 100);
  if (typeof interestRate !== "number") return interestRate;

  const maxDown = input.downPaymentUnit === "%" ? 100 : MAX_PRICE;
  const downInput = parseDecimal(input.downPayment, "downPayment", "Down payment", maxDown, true);
  if (typeof downInput !== "number") return downInput;

  const tradeInValue = parseDecimal(input.tradeInValue, "tradeInValue", "Trade-in value", MAX_PRICE, true);
  if (typeof tradeInValue !== "number") return tradeInValue;

  const salesTaxRate = parseDecimal(input.salesTaxRate, "salesTaxRate", "Sales tax rate", 30, true);
  if (typeof salesTaxRate !== "number") return salesTaxRate;

  const titleAndFees = parseDecimal(input.titleAndFees, "titleAndFees", "Title & registration fees", MAX_PRICE, true);
  if (typeof titleAndFees !== "number") return titleAndFees;

  const r = interestRate / 1200;
  let boatPrice: number;
  let loanAmount: number;
  let downPaymentAmount: number;
  let salesTaxAmount: number;
  let monthlyPayment: number;

  if (input.mode === "boat-price") {
    const parsedPrice = parseDecimal(input.boatPrice, "boatPrice", "Boat price", MAX_PRICE);
    if (typeof parsedPrice !== "number") return parsedPrice;
    if (parsedPrice <= 0) {
      return { ok: false, field: "boatPrice", error: "Boat price must be greater than $0." };
    }
    boatPrice = parsedPrice;
    downPaymentAmount = input.downPaymentUnit === "%" ? boatPrice * (downInput / 100) : downInput;
    salesTaxAmount = Math.max(0, boatPrice - tradeInValue) * (salesTaxRate / 100);
    loanAmount = Math.max(
      0,
      boatPrice - downPaymentAmount - tradeInValue + (input.includeFeesInLoan ? salesTaxAmount + titleAndFees : 0)
    );
    monthlyPayment =
      loanAmount === 0
        ? 0
        : r === 0
          ? loanAmount / loanTermMonths
          : (loanAmount * r * Math.pow(1 + r, loanTermMonths)) / (Math.pow(1 + r, loanTermMonths) - 1);
  } else {
    const targetMonthly = parseDecimal(
      input.targetMonthlyPayment,
      "targetMonthlyPayment",
      "Monthly payment",
      MAX_PRICE
    );
    if (typeof targetMonthly !== "number") return targetMonthly;
    if (targetMonthly <= 0) {
      return { ok: false, field: "targetMonthlyPayment", error: "Monthly payment must be greater than $0." };
    }
    monthlyPayment = targetMonthly;
    loanAmount =
      r === 0
        ? monthlyPayment * loanTermMonths
        : (monthlyPayment * (Math.pow(1 + r, loanTermMonths) - 1)) / (r * Math.pow(1 + r, loanTermMonths));

    // Solve for boatPrice given loanAmount, downPayment, tradeInValue, taxRate, fees
    // If includeFeesInLoan: L = P - D(P) - T + max(0, P - T)*tax + F
    // Approximate cleanly via binary search on P in [0, MAX_PRICE]
    let low = 0;
    let high = MAX_PRICE;
    for (let i = 0; i < 80; i++) {
      const mid = (low + high) / 2;
      const dp = input.downPaymentUnit === "%" ? mid * (downInput / 100) : downInput;
      const tax = Math.max(0, mid - tradeInValue) * (salesTaxRate / 100);
      const computedLoan = Math.max(
        0,
        mid - dp - tradeInValue + (input.includeFeesInLoan ? tax + titleAndFees : 0)
      );
      if (computedLoan < loanAmount) low = mid;
      else high = mid;
    }
    boatPrice = (low + high) / 2;
    downPaymentAmount = input.downPaymentUnit === "%" ? boatPrice * (downInput / 100) : downInput;
    salesTaxAmount = Math.max(0, boatPrice - tradeInValue) * (salesTaxRate / 100);
  }

  let balance = loanAmount;
  let totalLoanPayments = 0;
  let totalInterest = 0;
  const annualSchedule: BoatLoanScheduleRow[] = [];
  let yearPayment = 0;
  let yearPrincipal = 0;
  let yearInterest = 0;

  if (loanAmount > 0) {
    for (let m = 1; m <= loanTermMonths; m++) {
      const interest = balance * r;
      const payment = m === loanTermMonths ? balance + interest : monthlyPayment;
      const principal = payment - interest;
      balance = Math.max(0, balance - principal);
      totalLoanPayments += payment;
      totalInterest += interest;
      yearPayment += payment;
      yearPrincipal += principal;
      yearInterest += interest;

      if (m % 12 === 0 || m === loanTermMonths) {
        annualSchedule.push({
          year: Math.ceil(m / 12),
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
  }

  const upfrontCashDue = downPaymentAmount + (input.includeFeesInLoan ? 0 : salesTaxAmount + titleAndFees);
  const totalCost = upfrontCashDue + totalLoanPayments + tradeInValue;

  return {
    ok: true,
    result: {
      mode: input.mode,
      boatPrice,
      loanTermMonths,
      downPaymentAmount,
      salesTaxAmount,
      titleAndFees,
      loanAmount,
      monthlyPayment,
      upfrontCashDue,
      totalLoanPayments,
      totalInterest,
      totalCost,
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
