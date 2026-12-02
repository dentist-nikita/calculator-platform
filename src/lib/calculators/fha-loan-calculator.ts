export type AmountUnit = "percent" | "amount";
export type MipDurationMode = "auto" | "full" | "11years" | "none";

export type FhaLoanInput = {
  homePrice: string;
  downPayment: string;
  downPaymentUnit: AmountUnit;
  loanTermYears: string;
  interestRate: string;
  upfrontMipPercent: string;
  financeUpfrontMip: boolean;
  annualMipPercent: string;
  annualMipDuration: MipDurationMode;
  propertyTax: string;
  propertyTaxUnit: AmountUnit;
  homeInsurance: string;
  hoaMonthly: string;
  extraMonthly: string;
};

export type FhaLoanField = keyof FhaLoanInput;

export type FhaMonthlyRow = {
  month: number;
  principal: number;
  interest: number;
  mip: number;
  escrowAndHoa: number;
  endingBalance: number;
};

export type FhaAnnualRow = {
  year: number;
  principal: number;
  interest: number;
  mip: number;
  endingBalance: number;
};

export type FhaLoanResult = {
  homePrice: number;
  downPaymentAmount: number;
  downPaymentPercent: number;
  baseLoanAmount: number;
  initialLtv: number;
  upfrontMipAmount: number;
  financedUpfrontMip: boolean;
  totalLoanAmount: number;
  loanTermYears: number;
  interestRate: number;
  monthlyPI: number;
  monthlyMip: number;
  monthlyPropertyTax: number;
  monthlyInsurance: number;
  hoaMonthly: number;
  totalMonthlyPayment: number;
  mipMonths: number;
  totalInterest: number;
  totalAnnualMipPaid: number;
  totalCostOfLoan: number;
  payoffMonths: number;
  annualSchedule: FhaAnnualRow[];
  monthlySchedule: FhaMonthlyRow[];
};

export type FhaLoanCalculation =
  | { ok: true; result: FhaLoanResult }
  | { ok: false; field: FhaLoanField; error: string };

const MAX_CURRENCY = 100_000_000;
const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;

function parseBoundedNumber(
  raw: string,
  field: FhaLoanField,
  label: string,
  options: { allowZero: boolean; max: number; integer?: boolean }
): number | FhaLoanCalculation {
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
  if (options.integer && !Number.isInteger(value)) {
    return { ok: false, field, error: `${label} must be a whole number.` };
  }
  if (!options.allowZero && value <= 0) {
    return { ok: false, field, error: `${label} must be greater than 0.` };
  }
  if (value > options.max) {
    return {
      ok: false,
      field,
      error: `${label} must be ${options.max.toLocaleString("en-US")} or less.`,
    };
  }
  return value;
}

export function calculateFhaLoan(input: FhaLoanInput): FhaLoanCalculation {
  const homePrice = parseBoundedNumber(input.homePrice, "homePrice", "Home Price", {
    allowZero: false,
    max: MAX_CURRENCY,
  });
  if (typeof homePrice !== "number") return homePrice;

  const downRaw = parseBoundedNumber(input.downPayment, "downPayment", "Down Payment", {
    allowZero: false,
    max: input.downPaymentUnit === "percent" ? 99.99 : MAX_CURRENCY,
  });
  if (typeof downRaw !== "number") return downRaw;

  const downPaymentAmount =
    input.downPaymentUnit === "percent" ? homePrice * (downRaw / 100) : downRaw;
  const downPaymentPercent = (downPaymentAmount / homePrice) * 100;

  if (downPaymentAmount >= homePrice) {
    return {
      ok: false,
      field: "downPayment",
      error: "Down payment must be less than the home price.",
    };
  }
  if (downPaymentPercent < 3.5 - 1e-9) {
    return {
      ok: false,
      field: "downPayment",
      error: "FHA loans require a minimum down payment of 3.5%.",
    };
  }

  const loanTermYears = parseBoundedNumber(input.loanTermYears, "loanTermYears", "Loan Term", {
    allowZero: false,
    max: 40,
    integer: true,
  });
  if (typeof loanTermYears !== "number") return loanTermYears;

  const interestRate = parseBoundedNumber(input.interestRate, "interestRate", "Interest Rate", {
    allowZero: true,
    max: 30,
  });
  if (typeof interestRate !== "number") return interestRate;

  const upfrontMipPercent = parseBoundedNumber(
    input.upfrontMipPercent,
    "upfrontMipPercent",
    "Upfront FHA MIP (%)",
    { allowZero: true, max: 5 }
  );
  if (typeof upfrontMipPercent !== "number") return upfrontMipPercent;

  const annualMipPercent = parseBoundedNumber(
    input.annualMipPercent,
    "annualMipPercent",
    "Annual FHA MIP (%)",
    { allowZero: true, max: 3 }
  );
  if (typeof annualMipPercent !== "number") return annualMipPercent;

  const propertyTaxRaw = parseBoundedNumber(input.propertyTax, "propertyTax", "Property Tax", {
    allowZero: true,
    max: input.propertyTaxUnit === "percent" ? 20 : MAX_CURRENCY,
  });
  if (typeof propertyTaxRaw !== "number") return propertyTaxRaw;

  const homeInsurance = parseBoundedNumber(
    input.homeInsurance,
    "homeInsurance",
    "Home Insurance ($/yr)",
    { allowZero: true, max: MAX_CURRENCY }
  );
  if (typeof homeInsurance !== "number") return homeInsurance;

  const hoaMonthly = parseBoundedNumber(input.hoaMonthly, "hoaMonthly", "HOA Fee ($/mo)", {
    allowZero: true,
    max: MAX_CURRENCY,
  });
  if (typeof hoaMonthly !== "number") return hoaMonthly;

  const extraMonthly = parseBoundedNumber(
    input.extraMonthly,
    "extraMonthly",
    "Extra Monthly Principal",
    { allowZero: true, max: MAX_CURRENCY }
  );
  if (typeof extraMonthly !== "number") return extraMonthly;

  const baseLoanAmount = homePrice - downPaymentAmount;
  const initialLtv = (baseLoanAmount / homePrice) * 100;
  const upfrontMipAmount = baseLoanAmount * (upfrontMipPercent / 100);
  const totalLoanAmount = input.financeUpfrontMip
    ? baseLoanAmount + upfrontMipAmount
    : baseLoanAmount;

  const totalMonths = loanTermYears * 12;
  const monthlyRate = interestRate / 100 / 12;
  const monthlyPI =
    monthlyRate === 0
      ? totalLoanAmount / totalMonths
      : (totalLoanAmount * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths))) /
        (Math.pow(1 + monthlyRate, totalMonths) - 1);

  let mipMonths = totalMonths;
  if (input.annualMipDuration === "none" || annualMipPercent === 0) {
    mipMonths = 0;
  } else if (input.annualMipDuration === "11years") {
    mipMonths = Math.min(totalMonths, 132);
  } else if (input.annualMipDuration === "auto") {
    mipMonths = initialLtv <= 90 + 1e-9 ? Math.min(totalMonths, 132) : totalMonths;
  }

  const monthlyMipBase = (baseLoanAmount * (annualMipPercent / 100)) / 12;
  const monthlyMip = mipMonths > 0 ? monthlyMipBase : 0;

  const annualPropertyTax =
    input.propertyTaxUnit === "percent" ? homePrice * (propertyTaxRaw / 100) : propertyTaxRaw;
  const monthlyPropertyTax = annualPropertyTax / 12;
  const monthlyInsurance = homeInsurance / 12;
  const monthlyEscrowAndHoa = monthlyPropertyTax + monthlyInsurance + hoaMonthly;

  const totalMonthlyPayment = monthlyPI + monthlyMip + monthlyEscrowAndHoa;

  let balance = totalLoanAmount;
  let totalInterest = 0;
  let totalAnnualMipPaid = 0;
  const monthlySchedule: FhaMonthlyRow[] = [];
  const annualSchedule: FhaAnnualRow[] = [];

  let yearPrincipal = 0;
  let yearInterest = 0;
  let yearMip = 0;

  for (let m = 1; m <= totalMonths && balance > 0.005; m++) {
    const interest = balance * monthlyRate;
    const scheduledPrincipal = Math.min(balance, Math.max(0, monthlyPI - interest));
    const extra = Math.min(balance - scheduledPrincipal, extraMonthly);
    const principal = scheduledPrincipal + extra;
    balance = Math.max(0, balance - principal);
    const mipThisMonth = m <= mipMonths ? monthlyMipBase : 0;

    totalInterest += interest;
    totalAnnualMipPaid += mipThisMonth;
    yearPrincipal += principal;
    yearInterest += interest;
    yearMip += mipThisMonth;

    monthlySchedule.push({
      month: m,
      principal,
      interest,
      mip: mipThisMonth,
      escrowAndHoa: monthlyEscrowAndHoa,
      endingBalance: balance,
    });

    if (m % 12 === 0 || balance <= 0.005) {
      annualSchedule.push({
        year: Math.ceil(m / 12),
        principal: yearPrincipal,
        interest: yearInterest,
        mip: yearMip,
        endingBalance: balance,
      });
      yearPrincipal = 0;
      yearInterest = 0;
      yearMip = 0;
    }
  }

  const totalCostOfLoan =
    totalLoanAmount +
    totalInterest +
    totalAnnualMipPaid +
    (input.financeUpfrontMip ? 0 : upfrontMipAmount);

  return {
    ok: true,
    result: {
      homePrice,
      downPaymentAmount,
      downPaymentPercent,
      baseLoanAmount,
      initialLtv,
      upfrontMipAmount,
      financedUpfrontMip: input.financeUpfrontMip,
      totalLoanAmount,
      loanTermYears,
      interestRate,
      monthlyPI,
      monthlyMip,
      monthlyPropertyTax,
      monthlyInsurance,
      hoaMonthly,
      totalMonthlyPayment,
      mipMonths,
      totalInterest,
      totalAnnualMipPaid,
      totalCostOfLoan,
      payoffMonths: monthlySchedule.length,
      annualSchedule,
      monthlySchedule,
    },
  };
}

export function formatCurrency(value: number): string {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
