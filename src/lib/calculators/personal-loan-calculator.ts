export type OriginationFeeType = "percent" | "dollar";
export type OriginationFeeHandling = "deduct" | "add";

export type PersonalLoanInput = {
  loanAmount: string;
  interestRate: string;
  loanTermYears: string;
  loanTermMonths: string;
  includeFeesAndInsurance: boolean;
  originationFee: string;
  originationFeeType: OriginationFeeType;
  originationFeeHandling: OriginationFeeHandling;
  monthlyInsurance: string;
};

export type PersonalLoanScheduleRow = {
  year: number;
  payment: number;
  principal: number;
  interest: number;
  endingBalance: number;
};

export type PersonalLoanResult = {
  loanAmount: number;
  financedPrincipal: number;
  originationFeeAmount: number;
  netProceeds: number;
  monthlyPrincipalAndInterest: number;
  monthlyInsurance: number;
  totalMonthlyPayment: number;
  totalMonths: number;
  totalPrincipalAndInterest: number;
  totalInterest: number;
  totalInsurance: number;
  totalCost: number;
  effectiveApr: number | null;
  annualSchedule: PersonalLoanScheduleRow[];
};

export type PersonalLoanField = keyof PersonalLoanInput;

export type PersonalLoanCalculation =
  | { ok: true; result: PersonalLoanResult }
  | { ok: false; field: PersonalLoanField; error: string };

const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INT_PATTERN = /^\d+$/;
const MAX_LOAN = 10_000_000;

function parseDecimal(
  raw: string,
  field: PersonalLoanField,
  label: string,
  max: number,
  allowEmptyZero = false
): number | PersonalLoanCalculation {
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

function parseIntField(
  raw: string,
  field: PersonalLoanField,
  label: string,
  min: number,
  max: number,
  allowEmptyZero = false
): number | PersonalLoanCalculation {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    if (allowEmptyZero) return 0;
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

function solveEffectiveMonthlyApr(netProceeds: number, monthlyPayment: number, months: number): number | null {
  if (netProceeds <= 0 || monthlyPayment <= 0 || months <= 0) return null;
  if (monthlyPayment * months <= netProceeds) return 0;
  let low = 0;
  let high = 1;
  while (high < 10) {
    const pv = monthlyPayment * ((1 - Math.pow(1 + high, -months)) / high);
    if (pv < netProceeds) break;
    high *= 2;
  }
  for (let i = 0; i < 80; i++) {
    const mid = (low + high) / 2;
    const pv = mid === 0 ? monthlyPayment * months : monthlyPayment * ((1 - Math.pow(1 + mid, -months)) / mid);
    if (pv > netProceeds) low = mid;
    else high = mid;
  }
  return ((low + high) / 2) * 12 * 100;
}

export function calculatePersonalLoan(input: PersonalLoanInput): PersonalLoanCalculation {
  const loanAmount = parseDecimal(input.loanAmount, "loanAmount", "Loan amount", MAX_LOAN);
  if (typeof loanAmount !== "number") return loanAmount;
  if (loanAmount <= 0) {
    return { ok: false, field: "loanAmount", error: "Loan amount must be greater than $0." };
  }

  const interestRate = parseDecimal(input.interestRate, "interestRate", "Interest rate", 100);
  if (typeof interestRate !== "number") return interestRate;

  const termYears = parseIntField(input.loanTermYears, "loanTermYears", "Loan term years", 0, 30, true);
  if (typeof termYears !== "number") return termYears;

  const termMonths = parseIntField(input.loanTermMonths, "loanTermMonths", "Loan term months", 0, 11, true);
  if (typeof termMonths !== "number") return termMonths;

  const totalMonths = termYears * 12 + termMonths;
  if (totalMonths <= 0) {
    return { ok: false, field: "loanTermYears", error: "Loan term must be at least 1 month." };
  }

  let originationFeeAmount = 0;
  let monthlyInsurance = 0;

  if (input.includeFeesAndInsurance) {
    const maxFee = input.originationFeeType === "percent" ? 50 : MAX_LOAN;
    const rawFee = parseDecimal(input.originationFee, "originationFee", "Origination fee", maxFee, true);
    if (typeof rawFee !== "number") return rawFee;
    originationFeeAmount = input.originationFeeType === "percent" ? loanAmount * (rawFee / 100) : rawFee;

    const rawIns = parseDecimal(input.monthlyInsurance, "monthlyInsurance", "Monthly insurance", 100_000, true);
    if (typeof rawIns !== "number") return rawIns;
    monthlyInsurance = rawIns;
  }

  const financedPrincipal =
    input.includeFeesAndInsurance && input.originationFeeHandling === "add"
      ? loanAmount + originationFeeAmount
      : loanAmount;

  const netProceeds =
    input.includeFeesAndInsurance && input.originationFeeHandling === "deduct"
      ? loanAmount - originationFeeAmount
      : loanAmount;

  const r = interestRate / 1200;
  const monthlyPrincipalAndInterest =
    r === 0
      ? financedPrincipal / totalMonths
      : (financedPrincipal * r * Math.pow(1 + r, totalMonths)) / (Math.pow(1 + r, totalMonths) - 1);

  let balance = financedPrincipal;
  let totalPrincipalAndInterest = 0;
  let totalInterest = 0;
  const annualSchedule: PersonalLoanScheduleRow[] = [];

  let yearPayment = 0;
  let yearPrincipal = 0;
  let yearInterest = 0;

  for (let m = 1; m <= totalMonths; m++) {
    const interest = balance * r;
    const payment = m === totalMonths ? balance + interest : monthlyPrincipalAndInterest;
    const principal = payment - interest;
    balance = Math.max(0, balance - principal);

    totalPrincipalAndInterest += payment;
    totalInterest += interest;
    yearPayment += payment;
    yearPrincipal += principal;
    yearInterest += interest;

    if (m % 12 === 0 || m === totalMonths) {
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

  const totalInsurance = monthlyInsurance * totalMonths;
  const totalMonthlyPayment = monthlyPrincipalAndInterest + monthlyInsurance;
  const totalCost =
    totalPrincipalAndInterest +
    totalInsurance +
    (input.includeFeesAndInsurance && input.originationFeeHandling === "deduct" ? originationFeeAmount : 0);

  const effectiveApr = solveEffectiveMonthlyApr(netProceeds, totalMonthlyPayment, totalMonths);

  return {
    ok: true,
    result: {
      loanAmount,
      financedPrincipal,
      originationFeeAmount,
      netProceeds,
      monthlyPrincipalAndInterest,
      monthlyInsurance,
      totalMonthlyPayment,
      totalMonths,
      totalPrincipalAndInterest,
      totalInterest,
      totalInsurance,
      totalCost,
      effectiveApr,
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
