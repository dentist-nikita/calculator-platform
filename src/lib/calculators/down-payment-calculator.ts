export type DownPaymentMode = "from-cash" | "from-price" | "from-both";
export type ClosingCostUnit = "percent" | "amount";

export type DownPaymentInput = {
  mode: DownPaymentMode;
  upfrontCash: string;
  homePrice: string;
  downPaymentPercent: string;
  includeClosingCosts: boolean;
  closingCosts: string;
  closingCostUnit: ClosingCostUnit;
  interestRate: string;
  loanTermYears: string;
};

export type DownPaymentField = keyof DownPaymentInput;

export type DownPaymentResult = {
  mode: DownPaymentMode;
  homePrice: number;
  upfrontCashNeeded: number;
  downPaymentAmount: number;
  downPaymentPercent: number;
  closingCostAmount: number;
  loanAmount: number;
  ltvPercent: number;
  pmiLikelyRequired: boolean;
  interestRate: number;
  loanTermYears: number;
  monthlyPI: number;
};

export type DownPaymentCalculation =
  | { ok: true; result: DownPaymentResult }
  | { ok: false; field: DownPaymentField; error: string };

const MAX_CURRENCY = 100_000_000;
const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INT_PATTERN = /^\d+$/;

function parseDecimal(
  raw: string,
  field: DownPaymentField,
  label: string,
  options: { allowZero: boolean; max: number }
): number | DownPaymentCalculation {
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

function parseTermYears(raw: string): number | DownPaymentCalculation {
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
  if (!Number.isSafeInteger(value) || value < 1 || value > 40) {
    return { ok: false, field: "loanTermYears", error: "Loan term must be between 1 and 40 years." };
  }
  return value;
}

function computeMonthlyPI(loanAmount: number, annualRatePercent: number, termYears: number): number {
  if (loanAmount <= 0) return 0;
  const n = termYears * 12;
  const r = annualRatePercent / 100 / 12;
  if (r === 0) return loanAmount / n;
  return (loanAmount * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);
}

export function calculateDownPayment(input: DownPaymentInput): DownPaymentCalculation {
  const interestRate = parseDecimal(input.interestRate, "interestRate", "Interest rate", {
    allowZero: true,
    max: 100,
  });
  if (typeof interestRate !== "number") return interestRate;

  const loanTermYears = parseTermYears(input.loanTermYears);
  if (typeof loanTermYears !== "number") return loanTermYears;

  let rawClosingCost = 0;
  if (input.includeClosingCosts) {
    const parsedCost = parseDecimal(input.closingCosts, "closingCosts", "Closing costs", {
      allowZero: true,
      max: input.closingCostUnit === "percent" ? 50 : MAX_CURRENCY,
    });
    if (typeof parsedCost !== "number") return parsedCost;
    rawClosingCost = parsedCost;
  }

  let homePrice = 0;
  let upfrontCashNeeded = 0;
  let downPaymentAmount = 0;
  let downPaymentPercent = 0;
  let closingCostAmount = 0;

  if (input.mode === "from-cash") {
    const upfrontCash = parseDecimal(input.upfrontCash, "upfrontCash", "Upfront cash available", {
      allowZero: false,
      max: MAX_CURRENCY,
    });
    if (typeof upfrontCash !== "number") return upfrontCash;

    const dpPct = parseDecimal(
      input.downPaymentPercent,
      "downPaymentPercent",
      "Down payment percentage",
      { allowZero: true, max: 100 }
    );
    if (typeof dpPct !== "number") return dpPct;

    if (input.includeClosingCosts && input.closingCostUnit === "percent") {
      const totalPct = dpPct + rawClosingCost;
      if (totalPct <= 0) {
        return {
          ok: false,
          field: "downPaymentPercent",
          error: "Down payment % plus closing cost % must be greater than 0%.",
        };
      }
      homePrice = upfrontCash / (totalPct / 100);
      closingCostAmount = homePrice * (rawClosingCost / 100);
    } else {
      if (dpPct <= 0) {
        return {
          ok: false,
          field: "downPaymentPercent",
          error: "Down payment percentage must be greater than 0%.",
        };
      }
      closingCostAmount = input.includeClosingCosts ? rawClosingCost : 0;
      if (upfrontCash <= closingCostAmount) {
        return {
          ok: false,
          field: "upfrontCash",
          error: "Upfront cash must exceed fixed closing costs.",
        };
      }
      homePrice = (upfrontCash - closingCostAmount) / (dpPct / 100);
    }

    downPaymentPercent = dpPct;
    downPaymentAmount = homePrice * (dpPct / 100);
    upfrontCashNeeded = upfrontCash;
  } else if (input.mode === "from-price") {
    const parsedPrice = parseDecimal(input.homePrice, "homePrice", "Home price", {
      allowZero: false,
      max: MAX_CURRENCY,
    });
    if (typeof parsedPrice !== "number") return parsedPrice;

    const dpPct = parseDecimal(
      input.downPaymentPercent,
      "downPaymentPercent",
      "Down payment percentage",
      { allowZero: true, max: 100 }
    );
    if (typeof dpPct !== "number") return dpPct;

    homePrice = parsedPrice;
    downPaymentPercent = dpPct;
    downPaymentAmount = homePrice * (dpPct / 100);
    closingCostAmount = input.includeClosingCosts
      ? input.closingCostUnit === "percent"
        ? homePrice * (rawClosingCost / 100)
        : rawClosingCost
      : 0;
    upfrontCashNeeded = downPaymentAmount + closingCostAmount;
  } else {
    const parsedPrice = parseDecimal(input.homePrice, "homePrice", "Home price", {
      allowZero: false,
      max: MAX_CURRENCY,
    });
    if (typeof parsedPrice !== "number") return parsedPrice;

    const upfrontCash = parseDecimal(input.upfrontCash, "upfrontCash", "Upfront cash available", {
      allowZero: false,
      max: MAX_CURRENCY,
    });
    if (typeof upfrontCash !== "number") return upfrontCash;

    homePrice = parsedPrice;
    closingCostAmount = input.includeClosingCosts
      ? input.closingCostUnit === "percent"
        ? homePrice * (rawClosingCost / 100)
        : rawClosingCost
      : 0;

    if (upfrontCash < closingCostAmount) {
      return {
        ok: false,
        field: "upfrontCash",
        error: "Upfront cash is less than the estimated closing costs.",
      };
    }

    downPaymentAmount = Math.min(homePrice, upfrontCash - closingCostAmount);
    downPaymentPercent = (downPaymentAmount / homePrice) * 100;
    upfrontCashNeeded = upfrontCash;
  }

  const loanAmount = Math.max(0, homePrice - downPaymentAmount);
  const ltvPercent = homePrice > 0 ? (loanAmount / homePrice) * 100 : 0;
  const pmiLikelyRequired = loanAmount > 0 && downPaymentPercent < 20;
  const monthlyPI = computeMonthlyPI(loanAmount, interestRate, loanTermYears);

  return {
    ok: true,
    result: {
      mode: input.mode,
      homePrice,
      upfrontCashNeeded,
      downPaymentAmount,
      downPaymentPercent,
      closingCostAmount,
      loanAmount,
      ltvPercent,
      pmiLikelyRequired,
      interestRate,
      loanTermYears,
      monthlyPI,
    },
  };
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatCurrencyCents(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}
