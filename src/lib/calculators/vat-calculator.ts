export type VatMode = "add" | "remove";

export type VatInput = {
  mode: VatMode;
  vatRate: string;
  amount: string;
};

export type VatResult = {
  mode: VatMode;
  vatRate: number;
  netPrice: number;
  vatAmount: number;
  grossPrice: number;
  taxShareOfGross: number;
};

export type VatField = keyof VatInput;

export type VatCalculation =
  | { ok: true; result: VatResult }
  | { ok: false; field: VatField; error: string };

const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const MAX_AMOUNT = 1_000_000_000;

function parseDecimal(
  raw: string,
  field: VatField,
  label: string,
  max: number
): number | VatCalculation {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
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

export function calculateVat(input: VatInput): VatCalculation {
  const vatRate = parseDecimal(input.vatRate, "vatRate", "VAT rate", 100);
  if (typeof vatRate !== "number") return vatRate;

  const amountLabel = input.mode === "add" ? "Net price" : "Gross price";
  const amount = parseDecimal(input.amount, "amount", amountLabel, MAX_AMOUNT);
  if (typeof amount !== "number") return amount;

  const r = vatRate / 100;
  let netPrice: number;
  let grossPrice: number;
  let vatAmount: number;

  if (input.mode === "add") {
    netPrice = amount;
    vatAmount = netPrice * r;
    grossPrice = netPrice + vatAmount;
  } else {
    grossPrice = amount;
    netPrice = grossPrice / (1 + r);
    vatAmount = grossPrice - netPrice;
  }

  const taxShareOfGross = grossPrice > 0 ? (vatAmount / grossPrice) * 100 : 0;

  return {
    ok: true,
    result: {
      mode: input.mode,
      vatRate,
      netPrice,
      vatAmount,
      grossPrice,
      taxShareOfGross,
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
