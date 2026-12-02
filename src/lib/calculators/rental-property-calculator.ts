export type RentalPropertyInput = {
  purchasePrice: string;
  useLoan: boolean;
  downPaymentPercent: string;
  interestRate: string;
  loanTermYears: string;
  closingCost: string;
  needRepairs: boolean;
  repairCost: string;
  afterRepairValue: string;
  monthlyRent: string;
  otherMonthlyIncome: string;
  vacancyRate: string;
  managementFeePercent: string;
  propertyTaxAnnual: string;
  insuranceAnnual: string;
  hoaAnnual: string;
  maintenanceAnnual: string;
  otherExpensesAnnual: string;
  incomeGrowthPercent: string;
  expenseGrowthPercent: string;
  appreciationPercent: string;
  holdingYears: string;
  sellingCostPercent: string;
};

export type RentalPropertyField = keyof RentalPropertyInput;

export type RentalAnnualRow = {
  year: number;
  grossIncome: number;
  operatingExpenses: number;
  noi: number;
  debtService: number;
  cashFlow: number;
  propertyValue: number;
  loanBalance: number;
  equity: number;
};

export type RentalPropertyResult = {
  purchasePrice: number;
  useLoan: boolean;
  downPaymentAmount: number;
  loanAmount: number;
  closingCost: number;
  repairCost: number;
  totalInitialCash: number;
  initialPropertyValue: number;
  monthlyMortgagePI: number;
  grossScheduledIncomeYear1: number;
  effectiveGrossIncomeYear1: number;
  operatingExpensesYear1: number;
  noiYear1: number;
  annualCashFlowYear1: number;
  monthlyCashFlowYear1: number;
  capRatePurchase: number;
  capRateArv: number;
  cashOnCashReturn: number;
  grossRentMultiplier: number | null;
  irrPercent: number | null;
  totalProfitAtExit: number;
  netSaleProceedsAtExit: number;
  holdingYears: number;
  annualSchedule: RentalAnnualRow[];
};

export type RentalPropertyCalculation =
  | { ok: true; result: RentalPropertyResult }
  | { ok: false; field: RentalPropertyField; error: string };

const MAX_CURRENCY = 100_000_000;
const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INT_PATTERN = /^\d+$/;

function parseDecimal(
  raw: string,
  field: RentalPropertyField,
  label: string,
  options: { allowZero: boolean; max: number }
): number | RentalPropertyCalculation {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    if (options.allowZero) return 0;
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
  if (!options.allowZero && value <= 0) {
    return { ok: false, field, error: `${label} must be greater than zero.` };
  }
  if (value > options.max) {
    return {
      ok: false,
      field,
      error: `${label} cannot exceed ${new Intl.NumberFormat("en-US").format(options.max)}.`,
    };
  }
  return value;
}

function parseIntRange(
  raw: string,
  field: RentalPropertyField,
  label: string,
  min: number,
  max: number
): number | RentalPropertyCalculation {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, field, error: `Enter ${label.toLowerCase()}.` };
  }
  if (!INT_PATTERN.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a whole number of years.` };
  }
  const value = Number(trimmed);
  if (!Number.isSafeInteger(value) || value < min || value > max) {
    return { ok: false, field, error: `${label} must be between ${min} and ${max} years.` };
  }
  return value;
}

function solveIrr(cashFlows: number[]): number | null {
  let hasPos = false;
  let hasNeg = false;
  for (const cf of cashFlows) {
    if (cf > 0) hasPos = true;
    if (cf < 0) hasNeg = true;
  }
  if (!hasPos || !hasNeg) return null;

  const npv = (rate: number): number => {
    let sum = 0;
    for (let t = 0; t < cashFlows.length; t += 1) {
      sum += cashFlows[t] / Math.pow(1 + rate, t);
    }
    return sum;
  };

  let low = -0.99;
  let high = 5.0;
  const npvLow = npv(low);
  const npvHigh = npv(high);
  if (npvLow * npvHigh > 0) return null;

  for (let i = 0; i < 100; i += 1) {
    const mid = (low + high) / 2;
    const val = npv(mid);
    if (Math.abs(val) < 1e-8) return mid * 100;
    if (val * npv(low) <= 0) {
      high = mid;
    } else {
      low = mid;
    }
  }
  return ((low + high) / 2) * 100;
}

export function calculateRentalProperty(input: RentalPropertyInput): RentalPropertyCalculation {
  const purchasePrice = parseDecimal(input.purchasePrice, "purchasePrice", "Purchase price", {
    allowZero: false,
    max: MAX_CURRENCY,
  });
  if (typeof purchasePrice !== "number") return purchasePrice;

  let downPaymentPercent = 100;
  let interestRate = 0;
  let loanTermYears = 30;

  if (input.useLoan) {
    const dp = parseDecimal(
      input.downPaymentPercent,
      "downPaymentPercent",
      "Down payment percentage",
      { allowZero: true, max: 100 }
    );
    if (typeof dp !== "number") return dp;
    downPaymentPercent = dp;

    const rate = parseDecimal(input.interestRate, "interestRate", "Interest rate", {
      allowZero: true,
      max: 100,
    });
    if (typeof rate !== "number") return rate;
    interestRate = rate;

    const term = parseIntRange(input.loanTermYears, "loanTermYears", "Loan term", 1, 40);
    if (typeof term !== "number") return term;
    loanTermYears = term;
  }

  const closingCost = parseDecimal(input.closingCost, "closingCost", "Closing cost", {
    allowZero: true,
    max: MAX_CURRENCY,
  });
  if (typeof closingCost !== "number") return closingCost;

  let repairCost = 0;
  let afterRepairValue = purchasePrice;
  if (input.needRepairs) {
    const rc = parseDecimal(input.repairCost, "repairCost", "Repair cost", {
      allowZero: true,
      max: MAX_CURRENCY,
    });
    if (typeof rc !== "number") return rc;
    repairCost = rc;

    const arv = parseDecimal(
      input.afterRepairValue,
      "afterRepairValue",
      "Value after repairs",
      { allowZero: false, max: MAX_CURRENCY }
    );
    if (typeof arv !== "number") return arv;
    afterRepairValue = arv;
  }

  const monthlyRent = parseDecimal(input.monthlyRent, "monthlyRent", "Monthly rent", {
    allowZero: true,
    max: MAX_CURRENCY,
  });
  if (typeof monthlyRent !== "number") return monthlyRent;

  const otherMonthlyIncome = parseDecimal(
    input.otherMonthlyIncome,
    "otherMonthlyIncome",
    "Other monthly income",
    { allowZero: true, max: MAX_CURRENCY }
  );
  if (typeof otherMonthlyIncome !== "number") return otherMonthlyIncome;

  const vacancyRate = parseDecimal(input.vacancyRate, "vacancyRate", "Vacancy rate", {
    allowZero: true,
    max: 100,
  });
  if (typeof vacancyRate !== "number") return vacancyRate;

  const managementFeePercent = parseDecimal(
    input.managementFeePercent,
    "managementFeePercent",
    "Management fee",
    { allowZero: true, max: 50 }
  );
  if (typeof managementFeePercent !== "number") return managementFeePercent;

  const propertyTaxAnnual = parseDecimal(
    input.propertyTaxAnnual,
    "propertyTaxAnnual",
    "Property tax",
    { allowZero: true, max: MAX_CURRENCY }
  );
  if (typeof propertyTaxAnnual !== "number") return propertyTaxAnnual;

  const insuranceAnnual = parseDecimal(
    input.insuranceAnnual,
    "insuranceAnnual",
    "Insurance",
    { allowZero: true, max: MAX_CURRENCY }
  );
  if (typeof insuranceAnnual !== "number") return insuranceAnnual;

  const hoaAnnual = parseDecimal(input.hoaAnnual, "hoaAnnual", "HOA fee", {
    allowZero: true,
    max: MAX_CURRENCY,
  });
  if (typeof hoaAnnual !== "number") return hoaAnnual;

  const maintenanceAnnual = parseDecimal(
    input.maintenanceAnnual,
    "maintenanceAnnual",
    "Maintenance",
    { allowZero: true, max: MAX_CURRENCY }
  );
  if (typeof maintenanceAnnual !== "number") return maintenanceAnnual;

  const otherExpensesAnnual = parseDecimal(
    input.otherExpensesAnnual,
    "otherExpensesAnnual",
    "Other operating expenses",
    { allowZero: true, max: MAX_CURRENCY }
  );
  if (typeof otherExpensesAnnual !== "number") return otherExpensesAnnual;

  const incomeGrowthPercent = parseDecimal(
    input.incomeGrowthPercent,
    "incomeGrowthPercent",
    "Annual rent growth",
    { allowZero: true, max: 25 }
  );
  if (typeof incomeGrowthPercent !== "number") return incomeGrowthPercent;

  const expenseGrowthPercent = parseDecimal(
    input.expenseGrowthPercent,
    "expenseGrowthPercent",
    "Annual expense growth",
    { allowZero: true, max: 25 }
  );
  if (typeof expenseGrowthPercent !== "number") return expenseGrowthPercent;

  const appreciationPercent = parseDecimal(
    input.appreciationPercent,
    "appreciationPercent",
    "Value appreciation",
    { allowZero: true, max: 25 }
  );
  if (typeof appreciationPercent !== "number") return appreciationPercent;

  const holdingYears = parseIntRange(input.holdingYears, "holdingYears", "Holding length", 1, 40);
  if (typeof holdingYears !== "number") return holdingYears;

  const sellingCostPercent = parseDecimal(
    input.sellingCostPercent,
    "sellingCostPercent",
    "Cost to sell",
    { allowZero: true, max: 30 }
  );
  if (typeof sellingCostPercent !== "number") return sellingCostPercent;

  const downPaymentAmount = input.useLoan ? purchasePrice * (downPaymentPercent / 100) : purchasePrice;
  const loanAmount = input.useLoan ? purchasePrice - downPaymentAmount : 0;
  const totalInitialCash = downPaymentAmount + closingCost + repairCost;
  const initialPropertyValue = input.needRepairs ? afterRepairValue : purchasePrice;

  const totalLoanMonths = loanTermYears * 12;
  const monthlyRate = interestRate / 100 / 12;
  const monthlyMortgagePI =
    loanAmount <= 0
      ? 0
      : monthlyRate === 0
      ? loanAmount / totalLoanMonths
      : (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, totalLoanMonths))) /
        (Math.pow(1 + monthlyRate, totalLoanMonths) - 1);

  const baseGrossAnnual = (monthlyRent + otherMonthlyIncome) * 12;
  const baseFixedExpenses =
    propertyTaxAnnual + insuranceAnnual + hoaAnnual + maintenanceAnnual + otherExpensesAnnual;

  const annualSchedule: RentalAnnualRow[] = [];
  const irrCashFlows: number[] = [-totalInitialCash];
  let balance = loanAmount;
  let cumulativeCashFlow = 0;

  for (let year = 1; year <= holdingYears; year += 1) {
    const incomeFactor = Math.pow(1 + incomeGrowthPercent / 100, year - 1);
    const expenseFactor = Math.pow(1 + expenseGrowthPercent / 100, year - 1);

    const grossScheduled = baseGrossAnnual * incomeFactor;
    const effectiveGross = grossScheduled * (1 - vacancyRate / 100);
    const managementFee = effectiveGross * (managementFeePercent / 100);
    const operatingExpenses = baseFixedExpenses * expenseFactor + managementFee;
    const noi = effectiveGross - operatingExpenses;

    let yearDebtService = 0;
    for (let m = 1; m <= 12; m += 1) {
      if (balance <= 0) break;
      const interest = monthlyRate === 0 ? 0 : balance * monthlyRate;
      let principal = monthlyMortgagePI - interest;
      let payment = monthlyMortgagePI;
      if (principal > balance) {
        principal = balance;
        payment = principal + interest;
      }
      balance = Math.max(0, balance - principal);
      yearDebtService += payment;
    }

    const cashFlow = noi - yearDebtService;
    cumulativeCashFlow += cashFlow;

    const propertyValue = initialPropertyValue * Math.pow(1 + appreciationPercent / 100, year);
    const equity = propertyValue - balance;

    annualSchedule.push({
      year,
      grossIncome: effectiveGross,
      operatingExpenses,
      noi,
      debtService: yearDebtService,
      cashFlow,
      propertyValue,
      loanBalance: balance,
      equity,
    });

    if (year < holdingYears) {
      irrCashFlows.push(cashFlow);
    } else {
      const sellingCosts = propertyValue * (sellingCostPercent / 100);
      const netSaleProceeds = propertyValue - sellingCosts - balance;
      irrCashFlows.push(cashFlow + netSaleProceeds);
    }
  }

  const yr1 = annualSchedule[0];
  const lastYr = annualSchedule[annualSchedule.length - 1];
  const netSaleProceedsAtExit =
    lastYr.propertyValue * (1 - sellingCostPercent / 100) - lastYr.loanBalance;
  const totalProfitAtExit = cumulativeCashFlow + netSaleProceedsAtExit - totalInitialCash;
  const irrPercent = totalInitialCash > 0 ? solveIrr(irrCashFlows) : null;

  const capRatePurchase = (yr1.noi / purchasePrice) * 100;
  const capRateArv = (yr1.noi / initialPropertyValue) * 100;
  const cashOnCashReturn = totalInitialCash > 0 ? (yr1.cashFlow / totalInitialCash) * 100 : 0;
  const grossRentMultiplier = baseGrossAnnual > 0 ? purchasePrice / baseGrossAnnual : null;

  return {
    ok: true,
    result: {
      purchasePrice,
      useLoan: input.useLoan,
      downPaymentAmount,
      loanAmount,
      closingCost,
      repairCost,
      totalInitialCash,
      initialPropertyValue,
      monthlyMortgagePI,
      grossScheduledIncomeYear1: baseGrossAnnual,
      effectiveGrossIncomeYear1: yr1.grossIncome,
      operatingExpensesYear1: yr1.operatingExpenses,
      noiYear1: yr1.noi,
      annualCashFlowYear1: yr1.cashFlow,
      monthlyCashFlowYear1: yr1.cashFlow / 12,
      capRatePurchase,
      capRateArv,
      cashOnCashReturn,
      grossRentMultiplier,
      irrPercent,
      totalProfitAtExit,
      netSaleProceedsAtExit,
      holdingYears,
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
