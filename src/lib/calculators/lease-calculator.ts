export type LeaseMode = "payment" | "rate";

export type LeaseInput = {
  mode: LeaseMode;
  assetValue: string;
  residualValue: string;
  leaseTermYears: string;
  leaseTermMonths: string;
  interestRate: string;
  monthlyPayment: string;
};

export type LeaseResult = {
  mode: LeaseMode;
  assetValue: number;
  residualValue: number;
  leaseTermMonths: number;
  interestRateApr: number;
  moneyFactor: number;
  monthlyPayment: number;
  totalDepreciation: number;
  totalLeasePayments: number;
  totalInterestCharge: number;
};

export type LeaseField = keyof LeaseInput;

export type LeaseCalculation =
  | { ok: true; result: LeaseResult }
  | { ok: false; field: LeaseField; error: string };

const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INT_PATTERN = /^\d+$/;
const MAX_VALUE = 100_000_000;

function parseDecimal(
  raw: string,
  field: LeaseField,
  label: string,
  max: number,
  allowEmptyZero = false
): number | LeaseCalculation {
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

function parseIntField(
  raw: string,
  field: LeaseField,
  label: string,
  min: number,
  max: number,
  allowEmptyZero = false
): number | LeaseCalculation {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    if (allowEmptyZero) return 0;
    return { ok: false, field, error: `Enter ${label.toLowerCase()}.` };
  }
  if (!INT_PATTERN.test(trimmed)) {
    return { ok: false, field, error: `${label} must be a whole number.` };
  }
  const value = Number(trimmed);
  if (!Number.isSafeInteger(value) || value < min || value > max) {
    return { ok: false, field, error: `${label} must be between ${min} and ${max}.` };
  }
  return value;
}

function computeLeasePayment(asset: number, residual: number, months: number, aprPct: number): number {
  if (aprPct === 0) {
    return (asset - residual) / months;
  }
  const r = aprPct / 1200;
  const pvResidual = residual * Math.pow(1 + r, -months);
  return ((asset - pvResidual) * r) / (1 - Math.pow(1 + r, -months));
}

export function calculateLease(input: LeaseInput): LeaseCalculation {
  const assetValue = parseDecimal(input.assetValue, "assetValue", "Asset value", MAX_VALUE);
  if (typeof assetValue !== "number") return assetValue;
  if (assetValue <= 0) {
    return { ok: false, field: "assetValue", error: "Asset value must be greater than $0." };
  }

  const residualValue = parseDecimal(input.residualValue, "residualValue", "Residual value", MAX_VALUE, true);
  if (typeof residualValue !== "number") return residualValue;
  if (residualValue > assetValue) {
    return { ok: false, field: "residualValue", error: "Residual value cannot exceed asset value." };
  }

  const termYears = parseIntField(input.leaseTermYears, "leaseTermYears", "Lease term years", 0, 30, true);
  if (typeof termYears !== "number") return termYears;

  const termMonths = parseIntField(input.leaseTermMonths, "leaseTermMonths", "Lease term months", 0, 11, true);
  if (typeof termMonths !== "number") return termMonths;

  const leaseTermMonths = termYears * 12 + termMonths;
  if (leaseTermMonths <= 0) {
    return { ok: false, field: "leaseTermYears", error: "Lease term must be at least 1 month." };
  }

  const totalDepreciation = assetValue - residualValue;

  if (input.mode === "payment") {
    const interestRateApr = parseDecimal(input.interestRate, "interestRate", "Interest rate", 100);
    if (typeof interestRateApr !== "number") return interestRateApr;

    const monthlyPayment = computeLeasePayment(assetValue, residualValue, leaseTermMonths, interestRateApr);
    const totalLeasePayments = monthlyPayment * leaseTermMonths;
    const totalInterestCharge = Math.max(0, totalLeasePayments - totalDepreciation);

    return {
      ok: true,
      result: {
        mode: "payment",
        assetValue,
        residualValue,
        leaseTermMonths,
        interestRateApr,
        moneyFactor: interestRateApr / 2400,
        monthlyPayment,
        totalDepreciation,
        totalLeasePayments,
        totalInterestCharge,
      },
    };
  }

  const monthlyPayment = parseDecimal(input.monthlyPayment, "monthlyPayment", "Monthly payment", MAX_VALUE);
  if (typeof monthlyPayment !== "number") return monthlyPayment;
  if (monthlyPayment <= 0) {
    return { ok: false, field: "monthlyPayment", error: "Monthly payment must be greater than $0." };
  }

  const minPayment = totalDepreciation / leaseTermMonths;
  if (monthlyPayment < minPayment - 1e-6) {
    return {
      ok: false,
      field: "monthlyPayment",
      error: `Monthly payment must be at least ${formatCurrency(minPayment)} to cover depreciation.`,
    };
  }

  let low = 0;
  let high = 200;
  for (let i = 0; i < 80; i++) {
    const mid = (low + high) / 2;
    const pmt = computeLeasePayment(assetValue, residualValue, leaseTermMonths, mid);
    if (pmt < monthlyPayment) low = mid;
    else high = mid;
  }
  const interestRateApr = (low + high) / 2;
  const totalLeasePayments = monthlyPayment * leaseTermMonths;
  const totalInterestCharge = Math.max(0, totalLeasePayments - totalDepreciation);

  return {
    ok: true,
    result: {
      mode: "rate",
      assetValue,
      residualValue,
      leaseTermMonths,
      interestRateApr,
      moneyFactor: interestRateApr / 2400,
      monthlyPayment,
      totalDepreciation,
      totalLeasePayments,
      totalInterestCharge,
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
