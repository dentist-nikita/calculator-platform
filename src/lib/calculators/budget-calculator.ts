export type BudgetFrequency = "month" | "year";

export type BudgetLineItem = {
  amount: string;
  frequency: BudgetFrequency;
};

export type BudgetInput = {
  // Income
  salary: BudgetLineItem;
  pension: BudgetLineItem;
  investment: BudgetLineItem;
  otherIncome: BudgetLineItem;
  taxRate: string;
  // Housing
  mortgage: BudgetLineItem;
  propertyTax: BudgetLineItem;
  rental: BudgetLineItem;
  homeInsurance: BudgetLineItem;
  hoaFee: BudgetLineItem;
  homeMaintenance: BudgetLineItem;
  utilities: BudgetLineItem;
  // Transportation
  autoLoan: BudgetLineItem;
  autoInsurance: BudgetLineItem;
  gasoline: BudgetLineItem;
  autoMaintenance: BudgetLineItem;
  parkingTolls: BudgetLineItem;
  otherTransportation: BudgetLineItem;
  // Debt & Other
  creditCard: BudgetLineItem;
  studentLoan: BudgetLineItem;
  otherLoans: BudgetLineItem;
};

export type BudgetCategoryBreakdown = {
  category: string;
  monthly: number;
  annual: number;
  shareOfNetIncomePct: number;
};

export type BudgetResult = {
  grossMonthlyIncome: number;
  grossAnnualIncome: number;
  monthlyIncomeTax: number;
  annualIncomeTax: number;
  netMonthlyIncome: number;
  netAnnualIncome: number;
  totalMonthlyExpenses: number;
  totalAnnualExpenses: number;
  monthlySurplus: number;
  annualSurplus: number;
  savingsRatePct: number;
  dtiRatioPct: number;
  housingRatioPct: number;
  categories: BudgetCategoryBreakdown[];
};

export type BudgetField = keyof BudgetInput;

export type BudgetCalculation =
  | { ok: true; result: BudgetResult }
  | { ok: false; field: BudgetField; error: string };

const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const MAX_ITEM = 100_000_000;

function parseAmount(
  raw: string,
  field: BudgetField,
  label: string,
  max: number
): number | BudgetCalculation {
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
  if (value > max) {
    return {
      ok: false,
      field,
      error: `${label} cannot exceed ${new Intl.NumberFormat("en-US").format(max)}.`,
    };
  }
  return value;
}

function toMonthly(amount: number, frequency: BudgetFrequency): number {
  return frequency === "year" ? amount / 12 : amount;
}

export function calculateBudget(input: BudgetInput): BudgetCalculation {
  const taxRate = parseAmount(input.taxRate, "taxRate", "Income tax rate", 100);
  if (typeof taxRate !== "number") return taxRate;

  const itemDefs: Array<[Exclude<BudgetField, "taxRate">, string]> = [
    ["salary", "Salary & earned income"],
    ["pension", "Pension & Social Security"],
    ["investment", "Investments & savings"],
    ["otherIncome", "Other income"],
    ["mortgage", "Mortgage"],
    ["propertyTax", "Property tax"],
    ["rental", "Rent"],
    ["homeInsurance", "Home insurance"],
    ["hoaFee", "HOA/Co-op fee"],
    ["homeMaintenance", "Home maintenance"],
    ["utilities", "Utilities"],
    ["autoLoan", "Auto loan"],
    ["autoInsurance", "Auto insurance"],
    ["gasoline", "Gasoline"],
    ["autoMaintenance", "Auto maintenance"],
    ["parkingTolls", "Parking & tolls"],
    ["otherTransportation", "Other transportation"],
    ["creditCard", "Credit card"],
    ["studentLoan", "Student loan"],
    ["otherLoans", "Other loans"],
  ];

  const monthlyValues = {} as Record<Exclude<BudgetField, "taxRate">, number>;
  for (const [key, label] of itemDefs) {
    const parsed = parseAmount(input[key].amount, key, label, MAX_ITEM);
    if (typeof parsed !== "number") return parsed;
    monthlyValues[key] = toMonthly(parsed, input[key].frequency);
  }

  const grossMonthlyIncome =
    monthlyValues.salary + monthlyValues.pension + monthlyValues.investment + monthlyValues.otherIncome;
  const grossAnnualIncome = grossMonthlyIncome * 12;

  const monthlyIncomeTax = grossMonthlyIncome * (taxRate / 100);
  const annualIncomeTax = monthlyIncomeTax * 12;
  const netMonthlyIncome = grossMonthlyIncome - monthlyIncomeTax;
  const netAnnualIncome = netMonthlyIncome * 12;

  const housingMonthly =
    monthlyValues.mortgage +
    monthlyValues.propertyTax +
    monthlyValues.rental +
    monthlyValues.homeInsurance +
    monthlyValues.hoaFee +
    monthlyValues.homeMaintenance +
    monthlyValues.utilities;

  const transportationMonthly =
    monthlyValues.autoLoan +
    monthlyValues.autoInsurance +
    monthlyValues.gasoline +
    monthlyValues.autoMaintenance +
    monthlyValues.parkingTolls +
    monthlyValues.otherTransportation;

  const debtMonthly =
    monthlyValues.creditCard + monthlyValues.studentLoan + monthlyValues.otherLoans;

  const totalMonthlyExpenses = housingMonthly + transportationMonthly + debtMonthly;
  const totalAnnualExpenses = totalMonthlyExpenses * 12;

  const monthlySurplus = netMonthlyIncome - totalMonthlyExpenses;
  const annualSurplus = monthlySurplus * 12;

  const savingsRatePct = netMonthlyIncome > 0 ? (monthlySurplus / netMonthlyIncome) * 100 : 0;
  const totalMonthlyDebtService =
    monthlyValues.mortgage + monthlyValues.autoLoan + debtMonthly;
  const dtiRatioPct = grossMonthlyIncome > 0 ? (totalMonthlyDebtService / grossMonthlyIncome) * 100 : 0;
  const housingRatioPct = grossMonthlyIncome > 0 ? (housingMonthly / grossMonthlyIncome) * 100 : 0;

  const share = (m: number) => (netMonthlyIncome > 0 ? (m / netMonthlyIncome) * 100 : 0);

  const categories: BudgetCategoryBreakdown[] = [
    {
      category: "Housing & Utilities",
      monthly: housingMonthly,
      annual: housingMonthly * 12,
      shareOfNetIncomePct: share(housingMonthly),
    },
    {
      category: "Transportation",
      monthly: transportationMonthly,
      annual: transportationMonthly * 12,
      shareOfNetIncomePct: share(transportationMonthly),
    },
    {
      category: "Debt & Loans",
      monthly: debtMonthly,
      annual: debtMonthly * 12,
      shareOfNetIncomePct: share(debtMonthly),
    },
  ];

  return {
    ok: true,
    result: {
      grossMonthlyIncome,
      grossAnnualIncome,
      monthlyIncomeTax,
      annualIncomeTax,
      netMonthlyIncome,
      netAnnualIncome,
      totalMonthlyExpenses,
      totalAnnualExpenses,
      monthlySurplus,
      annualSurplus,
      savingsRatePct,
      dtiRatioPct,
      housingRatioPct,
      categories,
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
