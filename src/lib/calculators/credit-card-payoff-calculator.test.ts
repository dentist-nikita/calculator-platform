import { describe, expect, it } from "vitest";
import {
  calculateCreditCardPayoff,
  type CreditCardPayoffInput,
} from "./credit-card-payoff-calculator";

const DEFAULT_INPUT: CreditCardPayoffInput = {
  paymentMode: "budget",
  monthlyBudget: "500",
  cards: [
    { id: "c1", name: "Card 1", balance: "4600", apr: "18.99", minPayment: "100" },
    { id: "c2", name: "Card 2", balance: "3900", apr: "19.99", minPayment: "90" },
    { id: "c3", name: "Card 3", balance: "6000", apr: "15.99", minPayment: "120" },
  ],
};

describe("calculateCreditCardPayoff", () => {
  it("computes payoff for the default 3-card scenario", () => {
    const res = calculateCreditCardPayoff(DEFAULT_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.totalStartingBalance).toBeCloseTo(14500, 2);
    expect(res.result.totalMinimumPayments).toBeCloseTo(310, 2);
    expect(res.result.effectiveMonthlyBudget).toBeCloseTo(500, 2);
    expect(res.result.firstMonthInterest).toBeCloseTo(217.7125, 4);
    expect(res.result.avalanche.payoffMonths).toBeGreaterThan(30);
    expect(res.result.avalanche.payoffMonths).toBeLessThan(45);
    expect(res.result.avalanche.totalInterest).toBeGreaterThan(4000);
    expect(res.result.avalanche.schedule[res.result.avalanche.schedule.length - 1].remainingBalance).toBe(0);
  });

  it("shows avalanche saving interest over snowball when high-APR card has larger balance", () => {
    const res = calculateCreditCardPayoff({
      paymentMode: "budget",
      monthlyBudget: "400",
      cards: [
        { id: "c1", name: "Low APR Small", balance: "1500", apr: "10", minPayment: "50" },
        { id: "c2", name: "High APR Large", balance: "4500", apr: "24", minPayment: "100" },
      ],
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.avalanche.totalInterest).toBeLessThan(res.result.snowball.totalInterest);
    expect(res.result.interestSavedWithAvalanche).toBeGreaterThan(0);
    expect(res.result.recommendedStrategy).toBe("avalanche");
    // Avalanche pays High APR Large first or finishes it earlier than Snowball does
    const avalOrder = res.result.avalanche.cardSummaries.map((c) => c.name);
    const snowOrder = res.result.snowball.cardSummaries.map((c) => c.name);
    expect(snowOrder[0]).toBe("Low APR Small");
    expect(avalOrder[0]).toBe("High APR Large");
  });

  it("handles 0% APR boundary cleanly with zero total interest", () => {
    const res = calculateCreditCardPayoff({
      paymentMode: "budget",
      monthlyBudget: "300",
      cards: [{ id: "c1", name: "Promo Card", balance: "1200", apr: "0", minPayment: "100" }],
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.avalanche.payoffMonths).toBe(4);
    expect(res.result.avalanche.totalInterest).toBe(0);
    expect(res.result.avalanche.totalPaid).toBeCloseTo(1200, 2);
    expect(res.result.recommendedStrategy).toBe("tie");
  });

  it("supports minimum-payments-only mode and up to 5 cards", () => {
    const res = calculateCreditCardPayoff({
      paymentMode: "minimums",
      monthlyBudget: "500",
      cards: [
        { id: "c1", name: "Card 1", balance: "1000", apr: "15", minPayment: "50" },
        { id: "c2", name: "Card 2", balance: "2000", apr: "18", minPayment: "75" },
        { id: "c3", name: "Card 3", balance: "3000", apr: "21", minPayment: "100" },
        { id: "c4", name: "Card 4", balance: "1500", apr: "12", minPayment: "60" },
        { id: "c5", name: "Card 5", balance: "2500", apr: "20", minPayment: "85" },
      ],
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.effectiveMonthlyBudget).toBeCloseTo(370, 2);
    expect(res.result.avalanche.cardSummaries).toHaveLength(5);
  });

  it("rejects monthly budget below combined minimum payments", () => {
    const res = calculateCreditCardPayoff({
      ...DEFAULT_INPUT,
      monthlyBudget: "250",
    });
    expect(res.ok).toBe(false);
    if (res.ok) return;

    expect(res.field).toBe("monthlyBudget");
    expect(res.error).toContain("combined minimum payments");
  });

  it("rejects monthly budget that does not exceed first-month interest", () => {
    const res = calculateCreditCardPayoff({
      paymentMode: "budget",
      monthlyBudget: "200",
      cards: [{ id: "c1", name: "Big Card", balance: "10000", apr: "24", minPayment: "150" }],
    });
    expect(res.ok).toBe(false);
    if (res.ok) return;

    expect(res.field).toBe("monthlyBudget");
    expect(res.error).toContain("exceed first-month interest");
  });

  it("rejects invalid card counts, non-numeric inputs, and out-of-range APR", () => {
    const emptyCards = calculateCreditCardPayoff({
      paymentMode: "budget",
      monthlyBudget: "500",
      cards: [],
    });
    expect(emptyCards.ok).toBe(false);

    const badApr = calculateCreditCardPayoff({
      paymentMode: "budget",
      monthlyBudget: "500",
      cards: [{ id: "c1", name: "Card 1", balance: "1000", apr: "120", minPayment: "50" }],
    });
    expect(badApr.ok).toBe(false);
    if (!badApr.ok) expect(badApr.field).toBe("card-0-apr");

    const badBal = calculateCreditCardPayoff({
      paymentMode: "budget",
      monthlyBudget: "500",
      cards: [{ id: "c1", name: "Card 1", balance: "abc", apr: "18", minPayment: "50" }],
    });
    expect(badBal.ok).toBe(false);
    if (!badBal.ok) expect(badBal.field).toBe("card-0-balance");
  });
});
