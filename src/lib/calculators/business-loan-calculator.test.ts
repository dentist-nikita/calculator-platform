import { describe, expect, it } from "vitest";
import { calculateBusinessLoan, type BusinessLoanInput } from "./business-loan-calculator";

const BASE: BusinessLoanInput = {
  loanAmount: "10000",
  interestRate: "10",
  compounding: "monthly",
  loanTermYears: "5",
  loanTermMonths: "0",
  paybackFrequency: "monthly",
  originationFeePct: "5",
  documentationFee: "750",
  otherFees: "0",
};

describe("calculateBusinessLoan", () => {
  it("computes monthly payment, total interest, fees, and effective APR", () => {
    const out = calculateBusinessLoan(BASE);
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.periodicPayment).toBeCloseTo(212.47, 2);
    expect(out.result.totalInterest).toBeCloseTo(2748.23, 1);
    expect(out.result.totalFees).toBeCloseTo(1250, 2);
    expect(out.result.netProceeds).toBeCloseTo(8750, 2);
    expect(out.result.effectiveAprWithFees).toBeGreaterThan(10);
  });

  it("handles 0% interest rate", () => {
    const out = calculateBusinessLoan({
      ...BASE,
      interestRate: "0",
      originationFeePct: "0",
      documentationFee: "0",
    });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.periodicPayment).toBeCloseTo(166.67, 2);
    expect(out.result.totalInterest).toBe(0);
  });

  it("supports biweekly payback with quarterly compounding", () => {
    const out = calculateBusinessLoan({
      ...BASE,
      paybackFrequency: "biweekly",
      compounding: "quarterly",
    });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.paymentsPerYear).toBe(26);
    expect(out.result.totalPaymentsCount).toBe(130);
  });

  it("rejects zero loan amount or zero term", () => {
    expect(calculateBusinessLoan({ ...BASE, loanAmount: "0" }).ok).toBe(false);
    expect(
      calculateBusinessLoan({ ...BASE, loanTermYears: "0", loanTermMonths: "0" }).ok
    ).toBe(false);
  });
});
