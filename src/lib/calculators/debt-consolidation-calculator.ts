export type ConsolidationDebtInput = {
  id: string;
  name: string;
  balance: string;
  minPayment: string;
  apr: string;
};

export type DebtConsolidationInput = {
  debts: ConsolidationDebtInput[];
  loanApr: string;
  loanTermMonths: string;
  originationFeePercent: string;
};

export type DebtConsolidationResult = {
  // Existing debts summary
  existingTotalBalance: number;
  existingTotalMonthlyPayment: number;
  existingWeightedAprPercent: number;
  existingPayoffMonths: number;
  existingTotalInterest: number;
  existingTotalPaid: number;
  // Consolidated loan summary
  loanPrincipal: number;
  loanAprPercent: number;
  loanTermMonths: number;
  originationFeePercent: number;
  originationFeeAmount: number;
  consolidatedMonthlyPayment: number;
  consolidatedTotalInterest: number;
  consolidatedTotalCost: number;
  realAprPercent: number;
  // Comparison
  monthlyPaymentSavings: number;
  totalInterestAndFeeSavings: number;
  monthsDifference: number;
  isRecommendedByCost: boolean;
};

export type DebtConsolidationCalculation =
  | { ok: true; result: DebtConsolidationResult }
  | { ok: false; field: string; error: string };

const MAX_MONTHS = 1200;

function parseBoundedNumber(
  raw: string,
  label: string,
  opts: { min: number; max: number; integer?: boolean; allowBlankAsZero?: boolean }
): { ok: true; value: number } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (trimmed.length === 0) {
    if (opts.allowBlankAsZero) return { ok: true, value: 0 };
    return { ok: false, error: `Enter a value for ${label}.` };
  }
  if (trimmed.length > 32) {
    return { ok: false, error: `${label} must be 32 characters or fewer.` };
  }
  const normalized = trimmed.replace(/[$,%\s]/g, "");
  if (!/^-?\d*(\.\d+)?$/.test(normalized) || normalized === "" || normalized === ".") {
    return { ok: false, error: `Enter a valid number for ${label}.` };
  }
  const parsed = Number(normalized);
  if (!Number.isFinite(parsed)) {
    return { ok: false, error: `${label} must be a finite number.` };
  }
  if (opts.integer && !Number.isInteger(parsed)) {
    return { ok: false, error: `${label} must be a whole number.` };
  }
  if (parsed < opts.min || parsed > opts.max) {
    return {
      ok: false,
      error: `${label} must be between ${opts.min.toLocaleString("en-US")} and ${opts.max.toLocaleString("en-US")}.`,
    };
  }
  return { ok: true, value: parsed };
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function solveActuarialApr(netProceeds: number, monthlyPayment: number, months: number): number {
  if (netProceeds <= 0) return 0;
  const totalPaid = monthlyPayment * months;
  if (totalPaid <= netProceeds + 1e-9) return 0;

  let low = 0;
  let high = 1.0; // 100% monthly rate upper bound (1200% APR)
  for (let iter = 0; iter < 100; iter++) {
    const mid = (low + high) / 2;
    const pv =
      mid === 0
        ? monthlyPayment * months
        : monthlyPayment * ((1 - Math.pow(1 + mid, -months)) / mid);
    if (pv > netProceeds) {
      low = mid;
    } else {
      high = mid;
    }
    if (high - low < 1e-11) break;
  }
  return ((low + high) / 2) * 12 * 100;
}

export function calculateDebtConsolidation(
  input: DebtConsolidationInput
): DebtConsolidationCalculation {
  if (input.debts.length === 0) {
    return { ok: false, field: "debts", error: "Add at least one existing debt." };
  }

  const loanAprRes = parseBoundedNumber(input.loanApr, "Consolidation loan APR", {
    min: 0,
    max: 100,
  });
  if (!loanAprRes.ok) return { ok: false, field: "loanApr", error: loanAprRes.error };

  const termRes = parseBoundedNumber(input.loanTermMonths, "Loan term (months)", {
    min: 1,
    max: 360,
    integer: true,
  });
  if (!termRes.ok) return { ok: false, field: "loanTermMonths", error: termRes.error };

  const feeRes = parseBoundedNumber(input.originationFeePercent, "Origination fee (%)", {
    min: 0,
    max: 25,
    allowBlankAsZero: true,
  });
  if (!feeRes.ok) return { ok: false, field: "originationFeePercent", error: feeRes.error };

  let existingTotalBalance = 0;
  let existingTotalMonthlyPayment = 0;
  let weightedAprNumerator = 0;
  let existingPayoffMonths = 0;
  let existingTotalInterest = 0;
  let existingTotalPaid = 0;

  for (let i = 0; i < input.debts.length; i++) {
    const item = input.debts[i];
    const labelPrefix = item.name.trim() || `Debt ${i + 1}`;

    const balRes = parseBoundedNumber(item.balance, `${labelPrefix} balance`, {
      min: 0.01,
      max: 100_000_000,
    });
    if (!balRes.ok) return { ok: false, field: `debt-${item.id}-balance`, error: balRes.error };

    const minRes = parseBoundedNumber(item.minPayment, `${labelPrefix} monthly payment`, {
      min: 0.01,
      max: 100_000_000,
    });
    if (!minRes.ok) {
      return { ok: false, field: `debt-${item.id}-minPayment`, error: minRes.error };
    }

    const aprRes = parseBoundedNumber(item.apr, `${labelPrefix} APR`, {
      min: 0,
      max: 100,
    });
    if (!aprRes.ok) return { ok: false, field: `debt-${item.id}-apr`, error: aprRes.error };

    const bal = balRes.value;
    const pay = minRes.value;
    const monthlyRate = aprRes.value / 100 / 12;
    const firstInterest = bal * monthlyRate;

    if (monthlyRate > 0 && pay <= firstInterest) {
      return {
        ok: false,
        field: `debt-${item.id}-minPayment`,
        error: `${labelPrefix} payment must exceed its first month's interest (${formatCurrency(firstInterest)}).`,
      };
    }

    let rem = bal;
    let months = 0;
    let debtInterest = 0;
    let debtPaid = 0;
    while (rem > 1e-6 && months < MAX_MONTHS) {
      months += 1;
      const interest = rem * monthlyRate;
      const actualPay = Math.min(pay, rem + interest);
      rem = Math.max(0, rem + interest - actualPay);
      debtInterest += interest;
      debtPaid += actualPay;
    }

    if (rem > 1e-6) {
      return {
        ok: false,
        field: `debt-${item.id}-minPayment`,
        error: `${labelPrefix} takes more than 100 years to pay off. Increase its monthly payment.`,
      };
    }

    existingTotalBalance += bal;
    existingTotalMonthlyPayment += pay;
    weightedAprNumerator += bal * aprRes.value;
    existingPayoffMonths = Math.max(existingPayoffMonths, months);
    existingTotalInterest += debtInterest;
    existingTotalPaid += debtPaid;
  }

  const existingWeightedAprPercent =
    existingTotalBalance > 0 ? weightedAprNumerator / existingTotalBalance : 0;

  const loanPrincipal = existingTotalBalance;
  const loanAprPercent = loanAprRes.value;
  const loanTermMonths = termRes.value;
  const originationFeePercent = feeRes.value;
  const originationFeeAmount = loanPrincipal * (originationFeePercent / 100);

  const loanMonthlyRate = loanAprPercent / 100 / 12;
  const consolidatedMonthlyPayment =
    loanMonthlyRate === 0
      ? loanPrincipal / loanTermMonths
      : (loanPrincipal * loanMonthlyRate) / (1 - Math.pow(1 + loanMonthlyRate, -loanTermMonths));

  const consolidatedTotalPayments = consolidatedMonthlyPayment * loanTermMonths;
  const consolidatedTotalInterest = consolidatedTotalPayments - loanPrincipal;
  const consolidatedTotalCost = consolidatedTotalPayments + originationFeeAmount;

  const realAprPercent = solveActuarialApr(
    loanPrincipal - originationFeeAmount,
    consolidatedMonthlyPayment,
    loanTermMonths
  );

  const monthlyPaymentSavings = existingTotalMonthlyPayment - consolidatedMonthlyPayment;
  const totalInterestAndFeeSavings = existingTotalPaid - consolidatedTotalCost;
  const monthsDifference = existingPayoffMonths - loanTermMonths;

  return {
    ok: true,
    result: {
      existingTotalBalance,
      existingTotalMonthlyPayment,
      existingWeightedAprPercent,
      existingPayoffMonths,
      existingTotalInterest,
      existingTotalPaid,
      loanPrincipal,
      loanAprPercent,
      loanTermMonths,
      originationFeePercent,
      originationFeeAmount,
      consolidatedMonthlyPayment,
      consolidatedTotalInterest,
      consolidatedTotalCost,
      realAprPercent,
      monthlyPaymentSavings,
      totalInterestAndFeeSavings,
      monthsDifference,
      isRecommendedByCost: totalInterestAndFeeSavings > 0,
    },
  };
}
