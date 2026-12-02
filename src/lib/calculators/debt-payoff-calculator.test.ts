import { describe, expect, it } from "vitest";
import { calculateDebtPayoff, type DebtPayoffInput } from "./debt-payoff-calculator";

const BASE_INPUT: DebtPayoffInput = {
  strategy: "avalanche",
  extraMonthlyPayment: "200",
  debts: [
    { id: "1", name: "Auto loan", balance: "25000", minPayment: "519", apr: "4.9" },
    { id: "2", name: "Credit card 1", balance: "6000", minPayment: "150", apr: "18.99" },
    { id: "3", name: "Credit card 2", balance: "3000", minPayment: "60", apr: "16.99" },
  ],
};

describe("calculateDebtPayoff", () => {
  it("computes avalanche and snowball payoff with avalanche saving more interest", () => {
    const res = calculateDebtPayoff(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.totalInitialBalance).toBe(34_000);
    expect(res.result.totalMinPayments).toBe(729);
    expect(res.result.totalMonthlyBudget).toBe(929);

    // Avalanche targets 18.99% Credit card 1 first; Snowball targets $3,000 Credit card 2 first
    expect(res.result.avalanche.totalInterest).toBeLessThanOrEqual(
      res.result.snowball.totalInterest
    );
    expect(res.result.avalanche.payoffOrder[0].name).toBe("Credit card 1");
    expect(res.result.snowball.payoffOrder[0].name).toBe("Credit card 2");
  });

  it("handles zero extra payment (rollover only)", () => {
    const res = calculateDebtPayoff({ ...BASE_INPUT, extraMonthlyPayment: "0" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.totalMonthlyBudget).toBe(729);
    expect(res.result.avalanche.monthsToPayoff).toBeGreaterThan(36);
  });

  it("handles 0% APR debts cleanly", () => {
    const res = calculateDebtPayoff({
      strategy: "snowball",
      extraMonthlyPayment: "0",
      debts: [
        { id: "1", name: "Promo A", balance: "1000", minPayment: "100", apr: "0" },
        { id: "2", name: "Promo B", balance: "2000", minPayment: "100", apr: "0" },
      ],
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.snowball.totalInterest).toBe(0);
    expect(res.result.snowball.monthsToPayoff).toBe(15); // $3000 / $200/mo = 15 months
  });

  it("rejects budget that does not exceed first month total interest", () => {
    const res = calculateDebtPayoff({
      strategy: "avalanche",
      extraMonthlyPayment: "0",
      debts: [{ id: "1", name: "Card", balance: "10000", minPayment: "100", apr: "24" }],
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.field).toBe("extraMonthlyPayment");
    }
  });

  it("rejects invalid debt balance or empty debt list", () => {
    const empty = calculateDebtPayoff({ ...BASE_INPUT, debts: [] });
    expect(empty.ok).toBe(false);

    const badApr = calculateDebtPayoff({
      ...BASE_INPUT,
      debts: [{ id: "1", name: "Card", balance: "1000", minPayment: "50", apr: "150" }],
    });
    expect(badApr.ok).toBe(false);
    if (!badApr.ok) {
      expect(badApr.field).toBe("debt-1-apr");
    }
  });
});
