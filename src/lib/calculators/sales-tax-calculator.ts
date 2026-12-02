export type SalesTaxMode = "after-tax" | "before-tax" | "tax-rate";

export type SalesTaxInput = {
  mode: SalesTaxMode;
  beforeTaxPrice: string;
  taxRate: string;
  afterTaxPrice: string;
};

export type SalesTaxResult = {
  mode: SalesTaxMode;
  beforeTaxPrice: number;
  taxRatePercent: number;
  taxAmount: number;
  afterTaxPrice: number;
  taxShareOfTotalPercent: number;
};

export type SalesTaxField = "beforeTaxPrice" | "taxRate" | "afterTaxPrice";

export type SalesTaxCalculation =
  | { ok: true; result: SalesTaxResult }
  | { ok: false; field: SalesTaxField; error: string };

const MAX_PRICE = 100_000_000;
const MAX_TAX_RATE = 100;
const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;

function parseNonNegativeDecimal(
  raw: string,
  field: SalesTaxField,
  label: string,
  max: number
): { ok: true; value: number } | { ok: false; field: SalesTaxField; error: string } {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (trimmed === "") {
    return { ok: false, field, error: `Enter ${label.toLowerCase()}.` };
  }
  if (!DECIMAL_PATTERN.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a non-negative number.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value) || value < 0 || value > max) {
    return {
      ok: false,
      field,
      error: `${label} must be between 0 and ${max.toLocaleString("en-US")}.`,
    };
  }
  return { ok: true, value };
}

/**
 * Solves for After-Tax Price, Before-Tax Price (reverse sales tax), or implied Sales Tax Rate.
 */
export function calculateSalesTax(input: SalesTaxInput): SalesTaxCalculation {
  if (input.mode === "after-tax") {
    const beforeParsed = parseNonNegativeDecimal(
      input.beforeTaxPrice,
      "beforeTaxPrice",
      "Before-tax price",
      MAX_PRICE
    );
    if (!beforeParsed.ok) return beforeParsed;

    const rateParsed = parseNonNegativeDecimal(
      input.taxRate,
      "taxRate",
      "Sales tax rate",
      MAX_TAX_RATE
    );
    if (!rateParsed.ok) return rateParsed;

    const beforeTaxPrice = beforeParsed.value;
    const taxRatePercent = rateParsed.value;
    const taxAmount = beforeTaxPrice * (taxRatePercent / 100);
    const afterTaxPrice = beforeTaxPrice + taxAmount;
    const taxShareOfTotalPercent = afterTaxPrice > 0 ? (taxAmount / afterTaxPrice) * 100 : 0;

    return {
      ok: true,
      result: {
        mode: input.mode,
        beforeTaxPrice,
        taxRatePercent,
        taxAmount,
        afterTaxPrice,
        taxShareOfTotalPercent,
      },
    };
  }

  if (input.mode === "before-tax") {
    const afterParsed = parseNonNegativeDecimal(
      input.afterTaxPrice,
      "afterTaxPrice",
      "After-tax price",
      MAX_PRICE
    );
    if (!afterParsed.ok) return afterParsed;

    const rateParsed = parseNonNegativeDecimal(
      input.taxRate,
      "taxRate",
      "Sales tax rate",
      MAX_TAX_RATE
    );
    if (!rateParsed.ok) return rateParsed;

    const afterTaxPrice = afterParsed.value;
    const taxRatePercent = rateParsed.value;
    const beforeTaxPrice = afterTaxPrice / (1 + taxRatePercent / 100);
    const taxAmount = afterTaxPrice - beforeTaxPrice;
    const taxShareOfTotalPercent = afterTaxPrice > 0 ? (taxAmount / afterTaxPrice) * 100 : 0;

    return {
      ok: true,
      result: {
        mode: input.mode,
        beforeTaxPrice,
        taxRatePercent,
        taxAmount,
        afterTaxPrice,
        taxShareOfTotalPercent,
      },
    };
  }

  // mode === "tax-rate"
  const beforeParsed = parseNonNegativeDecimal(
    input.beforeTaxPrice,
    "beforeTaxPrice",
    "Before-tax price",
    MAX_PRICE
  );
  if (!beforeParsed.ok) return beforeParsed;

  const afterParsed = parseNonNegativeDecimal(
    input.afterTaxPrice,
    "afterTaxPrice",
    "After-tax price",
    MAX_PRICE
  );
  if (!afterParsed.ok) return afterParsed;

  const beforeTaxPrice = beforeParsed.value;
  const afterTaxPrice = afterParsed.value;

  if (beforeTaxPrice === 0) {
    return {
      ok: false,
      field: "beforeTaxPrice",
      error: "Before-tax price must be greater than 0 to solve for tax rate.",
    };
  }

  if (afterTaxPrice < beforeTaxPrice) {
    return {
      ok: false,
      field: "afterTaxPrice",
      error: "After-tax price must be greater than or equal to before-tax price.",
    };
  }

  const taxAmount = afterTaxPrice - beforeTaxPrice;
  const taxRatePercent = (taxAmount / beforeTaxPrice) * 100;
  const taxShareOfTotalPercent = afterTaxPrice > 0 ? (taxAmount / afterTaxPrice) * 100 : 0;

  return {
    ok: true,
    result: {
      mode: input.mode,
      beforeTaxPrice,
      taxRatePercent,
      taxAmount,
      afterTaxPrice,
      taxShareOfTotalPercent,
    },
  };
}
