export type CommissionMode = "simple" | "tiered";
export type CommissionUnit = "%" | "$";

export type CommissionTier = {
  upTo: string; // upper bound of tier; empty means no upper cap (infinity)
  rate: string;
  unit: CommissionUnit;
};

export type CommissionInput = {
  mode: CommissionMode;
  salesPrice: string;
  simpleRate: string;
  hasBaseCommission: boolean;
  baseCommission: string;
  baseUnit: CommissionUnit;
  isTiered: boolean;
  flatVariable: string;
  flatVariableUnit: CommissionUnit;
  tiers: CommissionTier[];
};

export type CommissionTierBreakdown = {
  tierIndex: number;
  rangeLabel: string;
  salesInTier: number;
  commissionEarned: number;
};

export type CommissionResult = {
  mode: CommissionMode;
  salesPrice: number;
  baseCommissionAmount: number;
  variableCommissionAmount: number;
  totalCommission: number;
  effectiveRatePct: number;
  netProceedsAfterCommission: number;
  tierBreakdowns: CommissionTierBreakdown[];
};

export type CommissionField = keyof CommissionInput | `tier-${number}`;

export type CommissionCalculation =
  | { ok: true; result: CommissionResult }
  | { ok: false; field: CommissionField; error: string };

const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const MAX_AMOUNT = 1_000_000_000;

function parseDecimal(
  raw: string,
  field: CommissionField,
  label: string,
  max: number,
  allowEmptyZero = false
): number | CommissionCalculation {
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

export function calculateCommission(input: CommissionInput): CommissionCalculation {
  const salesPrice = parseDecimal(input.salesPrice, "salesPrice", "Sales price", MAX_AMOUNT);
  if (typeof salesPrice !== "number") return salesPrice;

  if (input.mode === "simple") {
    const simpleRate = parseDecimal(input.simpleRate, "simpleRate", "Commission rate", 100);
    if (typeof simpleRate !== "number") return simpleRate;

    const totalCommission = salesPrice * (simpleRate / 100);
    return {
      ok: true,
      result: {
        mode: "simple",
        salesPrice,
        baseCommissionAmount: 0,
        variableCommissionAmount: totalCommission,
        totalCommission,
        effectiveRatePct: salesPrice > 0 ? (totalCommission / salesPrice) * 100 : simpleRate,
        netProceedsAfterCommission: salesPrice - totalCommission,
        tierBreakdowns: [],
      },
    };
  }

  let baseCommissionAmount = 0;
  if (input.hasBaseCommission) {
    const maxBase = input.baseUnit === "%" ? 100 : MAX_AMOUNT;
    const baseVal = parseDecimal(input.baseCommission, "baseCommission", "Base commission", maxBase, true);
    if (typeof baseVal !== "number") return baseVal;
    baseCommissionAmount = input.baseUnit === "%" ? salesPrice * (baseVal / 100) : baseVal;
  }

  let variableCommissionAmount = 0;
  const tierBreakdowns: CommissionTierBreakdown[] = [];

  if (!input.isTiered) {
    const maxFlat = input.flatVariableUnit === "%" ? 100 : MAX_AMOUNT;
    const flatVal = parseDecimal(input.flatVariable, "flatVariable", "Variable commission", maxFlat, true);
    if (typeof flatVal !== "number") return flatVal;
    variableCommissionAmount =
      input.flatVariableUnit === "%" ? salesPrice * (flatVal / 100) : flatVal;
  } else {
    let prevCap = 0;
    for (let i = 0; i < input.tiers.length; i++) {
      const tier = input.tiers[i];
      const rateTrimmed = tier.rate.trim();
      const upToTrimmed = tier.upTo.trim();
      if (!rateTrimmed && !upToTrimmed) continue;

      const maxRate = tier.unit === "%" ? 100 : MAX_AMOUNT;
      const rateVal = parseDecimal(tier.rate, `tier-${i}`, `Tier ${i + 1} rate`, maxRate, false);
      if (typeof rateVal !== "number") return rateVal;

      let upperCap = Infinity;
      if (upToTrimmed !== "") {
        const parsedCap = parseDecimal(tier.upTo, `tier-${i}`, `Tier ${i + 1} upper limit`, MAX_AMOUNT, false);
        if (typeof parsedCap !== "number") return parsedCap;
        if (parsedCap <= prevCap) {
          return {
            ok: false,
            field: `tier-${i}`,
            error: `Tier ${i + 1} upper limit must be greater than ${formatCurrency(prevCap)}.`,
          };
        }
        upperCap = parsedCap;
      }

      const salesInTier = Math.max(0, Math.min(salesPrice, upperCap) - prevCap);
      const commissionEarned =
        tier.unit === "%"
          ? salesInTier * (rateVal / 100)
          : salesInTier > 0
            ? rateVal
            : 0;

      variableCommissionAmount += commissionEarned;
      tierBreakdowns.push({
        tierIndex: i + 1,
        rangeLabel:
          upperCap === Infinity
            ? `Above ${formatCurrency(prevCap)}`
            : `${formatCurrency(prevCap)} – ${formatCurrency(upperCap)}`,
        salesInTier,
        commissionEarned,
      });

      prevCap = upperCap;
      if (upperCap === Infinity) break;
    }
  }

  const totalCommission = baseCommissionAmount + variableCommissionAmount;
  const effectiveRatePct = salesPrice > 0 ? (totalCommission / salesPrice) * 100 : 0;

  return {
    ok: true,
    result: {
      mode: "tiered",
      salesPrice,
      baseCommissionAmount,
      variableCommissionAmount,
      totalCommission,
      effectiveRatePct,
      netProceedsAfterCommission: salesPrice - totalCommission,
      tierBreakdowns,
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
