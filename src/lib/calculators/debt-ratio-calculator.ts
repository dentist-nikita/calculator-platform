export type PeriodUnit = "month" | "year";

export type DebtRatioInput = {
  salary: string;
  salaryUnit: PeriodUnit;
  pension: string;
  pensionUnit: PeriodUnit;
  investment: string;
  investmentUnit: PeriodUnit;
  otherIncome: string;
  otherIncomeUnit: PeriodUnit;
  rent: string;
  rentUnit: PeriodUnit;
  mortgage: string;
  mortgageUnit: PeriodUnit;
  propertyTax: string;
  propertyTaxUnit: PeriodUnit;
  hoa: string;
  hoaUnit: PeriodUnit;
  homeInsurance: string;
  homeInsuranceUnit: PeriodUnit;
  creditCards: string;
  creditCardsUnit: PeriodUnit;
  studentLoan: string;
  studentLoanUnit: PeriodUnit;
  autoLoan: string;
  autoLoanUnit: PeriodUnit;
  otherLoans: string;
  otherLoansUnit: PeriodUnit;
};

export type DtiStatus = "Good" | "Fair" | "High" | "Very High";

export type DebtRatioResult = {
  monthlyIncome: number;
  annualIncome: number;
  monthlyHousingDebt: number;
  monthlyOtherDebt: number;
  totalMonthlyDebt: number;
  frontEndDtiPercent: number;
  backEndDtiPercent: number;
  status: DtiStatus;
  remainingMonthlyIncome: number;
};

export type DebtRatioField = keyof DebtRatioInput;

export type DebtRatioCalculation =
  | { ok: true; result: DebtRatioResult }
  | { ok: false; field: DebtRatioField; error: string };

const MAX_AMOUNT = 100_000_000;
const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;

function parseAmount(
  raw: string,
  field: DebtRatioField,
  label: string
): number | DebtRatioCalculation {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (!trimmed) return 0;
  if (!DECIMAL_PATTERN.test(trimmed)) {
    return { ok: false, field, error: `Enter a valid non-negative number for ${label.toLowerCase()}.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, field, error: `${label} must be a finite number.` };
  }
  if (value > MAX_AMOUNT) {
    return { ok: false, field, error: `${label} cannot exceed ${new Intl.NumberFormat("en-US").format(MAX_AMOUNT)}.` };
  }
  return value;
}

function toMonthly(amount: number, unit: PeriodUnit): number {
  return unit === "year" ? amount / 12 : amount;
}

export function formatCurrency(value: number): string {
  const abs = Math.abs(value);
  const formatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(abs);
  return value < -0.005 ? `-${formatted}` : formatted;
}

export function calculateDebtRatio(input: DebtRatioInput): DebtRatioCalculation {
  const salary = parseAmount(input.salary, "salary", "Salary & earned income");
  if (typeof salary !== "number") return salary;
  const pension = parseAmount(input.pension, "pension", "Pension & Social Security");
  if (typeof pension !== "number") return pension;
  const investment = parseAmount(input.investment, "investment", "Investment & savings income");
  if (typeof investment !== "number") return investment;
  const otherIncome = parseAmount(input.otherIncome, "otherIncome", "Other income");
  if (typeof otherIncome !== "number") return otherIncome;

  const monthlyIncome =
    toMonthly(salary, input.salaryUnit) +
    toMonthly(pension, input.pensionUnit) +
    toMonthly(investment, input.investmentUnit) +
    toMonthly(otherIncome, input.otherIncomeUnit);

  if (monthlyIncome <= 0) {
    return {
      ok: false,
      field: "salary",
      error: "Total gross monthly income must be greater than $0.",
    };
  }

  const rent = parseAmount(input.rent, "rent", "Rent");
  if (typeof rent !== "number") return rent;
  const mortgage = parseAmount(input.mortgage, "mortgage", "Mortgage payment");
  if (typeof mortgage !== "number") return mortgage;
  const propertyTax = parseAmount(input.propertyTax, "propertyTax", "Property tax");
  if (typeof propertyTax !== "number") return propertyTax;
  const hoa = parseAmount(input.hoa, "hoa", "HOA fees");
  if (typeof hoa !== "number") return hoa;
  const homeInsurance = parseAmount(input.homeInsurance, "homeInsurance", "Homeowners insurance");
  if (typeof homeInsurance !== "number") return homeInsurance;

  const creditCards = parseAmount(input.creditCards, "creditCards", "Credit card minimum payments");
  if (typeof creditCards !== "number") return creditCards;
  const studentLoan = parseAmount(input.studentLoan, "studentLoan", "Student loan payments");
  if (typeof studentLoan !== "number") return studentLoan;
  const autoLoan = parseAmount(input.autoLoan, "autoLoan", "Auto loan payments");
  if (typeof autoLoan !== "number") return autoLoan;
  const otherLoans = parseAmount(input.otherLoans, "otherLoans", "Other loan payments");
  if (typeof otherLoans !== "number") return otherLoans;

  const monthlyHousingDebt =
    toMonthly(rent, input.rentUnit) +
    toMonthly(mortgage, input.mortgageUnit) +
    toMonthly(propertyTax, input.propertyTaxUnit) +
    toMonthly(hoa, input.hoaUnit) +
    toMonthly(homeInsurance, input.homeInsuranceUnit);

  const monthlyOtherDebt =
    toMonthly(creditCards, input.creditCardsUnit) +
    toMonthly(studentLoan, input.studentLoanUnit) +
    toMonthly(autoLoan, input.autoLoanUnit) +
    toMonthly(otherLoans, input.otherLoansUnit);

  const totalMonthlyDebt = monthlyHousingDebt + monthlyOtherDebt;
  const frontEndDtiPercent = (monthlyHousingDebt / monthlyIncome) * 100;
  const backEndDtiPercent = (totalMonthlyDebt / monthlyIncome) * 100;

  let status: DtiStatus = "Good";
  if (backEndDtiPercent > 50) status = "Very High";
  else if (backEndDtiPercent > 43) status = "High";
  else if (backEndDtiPercent > 36) status = "Fair";

  return {
    ok: true,
    result: {
      monthlyIncome,
      annualIncome: monthlyIncome * 12,
      monthlyHousingDebt,
      monthlyOtherDebt,
      totalMonthlyDebt,
      frontEndDtiPercent,
      backEndDtiPercent,
      status,
      remainingMonthlyIncome: monthlyIncome - totalMonthlyDebt,
    },
  };
}
