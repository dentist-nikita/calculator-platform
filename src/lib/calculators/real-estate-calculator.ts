export type RealEstateInput = {
  homePrice: string;
  downPaymentPercent: string;
  interestRate: string;
  loanTermYears: string;
  propertyTaxRate: string;
  homeInsuranceAnnual: string;
  hoaMonthly: string;
  maintenancePercent: string;
  closingCostPercent: string;
};

export type RealEstateResult = {
  homePrice: number;
  downPaymentAmount: number;
  downPaymentPercent: number;
  loanAmount: number;
  closingCostAmount: number;
  totalCashNeeded: number;
  monthlyPrincipalAndInterest: number;
  monthlyPropertyTax: number;
  monthlyInsurance: number;
  monthlyHoa: number;
  monthlyMaintenance: number;
  monthlyPiti: number;
  totalMonthlyHousingCost: number;
  annualHousingCost: number;
  totalLoanPayments: number;
  totalInterest: number;
};

export type RealEstateField = keyof RealEstateInput;

export type RealEstateCalculation =
  | { ok: true; result: RealEstateResult }
  | { ok: false; field: RealEstateField; error: string };

const MAX_PRICE = 100_000_000;
const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INT_PATTERN = /^\d+$/;

function parseDecimal(
  raw: string,
  field: RealEstateField,
  label: string,
  max: number,
  allowEmptyZero = false
): number | RealEstateCalculation {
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

function parseTermYears(raw: string): number | RealEstateCalculation {
  if (raw.length > 32) {
    return { ok: false, field: "loanTermYears", error: "Loan term must be 32 characters or fewer." };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, field: "loanTermYears", error: "Enter loan term in years." };
  }
  if (!INT_PATTERN.test(trimmed)) {
    return { ok: false, field: "loanTermYears", error: "Loan term must be a whole number of years." };
  }
  const value = Number(trimmed);
  if (!Number.isSafeInteger(value) || value < 1 || value > 50) {
    return { ok: false, field: "loanTermYears", error: "Loan term must be between 1 and 50 years." };
  }
  return value;
}

export function calculateRealEstate(input: RealEstateInput): RealEstateCalculation {
  const homePrice = parseDecimal(input.homePrice, "homePrice", "Home price", MAX_PRICE);
  if (typeof homePrice !== "number") return homePrice;
  if (homePrice <= 0) {
    return { ok: false, field: "homePrice", error: "Home price must be greater than $0." };
  }

  const downPaymentPercent = parseDecimal(input.downPaymentPercent, "downPaymentPercent", "Down payment", 100, true);
  if (typeof downPaymentPercent !== "number") return downPaymentPercent;

  const interestRate = parseDecimal(input.interestRate, "interestRate", "Interest rate", 100);
  if (typeof interestRate !== "number") return interestRate;

  const loanTermYears = parseTermYears(input.loanTermYears);
  if (typeof loanTermYears !== "number") return loanTermYears;

  const propertyTaxRate = parseDecimal(input.propertyTaxRate, "propertyTaxRate", "Property tax rate", 25, true);
  if (typeof propertyTaxRate !== "number") return propertyTaxRate;

  const homeInsuranceAnnual = parseDecimal(
    input.homeInsuranceAnnual,
    "homeInsuranceAnnual",
    "Annual home insurance",
    MAX_PRICE,
    true
  );
  if (typeof homeInsuranceAnnual !== "number") return homeInsuranceAnnual;

  const hoaMonthly = parseDecimal(input.hoaMonthly, "hoaMonthly", "Monthly HOA fee", MAX_PRICE, true);
  if (typeof hoaMonthly !== "number") return hoaMonthly;

  const maintenancePercent = parseDecimal(
    input.maintenancePercent,
    "maintenancePercent",
    "Annual maintenance",
    25,
    true
  );
  if (typeof maintenancePercent !== "number") return maintenancePercent;

  const closingCostPercent = parseDecimal(
    input.closingCostPercent,
    "closingCostPercent",
    "Closing costs",
    25,
    true
  );
  if (typeof closingCostPercent !== "number") return closingCostPercent;

  const downPaymentAmount = homePrice * (downPaymentPercent / 100);
  const loanAmount = Math.max(0, homePrice - downPaymentAmount);
  const closingCostAmount = homePrice * (closingCostPercent / 100);
  const totalCashNeeded = downPaymentAmount + closingCostAmount;

  const n = loanTermYears * 12;
  const r = interestRate / 100 / 12;
  let monthlyPrincipalAndInterest = 0;
  if (loanAmount > 0) {
    if (r === 0) {
      monthlyPrincipalAndInterest = loanAmount / n;
    } else {
      const factor = Math.pow(1 + r, n);
      monthlyPrincipalAndInterest = (loanAmount * (r * factor)) / (factor - 1);
    }
  }

  const monthlyPropertyTax = (homePrice * (propertyTaxRate / 100)) / 12;
  const monthlyInsurance = homeInsuranceAnnual / 12;
  const monthlyHoa = hoaMonthly;
  const monthlyMaintenance = (homePrice * (maintenancePercent / 100)) / 12;

  const monthlyPiti = monthlyPrincipalAndInterest + monthlyPropertyTax + monthlyInsurance + monthlyHoa;
  const totalMonthlyHousingCost = monthlyPiti + monthlyMaintenance;
  const annualHousingCost = totalMonthlyHousingCost * 12;
  const totalLoanPayments = monthlyPrincipalAndInterest * n;
  const totalInterest = Math.max(0, totalLoanPayments - loanAmount);

  return {
    ok: true,
    result: {
      homePrice,
      downPaymentAmount,
      downPaymentPercent,
      loanAmount,
      closingCostAmount,
      totalCashNeeded,
      monthlyPrincipalAndInterest,
      monthlyPropertyTax,
      monthlyInsurance,
      monthlyHoa,
      monthlyMaintenance,
      monthlyPiti,
      totalMonthlyHousingCost,
      annualHousingCost,
      totalLoanPayments,
      totalInterest,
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
