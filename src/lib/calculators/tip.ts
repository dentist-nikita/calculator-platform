export type TipInput = {
  billAmount: string;
  tipPercent: string;
  splitCount: string;
  excludeTaxFromTip: boolean;
  taxAmount: string;
};

export type TipField = "billAmount" | "tipPercent" | "splitCount" | "taxAmount";

export type TipResult = {
  billAmount: number;
  taxAmount: number;
  tipBase: number;
  tipPercent: number;
  effectiveTipPercent: number;
  splitCount: number;
  tipAmount: number;
  totalBill: number;
  tipPerPerson: number;
  totalPerPerson: number;
  excludeTaxFromTip: boolean;
};

export type TipCalculation =
  | { ok: true; result: TipResult }
  | { ok: false; field: TipField; error: string };

const MAX_BILL = 1_000_000;
const MAX_SPLIT = 100;
const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INT_PATTERN = /^\d+$/;

function parseNonNegativeDecimal(
  raw: string,
  field: TipField,
  label: string,
  max: number,
  allowEmptyZero = false
): number | TipCalculation {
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

export function calculateTip(input: TipInput): TipCalculation {
  const billAmount = parseNonNegativeDecimal(input.billAmount, "billAmount", "Bill amount", MAX_BILL);
  if (typeof billAmount !== "number") return billAmount;

  const tipPercent = parseNonNegativeDecimal(input.tipPercent, "tipPercent", "Tip percentage", 100);
  if (typeof tipPercent !== "number") return tipPercent;

  if (input.splitCount.length > 32) {
    return { ok: false, field: "splitCount", error: "Split count must be 32 characters or fewer." };
  }
  const splitTrimmed = input.splitCount.trim();
  if (!splitTrimmed) {
    return { ok: false, field: "splitCount", error: "Enter the number of people splitting the bill." };
  }
  if (!INT_PATTERN.test(splitTrimmed)) {
    return { ok: false, field: "splitCount", error: "Split count must be a whole number between 1 and 100." };
  }
  const splitCount = Number(splitTrimmed);
  if (!Number.isSafeInteger(splitCount) || splitCount < 1 || splitCount > MAX_SPLIT) {
    return { ok: false, field: "splitCount", error: "Split count must be a whole number between 1 and 100." };
  }

  let taxAmount = 0;
  if (input.excludeTaxFromTip) {
    const parsedTax = parseNonNegativeDecimal(
      input.taxAmount,
      "taxAmount",
      "Included sales tax",
      MAX_BILL,
      true
    );
    if (typeof parsedTax !== "number") return parsedTax;
    if (parsedTax > billAmount) {
      return {
        ok: false,
        field: "taxAmount",
        error: "Included sales tax cannot exceed the total bill amount.",
      };
    }
    taxAmount = parsedTax;
  }

  const tipBase = input.excludeTaxFromTip ? billAmount - taxAmount : billAmount;
  const tipAmount = tipBase * (tipPercent / 100);
  const totalBill = billAmount + tipAmount;
  const tipPerPerson = tipAmount / splitCount;
  const totalPerPerson = totalBill / splitCount;
  const effectiveTipPercent = billAmount > 0 ? (tipAmount / billAmount) * 100 : 0;

  return {
    ok: true,
    result: {
      billAmount,
      taxAmount,
      tipBase,
      tipPercent,
      effectiveTipPercent,
      splitCount,
      tipAmount,
      totalBill,
      tipPerPerson,
      totalPerPerson,
      excludeTaxFromTip: input.excludeTaxFromTip,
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
