import { describe, expect, it } from "vitest";
import { calculateRepayment, type RepaymentInput } from "./repayment-calculator";

const BASE_FIXED_TIME: RepaymentInput = {
  mode: "fixed-time",
  loanAmount: "10000",
  interestRate: "10",
  compounding: "monthly",
  payback: "monthly",
  termYears: "5",
  termMonths: "0",
  periodicPayment: "200",
};

describe("calculateRepayment", () => {
  it("computes monthly payment for $10,000 at 10% over 5 years", () => {
    const res = calculateRepayment(BASE_FIXED_TIME);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // Standard amortization: $10,000, 10%/12, 60 months -> $212.47/mo
    expect(res.result.periodicPayment).toBeCloseTo(212.47, 2);
    expect(res.result.totalPaymentsCount).toBe(60);
    expect(res.result.totalInterest).toBeCloseTo(2748.23, 2);
  });

  it("computes payoff duration for $10,000 at 10% with $200/mo fixed installment", () => {
    const res = calculateRepayment({
      ...BASE_FIXED_TIME,
      mode: "fixed-installment",
      periodicPayment: "200",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // -ln(1 - 83.3333/200)/ln(1 + 0.10/12) = 64.9 -> 65 months
    expect(res.result.totalPaymentsCount).toBe(65);
    expect(res.result.totalYears).toBeCloseTo(65 / 12, 3);
  });

  it("handles biweekly payback with continuous compounding", () => {
    const res = calculateRepayment({
      ...BASE_FIXED_TIME,
      compounding: "continuously",
      payback: "biweekly",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.paymentsPerYear).toBe(26);
    expect(res.result.totalPaymentsCount).toBe(130);
    expect(res.result.effectiveAnnualRatePercent).toBeCloseTo((Math.exp(0.1) - 1) * 100, 4);
  });

  it("handles 0% interest rate cleanly", () => {
    const res = calculateRepayment({
      ...BASE_FIXED_TIME,
      interestRate: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.periodicPayment).toBeCloseTo(166.67, 2);
    expect(res.result.totalInterest).toBe(0);
  });

  it("rejects installment that does not cover first period interest", () => {
    const res = calculateRepayment({
      ...BASE_FIXED_TIME,
      mode: "fixed-installment",
      periodicPayment: "80", // first month interest is $83.33
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.field).toBe("periodicPayment");
    }
  });

  it("rejects zero term in fixed-time mode", () => {
    const res = calculateRepayment({
      ...BASE_FIXED_TIME,
      termYears: "0",
      termMonths: "0",
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.field).toBe("termMonths");
    }
  });
});
