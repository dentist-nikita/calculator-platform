export type PayoffPaymentMode = "budget" | "minimums";

export type CreditCardInputRow = {
  id: string;
  name: string;
  balance: string;
  apr: string;
  minPayment: string;
};

export type CreditCardPayoffInput = {
  paymentMode: PayoffPaymentMode;
  monthlyBudget: string;
  cards: CreditCardInputRow[];
};

export type CreditCardPayoffField =
  | "monthlyBudget"
  | "cards"
  | `card-${number}-balance`
  | `card-${number}-apr`
  | `card-${number}-minPayment`
  | `card-${number}-name`;

export type CardPayoffSummary = {
  id: string;
  name: string;
  startingBalance: number;
  apr: number;
  minPayment: number;
  payoffMonth: number;
  totalInterestPaid: number;
  totalPaid: number;
};

export type PayoffScheduleRow = {
  month: number;
  totalPayment: number;
  totalInterest: number;
  totalPrincipal: number;
  remainingBalance: number;
};

export type StrategyPayoffResult = {
  strategy: "avalanche" | "snowball";
  payoffMonths: number;
  totalInterest: number;
  totalPaid: number;
  cardSummaries: CardPayoffSummary[];
  schedule: PayoffScheduleRow[];
};

export type CreditCardPayoffResult = {
  totalStartingBalance: number;
  totalMinimumPayments: number;
  effectiveMonthlyBudget: number;
  firstMonthInterest: number;
  weightedAverageApr: number;
  avalanche: StrategyPayoffResult;
  snowball: StrategyPayoffResult;
  interestSavedWithAvalanche: number;
  monthsSavedWithAvalanche: number;
  recommendedStrategy: "avalanche" | "snowball" | "tie";
};

export type CreditCardPayoffCalculation =
  | { ok: true; result: CreditCardPayoffResult }
  | { ok: false; field: CreditCardPayoffField; error: string };

const MAX_CARDS = 5;
const MAX_AMOUNT = 10_000_000;
const MAX_APR = 100;
const MAX_MONTHS = 1_200;
const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;

type ParsedCard = {
  index: number;
  id: string;
  name: string;
  balance: number;
  apr: number;
  minPayment: number;
};

function parseDecimal(
  raw: string,
  field: CreditCardPayoffField,
  label: string,
  options: { min?: number; max?: number; allowZero?: boolean } = {}
): number | CreditCardPayoffCalculation {
  const { min = 0, max = MAX_AMOUNT, allowZero = true } = options;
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
  if (!allowZero && value <= 0) {
    return { ok: false, field, error: `${label} must be greater than 0.` };
  }
  if (value < min || value > max) {
    return { ok: false, field, error: `${label} must be between ${min} and ${max.toLocaleString("en-US")}.` };
  }
  return value;
}

function simulateStrategy(
  cards: ParsedCard[],
  monthlyBudget: number,
  paymentMode: PayoffPaymentMode,
  strategy: "avalanche" | "snowball"
): StrategyPayoffResult | null {
  const state = cards.map((c) => ({
    ...c,
    currentBalance: c.balance,
    interestPaid: 0,
    totalPaid: 0,
    payoffMonth: 0,
  }));

  const schedule: PayoffScheduleRow[] = [];
  let totalInterest = 0;
  let totalPaid = 0;

  for (let month = 1; month <= MAX_MONTHS; month++) {
    const active = state.filter((c) => c.currentBalance > 0);
    if (active.length === 0) break;

    let monthInterest = 0;
    let monthPayment = 0;
    let totalRequiredAcrossCards = 0;

    // 1. Accrue monthly interest
    const dueMap = new Map<string, number>();
    for (const card of active) {
      const interest = card.currentBalance * (card.apr / 100 / 12);
      const due = card.currentBalance + interest;
      dueMap.set(card.id, due);
      monthInterest += interest;
      card.interestPaid += interest;
      totalRequiredAcrossCards += due;
    }

    // 2. Pay minimum payments first
    const paidThisMonth = new Map<string, number>();
    let sumMinsPaid = 0;
    for (const card of active) {
      const due = dueMap.get(card.id) ?? 0;
      const minPay = Math.min(card.minPayment, due);
      paidThisMonth.set(card.id, minPay);
      sumMinsPaid += minPay;
    }

    // 3. Allocate extra budget according to strategy
    const targetBudget =
      paymentMode === "minimums"
        ? sumMinsPaid
        : Math.min(monthlyBudget, totalRequiredAcrossCards);
    let extraBudget = Math.max(0, targetBudget - sumMinsPaid);

    const prioritized = [...active].sort((a, b) => {
      if (strategy === "avalanche") {
        if (b.apr !== a.apr) return b.apr - a.apr;
        if (a.currentBalance !== b.currentBalance) return a.currentBalance - b.currentBalance;
        return a.index - b.index;
      }
      if (a.currentBalance !== b.currentBalance) return a.currentBalance - b.currentBalance;
      if (b.apr !== a.apr) return b.apr - a.apr;
      return a.index - b.index;
    });

    for (const card of prioritized) {
      if (extraBudget <= 1e-9) break;
      const due = dueMap.get(card.id) ?? 0;
      const alreadyPaid = paidThisMonth.get(card.id) ?? 0;
      const remainingDue = Math.max(0, due - alreadyPaid);
      if (remainingDue <= 0) continue;
      const addPay = Math.min(extraBudget, remainingDue);
      paidThisMonth.set(card.id, alreadyPaid + addPay);
      extraBudget -= addPay;
    }

    // 4. Update balances and record payoff month
    let remainingBalance = 0;
    for (const card of active) {
      const due = dueMap.get(card.id) ?? 0;
      const paid = paidThisMonth.get(card.id) ?? 0;
      card.totalPaid += paid;
      monthPayment += paid;
      let nextBalance = due - paid;
      if (nextBalance < 1e-6) {
        nextBalance = 0;
      }
      card.currentBalance = nextBalance;
      if (nextBalance === 0 && card.payoffMonth === 0) {
        card.payoffMonth = month;
      }
      remainingBalance += nextBalance;
    }

    totalInterest += monthInterest;
    totalPaid += monthPayment;

    schedule.push({
      month,
      totalPayment: monthPayment,
      totalInterest: monthInterest,
      totalPrincipal: monthPayment - monthInterest,
      remainingBalance,
    });

    if (remainingBalance === 0) {
      break;
    }
  }

  if (state.some((c) => c.currentBalance > 0)) {
    return null;
  }

  const cardSummaries: CardPayoffSummary[] = [...state]
    .sort((a, b) => a.payoffMonth - b.payoffMonth || a.index - b.index)
    .map((c) => ({
      id: c.id,
      name: c.name,
      startingBalance: c.balance,
      apr: c.apr,
      minPayment: c.minPayment,
      payoffMonth: c.payoffMonth,
      totalInterestPaid: c.interestPaid,
      totalPaid: c.totalPaid,
    }));

  return {
    strategy,
    payoffMonths: schedule.length,
    totalInterest,
    totalPaid,
    cardSummaries,
    schedule,
  };
}

export function calculateCreditCardPayoff(
  input: CreditCardPayoffInput
): CreditCardPayoffCalculation {
  if (input.cards.length < 1 || input.cards.length > MAX_CARDS) {
    return {
      ok: false,
      field: "cards",
      error: `Enter between 1 and ${MAX_CARDS} credit cards.`,
    };
  }

  const parsedCards: ParsedCard[] = [];
  for (let i = 0; i < input.cards.length; i++) {
    const rawCard = input.cards[i];
    const cardNum = i + 1;
    if (rawCard.name.length > 32) {
      return {
        ok: false,
        field: `card-${i}-name`,
        error: `Card ${cardNum} name must be 32 characters or fewer.`,
      };
    }

    const balance = parseDecimal(rawCard.balance, `card-${i}-balance`, `Card ${cardNum} balance`, {
      allowZero: false,
      max: MAX_AMOUNT,
    });
    if (typeof balance !== "number") return balance;

    const apr = parseDecimal(rawCard.apr, `card-${i}-apr`, `Card ${cardNum} APR`, {
      allowZero: true,
      max: MAX_APR,
    });
    if (typeof apr !== "number") return apr;

    const minPayment = parseDecimal(
      rawCard.minPayment,
      `card-${i}-minPayment`,
      `Card ${cardNum} minimum payment`,
      { allowZero: true, max: MAX_AMOUNT }
    );
    if (typeof minPayment !== "number") return minPayment;

    parsedCards.push({
      index: i,
      id: rawCard.id,
      name: rawCard.name.trim() || `Card ${cardNum}`,
      balance,
      apr,
      minPayment,
    });
  }

  const totalStartingBalance = parsedCards.reduce((sum, c) => sum + c.balance, 0);
  const totalMinimumPayments = parsedCards.reduce((sum, c) => sum + c.minPayment, 0);
  const firstMonthInterest = parsedCards.reduce(
    (sum, c) => sum + c.balance * (c.apr / 100 / 12),
    0
  );
  const weightedAverageApr =
    totalStartingBalance > 0
      ? parsedCards.reduce((sum, c) => sum + c.balance * c.apr, 0) / totalStartingBalance
      : 0;

  let effectiveMonthlyBudget = totalMinimumPayments;

  if (input.paymentMode === "budget") {
    const budget = parseDecimal(input.monthlyBudget, "monthlyBudget", "Monthly payment budget", {
      allowZero: false,
      max: MAX_AMOUNT,
    });
    if (typeof budget !== "number") return budget;

    if (budget + 1e-9 < totalMinimumPayments) {
      return {
        ok: false,
        field: "monthlyBudget",
        error: `Monthly budget (${formatCurrency(budget)}) must be at least your combined minimum payments (${formatCurrency(totalMinimumPayments)}).`,
      };
    }
    effectiveMonthlyBudget = budget;
  } else if (totalMinimumPayments <= 0) {
    return {
      ok: false,
      field: "card-0-minPayment",
      error: "At least one card must have a minimum payment greater than $0.",
    };
  }

  if (effectiveMonthlyBudget <= firstMonthInterest + 1e-9) {
    return {
      ok: false,
      field: input.paymentMode === "budget" ? "monthlyBudget" : "card-0-minPayment",
      error: `Monthly payment (${formatCurrency(effectiveMonthlyBudget)}) must exceed first-month interest (${formatCurrency(firstMonthInterest)}) to pay down your balances.`,
    };
  }

  const avalanche = simulateStrategy(
    parsedCards,
    effectiveMonthlyBudget,
    input.paymentMode,
    "avalanche"
  );
  const snowball = simulateStrategy(
    parsedCards,
    effectiveMonthlyBudget,
    input.paymentMode,
    "snowball"
  );

  if (!avalanche || !snowball) {
    return {
      ok: false,
      field: input.paymentMode === "budget" ? "monthlyBudget" : "cards",
      error: `Payoff exceeds ${MAX_MONTHS.toLocaleString("en-US")} months (100 years). Increase your monthly payment.`,
    };
  }

  const interestSavedWithAvalanche = snowball.totalInterest - avalanche.totalInterest;
  const monthsSavedWithAvalanche = snowball.payoffMonths - avalanche.payoffMonths;

  let recommendedStrategy: "avalanche" | "snowball" | "tie" = "tie";
  if (interestSavedWithAvalanche > 0.005 || monthsSavedWithAvalanche > 0) {
    recommendedStrategy = "avalanche";
  } else if (interestSavedWithAvalanche < -0.005 || monthsSavedWithAvalanche < 0) {
    recommendedStrategy = "snowball";
  }

  return {
    ok: true,
    result: {
      totalStartingBalance,
      totalMinimumPayments,
      effectiveMonthlyBudget,
      firstMonthInterest,
      weightedAverageApr,
      avalanche,
      snowball,
      interestSavedWithAvalanche,
      monthsSavedWithAvalanche,
      recommendedStrategy,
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

export function formatMonthsAsYearsMonths(months: number): string {
  const years = Math.floor(months / 12);
  const rem = months % 12;
  if (years === 0) return `${rem} mo`;
  if (rem === 0) return `${years} yr`;
  return `${years} yr ${rem} mo`;
}
