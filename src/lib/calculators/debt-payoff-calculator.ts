export type PayoffStrategy = "avalanche" | "snowball";

export type DebtItemInput = {
  id: string;
  name: string;
  balance: string;
  minPayment: string;
  apr: string;
};

export type DebtPayoffInput = {
  strategy: PayoffStrategy;
  extraMonthlyPayment: string;
  debts: DebtItemInput[];
};

export type DebtPayoffItemResult = {
  id: string;
  name: string;
  initialBalance: number;
  minPayment: number;
  aprPercent: number;
  payoffMonth: number;
  totalInterest: number;
  totalPaid: number;
};

export type StrategySummary = {
  strategy: PayoffStrategy;
  monthsToPayoff: number;
  totalInterest: number;
  totalPaid: number;
  payoffOrder: DebtPayoffItemResult[];
};

export type DebtPayoffResult = {
  selectedStrategy: PayoffStrategy;
  totalInitialBalance: number;
  totalMinPayments: number;
  extraMonthlyPayment: number;
  totalMonthlyBudget: number;
  avalanche: StrategySummary;
  snowball: StrategySummary;
  interestDifferenceSnowballMinusAvalanche: number;
  monthsDifferenceSnowballMinusAvalanche: number;
};

export type DebtPayoffCalculation =
  | { ok: true; result: DebtPayoffResult }
  | { ok: false; field: string; error: string };

type ParsedDebt = {
  id: string;
  name: string;
  balance: number;
  minPayment: number;
  apr: number;
};

const MAX_MONTHS = 1200;

function parseBoundedNumber(
  raw: string,
  label: string,
  opts: { min: number; max: number; allowBlankAsZero?: boolean }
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

function simulateStrategy(
  debts: ParsedDebt[],
  extraMonthlyPayment: number,
  strategy: PayoffStrategy
): StrategySummary | null {
  const state = debts.map((d) => ({
    ...d,
    remaining: d.balance,
    totalInterest: 0,
    totalPaid: 0,
    payoffMonth: 0,
  }));

  const totalMonthlyBudget =
    debts.reduce((sum, d) => sum + d.minPayment, 0) + extraMonthlyPayment;

  let month = 0;

  while (state.some((d) => d.remaining > 1e-6) && month < MAX_MONTHS) {
    month += 1;

    // 1. Accrue monthly interest on active debts
    for (const d of state) {
      if (d.remaining <= 1e-6) continue;
      const interest = d.remaining * (d.apr / 100 / 12);
      d.remaining += interest;
      d.totalInterest += interest;
    }

    // 2. Pay minimum payments first (capped at remaining balance)
    let budgetLeft = totalMonthlyBudget;
    for (const d of state) {
      if (d.remaining <= 1e-6) continue;
      const pay = Math.min(d.minPayment, d.remaining, budgetLeft);
      d.remaining -= pay;
      d.totalPaid += pay;
      budgetLeft -= pay;
      if (d.remaining <= 1e-6) {
        d.remaining = 0;
        if (d.payoffMonth === 0) d.payoffMonth = month;
      }
    }

    // 3. Apply remaining budget (extra + rolled-over minimums) to priority target(s)
    while (budgetLeft > 1e-6) {
      const active = state.filter((d) => d.remaining > 1e-6);
      if (active.length === 0) break;

      active.sort((a, b) => {
        if (strategy === "avalanche") {
          if (b.apr !== a.apr) return b.apr - a.apr;
          return a.remaining - b.remaining;
        }
        if (a.remaining !== b.remaining) return a.remaining - b.remaining;
        return b.apr - a.apr;
      });

      const target = active[0];
      const extraPay = Math.min(budgetLeft, target.remaining);
      target.remaining -= extraPay;
      target.totalPaid += extraPay;
      budgetLeft -= extraPay;
      if (target.remaining <= 1e-6) {
        target.remaining = 0;
        if (target.payoffMonth === 0) target.payoffMonth = month;
      }
    }
  }

  if (state.some((d) => d.remaining > 1e-6)) {
    return null;
  }

  const payoffOrder: DebtPayoffItemResult[] = state
    .map((d) => ({
      id: d.id,
      name: d.name,
      initialBalance: d.balance,
      minPayment: d.minPayment,
      aprPercent: d.apr,
      payoffMonth: d.payoffMonth,
      totalInterest: d.totalInterest,
      totalPaid: d.totalPaid,
    }))
    .sort((a, b) => a.payoffMonth - b.payoffMonth);

  const totalInterest = state.reduce((sum, d) => sum + d.totalInterest, 0);
  const totalPaid = state.reduce((sum, d) => sum + d.totalPaid, 0);

  return {
    strategy,
    monthsToPayoff: month,
    totalInterest,
    totalPaid,
    payoffOrder,
  };
}

export function calculateDebtPayoff(input: DebtPayoffInput): DebtPayoffCalculation {
  if (input.debts.length === 0) {
    return { ok: false, field: "debts", error: "Add at least one debt to calculate payoff." };
  }

  const extraRes = parseBoundedNumber(input.extraMonthlyPayment, "Extra monthly payment", {
    min: 0,
    max: 100_000_000,
    allowBlankAsZero: true,
  });
  if (!extraRes.ok) {
    return { ok: false, field: "extraMonthlyPayment", error: extraRes.error };
  }

  const parsedDebts: ParsedDebt[] = [];
  for (let i = 0; i < input.debts.length; i++) {
    const item = input.debts[i];
    const labelPrefix = item.name.trim() || `Debt ${i + 1}`;

    const balRes = parseBoundedNumber(item.balance, `${labelPrefix} balance`, {
      min: 0.01,
      max: 100_000_000,
    });
    if (!balRes.ok) {
      return { ok: false, field: `debt-${item.id}-balance`, error: balRes.error };
    }

    const minRes = parseBoundedNumber(item.minPayment, `${labelPrefix} minimum payment`, {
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
    if (!aprRes.ok) {
      return { ok: false, field: `debt-${item.id}-apr`, error: aprRes.error };
    }

    parsedDebts.push({
      id: item.id,
      name: labelPrefix,
      balance: balRes.value,
      minPayment: minRes.value,
      apr: aprRes.value,
    });
  }

  const totalInitialBalance = parsedDebts.reduce((sum, d) => sum + d.balance, 0);
  const totalMinPayments = parsedDebts.reduce((sum, d) => sum + d.minPayment, 0);
  const totalMonthlyBudget = totalMinPayments + extraRes.value;
  const firstMonthTotalInterest = parsedDebts.reduce(
    (sum, d) => sum + d.balance * (d.apr / 100 / 12),
    0
  );

  if (totalMonthlyBudget <= firstMonthTotalInterest) {
    return {
      ok: false,
      field: "extraMonthlyPayment",
      error: `Combined monthly budget (${formatCurrency(totalMonthlyBudget)}) must exceed first month's total interest (${formatCurrency(firstMonthTotalInterest)}).`,
    };
  }

  const avalanche = simulateStrategy(parsedDebts, extraRes.value, "avalanche");
  const snowball = simulateStrategy(parsedDebts, extraRes.value, "snowball");

  if (!avalanche || !snowball) {
    return {
      ok: false,
      field: "extraMonthlyPayment",
      error: "Payoff exceeds 100 years (1,200 months). Increase minimum or extra monthly payments.",
    };
  }

  return {
    ok: true,
    result: {
      selectedStrategy: input.strategy,
      totalInitialBalance,
      totalMinPayments,
      extraMonthlyPayment: extraRes.value,
      totalMonthlyBudget,
      avalanche,
      snowball,
      interestDifferenceSnowballMinusAvalanche: snowball.totalInterest - avalanche.totalInterest,
      monthsDifferenceSnowballMinusAvalanche: snowball.monthsToPayoff - avalanche.monthsToPayoff,
    },
  };
}
