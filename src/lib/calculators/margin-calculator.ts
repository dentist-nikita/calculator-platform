export type MarginMode = "cost-revenue" | "cost-margin" | "cost-markup";

export type MarginInput = {
  mode: MarginMode;
  cost: string;
  revenue: string;
  marginPercent: string;
  markupPercent: string;
};

export type MarginField = "cost" | "revenue" | "marginPercent" | "markupPercent";

export type MarginResult = {
  mode: MarginMode;
  cost: number;
  revenue: number;
  grossProfit: number;
  grossMarginPercent: number | null;
  markupPercent: number | null;
};

export type MarginCalculation =
  | { ok: true; result: MarginResult }
  | { ok: false; field: MarginField; error: string };

const MAX_CURRENCY = 100_000_000;
const NON_NEGATIVE_DECIMAL = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const SIGNED_DECIMAL = /^-?(?:\d+(?:\.\d*)?|\.\d+)$/;

function parseBoundedDecimal(
  raw: string,
  field: MarginField,
  label: string,
  min: number,
  max: number,
  allowNegative = false,
  strictGreaterThanMin = false,
  strictLessThanMax = false
): number | MarginCalculation {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, field, error: `Enter ${label.toLowerCase()}.` };
  }
  const pattern = allowNegative ? SIGNED_DECIMAL : NON_NEGATIVE_DECIMAL;
  if (!pattern.test(trimmed)) {
    return {
      ok: false,
      field,
      error: allowNegative
        ? `Enter a valid number for ${label.toLowerCase()}.`
        : `Enter a valid non-negative number for ${label.toLowerCase()}.`,
    };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, field, error: `${label} must be a finite number.` };
  }
  if (strictGreaterThanMin ? value <= min : value < min) {
    return {
      ok: false,
      field,
      error: strictGreaterThanMin
        ? `${label} must be greater than ${min}.`
        : `${label} must be at least ${min}.`,
    };
  }
  if (strictLessThanMax ? value >= max : value > max) {
    return {
      ok: false,
      field,
      error: strictLessThanMax
        ? `${label} must be less than ${max}% to calculate revenue from cost.`
        : `${label} cannot exceed ${new Intl.NumberFormat("en-US").format(max)}.`,
    };
  }
  return value;
}

/**
 * Computes cost, revenue, gross profit, gross margin %, and markup %
 * for one of three solve-for modes.
 */
export function calculateMargin(input: MarginInput): MarginCalculation {
  const cost = parseBoundedDecimal(input.cost, "cost", "Cost", 0, MAX_CURRENCY);
  if (typeof cost !== "number") return cost;

  let revenue: number;

  if (input.mode === "cost-revenue") {
    const parsedRevenue = parseBoundedDecimal(
      input.revenue,
      "revenue",
      "Revenue",
      0,
      MAX_CURRENCY,
      false,
      true
    );
    if (typeof parsedRevenue !== "number") return parsedRevenue;
    revenue = parsedRevenue;
  } else if (input.mode === "cost-margin") {
    const parsedMargin = parseBoundedDecimal(
      input.marginPercent,
      "marginPercent",
      "Gross margin",
      -1000,
      100,
      true,
      false,
      true
    );
    if (typeof parsedMargin !== "number") return parsedMargin;
    revenue = cost / (1 - parsedMargin / 100);
    if (!Number.isFinite(revenue) || revenue > MAX_CURRENCY * 100) {
      return {
        ok: false,
        field: "marginPercent",
        error: "Resulting revenue exceeds supported calculation bounds.",
      };
    }
  } else {
    const parsedMarkup = parseBoundedDecimal(
      input.markupPercent,
      "markupPercent",
      "Markup",
      -100,
      10_000,
      true
    );
    if (typeof parsedMarkup !== "number") return parsedMarkup;
    revenue = cost * (1 + parsedMarkup / 100);
  }

  const grossProfit = revenue - cost;
  const grossMarginPercent = revenue > 0 ? (grossProfit / revenue) * 100 : null;
  const markupPercent = cost > 0 ? (grossProfit / cost) * 100 : null;

  return {
    ok: true,
    result: {
      mode: input.mode,
      cost,
      revenue,
      grossProfit,
      grossMarginPercent,
      markupPercent,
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
