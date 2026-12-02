import { describe, expect, it } from "vitest";
import {
  calculateDebtConsolidation,
  type DebtConsolidationInput,
} from "./debt-consolidation-calculator";

const BASE_INPUT: DebtConsolidationInput = {
  debts: [
    { id: "1", name: "Credit card 1", balance: "10000", minPayment: "260", apr: "17.99" },
    { id: "2", name: "Credit card 2", balance: "7500", minPayment: "190", apr: "19.99" },
    { id: "3", name: "High interest debt", balance: "6500", minPayment: "180", apr: "18.99" },
  ],
  loanApr: "10.5",
  loanTermMonths: "36",
  originationFeePercent: "3",
};

describe("calculateDebtConsolidation", () => {
  it("computes consolidation savings for $24,000 existing high-APR debt into 10.5% 36-mo loan with 3% fee", () => {
    const res = calculateDebtConsolidation(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.existingTotalBalance).toBe(24_000);
    expect(res.result.existingTotalMonthlyPayment).toBe(630);
    expect(res.result.originationFeeAmount).toBeCloseTo(720, 2);
    // 24000 at 10.5% for 36 mo -> $780.06/mo
    expect(res.result.consolidatedMonthlyPayment).toBeCloseTo(780.06, 2);
    // Real APR with 3% upfront fee should be higher than 10.5%
    expect(res.result.realAprPercent).toBeGreaterThan(12);
    // Shorter 36-month term saves significant total interest even after $720 fee
    expect(res.result.totalInterestAndFeeSavings).toBeGreaterThan(0);
    expect(res.result.isRecommendedByCost).toBe(true);
  });

  it("handles 0% origination fee and 0% consolidation APR", () => {
    const res = calculateDebtConsolidation({
      ...BASE_INPUT,
      loanApr: "0",
      loanTermMonths: "24",
      originationFeePercent: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.consolidatedMonthlyPayment).toBeCloseTo(1000, 2);
    expect(res.result.consolidatedTotalInterest).toBeCloseTo(0, 2);
    expect(res.result.realAprPercent).toBeCloseTo(0, 4);
  });

  it("identifies when consolidation costs more than keeping existing debts", () => {
    const res = calculateDebtConsolidation({
      debts: [{ id: "1", name: "Low APR loan", balance: "10000", minPayment: "300", apr: "5" }],
      loanApr: "14",
      loanTermMonths: "60",
      originationFeePercent: "5",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.totalInterestAndFeeSavings).toBeLessThan(0);
    expect(res.result.isRecommendedByCost).toBe(false);
  });

  it("rejects existing debt payment that does not cover monthly interest", () => {
    const res = calculateDebtConsolidation({
      ...BASE_INPUT,
      debts: [{ id: "1", name: "Card", balance: "10000", minPayment: "100", apr: "24" }],
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.field).toBe("debt-1-minPayment");
    }
  });

  it("rejects invalid loan term or origination fee", () => {
    const badTerm = calculateDebtConsolidation({ ...BASE_INPUT, loanTermMonths: "0" });
    expect(badTerm.ok).toBe(false);
    if (!badTerm.ok) expect(badTerm.field).toBe("loanTermMonths");

    const badFee = calculateDebtConsolidation({ ...BASE_INPUT, originationFeePercent: "30" });
    expect(badFee.ok).toBe(false);
    if (!badFee.ok) expect(badFee.field).toBe("originationFeePercent");
  });
});
