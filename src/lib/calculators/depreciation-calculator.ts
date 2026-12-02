export type DepreciationMethod = "straight-line" | "declining-balance" | "syd";
export type FirstYearConvention = "full-year" | "half-year" | "mid-quarter";

export type DepreciationInput = {
  method: DepreciationMethod;
  assetCost: string;
  salvageValue: string;
  usefulLifeYears: string;
  depreciationFactor: string;
  firstYearConvention: FirstYearConvention;
  roundToDollars: boolean;
};

export type DepreciationRow = {
  year: number;
  beginningBookValue: number;
  depreciationExpense: number;
  accumulatedDepreciation: number;
  endingBookValue: number;
  depreciationPercent: number;
};

export type DepreciationResult = {
  method: DepreciationMethod;
  assetCost: number;
  salvageValue: number;
  depreciableBase: number;
  usefulLifeYears: number;
  firstYearDepreciation: number;
  totalDepreciation: number;
  schedule: DepreciationRow[];
};

export type DepreciationField = keyof DepreciationInput;

export type DepreciationCalculation =
  | { ok: true; result: DepreciationResult }
  | { ok: false; field: DepreciationField; error: string };

const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INT_PATTERN = /^\d+$/;
const MAX_COST = 1_000_000_000;

function parseDecimal(
  raw: string,
  field: DepreciationField,
  label: string,
  max: number,
  allowEmptyZero = false
): number | DepreciationCalculation {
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

function parseYears(raw: string): number | DepreciationCalculation {
  if (raw.length > 32) {
    return { ok: false, field: "usefulLifeYears", error: "Useful life must be 32 characters or fewer." };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, field: "usefulLifeYears", error: "Enter useful life in years." };
  }
  if (!INT_PATTERN.test(trimmed)) {
    return { ok: false, field: "usefulLifeYears", error: "Useful life must be a whole number of years." };
  }
  const value = Number(trimmed);
  if (!Number.isSafeInteger(value) || value < 1 || value > 100) {
    return { ok: false, field: "usefulLifeYears", error: "Useful life must be between 1 and 100 years." };
  }
  return value;
}

function roundValue(val: number, toDollars: boolean): number {
  return toDollars ? Math.round(val) : Math.round(val * 100) / 100;
}

export function calculateDepreciation(input: DepreciationInput): DepreciationCalculation {
  const assetCost = parseDecimal(input.assetCost, "assetCost", "Asset cost", MAX_COST);
  if (typeof assetCost !== "number") return assetCost;
  if (assetCost <= 0) {
    return { ok: false, field: "assetCost", error: "Asset cost must be greater than $0." };
  }

  const salvageValue = parseDecimal(input.salvageValue, "salvageValue", "Salvage value", MAX_COST, true);
  if (typeof salvageValue !== "number") return salvageValue;
  if (salvageValue > assetCost) {
    return { ok: false, field: "salvageValue", error: "Salvage value cannot exceed asset cost." };
  }

  const usefulLifeYears = parseYears(input.usefulLifeYears);
  if (typeof usefulLifeYears !== "number") return usefulLifeYears;

  const depreciationFactor = parseDecimal(
    input.depreciationFactor,
    "depreciationFactor",
    "Depreciation factor",
    5
  );
  if (typeof depreciationFactor !== "number") return depreciationFactor;
  if (input.method === "declining-balance" && depreciationFactor <= 0) {
    return {
      ok: false,
      field: "depreciationFactor",
      error: "Depreciation factor must be greater than 0.",
    };
  }

  const depreciableBase = assetCost - salvageValue;
  const firstYearFraction =
    input.firstYearConvention === "half-year"
      ? 0.5
      : input.firstYearConvention === "mid-quarter"
        ? 0.875
        : 1;

  const totalPeriods = firstYearFraction < 1 ? usefulLifeYears + 1 : usefulLifeYears;
  const schedule: DepreciationRow[] = [];
  let bookValue = assetCost;
  let accumulated = 0;

  if (input.method === "straight-line") {
    const annual = depreciableBase / usefulLifeYears;
    for (let y = 1; y <= totalPeriods; y++) {
      const remaining = Math.max(0, bookValue - salvageValue);
      let rawExpense: number;
      if (y === 1) {
        rawExpense = annual * firstYearFraction;
      } else if (y === totalPeriods && firstYearFraction < 1) {
        rawExpense = remaining;
      } else {
        rawExpense = Math.min(remaining, annual);
      }
      const expense = Math.min(remaining, roundValue(rawExpense, input.roundToDollars));
      const ending = bookValue - expense;
      accumulated += expense;
      schedule.push({
        year: y,
        beginningBookValue: bookValue,
        depreciationExpense: expense,
        accumulatedDepreciation: accumulated,
        endingBookValue: ending,
        depreciationPercent: depreciableBase > 0 ? (expense / depreciableBase) * 100 : 0,
      });
      bookValue = ending;
    }
  } else if (input.method === "declining-balance") {
    const dbRate = Math.min(1, depreciationFactor / usefulLifeYears);
    for (let y = 1; y <= totalPeriods; y++) {
      const remaining = Math.max(0, bookValue - salvageValue);
      let rawExpense = bookValue * dbRate;
      if (y === 1) {
        rawExpense *= firstYearFraction;
      }
      rawExpense = Math.min(remaining, rawExpense);
      const expense = Math.min(remaining, roundValue(rawExpense, input.roundToDollars));
      const ending = bookValue - expense;
      accumulated += expense;
      schedule.push({
        year: y,
        beginningBookValue: bookValue,
        depreciationExpense: expense,
        accumulatedDepreciation: accumulated,
        endingBookValue: ending,
        depreciationPercent: depreciableBase > 0 ? (expense / depreciableBase) * 100 : 0,
      });
      bookValue = ending;
    }
  } else {
    // Sum of the Years' Digits (SYD)
    const syd = (usefulLifeYears * (usefulLifeYears + 1)) / 2;
    for (let y = 1; y <= totalPeriods; y++) {
      const remaining = Math.max(0, bookValue - salvageValue);
      let rawExpense: number;
      if (firstYearFraction === 1) {
        rawExpense = depreciableBase * ((usefulLifeYears - y + 1) / syd);
      } else if (y === 1) {
        rawExpense = depreciableBase * (usefulLifeYears / syd) * firstYearFraction;
      } else if (y === totalPeriods) {
        rawExpense = remaining;
      } else {
        const prevRem = usefulLifeYears - (y - 1) + 1;
        const currRem = usefulLifeYears - y + 1;
        rawExpense =
          depreciableBase *
          ((prevRem / syd) * (1 - firstYearFraction) + (currRem / syd) * firstYearFraction);
      }
      const expense = Math.min(remaining, roundValue(rawExpense, input.roundToDollars));
      const ending = bookValue - expense;
      accumulated += expense;
      schedule.push({
        year: y,
        beginningBookValue: bookValue,
        depreciationExpense: expense,
        accumulatedDepreciation: accumulated,
        endingBookValue: ending,
        depreciationPercent: depreciableBase > 0 ? (expense / depreciableBase) * 100 : 0,
      });
      bookValue = ending;
    }
  }

  return {
    ok: true,
    result: {
      method: input.method,
      assetCost,
      salvageValue,
      depreciableBase,
      usefulLifeYears,
      firstYearDepreciation: schedule[0]?.depreciationExpense ?? 0,
      totalDepreciation: accumulated,
      schedule,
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
