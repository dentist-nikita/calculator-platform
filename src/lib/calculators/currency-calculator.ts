export type CurrencyMode = "reference" | "custom";

export type CurrencyCode =
  | "USD"
  | "EUR"
  | "GBP"
  | "JPY"
  | "CAD"
  | "AUD"
  | "CHF"
  | "CNY"
  | "INR"
  | "MXN"
  | "SGD"
  | "HKD"
  | "KRW"
  | "BRL"
  | "NZD"
  | "SEK";

export type CurrencyInfo = {
  code: CurrencyCode;
  name: string;
  symbol: string;
  perUsd: number;
  decimals: number;
};

export const REFERENCE_RATE_DATE = "2026-01-15";
export const REFERENCE_RATE_SOURCE =
  "Documented reference snapshot (Federal Reserve H.10 / ECB indicative mid-market rates, Jan 15, 2026)";

export const CURRENCIES: CurrencyInfo[] = [
  { code: "USD", name: "US Dollar", symbol: "$", perUsd: 1.0, decimals: 2 },
  { code: "EUR", name: "Euro", symbol: "€", perUsd: 0.921, decimals: 2 },
  { code: "GBP", name: "British Pound", symbol: "£", perUsd: 0.789, decimals: 2 },
  { code: "JPY", name: "Japanese Yen", symbol: "¥", perUsd: 154.2, decimals: 0 },
  { code: "CAD", name: "Canadian Dollar", symbol: "C$", perUsd: 1.435, decimals: 2 },
  { code: "AUD", name: "Australian Dollar", symbol: "A$", perUsd: 1.592, decimals: 2 },
  { code: "CHF", name: "Swiss Franc", symbol: "CHF", perUsd: 0.908, decimals: 2 },
  { code: "CNY", name: "Chinese Yuan", symbol: "¥", perUsd: 7.285, decimals: 2 },
  { code: "INR", name: "Indian Rupee", symbol: "₹", perUsd: 86.4, decimals: 2 },
  { code: "MXN", name: "Mexican Peso", symbol: "MX$", perUsd: 20.55, decimals: 2 },
  { code: "SGD", name: "Singapore Dollar", symbol: "S$", perUsd: 1.362, decimals: 2 },
  { code: "HKD", name: "Hong Kong Dollar", symbol: "HK$", perUsd: 7.785, decimals: 2 },
  { code: "KRW", name: "South Korean Won", symbol: "₩", perUsd: 1455.0, decimals: 0 },
  { code: "BRL", name: "Brazilian Real", symbol: "R$", perUsd: 6.04, decimals: 2 },
  { code: "NZD", name: "New Zealand Dollar", symbol: "NZ$", perUsd: 1.765, decimals: 2 },
  { code: "SEK", name: "Swedish Krona", symbol: "kr", perUsd: 11.02, decimals: 2 },
];

export const CURRENCY_MAP: Record<CurrencyCode, CurrencyInfo> = Object.fromEntries(
  CURRENCIES.map((c) => [c.code, c])
) as Record<CurrencyCode, CurrencyInfo>;

export type CurrencyInput = {
  mode: CurrencyMode;
  amount: string;
  fromCurrency: CurrencyCode;
  toCurrency: CurrencyCode;
  customRate: string;
};

export type CurrencyField = keyof CurrencyInput;

export type CrossRateRow = {
  code: CurrencyCode;
  name: string;
  unitRate: number;
  convertedAmount: number;
};

export type CurrencyResult = {
  mode: CurrencyMode;
  amount: number;
  fromCurrency: CurrencyCode;
  toCurrency: CurrencyCode;
  effectiveRate: number;
  inverseRate: number;
  convertedAmount: number;
  rateDate: string;
  rateSource: string;
  crossRates: CrossRateRow[];
};

export type CurrencyCalculation =
  | { ok: true; result: CurrencyResult }
  | { ok: false; field: CurrencyField; error: string };

const MAX_AMOUNT = 100_000_000_000;
const MAX_RATE = 1_000_000;
const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;

function parseBoundedNumber(
  raw: string,
  field: CurrencyField,
  label: string,
  options: { allowZero: boolean; max: number }
): number | CurrencyCalculation {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, field, error: `Enter ${label.toLowerCase()}.` };
  }
  if (!DECIMAL_PATTERN.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a valid non-negative number.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, field, error: `${label} must be a finite number.` };
  }
  if (!options.allowZero && value <= 0) {
    return { ok: false, field, error: `${label} must be greater than 0.` };
  }
  if (value > options.max) {
    return {
      ok: false,
      field,
      error: `${label} must be ${options.max.toLocaleString("en-US")} or less.`,
    };
  }
  return value;
}

export function calculateCurrency(input: CurrencyInput): CurrencyCalculation {
  const amount = parseBoundedNumber(input.amount, "amount", "Amount", {
    allowZero: true,
    max: MAX_AMOUNT,
  });
  if (typeof amount !== "number") return amount;

  const fromInfo = CURRENCY_MAP[input.fromCurrency];
  const toInfo = CURRENCY_MAP[input.toCurrency];

  let effectiveRate: number;
  if (input.mode === "custom") {
    const customRate = parseBoundedNumber(input.customRate, "customRate", "Custom Exchange Rate", {
      allowZero: false,
      max: MAX_RATE,
    });
    if (typeof customRate !== "number") return customRate;
    effectiveRate = customRate;
  } else {
    effectiveRate = toInfo.perUsd / fromInfo.perUsd;
  }

  const convertedAmount = amount * effectiveRate;
  const inverseRate = 1 / effectiveRate;

  const crossRates: CrossRateRow[] = CURRENCIES.filter((c) => c.code !== input.fromCurrency)
    .slice(0, 8)
    .map((c) => {
      const unitRate = c.perUsd / fromInfo.perUsd;
      return {
        code: c.code,
        name: c.name,
        unitRate,
        convertedAmount: amount * unitRate,
      };
    });

  return {
    ok: true,
    result: {
      mode: input.mode,
      amount,
      fromCurrency: input.fromCurrency,
      toCurrency: input.toCurrency,
      effectiveRate,
      inverseRate,
      convertedAmount,
      rateDate: REFERENCE_RATE_DATE,
      rateSource:
        input.mode === "custom"
          ? "User-entered custom exchange rate"
          : REFERENCE_RATE_SOURCE,
      crossRates,
    },
  };
}

export function formatCurrencyValue(value: number, code: CurrencyCode): string {
  const decimals = CURRENCY_MAP[code].decimals;
  return `${value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })} ${code}`;
}

export function formatExchangeRate(rate: number): string {
  if (rate >= 100) return rate.toFixed(2);
  if (rate >= 1) return rate.toFixed(4);
  return rate.toFixed(6);
}
