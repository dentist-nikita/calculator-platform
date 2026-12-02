import { describe, expect, it } from "vitest";
import { calculateCreditCard, type CreditCardInput } from "./credit-card-calculator";

const BASE_FIXED: CreditCardInput = {
  mode: "fixed-payment",
  balance: "8000",
  apr: "18",
  monthlyPayment: "200",
  payoffYears: "2",
  payoffMonths: "0",
};

describe("calculateCreditCard", () => {
  it("computes payoff timeline for $8,000 balance at 18% APR with $200/mo payment", () => {
    // Monthly rate = 1.5%; N = -ln(1 - 120/200)/ln(1.015) = 61.54 -> 62 months
    const res = calculateCreditCard(BASE_FIXED);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.payoffMonths).toBe(62);
    expect(res.result.payoffYearsPart).toBe(5);
    expect(res.result.payoffMonthsPart).toBe(2);
    expect(res.result.firstMonthInterest).toBeCloseTo(120, 2);
    expect(res.result.totalInterest).toBeGreaterThan(4300);
    expect(res.result.totalPayments).toBeCloseTo(8000 + res.result.totalInterest, 2);
  });

  it("computes required monthly payment in target-timeframe mode ($8,000, 18% APR, 2 years)", () => {
    const res = calculateCreditCard({
      ...BASE_FIXED,
      mode: "target-timeframe",
      payoffYears: "2",
      payoffMonths: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // P = 8000 * 0.015 / (1 - 1.015^-24) = $399.39
    expect(res.result.monthlyPayment).toBeCloseTo(399.39, 2);
    expect(res.result.payoffMonths).toBe(24);
  });

  it("handles 0% APR promotional balance cleanly", () => {
    const res = calculateCreditCard({
      ...BASE_FIXED,
      apr: "0",
      monthlyPayment: "400",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.payoffMonths).toBe(20);
    expect(res.result.totalInterest).toBe(0);
    expect(res.result.totalPayments).toBeCloseTo(8000, 2);
  });

  it("rejects monthly payment that does not cover first month interest", () => {
    const res = calculateCreditCard({
      ...BASE_FIXED,
      monthlyPayment: "120", // exactly equals 1.5% of 8000 = 120
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.field).toBe("monthlyPayment");
    }
  });

  it("rejects zero total timeframe in target-timeframe mode", () => {
    const res = calculateCreditCard({
      ...BASE_FIXED,
      mode: "target-timeframe",
      payoffYears: "0",
      payoffMonths: "0",
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.field).toBe("payoffMonths");
    }
  });

  it("rejects invalid balance or APR", () => {
    const badBal = calculateCreditCard({ ...BASE_FIXED, balance: "0" });
    expect(badBal.ok).toBe(false);
    if (!badBal.ok) expect(badBal.field).toBe("balance");

    const badApr = calculateCreditCard({ ...BASE_FIXED, apr: "-2" });
    expect(badApr.ok).toBe(false);
    if (!badApr.ok) expect(badApr.field).toBe("apr");
  });
});
