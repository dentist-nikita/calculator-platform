export type AutoLeaseMode = "payment" | "price";
export type LeaseRateType = "money-factor" | "apr";
export type ResidualUnit = "amount" | "percent";

export type AutoLeaseInput = {
  mode: AutoLeaseMode;
  autoPrice: string;
  targetMonthlyPayment: string;
  leaseTermMonths: string;
  rateType: LeaseRateType;
  rateValue: string;
  downPayment: string;
  tradeInValue: string;
  salesTaxRate: string;
  residualValue: string;
  residualUnit: ResidualUnit;
};

export type AutoLeaseField = keyof AutoLeaseInput;

export type AutoLeaseResult = {
  mode: AutoLeaseMode;
  autoPrice: number;
  capCostReduction: number;
  adjustedCapCost: number;
  residualValue: number;
  residualPercent: number;
  leaseTermMonths: number;
  moneyFactor: number;
  equivalentApr: number;
  monthlyDepreciation: number;
  monthlyFinanceCharge: number;
  baseMonthlyPayment: number;
  monthlySalesTax: number;
  totalMonthlyPayment: number;
  totalDepreciation: number;
  totalFinanceCharge: number;
  totalSalesTax: number;
  totalLeasePayments: number;
  totalLeaseCost: number;
};

export type AutoLeaseCalculation =
  | { ok: true; result: AutoLeaseResult }
  | { ok: false; field: AutoLeaseField; error: string };

const MAX_PRICE = 10_000_000;
const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INT_PATTERN = /^\d+$/;

function parseDecimal(
  raw: string,
  field: AutoLeaseField,
  label: string,
  options: { allowZero: boolean; max: number }
): number | AutoLeaseCalculation {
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

function parseLeaseMonths(raw: string): number | AutoLeaseCalculation {
  if (raw.length > 32) {
    return { ok: false, field: "leaseTermMonths", error: "Lease term must be 32 characters or fewer." };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, field: "leaseTermMonths", error: "Enter lease term in months." };
  }
  if (!INT_PATTERN.test(trimmed)) {
    return { ok: false, field: "leaseTermMonths", error: "Lease term must be a whole number of months." };
  }
  const value = Number(trimmed);
  if (!Number.isSafeInteger(value) || value < 1 || value > 120) {
    return { ok: false, field: "leaseTermMonths", error: "Lease term must be between 1 and 120 months." };
  }
  return value;
}

export function calculateAutoLease(input: AutoLeaseInput): AutoLeaseCalculation {
  const leaseTermMonths = parseLeaseMonths(input.leaseTermMonths);
  if (typeof leaseTermMonths !== "number") return leaseTermMonths;

  const rateValue = parseDecimal(
    input.rateValue,
    "rateValue",
    input.rateType === "money-factor" ? "Money factor" : "Interest rate",
    { allowZero: true, max: input.rateType === "money-factor" ? 0.5 : 100 }
  );
  if (typeof rateValue !== "number") return rateValue;

  const moneyFactor = input.rateType === "money-factor" ? rateValue : rateValue / 2400;
  const equivalentApr = moneyFactor * 2400;

  const downPayment = parseDecimal(input.downPayment, "downPayment", "Down payment", {
    allowZero: true,
    max: MAX_PRICE,
  });
  if (typeof downPayment !== "number") return downPayment;

  const tradeInValue = parseDecimal(input.tradeInValue, "tradeInValue", "Trade-in value", {
    allowZero: true,
    max: MAX_PRICE,
  });
  if (typeof tradeInValue !== "number") return tradeInValue;

  const salesTaxRate = parseDecimal(input.salesTaxRate, "salesTaxRate", "Sales tax rate", {
    allowZero: true,
    max: 25,
  });
  if (typeof salesTaxRate !== "number") return salesTaxRate;

  const rawResidual = parseDecimal(input.residualValue, "residualValue", "Residual value", {
    allowZero: true,
    max: input.residualUnit === "percent" ? 100 : MAX_PRICE,
  });
  if (typeof rawResidual !== "number") return rawResidual;

  const capCostReduction = downPayment + tradeInValue;
  let autoPrice = 0;
  let residualValue = 0;

  if (input.mode === "payment") {
    const parsedPrice = parseDecimal(input.autoPrice, "autoPrice", "Auto price", {
      allowZero: false,
      max: MAX_PRICE,
    });
    if (typeof parsedPrice !== "number") return parsedPrice;
    autoPrice = parsedPrice;

    if (capCostReduction >= autoPrice) {
      return {
        ok: false,
        field: "downPayment",
        error: "Down payment plus trade-in value must be less than the auto price.",
      };
    }

    residualValue =
      input.residualUnit === "percent" ? autoPrice * (rawResidual / 100) : rawResidual;
  } else {
    const targetMonthly = parseDecimal(
      input.targetMonthlyPayment,
      "targetMonthlyPayment",
      "Target monthly payment",
      { allowZero: false, max: 1_000_000 }
    );
    if (typeof targetMonthly !== "number") return targetMonthly;

    const baseMonthlyTarget = targetMonthly / (1 + salesTaxRate / 100);
    const invN = 1 / leaseTermMonths;

    if (input.residualUnit === "percent") {
      const rPct = rawResidual / 100;
      const denom = invN + moneyFactor + rPct * (moneyFactor - invN);
      if (denom <= 0) {
        return {
          ok: false,
          field: "residualValue",
          error: "Residual percentage is too high for this lease term and money factor.",
        };
      }
      autoPrice = (baseMonthlyTarget + capCostReduction * (invN + moneyFactor)) / denom;
      residualValue = autoPrice * rPct;
    } else {
      residualValue = rawResidual;
      const denom = invN + moneyFactor;
      const adjCap = (baseMonthlyTarget - residualValue * (moneyFactor - invN)) / denom;
      autoPrice = adjCap + capCostReduction;
    }

    if (autoPrice <= capCostReduction) {
      return {
        ok: false,
        field: "targetMonthlyPayment",
        error: "Target monthly payment is too low for the given residual value and term.",
      };
    }
  }

  const adjustedCapCost = autoPrice - capCostReduction;
  if (residualValue > adjustedCapCost) {
    return {
      ok: false,
      field: "residualValue",
      error: "Residual value cannot exceed the adjusted capitalized cost (price minus down/trade-in).",
    };
  }

  const residualPercent = autoPrice > 0 ? (residualValue / autoPrice) * 100 : 0;
  const monthlyDepreciation = (adjustedCapCost - residualValue) / leaseTermMonths;
  const monthlyFinanceCharge = (adjustedCapCost + residualValue) * moneyFactor;
  const baseMonthlyPayment = monthlyDepreciation + monthlyFinanceCharge;
  const monthlySalesTax = baseMonthlyPayment * (salesTaxRate / 100);
  const totalMonthlyPayment = baseMonthlyPayment + monthlySalesTax;

  const totalDepreciation = monthlyDepreciation * leaseTermMonths;
  const totalFinanceCharge = monthlyFinanceCharge * leaseTermMonths;
  const totalSalesTax = monthlySalesTax * leaseTermMonths;
  const totalLeasePayments = totalMonthlyPayment * leaseTermMonths;
  const totalLeaseCost = capCostReduction + totalLeasePayments;

  return {
    ok: true,
    result: {
      mode: input.mode,
      autoPrice,
      capCostReduction,
      adjustedCapCost,
      residualValue,
      residualPercent,
      leaseTermMonths,
      moneyFactor,
      equivalentApr,
      monthlyDepreciation,
      monthlyFinanceCharge,
      baseMonthlyPayment,
      monthlySalesTax,
      totalMonthlyPayment,
      totalDepreciation,
      totalFinanceCharge,
      totalSalesTax,
      totalLeasePayments,
      totalLeaseCost,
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
