export type DiscountType = "percent" | "fixed";

export type DiscountInput = {
  discountType: DiscountType;
  priceBefore: string;
  discountValue: string;
  taxRate: string;
};

export type DiscountField = "priceBefore" | "discountValue" | "taxRate";

export type DiscountResult = {
  discountType: DiscountType;
  priceBefore: number;
  discountValue: number;
  savedAmount: number;
  priceAfter: number;
  effectiveDiscountPercent: number;
  taxRate: number;
  taxAmount: number;
  finalTotalWithTax: number;
};

export type DiscountCalculation =
  | { ok: true; result: DiscountResult }
  | { ok: false; field: DiscountField; error: string };

const MAX_PRICE = 100_000_000;
const MAX_TAX_RATE = 50;
const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;

function parseNonNegativeDecimal(
  raw: string,
  field: DiscountField,
  label: string,
  max: number,
  allowEmptyZero = false
): number | DiscountCalculation {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    if (allowEmptyZero) return 0;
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
  if (value > max) {
    return {
      ok: false,
      field,
      error: `${label} cannot exceed ${new Intl.NumberFormat("en-US").format(max)}.`,
    };
  }
  return value;
}

/**
 * Computes discounted price, savings, effective discount percentage,
 * and optional post-discount sales tax.
 */
export function calculateDiscount(input: DiscountInput): DiscountCalculation {
  const priceBefore = parseNonNegativeDecimal(
    input.priceBefore,
    "priceBefore",
    "Original price",
    MAX_PRICE
  );
  if (typeof priceBefore !== "number") return priceBefore;

  const maxDiscount = input.discountType === "percent" ? 100 : MAX_PRICE;
  const discountLabel =
    input.discountType === "percent" ? "Discount percentage" : "Fixed discount amount";
  const discountValue = parseNonNegativeDecimal(
    input.discountValue,
    "discountValue",
    discountLabel,
    maxDiscount
  );
  if (typeof discountValue !== "number") return discountValue;

  if (input.discountType === "fixed" && discountValue > priceBefore) {
    return {
      ok: false,
      field: "discountValue",
      error: "Fixed discount cannot exceed the original price.",
    };
  }

  const taxRate = parseNonNegativeDecimal(
    input.taxRate,
    "taxRate",
    "Sales tax rate",
    MAX_TAX_RATE,
    true
  );
  if (typeof taxRate !== "number") return taxRate;

  const savedAmount =
    input.discountType === "percent"
      ? priceBefore * (discountValue / 100)
      : discountValue;

  const priceAfter = priceBefore - savedAmount;
  const effectiveDiscountPercent =
    input.discountType === "percent"
      ? discountValue
      : priceBefore > 0
        ? (discountValue / priceBefore) * 100
        : 0;

  const taxAmount = priceAfter * (taxRate / 100);
  const finalTotalWithTax = priceAfter + taxAmount;

  return {
    ok: true,
    result: {
      discountType: input.discountType,
      priceBefore,
      discountValue,
      savedAmount,
      priceAfter,
      effectiveDiscountPercent,
      taxRate,
      taxAmount,
      finalTotalWithTax,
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

export function formatPercent(value: number): string {
  return `${new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)}%`;
}
